import test from 'node:test';
import assert from 'node:assert/strict';
import {AREAS,areaSites} from '../public/game/exploration.js';
import {minorSiteDefinition} from '../public/game/minor-sites.js';
import {minorGuardian} from '../public/game/minor-dungeons.js';
import {encounterPool,buildEncounter} from '../public/game/encounters.js';
import {evilCreatureDisposition} from '../public/game/evil-disposition.js';
import {act,createGame,minorSiteList,shipyardList,worldTile} from '../public/game/engine.js';
import {TOWNS,SIDE_QUESTS} from '../public/game/content.js';
import {merchantFor} from '../public/game/merchant-catalog.js';
import {stockForMerchant} from '../public/game/merchant-inventory.js';
import {TREASURE_ITEMS} from '../public/game/treasure.js';
import {shrineForDungeon} from '../public/game/shrine-deities.js';
import {spellItem,prepareWands} from '../public/game/spell-items.js';

test('the former Silent Expanse is Titanius with Ogre caves and two Giant towns',()=>{
 assert.equal(AREAS.find(a=>a.id==='wild-11').name,'Titanius');
 const s=createGame();s.region=3;s.exploration={area:'wild-11'};
 const sites=areaSites(s);
 const ordinary=createGame();ordinary.region=3;ordinary.exploration={area:'wild-10'};
 const ordinaryCount=areaSites(ordinary).length+minorSiteList(ordinary).length+shipyardList(ordinary).length;
 const titaniusCount=sites.length+minorSiteList(s).length+shipyardList(s).length;
 assert.equal(titaniusCount,Math.floor(ordinaryCount*.7),'Titanius has thirty percent fewer locations');
 assert.deepEqual(sites.filter(p=>p.kind==='town').map(p=>p.name).sort(),['Granite Keep','Quarrytown']);
 assert.deepEqual(sites.filter(p=>p.kind==='expedition').map(p=>p.name),['Ogre Blood Cave','Ogre War Mine']);
 for(let slot=0;slot<24;slot++){
  const site=minorSiteDefinition(`minor-w11-${slot}`);
  assert.doesNotMatch(site.name,/troll/i);
  assert.notEqual(site.occupant,'troll');
  if(site.kind==='koboldCave'){
   assert.equal(site.occupant,'ogre');
   const guard=minorGuardian({region:3,treasureSeed:99,openedChests:[],dungeon:{site:'minor-site',minorId:site.id,index:site.index,floor:site.floors-1}});
   assert.match(guard.name,/ogre/i);
  }
 }
});

test('Giant settlements sell oversized gear and usable supplies',()=>{
 for(const town of TOWNS.filter(t=>t.area==='wild-11')){
  const merchant=merchantFor(town.id);
  assert.equal(merchant.merchant,'giant');
  const s=createGame();s.region=3;s.location=town.id;s.level=30;
  const stock=stockForMerchant(s,merchant).map(id=>TREASURE_ITEMS[id]);
  assert.ok(stock.some(i=>i.kind==='weapon'&&i.giantSized));
  assert.ok(stock.some(i=>i.kind==='armor'&&i.giantSized));
  assert.ok(stock.some(i=>i.kind==='potion'&&!i.giantSized));
  assert.ok(stock.some(i=>i.kind==='scroll'&&!i.giantSized));
  assert.ok(stock.some(i=>i.family==='wand'&&!i.giantSized));
  assert.ok(SIDE_QUESTS.some(q=>q.town===town.id&&/ogre/i.test(q.text)));
 }
 const shrine=shrineForDungeon({site:'minor-site',minorId:'minor-w11-1'});
 assert.equal(shrine?.id,'titanus');
});

