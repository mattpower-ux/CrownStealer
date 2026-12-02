import test from 'node:test';
import assert from 'node:assert/strict';
import {minorSiteDefinition} from '../public/game/minor-sites.js';
import {TREASURE_ITEMS} from '../public/game/treasure.js';
import {createGame,loadGame,saveGame} from '../public/game/engine.js';
import {createHash} from 'node:crypto';
import * as estateModule from '../public/game/pelagos-estates.js';
import {
 PELAGOS_ESTATE_NAMES,
 estateContainers,
 estateDefinitionFor,
 estateDungeonMap,
 estateFloorRole,
 estateResidents,
 estateSecretStash,
 estateStairAnchors,
 isPelagosEstateDungeon,
 isPelagosEstateSite,
} from '../public/game/pelagos-estates.js';
import {estateScenePlan} from '../public/game/pelagos-estate-render.js';

const estateIds=['minor-r1-1','minor-r1-4','minor-r1-7','minor-r1-10','minor-r1-13','minor-r1-16','minor-r1-19','minor-r1-22'];

test('estate minimap colors distinguish rooms and thresholds',()=>{
 assert.equal(typeof estateModule.estateMinimapColor,'function');
 assert.notEqual(estateModule.estateMinimapColor('entrance-hall'),estateModule.estateMinimapColor('great-hall'));
 assert.notEqual(estateModule.estateMinimapColor('gallery-wing'),estateModule.estateMinimapColor('carved-corridor'));
});
test('estate room boundaries mark a few distinct archways',()=>{
 const d={site:'minor-site',minorId:'minor-r1-7',floor:0},layout=estateModule.estateLayout(d);
 assert.ok(layout.thresholds.length<25,'broad open boundaries do not become rows of identical doors');
 assert.ok(layout.thresholds.length>4,'major room connections remain marked');
});
test('estate containers sit beside walls away from room thresholds',()=>{
 for(const minorId of estateIds)for(const floor of [0,1]){
  const d={site:'minor-site',minorId,floor},layout=estateModule.estateLayout(d),state={...createGame(),dungeon:d},thresholds=new Set(layout.thresholds.map(p=>`${p.x},${p.y}`));
  const boxes=estateContainers(state,layout.map,TREASURE_ITEMS);
  for(const box of boxes){
   assert.ok(!thresholds.has(`${box.x},${box.y}`),`${minorId}:${floor} threshold box`);
   assert.ok([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>layout.map[box.y+dy]?.[box.x+dx]===1),`${minorId}:${floor} box has no wall`);
  }
 }
});

test('Pelagos cemetery slots become named ruined estates without changing their stable identities',()=>{
 const expectedSeeds=estateIds.map(id=>50000+24+Number(id.split('-').at(-1)));
 const estates=estateIds.map(minorSiteDefinition);
 assert.deepEqual(estates.map(site=>site.id),estateIds);
 assert.deepEqual(estates.map(site=>site.seed),expectedSeeds);
 assert.ok(estates.every(site=>site.kind==='ruinedEstate'&&site.region===1&&site.area===null));
 assert.equal(new Set(estates.map(site=>site.name)).size,8);
 assert.deepEqual(new Set(estates.map(site=>site.name)),new Set(PELAGOS_ESTATE_NAMES));
 assert.deepEqual(new Set(estates.map(site=>site.floors)),new Set([2,3,4,5]));
 for(const site of estates){
  assert.equal(isPelagosEstateSite(site),true);
  assert.deepEqual(estateDefinitionFor(site),{name:site.name,floors:site.floors});
  assert.equal(isPelagosEstateDungeon({site:'minor-site',minorId:site.id,floor:0}),true);
 }
});

function connected(map){
 const queue=[[1,1]],seen=new Set(['1,1']);
 for(const [x,y] of queue)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const nx=x+dx,ny=y+dy,key=nx+','+ny;
  if(map[ny]?.[nx]===undefined||map[ny][nx]===1||seen.has(key))continue;
  seen.add(key);queue.push([nx,ny]);
 }
 return seen;
}

