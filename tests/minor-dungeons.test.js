import test from 'node:test';
import assert from 'node:assert/strict';
import {minorDungeonMap,minorDungeonChests,minorGuardian} from '../public/game/minor-dungeons.js';
import {minorSiteDefinition} from '../public/game/minor-sites.js';
import {secretAlcove} from '../public/game/secret-alcoves.js';

function visit(minorId,floor) {
  const site=minorSiteDefinition(minorId);
  return {
    region:site.region,treasureSeed:99,openedChests:[],
    dungeon:{site:'minor-site',minorId,index:site.index,floor:floor??site.floors-1},
  };
}

const loot={
  'common-ring-1':{id:'common-ring-1',kind:'ring',rarity:'common',tier:1},
  'rare-armor-1':{id:'rare-armor-1',kind:'armor',rarity:'rare',tier:1},
  'common-ring-3':{id:'common-ring-3',kind:'ring',rarity:'common',tier:3},
  'rare-armor-3':{id:'rare-armor-3',kind:'armor',rarity:'rare',tier:3},
  'ring-wisdom-1':{id:'ring-wisdom-1',kind:'ring',rarity:'rare',tier:1,unique:true,minLevel:5},
  'small-emerald':{id:'small-emerald',kind:'gem',rarity:'rare'},
};

test('minor layouts are small, distinct, deterministic and fully connected',()=>{
  const maps=['minor-r0-0','minor-r0-1','minor-r0-5'].map(id=>minorDungeonMap(visit(id,0).dungeon));
  assert.equal(new Set(maps.map(map=>JSON.stringify(map))).size,3);
  const nearbyCaves=[0,3,6,9,12,15,18,21].map(slot=>minorDungeonMap(visit('minor-r0-'+slot).dungeon));
  assert.ok(new Set(nearbyCaves.map(map=>JSON.stringify(map))).size>=5);
  const cemetery=visit('minor-r0-5');
  const later=minorDungeonMap(cemetery.dungeon);
  assert.notDeepEqual(later,maps[2]);
  assert.deepEqual(later,minorDungeonMap(cemetery.dungeon));
  for(const map of [...maps,later]){
    assert.equal(map.length,15);
    assert.ok(map.every(row=>row.length===15));
    assert.ok(map.every((row,y)=>row[0]===1&&row[14]===1&&(y>0&&y<14||row.every(tile=>tile===1))));
    assert.equal(map[1][1],3);
    assert.equal(map[13][13],2);
    const reachable=[[1,1]],visited=new Set(['1,1']);
    for(const [x,y] of reachable)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const next=[x+dx,y+dy],key=next.join(',');
      const tile=map[next[1]]?.[next[0]];
      if(tile===undefined||tile===1||visited.has(key))continue;
      visited.add(key);
      reachable.push(next);
    }
    assert.ok(visited.has('13,13'));
    assert.equal(visited.size,map.flat().filter(tile=>tile!==1).length);
    assert.ok(visited.size<(maps[2]===map?200:150));
  }
});

test('kobold burrows form broad connected chambers across every land and preserve old saved positions',()=>{
 const legacy=[
  [0,[0,30,56,56,56,32,32,32,112,2032,15472,8192,12288,12288,0]],
  [3,[0,2,2,30,3614,4092,3584,1024,1024,1024,1024,1024,13312,15360,0]],
  [6,[0,30,56,56,56,32,32,112,2032,1136,15360,8192,12288,12288,0]],
  [9,[0,2,2,30,1822,2044,1792,512,512,512,1536,1024,13312,15360,0]],
  [12,[0,30,56,56,56,32,32,32,32,112,16368,8304,12288,12288,0]],
  [15,[0,2,2,30,926,1020,896,256,256,256,1792,1024,13312,15360,0]],
 ];
 for(const [slot,rows] of legacy){
  const map=minorDungeonMap(visit('minor-r0-'+slot,0).dungeon);
  for(let y=0;y<15;y++)for(let x=0;x<15;x++)if(rows[y]&(1<<x))assert.notEqual(map[y][x],1,'legacy position '+slot+':'+x+','+y);
 }
 for(const land of [...Array.from({length:4},(_,i)=>'r'+i),...Array.from({length:12},(_,i)=>'w'+i)]){
  for(let slot=0;slot<24;slot++){
   const id='minor-'+land+'-'+slot,site=minorSiteDefinition(id);
   if(site.kind!=='koboldCave')continue;
   for(let floor=0;floor<site.floors;floor++){
    const map=minorDungeonMap(visit(id,floor).dungeon),open=map.flat().filter(t=>t!==1).length;
    assert.ok(open>=75&&open<150,id+': open chamber area '+open);
    let broad=0;
    for(let y=1;y<13;y++)for(let x=1;x<13;x++)if([map[y][x],map[y+1][x],map[y][x+1],map[y+1][x+1]].every(t=>t!==1))broad++;
    assert.ok(broad>=52,id+': broad chamber coverage '+broad);
    const queue=[[1,1]],seen=new Set(['1,1']);
    for(const [x,y] of queue)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const nx=x+dx,ny=y+dy,key=nx+','+ny;
     if(map[ny]?.[nx]===undefined||map[ny][nx]===1||seen.has(key))continue;
     seen.add(key);queue.push([nx,ny]);
    }
    assert.equal(seen.size,open);assert.ok(seen.has('13,13'));
    assert.equal(map[1][1],3);assert.equal(map[13][13],2);
    assert.ok(map[0].every(t=>t===1)&&map[14].every(t=>t===1)&&map.every(row=>row[0]===1&&row[14]===1));
   }
  }
 }
});

