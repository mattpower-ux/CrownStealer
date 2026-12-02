import test from 'node:test';import assert from 'node:assert/strict';
import {TREASURE_ITEMS,rarityFor,dungeonChests,lootLevel} from '../public/game/treasure.js';
import {createRoyalGame,createGame,act,saveGame,loadGame,dungeonMap,minorSiteList} from '../public/game/engine.js';
import {MAINLAND_TOWNS as TOWNS} from '../public/game/content.js';
import {merchantFor} from '../public/game/merchant-catalog.js';
import {stockForMerchant} from '../public/game/merchant-inventory.js';
import {atTownPlace} from './town-fixture.js';
import {dungeonChestExplosionDamage} from '../public/game/chest-traps.js';
const dungeon=(index=0,floor=0)=>({...createGame('Chest seeker'),region:Math.floor(index/2),mode:'dungeon',dungeon:{index,floor,x:1,y:1,dir:2}});
test('exact 5/15/20/60 percent mutually exclusive chest rarity boundaries',()=>{const counts={};for(let n=0;n<10000;n++){const k=rarityFor(n/10000);counts[k]=(counts[k]||0)+1;}assert.deepEqual(counts,{legendary:500,epic:1500,rare:2000,common:6000});});
test('treasure includes weapon and jewelry variants alongside consumables',()=>{const items=Object.values(TREASURE_ITEMS).filter(i=>!i.encounterOnly&&!i.alien&&!i.lowLoot&&i.kind!=='gem'&&i.kind!=='quest'&&!i.healsToHalf);assert.ok(items.length>=720);for(const [kind,count] of Object.entries({weapon:248,potion:117,wand:84,scroll:24}))assert.ok(items.filter(i=>i.kind===kind).length>=count,kind);const families=new Set(items.filter(i=>i.kind==='weapon').map(i=>i.family));for(const family of ['mace','sword','spear','axe'])assert.ok(families.has(family),family);});
test('every dungeon floor has 2–5 unique reachable chests, with stable depth-scaled loot',()=>{for(let index=0;index<8;index++)for(let floor=0;floor<3;floor++){const s=dungeon(index,floor),map=dungeonMap(s.dungeon),boxes=dungeonChests(s,map);assert.ok(boxes.length>=2&&boxes.length<=5);assert.equal(new Set(boxes.map(c=>c.x+','+c.y)).size,boxes.length);for(const c of boxes){assert.notEqual(map[c.y][c.x],1);assert.notEqual(map[c.y][c.x],2);const item=TREASURE_ITEMS[c.item];assert.ok(c.gold>0);if(!item){assert.deepEqual(c.items,[]);continue;}assert.equal(item.rarity,c.rarity);if(item.kind!=='potion'&&item.kind!=='scroll'&&item.kind!=='gem'&&item.id!=='scroll-return'&&!item.nautical)assert.equal(item.tier,Math.min(3,1+Math.floor((lootLevel(s)-1)/8)));}assert.deepEqual(dungeonChests(loadGame(saveGame(s)),map),boxes);}for(const royal of ['cell','sewer']){const s=dungeon();s.dungeon.royal=royal;const boxes=dungeonChests(s,dungeonMap(s.dungeon));assert.ok(royal==='sewer'?boxes.length===1:boxes.length>=2&&boxes.length<=5);}});
test('opening chest grants item and gold once and persists without rerolling',()=>{let s=dungeon();const c=dungeonChests(s,dungeonMap(s.dungeon))[0];s.dungeon.x=c.x;s.dungeon.y=c.y;const gold=s.gold;s=act(s,{type:'openChest'});assert.equal(s.gold,gold+c.gold);for(const id of c.items)assert.ok(s.bag.includes(id));assert.deepEqual(s.pendingLoot,c.items);s=loadGame(saveGame(s));assert.equal(dungeonChests(s,dungeonMap(s.dungeon))[0].opened,true);assert.equal(act(s,{type:'openChest'}).gold,s.gold);});
test('an unopened chest can be opened from an adjacent square while facing sideways',()=>{let s=dungeon(),chest=dungeonChests(s,dungeonMap(s.dungeon)).find(c=>!c.locked);if(!chest){s.treasureSeed=8;chest=dungeonChests(s,dungeonMap(s.dungeon)).find(c=>!c.locked);}assert.ok(chest);const map=dungeonMap(s.dungeon),approach=[[0,-1,2],[1,0,3],[0,1,0],[-1,0,1]].map(([dx,dy,dir])=>({x:chest.x+dx,y:chest.y+dy,dir})).find(p=>map[p.y]?.[p.x]!==1);assert.ok(approach);Object.assign(s.dungeon,approach,{dir:(approach.dir+1)%4});s=act(s,{type:'openChest',id:chest.id});assert.ok(s.openedChests.includes(chest.id));});

