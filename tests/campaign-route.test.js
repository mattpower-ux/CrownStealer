import {merchantPotionRemaining} from '../public/game/merchant-supplies.js';
import {dungeonChests} from '../public/game/treasure.js';
import {dungeonFloors} from '../public/game/dungeon-depths.js';
import {dungeonLadders} from '../public/game/dungeon-ladders.js';
import {levelDrainMinutesLeft} from '../public/game/attributes.js';
import {TIME_SCALE} from '../public/game/world-clock.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame, act, loadGame, saveGame, worldTile, dungeonMap, DIRS} from '../public/game/engine.js';
import {MAINLAND_TOWNS as TOWNS, DUNGEONS, SIDE_QUESTS, ENDINGS} from '../public/game/content.js';
import {townPlaces, townPosition, townWalkable} from '../public/game/town.js';
import {canBuyMerchantSupply} from '../public/game/merchant-catalog.js';

function pathTo(start, target, passable) {
  const queue = [start], previous = new Map([[start.join(','), null]]);
  for (let i = 0; i < queue.length; i++) {
    const [x, y] = queue[i];
    if (x === target[0] && y === target[1]) {
      const result = [];
      for (let key = target.join(','); previous.get(key) !== null; key = previous.get(key)) result.unshift(key.split(',').map(Number));
      return result;
    }
    for (const [dx, dy] of DIRS) {
      const next = [x + dx, y + dy], key = next.join(',');
      if (passable(...next) && !previous.has(key)) { previous.set(key, [x, y].join(',')); queue.push(next); }
    }
  }
  assert.fail(`No walking route from ${start} to ${target}`);
}