test('cemeteries keep a connected route and tunnels add connected side passages',()=>{
 const cemetery=minorDungeonMap(visit('minor-r0-2',0).dungeon,{courtyard:false});
 const tunnel=minorDungeonMap(visit('minor-r0-24',0).dungeon,{courtyard:false});
 for(const [name,map] of [['cemetery',cemetery],['tunnel',tunnel]]){
  const queue=[[1,1]],seen=new Set(['1,1']);
  for(const [x,y] of queue)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const nx=x+dx,ny=y+dy,key=nx+','+ny;
   if(map[ny]?.[nx]===undefined||map[ny][nx]===1||seen.has(key))continue;
   seen.add(key);queue.push([nx,ny]);
  }
  assert.ok(seen.has('13,13'),name+' exit remains reachable');
  assert.equal(seen.size,map.flat().filter(tile=>tile!==1).length,name+' stays connected');
 }
 const tunnelDeadEnds=[];
 for(let y=1;y<14;y++)for(let x=1;x<14;x++)if(tunnel[y][x]===0&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>tunnel[y+dy]?.[x+dx]!==1).length===1)tunnelDeadEnds.push([x,y]);
 assert.ok(tunnelDeadEnds.length>=3,'branched tunnel has blind side passages');
});

test('open-air cemeteries use wall-height vault blocks to form connected lanes',()=>{
 for(let slot=0;slot<24;slot++){
  const id='minor-r0-'+slot,site=minorSiteDefinition(id);
  if(site.kind!=='cemetery')continue;
  const map=minorDungeonMap(visit(id,0).dungeon);
  let interiorWalls=0;
  for(let y=1;y<14;y++)for(let x=1;x<14;x++)if(map[y][x]===1)interiorWalls++;
  assert.ok(interiorWalls>=35,id+' needs substantial vault geometry');
  const queue=[[1,1]],seen=new Set(['1,1']);
  for(const [x,y] of queue)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const nx=x+dx,ny=y+dy,key=nx+','+ny;
   if(map[ny]?.[nx]===1||seen.has(key))continue;
   seen.add(key);queue.push([nx,ny]);
  }
  assert.ok(seen.has('13,13'),id+' exit must remain reachable');
  assert.equal(seen.size,map.flat().filter(tile=>tile!==1).length,id+' lanes must remain connected');
 }
});

test('minor treasure and trap-only chests have one stable identity on the last floor',()=>{
  assert.equal(minorDungeonChests(visit('minor-r0-5',0),loot).length,1);
  for(const id of ['minor-r0-1','minor-r0-4'])assert.deepEqual(minorDungeonChests(visit(id),loot),[]);

  const bait=minorDungeonChests(visit('minor-r0-13'),loot);
  assert.equal(bait.length,1);
  assert.equal(bait[0].trap,true);
  assert.equal(bait[0].gold,0);
  assert.deepEqual(bait[0].items,[]);

  for(const id of ['minor-r0-0','minor-r0-7','minor-r0-22','minor-r3-0']){
    const state=visit(id),[chest]=minorDungeonChests(state,loot);
    assert.equal(chest.id,`minor:${id}:${state.dungeon.floor}`);
    assert.deepEqual([chest.x,chest.y],[13,13]);
    assert.equal(chest.trap,minorSiteDefinition(id).trapped);
    assert.ok(chest.gold>=20);
    assert.ok(chest.items.length>0);
    assert.ok(chest.items.every(item=>item!=='ring-wisdom-1'&&(!loot[item].tier||loot[item].tier===Math.min(3,state.region+1))));
    assert.equal(chest.opened,false);
    assert.deepEqual(minorDungeonChests({...state,level:100,openedChests:[chest.id]},loot),[{...chest,opened:true}]);
  }
});