test('a nearby trapped chest can be disarmed and a distant chest cannot be opened',()=>{
 let sample;
 for(let seed=0;seed<500&&!sample;seed++){
  const s=dungeon(4);s.treasureSeed=seed;
  const map=dungeonMap(s.dungeon),chest=dungeonChests(s,map).find(c=>c.trap&&!c.locked);
  if(!chest)continue;
  const approach=[[0,-1,2],[1,0,3],[0,1,0],[-1,0,1]].map(([dx,dy,dir])=>({x:chest.x+dx,y:chest.y+dy,dir})).find(p=>map[p.y]?.[p.x]!==undefined&&map[p.y][p.x]!==1);
  if(approach)sample={s,chest,approach};
 }
 assert.ok(sample);
 let {s,chest,approach}=sample;Object.assign(s.dungeon,approach);
 const far=structuredClone(s);far.dungeon.x=1;far.dungeon.y=1;
 if(Math.abs(far.dungeon.x-chest.x)+Math.abs(far.dungeon.y-chest.y)>1){
  const denied=act(far,{type:'openChest',id:chest.id});
  assert.ok(!denied.openedChests.includes(chest.id));
 }
 s.rng=1;s=act(s,{type:'disarmChest',id:chest.id});
 assert.ok(s.flags['chestDisarmed:'+chest.id]||s.flags['chestTrapSpent:'+chest.id]);
 const hp=s.hp;s=act(s,{type:'openChest',id:chest.id});
 assert.ok(s.openedChests.includes(chest.id));
 assert.equal(s.hp,hp);
});