test('Titanius wilderness includes neutral Giants and hostile bands of Ogres',()=>{
 const s=createGame();s.region=3;s.exploration={area:'wild-11'};s.mode='world';
 const pool=encounterPool(s);
 assert.ok(pool.some(e=>/hill giant/i.test(e.name)));
 assert.ok(pool.some(e=>/ogre/i.test(e.name)));
 s.alignment= -100;s.alignmentPoints=0;
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-ogre',name:'War Ogre'}),'neutral');
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-hill-giant',name:'Hill Giant'}),'hostile');
 s.alignmentPoints=499;
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-ogre',name:'War Ogre'}),'neutral');
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-hill-giant',name:'Hill Giant'}),'hostile');
 s.flags.giantFaction=2;
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-hill-giant',name:'Hill Giant'}),'neutral');
 assert.equal(evilCreatureDisposition(s,{speciesId:'titanius-hill-giant',name:'Hill Giant'},{provoked:true}),'hostile');
});
test('Titanius cemeteries are haunted exclusively by giant undead',()=>{
 const s=createGame();s.region=3;s.mode='dungeon';s.exploration={area:'wild-11'};
 s.dungeon={site:'minor-site',minorId:'minor-w11-2',index:6,floor:0,x:1,y:1,dir:0};
 const names=encounterPool(s).map(enemy=>enemy.name);
 assert.deepEqual(names,['Giant Skeleton','Giant Zombie','Giant Wrathtaker','Giant Soul Crusher','Giant Hammersmith']);
 for(const roll of [0,.2,.4,.6,.8]){
  const enemy=buildEncounter(s,roll);
  assert.equal(enemy.undead,true);
  assert.match(enemy.name,/Giant/);
 }
 const site=minorSiteDefinition(s.dungeon.minorId);
 s.dungeon.floor=site.floors-1;
 const guardian=minorGuardian(s);
 assert.match(guardian.name,/Giant/);
 assert.equal(guardian.undead,true);
});
test('Titanius ogre caves contain ogres between guardian fights',()=>{
 const s=createGame();s.region=3;s.mode='dungeon';s.exploration={area:'wild-11'};
 s.dungeon={site:'minor-site',minorId:'minor-w11-0',index:6,floor:0,x:1,y:1,dir:0};
 const pool=encounterPool(s);
 assert.ok(pool.length>=2);
 assert.ok(pool.every(enemy=>enemy.ogre&&/ogre/i.test(enemy.name)));
 for(const roll of [0,.25,.5,.75])assert.match(buildEncounter(s,roll).name,/ogre/i);
 s.dungeon={expedition:'wild-11-cave-0',index:6,floor:0,x:1,y:1,dir:0};
 assert.ok(encounterPool(s).every(enemy=>enemy.ogre));
});

test('the Giant scroll casts a real spell and the runestaff retains its charges',()=>{
 assert.equal(spellItem('giant-fire-scroll')?.spell,'fireball');
 const s=createGame();s.bag.push('giant-magic-staff');prepareWands(s);
 const staff=s.bag.find(id=>id.startsWith('giant-magic-staff~'));
 assert.ok(staff);
 assert.equal(spellItem(staff,s)?.spell,'sledgehammer');
 assert.equal(s.wandCharges[staff],5);
});

test('the active stone ship sails south from Titanius to Vesper instead of hitting the map boundary',()=>{
 let s=createGame();s.region=3;s.exploration={area:'wild-11',artifacts:[],home:{region:3,x:4,y:68}};s.x=68;s.y=94;
 s.flags.stoneShipReady=true;s.flags.activeBoat='stone';s.flags.stoneShipOarTurn=true;
 s=act(s,{type:'move',dx:0,dy:1},[],{noRandom:true});
 assert.equal(s.exploration.area,'wild-11');
 s=act(s,{type:'move',dx:0,dy:1},[],{noRandom:true});
 assert.equal(s.exploration.area,null);assert.equal(s.region,3);assert.deepEqual([s.x,s.y],[14,68]);assert.equal(worldTile(s.region,s.x,s.y),'water');assert.match(s.log.at(-1),/Vesper|ocean|continent/i);
});