test('guarded minor sites have themed non-boss encounters independent of treasure',()=>{
  assert.equal(minorGuardian(visit('minor-r0-1')),null);
  assert.equal(minorGuardian(visit('minor-r0-7')),null);
  assert.equal(minorGuardian(visit('minor-r0-5',0)),null);
  for(const [id,name] of [['minor-r0-0',/kobold/i],['minor-r1-9',/shrine/i],['minor-r0-2',/skeleton/i]]){
    const guardian=minorGuardian(visit(id));
    assert.equal(guardian.minorGuardian,id);
    assert.match(guardian.name,name);
    assert.ok(guardian.art.sheet);
    assert.ok(!guardian.boss&&!guardian.guard);
    assert.ok(guardian.hp===guardian.maxHp&&guardian.gold>0&&guardian.xp>0);
  }
  assert.ok(minorGuardian(visit('minor-r3-2')).level>minorGuardian(visit('minor-r0-2')).level);
});

test('mountain tunnels connect the entrance and exit with treasure and no automatic guardian',()=>{
  const state=visit('minor-r0-24');
  const map=minorDungeonMap(state.dungeon);
  assert.equal(map[1][1],3);
  assert.equal(map[13][13],2);
  assert.ok(map.flat().filter(tile=>tile!==1).length>33);
  assert.equal(minorDungeonChests(state,loot).length,1);
  assert.equal(minorGuardian(state),null);
});

test('every cave and tunnel has a discoverable hidden alcove',()=>{
 for(const land of [...Array.from({length:4},(_,i)=>'r'+i),...Array.from({length:12},(_,i)=>'w'+i)])for(let slot=0;slot<=24;slot++){
  const site=minorSiteDefinition('minor-'+land+'-'+slot);
  if(!['koboldCave','tunnel'].includes(site.kind))continue;
  for(let floor=0;floor<site.floors;floor++){
   const dungeon={site:'minor-site',minorId:site.id,index:site.index,floor};
   assert.ok(secretAlcove(dungeon,minorDungeonMap(dungeon)),site.id+':'+floor);
  }
 }
});

test('regional caves use local inhabitants and keep regional difficulty',()=>{
 const findCaves=land=>Array.from({length:24},(_,n)=>minorSiteDefinition('minor-'+land+'-'+n)).filter(site=>site.kind==='koboldCave');
 for(const [lands,label,enemy,minimum] of [
  [['r2','w6','w7','w8'],/Goblin Dig/,/Goblin/,13],
  [['r3','w9','w10'],/Troll Cave/,/Troll/,20],
  [['w11'],/Ogre (Bone Cave|Siege Mine|War Den)/,/Ogre/,20],
  [['w4'],/Wyrm (Hole|Nest)/,/Wyrm/,7],
 ]){
  for(const land of lands)for(const site of findCaves(land)){
   const guard=minorGuardian(visit(site.id));
   assert.match(site.name,label);
   assert.match(guard.name,enemy);
   assert.ok(guard.level>=minimum);
   if(land==='w4'){
    assert.equal(guard.element,'fire');
    assert.equal(guard.attackType,'ranged');
   }
  }
 }
 const sooty=findCaves('r1').find(site=>site.name.includes('Sooty'));
 assert.match(sooty.name,/Fire Imp Lair/);
 assert.equal(minorGuardian(visit(sooty.id)).element,'fire');
 assert.equal(minorGuardian(visit('minor-r0-0')).name,'Kobold Cave Watcher');
});

test('every troll cave guardian is a stable group of two or three trolls',()=>{
 const counts=new Set();
 for(const land of ['r3','w9','w10','w11'])for(let slot=0;slot<24;slot++){
  const site=minorSiteDefinition(`minor-${land}-${slot}`);
  if(site.kind!=='koboldCave'||site.occupant!=='troll')continue;
  const first=minorGuardian(visit(site.id)),second=minorGuardian(visit(site.id));
  counts.add(first.groupSize);
  assert.ok(first.groupSize===2||first.groupSize===3,site.id);
  assert.equal(first.memberHp*first.groupSize,first.maxHp);
  assert.equal(first.hp,first.maxHp);
  assert.deepEqual(first,second);
 }
 assert.deepEqual(counts,new Set([2,3]));
});

test('troll cave guardians expose three distinct reusable character variants',()=>{
 let site;
 for(const land of ['r3','w9','w10','w11'])for(let slot=0;slot<24&&!site;slot++){
  const candidate=minorSiteDefinition(`minor-${land}-${slot}`);
  if(candidate.kind==='koboldCave'&&candidate.occupant==='troll')site=candidate;
 }
 const guardian=minorGuardian(visit(site.id));
 assert.deepEqual(guardian.variantAssets,[
  '/assets/cave-troll-eyepatch.webp',
  '/assets/cave-troll-shaggy.webp',
  '/assets/cave-troll-scarred.webp',
 ]);
 assert.equal(new Set(guardian.variantAssets).size,3);
});