test('every estate floor is a deterministic connected room plan with a circulation loop',()=>{
 for(const id of estateIds){
  const site=minorSiteDefinition(id);
  for(let floor=0;floor<site.floors;floor++){
   const d={site:'minor-site',minorId:id,floor},map=estateDungeonMap(d),again=estateDungeonMap(d);
   assert.deepEqual(map,again,id+':'+floor);
   assert.equal(map.length,15);assert.ok(map.every(row=>row.length===15));
   assert.ok(map[0].every(tile=>tile===1)&&map[14].every(tile=>tile===1));
   assert.ok(map.every(row=>row[0]===1&&row[14]===1));
   const anchors=estateStairAnchors(d);
   assert.notEqual(map[anchors.entry.y][anchors.entry.x],1);
   assert.notEqual(map[anchors.destination.y][anchors.destination.x],1);
   const seen=connected(map),open=map.flat().filter(tile=>tile!==1).length;
   assert.equal(seen.size,open,id+':'+floor+' connected');
   assert.ok(seen.has(anchors.destination.x+','+anchors.destination.y));
   let rooms=0,edges=0;
   for(let y=1;y<13;y++)for(let x=1;x<13;x++){
    if([map[y][x],map[y+1][x],map[y][x+1],map[y+1][x+1]].every(tile=>tile!==1))rooms++;
    if(map[y][x]!==1){if(map[y][x+1]!==1)edges++;if(map[y+1][x]!==1)edges++;}
   }
   assert.ok(rooms>=8,id+':'+floor+' room-sized spaces');
   assert.ok(edges>=open,id+':'+floor+' circulation loop');
  }
  if(site.floors>1)assert.notDeepEqual(estateDungeonMap({site:'minor-site',minorId:id,floor:site.floors-2}),estateDungeonMap({site:'minor-site',minorId:id,floor:site.floors-1}));
 }
});

test('estate floor roles identify the ground, upper residence, and final wine cellar',()=>{
 for(const id of estateIds){
  const site=minorSiteDefinition(id);
  assert.equal(estateFloorRole({site:'minor-site',minorId:id,floor:0}),'ground');
  assert.equal(estateFloorRole({site:'minor-site',minorId:id,floor:site.floors-1}),'cellar');
  for(let floor=1;floor<site.floors-1;floor++)assert.equal(estateFloorRole({site:'minor-site',minorId:id,floor}),'upper');
 }
 assert.equal(estateFloorRole({site:'minor-site',minorId:'minor-r0-2',floor:0}),null);
});

test('cemeteries outside Pelagos retain their original identity and depths',()=>{
 for(const id of ['minor-r0-2','minor-r2-0','minor-r3-2','minor-w0-1','minor-w11-2']){
  const site=minorSiteDefinition(id);
  assert.equal(site.kind,'cemetery',id);
  assert.ok(site.floors>=1&&site.floors<=3,id);
  assert.equal(isPelagosEstateSite(site),false);
  assert.equal(isPelagosEstateDungeon({site:'minor-site',minorId:id,floor:0}),false);
 }
});

test('every estate floor has reachable residents and two to five stable architectural containers',()=>{
 for(const id of estateIds){const site=minorSiteDefinition(id);for(let floor=0;floor<site.floors;floor++){
  const d={site:'minor-site',minorId:id,floor},map=estateDungeonMap(d),s={dungeon:d,treasureSeed:187441,openedChests:[],flags:{}};
  const residents=estateResidents(s,map),containers=estateContainers(s,map,TREASURE_ITEMS);
  assert.ok(residents.length>=2&&residents.length<=4,id+':'+floor);
  assert.ok(residents.every(r=>map[r.y][r.x]!==1&&(r.kind==='spirit'||!r.undead)&&r.id.startsWith(id+':'+floor+':')));
  assert.ok(containers.length>=2&&containers.length<=5);
  assert.ok(containers.every(c=>map[c.y][c.x]!==1&&!c.sarcophagus&&c.id.startsWith('minor:'+id+':'+floor+':')));
  assert.equal(new Set(containers.map(c=>c.id)).size,containers.length);
  assert.deepEqual(estateContainers(s,map,TREASURE_ITEMS),containers);
 }}
});