// All changes to character state go through public actions. BFS only chooses
// directions; it does not skip encounters, terrain, food costs, or purchases.
function campaign(outlaw) {
  let state = createGame(outlaw ? 'Outlaw route' : 'Honorable route');
  // Route/migration fixture spans level-200+ enemies on the final 100-floor dungeon.
  // Reserve enough HP for a three-lich level-200 pack without relying on the random
  // loot stream to supply invisibility. This fixture tests traversal, not balance.
  // Keep it overleveled; combat difficulty is measured separately in combat-challenge.test.js.
  // An adventurer who earned the old Tithe Vault relic keeps it.
  state.relics=['tithe-vault'];state.level=300;state.hp=state.maxHp=20000;state.gold=100000;state.weapon=80;state.armor=300;state.potions=10000;
  let actions = 0, battles = 0;
  const checkpoints = [];
  function step(action) {
    assert.ok(++actions < 200000, 'Campaign must finish without unlimited grinding');
    state = act(state, action);
    assert.ok(state.gold >= 0 && state.meals >= 0 && state.hp > 0, 'Resources remain valid');
    assert.ok(!state.log.at(-1)?.startsWith('A weary pilgrim'), `Route defeated after ${action.type}: ${JSON.stringify(checkpoints)}`);
    return state;
  }
  function fight() {
    if (state.mode !== 'battle') return;
    battles++;
    // A save may occur during an encounter, including a boss encounter.
    state = loadGame(saveGame(state));
    let rounds = 0;
    while (state.mode === 'battle') {
      assert.ok(++rounds < 100, `Combat stalled against ${state.enemy.name}`);
      const dangerousPack = !state.enemy.boss && state.enemy.groupSize === 3 && state.enemy.attack * 3 > state.maxHp / 3;
      // The strongest packs can burn through health much faster than a tonic restores it.
      if (dangerousPack && !state.spellEffects.invisibleMoves && state.bag.includes('scroll-invisibility')) step({type:'useItem',id:'scroll-invisibility'});
      else if (state.hp < Math.min(45, state.maxHp / 2) && state.potions) step({type:'heal'});
      else if (state.enemy.weakness === 'guard then counter' && !state.flags.guarded) step({type:'guard'});
      else if(state.enemy.combatDistance>1)step({type:'advanceCombat'});
      else step({type:'attack'});
    }
    const drainedMinutes = levelDrainMinutesLeft(state);
    if (drainedMinutes) step({type:'clockTick',elapsedMs:drainedMinutes*60_000/TIME_SCALE});
    // Stronger distant lands require recovering before the next encounter;
    // the legacy 45-HP emergency threshold is unsafe against their larger hits.
    while(state.potions&&state.hp<state.maxHp-45)step({type:'heal'});
  }
  function walkTo(point) {
    assert.equal(state.mode, 'world');
    assert.equal(state.region, point.region);
    const route = pathTo([state.x, state.y], [point.x, point.y], (x,y) => x>=1&&x<=126&&y>=1&&y<=94&&worldTile(state.region,x,y)!=='mountain'&&(worldTile(state.region,x,y)!=='water'||state.flags.rowboatReady));
    for (const [x,y] of route) {
      let tries = 0;
      while (state.x !== x || state.y !== y) {
        assert.ok(++tries <= 12, 'Route cannot progress through a wilderness interruption');
        step({type:'move',dx:x-state.x,dy:y-state.y});
        fight();
        if (state.flags.bridgeTroll){const gold=state.gold,{toll,key,tribute}=state.flags.bridgeTroll;if(tribute){step({type:'bridgeTroll',choice:'acceptGift'});assert.equal(state.gold,gold+50);}else if(gold>=toll){step({type:'bridgeTroll',choice:'gold'});assert.equal(state.gold,gold-toll);}else{step({type:'bridgeTroll',choice:'fight'});fight();}assert.ok(state.flags.bridgeTrollPaid.includes(key));assert.equal(state.flags.bridgeTroll,undefined);}
        if (state.flags.wildernessEvent) step({type:'wildernessChoice',choice:'leave'});
        if (state.dungeon?.site === 'roadside-crypt') step({type:'leave'});
        assert.equal(state.mode, 'world');
      }
    }
    assert.deepEqual([state.x,state.y],[point.x,point.y]);
  }
  function walkDungeon(target, map) {
    const route = pathTo([state.dungeon.x,state.dungeon.y],target,(x,y)=>map[y]?.[x]!==undefined&&map[y][x]!==1);
    for (const [x,y] of route) {
      assert.equal(state.mode,'dungeon');
      const direction=DIRS.findIndex(([dx,dy])=>dx===x-state.dungeon.x&&dy===y-state.dungeon.y);
      assert.notEqual(direction,-1);
      while (state.dungeon.dir!==direction) step({type:'turn',delta:1});
      step({type:'forward'}); fight();
      assert.deepEqual([state.dungeon.x,state.dungeon.y],[x,y]);
    }
  }
  function walkTown(place) {
    const {x,y}=townPosition(state);
    const route=pathTo([x,y],[place.x,place.y],(x,y)=>y<12&&townWalkable(x,y,state));
    for(const [x,y] of route){
      const previous=townPosition(state);
      step({type:'move',dx:x-previous.x,dy:y-previous.y});
      assert.deepEqual(townPosition(state),{x,y});
    }
  }
  function visit(town, challenge = false) {
    walkTo(town); step({type:'enter'}); fight();
    assert.equal(state.mode,'town');
    step({type:'talk'});
    for (const q of SIDE_QUESTS.filter(q=>q.town === town.id)) step({type:'quest',id:q.id});
    if (state.hp < state.maxHp) step({type:'rest'});
    // Level-20 plate guards are a late-game confrontation, not a starting gold farm.
    if (challenge && town.id==='bellwether') {}
    else if (challenge && state.level<50) step({type:'steal'});
    else if (challenge) {
      for (let i=0;i<4;i++) { step({type:'steal'}); fight(); }
      // Intimidated guards no longer initiate combat; conquest is voluntary.
      if (!state.flags['townGarrison:'+state.location]) { step({type:'challenge'}); fight(); }
      assert.equal(state.flags['townGarrison:'+state.location],true);
      const victories = state.flags.victories;
      step({type:'challenge'});
      assert.equal(state.flags.victories,victories);
      assert.equal(state.mode,'town','Conquered garrison does not respawn');
      if (state.hp < state.maxHp) step({type:'rest'});
    }
    const places=townPlaces(state);
    if(state.meals<3&&state.gold>=10){
      walkTown(places.find(place=>canBuyMerchantSupply(place,'food')));
      const meals=state.meals;
      step({type:'buy',item:'food'});
      assert.equal(state.meals,meals+3);
    }
    const alchemist=places.find(place=>canBuyMerchantSupply(place,'potion'));
    if(alchemist&&state.potions<3&&state.gold>=48&&merchantPotionRemaining(state,'potion')>0){
      walkTown(alchemist);
      while(state.potions<3&&state.gold>=48&&merchantPotionRemaining(state,'potion')>0){
        const count=state.potions;
        step({type:'buy',item:'potion'});
        assert.equal(state.potions,count+1);
      }
    }
    const blacksmith=places.find(place=>canBuyMerchantSupply(place,'weapon'));
    if(blacksmith){
      // Keep a small food/rest reserve; favor armor when both ranks are equal.
      let atBlacksmith=false;
      for(;;){
        const item=state.armor<=state.weapon?'armor':'weapon';
        const price=state[item]*(item==='armor'?40:45);
        if(state.gold<price+20)break;
        if(!atBlacksmith){walkTown(blacksmith);atBlacksmith=true;}
        const rank=state[item];
        step({type:'buy',item});
        assert.equal(state[item],rank+1);
      }
    }
    state = loadGame(saveGame(state));
  }
  function leave() { step({type:'leave'}); }
  for (let region=0;region<4;region++) {
    const towns = TOWNS.filter(t=>t.region===region);
    for (const [i,town] of towns.entries()) { visit(town,outlaw&&i===0); leave(); }
    for (const dungeon of DUNGEONS.filter(d=>d.region===region)) {
      if(state.relics.includes(dungeon.id))continue;
      walkTo(dungeon); step({type:'enter'});
      for (let floor=0;floor<dungeonFloors({index:DUNGEONS.indexOf(dungeon)});floor++) {
        assert.equal(state.dungeon.floor, floor);
        const map = dungeonMap(state.dungeon);
        if (dungeon.id === 'drowned-conservatory' && floor === 19) {
          const chest = dungeonChests(state,map).find(c=>c.items.includes('boat-amulet'));
          walkDungeon([chest.x,chest.y],map);
          step({type:'openChest'});
          assert.ok(state.bag.includes('boat-amulet'));
        }
        const lower = dungeonLadders(state.dungeon,map).find(ladder=>ladder.direction==='down');
        walkDungeon(lower ? [lower.x,lower.y] : [13,13],map);
        step({type:'descend'}); fight();
      }
      assert.equal(state.mode,'dungeon');
      step({type:'descend'});
      assert.ok(state.relics.includes(dungeon.id), `Missing ${dungeon.id}: ${state.log.at(-1)}`);
      assert.equal(state.mode,'world');
      if(dungeon.id==='drowned-conservatory'){step({type:'useItem',id:'boat-amulet'});step({type:'acknowledgeBoat'});}
      assert.deepEqual([state.x,state.y],[dungeon.x,dungeon.y],'Relic return preserves the dungeon entrance');
      checkpoints.push({relic:dungeon.id,level:state.level,gold:state.gold,weapon:state.weapon,armor:state.armor,turns:state.turns});
      visit(towns[0]); leave();
    }
    // The royal introduction is visited after the first two relics.
    visit(region===0 ? TOWNS.find(t=>t.id==='bellwether') : towns[0]);
    step({type:'travel',region:region===3 ? 0 : region+1});
    assert.equal(state.region,region===3 ? 0 : region+1);
  }
  visit(TOWNS.find(t=>t.id==='bellwether'),outlaw);
  assert.equal(state.chapter,18);
  assert.equal(state.relics.length,8);
  assert.ok(state.flags.victories >= 8);
  assert.ok(state.quests.length > 0);
  const finalCourt = loadGame(saveGame(state));
  for (const choice of Object.keys(ENDINGS)) {
    state = finalCourt;
    step({type:'ending',choice});
    assert.equal(state.mode,'ending');
    assert.equal(state.chapter,19);
    state = loadGame(saveGame(state));
    assert.equal(state.ending,choice);
    step({type:'continue'});
    assert.equal(state.mode,'world');
    assert.equal(state.flags.legacy,choice);
  }
  return {actions,battles,turns:state.turns,level:state.level,quests:state.quests.length,checkpoints};
}

for (const outlaw of [false,true]) test(`migrated veteran ${outlaw?'outlaw':'honorable'} campaign through movement, economy, combat and saves`, t=>{
  const result=campaign(outlaw);
  t.diagnostic(JSON.stringify(result));
});