test('estate container rewards open once and retain legacy unsuffixed chest progress',()=>{let s={...createGame(),region:1};const site=minorSiteList(s).find(p=>p.id==='minor-r1-1');Object.assign(s,{x:site.x,y:site.y});s=act(s,{type:'enter'});let boxes=dungeonChests(s,dungeonMap(s.dungeon));assert.ok(boxes.length>=2&&boxes.length<=5);const chest=boxes[0];Object.assign(s.dungeon,{x:chest.x,y:chest.y});const gold=s.gold;s=act(s,{type:'openChest'});assert.equal(s.gold,gold+chest.gold);assert.ok(s.openedChests.includes(chest.id));s=loadGame(saveGame(s));assert.equal(dungeonChests(s,dungeonMap(s.dungeon)).find(c=>c.id===chest.id).opened,true);const legacy='minor:minor-r1-1:0';s.openedChests.push(legacy);s=loadGame(saveGame(s));assert.equal(dungeonChests(s,dungeonMap(s.dungeon))[0].opened,true);});
test('visible chests open by identity while locked chests request a lock pick',()=>{
 let unlockedCase,lockedCase;
 for(let seed=0;seed<200&&(!unlockedCase||!lockedCase);seed++){
  const s=dungeon();s.treasureSeed=seed;
  for(const chest of dungeonChests(s,dungeonMap(s.dungeon))){
   if(chest.locked&&!lockedCase)lockedCase={s,chest};
   if(!chest.locked&&!unlockedCase)unlockedCase={s,chest};
  }
 }
 assert.ok(unlockedCase&&lockedCase);
 for(const sample of [unlockedCase,lockedCase]){
  const {s,chest}=sample,map=dungeonMap(s.dungeon),approach=[[0,-1,2],[1,0,3],[0,1,0],[-1,0,1]].map(([dx,dy,dir])=>({x:chest.x+dx,y:chest.y+dy,dir})).find(p=>map[p.y]?.[p.x]!==undefined&&map[p.y][p.x]!==1);assert.ok(approach);Object.assign(s.dungeon,approach);
  const next=act(s,{type:'inspectChest',id:chest.id});
  if(chest.locked){assert.equal(next.flags.pendingChestLock,chest.id);assert.ok(!next.openedChests.includes(chest.id));}
  else{assert.ok(next.openedChests.includes(chest.id));for(const id of chest.items)assert.ok(next.bag.includes(id));}
 }
});
test('every failed dungeon lock pick explodes, destroys its contents, and scales damage by floor',()=>{
 let exploded=0;
 for(let seed=0;seed<2000&&!exploded;seed++){
  let s=dungeon();s.treasureSeed=seed;s.rng=seed;
  const chest=dungeonChests(s,dungeonMap(s.dungeon)).find(chest=>chest.locked);if(!chest)continue;
  const map=dungeonMap(s.dungeon),approach=[[0,-1,2],[1,0,3],[0,1,0],[-1,0,1]].map(([dx,dy,dir])=>({x:chest.x+dx,y:chest.y+dy,dir})).find(p=>map[p.y]?.[p.x]!==undefined&&map[p.y][p.x]!==1);if(!approach)continue;Object.assign(s.dungeon,approach);
  s=act(s,{type:'inspectChest',id:chest.id});const hp=s.hp,bag=[...s.bag],gold=s.gold,events=[];
  s=act(s,{type:'pickChestLock',id:chest.id},events);
  if(s.flags['chestUnlocked:'+chest.id])continue;
  exploded++;
  assert.match(s.log.at(-1),/explodes/);
  assert.ok(s.openedChests.includes(chest.id));assert.deepEqual(s.bag,bag);assert.equal(s.gold,gold);
  assert.equal(events.find(event=>event.kind==='chestExplosion')?.amount,hp-s.hp);
  assert.equal(events.find(event=>event.kind==='chestExplosion')?.container,'coffin');
 }
 assert.ok(exploded>0);
 assert.ok(dungeonChestExplosionDamage({region:3,dungeon:{floor:9}},0)>dungeonChestExplosionDamage({region:0,dungeon:{floor:0}},.99)*4);
});
test('all towns sell specialist stock, only wizards buy jewelry, and equipped items and relics cannot be sold',()=>{
  const ring='common-ring-1',relic='tithe-vault';
  for(const town of TOWNS){
    let s=atTownPlace({...createGame(),mode:'town',location:town.id,region:town.region,gold:1000},'shop');
    const id=stockForMerchant(s,merchantFor(town.id)).find(id=>id!==ring&&TREASURE_ITEMS[id]?.value>1);
    assert.ok(id,town.id);
    const price=TREASURE_ITEMS[id].value;
    s=act(s,{type:'buyItem',id});
    assert.equal(s.gold,1000-price);
    assert.ok(s.bag.some(ownedId=>ownedId.split('~')[0]===id));
    s.bag.push(ring,relic);
    s=act(s,{type:'equip',id:ring});
    assert.equal(act(s,{type:'sellItem',id:ring}).gold,s.gold);
    assert.equal(act(s,{type:'sellItem',id:relic}).gold,s.gold);
    s=act(s,{type:'unequip',slot:'ring'});
    s=act(s,{type:'sellItem',id:ring});
    const buysJewelry=merchantFor(town.id).merchant==='wizard';
    assert.equal(s.gold,1000-price+(buysJewelry?Math.floor(TREASURE_ITEMS[ring].value/2):0));
    assert.equal(s.bag.includes(ring),!buysJewelry);
    assert.equal(act(s,{type:'sellItem',id:ring}).gold,s.gold);
  }
});
test('potions heal, persist strength and invisibility, and consume a single copy',()=>{let s=createGame();s.hp=1;s.bag.push('common-lesser-healing','rare-strength','common-invisibility');s=act(s,{type:'useItem',id:'common-lesser-healing'});assert.equal(s.hp,26);assert.ok(!s.bag.includes('common-lesser-healing'));s=act(s,{type:'useItem',id:'rare-strength'});assert.equal(s.buffs.strengthPower,10);s=act(s,{type:'useItem',id:'common-invisibility'});s=loadGame(saveGame(s));assert.equal(s.spellEffects.invisibleMoves,10);assert.equal(s.flags.strengthMoves,10);assert.equal(s.buffs.strength,1);});
const fight=()=>({...createGame(),mode:'battle',enemy:{name:'Fire Imp',hp:999,maxHp:999,attack:30,gold:3,armor:0},returnMode:'world',rng:12345});
test('fire adds actual damage, frost prevents retaliation, and jewelry reduces elemental damage',()=>{let base=fight();base.bag.push('rare-sword-1');base.equipped='rare-sword-1';const fire=TREASURE_ITEMS[base.equipped];assert.equal(fire.element,'fire');const a=act(base,{type:'attack'});assert.ok(a.enemy.hp<base.enemy.hp);let frozen=false;for(let seed=0;seed<200&&!frozen;seed++){let s=fight();s.rng=seed;s.bag.push('legendary-spear-1');s.equipped='legendary-spear-1';const n=act(s,{type:'attack'});if(n.log.some(l=>l.includes('is frozen'))){assert.equal(n.hp,s.hp);frozen=true;}}assert.ok(frozen);let s=fight();const plain=act(s,{type:'guard'});s.bag.push('legendary-necklace-1');s.equippedNecklace='legendary-necklace-1';const protectedState=act(s,{type:'guard'});assert.ok(protectedState.hp>plain.hp);});
test('invisibility evades a combat attack and guarantees retreat',()=>{let s=fight();s.bag.push('common-invisibility');s=act(s,{type:'useItem',id:'common-invisibility'});assert.equal(s.hp,s.maxHp);assert.equal(s.spellEffects.invisibleMoves,10);s=act(s,{type:'flee'});assert.equal(s.mode,'world');});
test('malformed chest progress, buffs and jewelry are rejected on load',()=>{for(const mutation of [s=>s.openedChests=['garbage'],s=>s.buffs={invisibility:Infinity},s=>s.equippedRing='road-sword']){const s=createGame();mutation(s);assert.throws(()=>loadGame(saveGame(s)));}});


test('new royal adventurers receive two potions that bring health up to half',()=>{
 const hero=createRoyalGame('Potion tester');
 assert.equal(hero.bag.filter(id=>id==='starter-healing').length,2);
 const outside=act(hero,{type:'royalIntroSkip'});
 const ready=act(outside,{type:'useItem',id:'starter-healing'});
 assert.equal(ready.bag.filter(id=>id==='starter-healing').length,2);
 const wounded={...outside,hp:7};
 const healed=act(wounded,{type:'useItem',id:'starter-healing'});
 assert.equal(healed.hp,Math.ceil(hero.maxHp/2));
 assert.equal(healed.bag.filter(id=>id==='starter-healing').length,1);
});