test('estate cellars carry the strongest ordinary rewards and secrets are architectural',()=>{
 for(const id of estateIds){const site=minorSiteDefinition(id),values=[];
  for(let floor=0;floor<site.floors;floor++){const d={site:'minor-site',minorId:id,floor},s={dungeon:d,treasureSeed:9182,openedChests:[],flags:{}};values.push(estateContainers(s,estateDungeonMap(d),TREASURE_ITEMS).reduce((sum,c)=>sum+c.gold+c.items.reduce((n,itemId)=>n+(TREASURE_ITEMS[itemId]?.value||0),0),0));}
  assert.equal(Math.max(...values),values.at(-1));
  const d={site:'minor-site',minorId:id,floor:0,secretRoom:{x:6,y:6}},stash=estateSecretStash({dungeon:d,openedChests:[]});
  assert.equal(stash.length,1);assert.equal(stash[0].architectural,true);assert.notEqual(stash[0].sarcophagus,true);assert.ok(!stash[0].items.includes('scornraven-signet'));
 }
});

test('legacy Pelagos cemetery-light flags remain harmless and loadable',()=>{const s=createGame();s.flags.cemeteryTorches=['minor-r1-1:0:2:3','minor-r1-10:3:7:8'];const loaded=loadGame(saveGame(s));assert.deepEqual(loaded.flags.cemeteryTorches,s.flags.cemeteryTorches);});

test('estate layouts retain the saved walkable grid and assign every cell to one stable space',()=>{
 assert.equal(typeof estateModule.estateLayout,'function');
 assert.equal(typeof estateModule.estateSpaceAt,'function');
 const known=[['minor-r1-1',0,'71343e5d9f24e64a'],['minor-r1-1',1,'47d7e4abc92d108c'],['minor-r1-10',0,'ecff6ffabf54e10f']];
 for(const [minorId,floor,hash] of known){const d={site:'minor-site',minorId,floor},layout=estateModule.estateLayout(d);assert.equal(createHash('sha256').update(JSON.stringify(layout.map)).digest('hex').slice(0,16),hash);}
 for(const minorId of estateIds){const site=minorSiteDefinition(minorId);for(let floor=0;floor<site.floors;floor++){
  const d={site:'minor-site',minorId,floor},layout=estateModule.estateLayout(d),seen=new Set();
  assert.deepEqual(estateModule.estateLayout(d),layout);
  assert.equal(layout.map[1][1],3);assert.equal(layout.map[13][13],2);
  for(const space of layout.spaces)for(const cell of space.cells){const key=cell.x+','+cell.y;assert.ok(!seen.has(key),`${minorId}:${floor} duplicate ${key}`);seen.add(key);assert.equal(estateModule.estateSpaceAt(d,cell.x,cell.y),space.id);}
  assert.equal(seen.size,connected(layout.map).size);
  for(const threshold of layout.thresholds){assert.ok(seen.has(threshold.x+','+threshold.y));assert.notEqual(threshold.from,threshold.to);assert.ok(layout.spaces.some(space=>space.id===threshold.from));assert.ok(layout.spaces.some(space=>space.id===threshold.to));}
 }}
 assert.equal(estateModule.estateSpaceAt({site:'minor-site',minorId:'minor-r0-2',floor:0},1,1),null);
 assert.equal(estateModule.estateSpaceAt({site:'minor-site',minorId:'minor-r1-1',floor:0},-1,1),null);
});

test('abandoned mansion rooms plan architectural features with depth-aware decay',()=>{
 const d={site:'minor-site',minorId:'minor-r1-1',floor:0};
 const plan=estateScenePlan(d,1600,900);
 assert.equal(plan.role,'ground');
 assert.ok(plan.vaultRibs.length>=4,'arched ceiling ribs');
 assert.ok(plan.pillars.length>=3,'supporting pillars');
 assert.ok(plan.windows.length>=2,'broken stained-glass windows');
 assert.ok(plan.windows.every(window=>window.broken&&window.depth>0));
 assert.ok(plan.vines.length>=3,'overgrown vines');
 assert.ok(plan.debris.length>=5,'rubble and abandoned-room debris');
 assert.ok(plan.lightBeams.every(beam=>beam.sourceWindow>=0&&beam.alpha<.18),'soft window-bound light');
});

test('estate cellars remain enclosed service spaces instead of stained-glass halls',()=>{
 const site=minorSiteDefinition('minor-r1-1');
 const d={site:'minor-site',minorId:site.id,floor:site.floors-1};
 const plan=estateScenePlan(d,1600,900);
 assert.equal(plan.role,'cellar');
 assert.equal(plan.windows.length,0);
 assert.equal(plan.lightBeams.length,0);
 assert.ok(plan.casks.length>=4);
 assert.ok(plan.debris.length>=3);
});
