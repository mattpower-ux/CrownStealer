import test from 'node:test';import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {ESTATE_ROOM_ASSETS,drawEstateAtmosphere,estateRenderProfile,estateRoomArchetype,estateScenePlan,estateWallPixel} from '../public/game/pelagos-estate-render.js';
import * as estateRender from '../public/game/pelagos-estate-render.js';
import {isCemeteryDungeon,isOpenAirCemetery} from '../public/game/cemetery-render.js';
import {cemeteryTorches} from '../public/game/cemetery-light.js';
import {beginCemeteryHaunting} from '../public/game/cemetery-haunting.js';
import {estateDungeonMap,estateLayout,estateSpaceAt} from '../public/game/pelagos-estates.js';

test('estate materials are pale alabaster above ground and damp stone in cellars',()=>{const ground={site:'minor-site',minorId:'minor-r1-10',floor:0},cellar={...ground,floor:4};const a=estateWallPixel(1,.3,.4,1,'ground'),b=estateWallPixel(1,.3,.4,1,'cellar');assert.ok((a&255)>(b&255));const hall=estateRenderProfile(ground).features,below=estateRenderProfile(cellar).features;for(const feature of ['rib-vaulted ceilings','broken stained glass','vine-covered pillars','marble debris'])assert.ok(hall.includes(feature));for(const feature of ['wine racks','casks','damp alabaster','fallen masonry'])assert.ok(below.includes(feature));});
test('ruined estates never inherit cemetery darkness, torches, open air, or hauntings',()=>{const d={site:'minor-site',minorId:'minor-r1-10',floor:0,x:6,y:6},map=estateDungeonMap(d),s={mode:'dungeon',dungeon:d,flags:{}};assert.equal(isCemeteryDungeon(d),false);assert.equal(isOpenAirCemetery(d),false);assert.deepEqual(cemeteryTorches(d,map),[]);assert.equal(beginCemeteryHaunting(s,map),null);});

test('above-ground estate views select a varied deterministic architectural room canon',()=>{
 const ids=['minor-r1-1','minor-r1-4','minor-r1-7','minor-r1-10','minor-r1-13','minor-r1-16','minor-r1-19','minor-r1-22'],seen=new Set();
 for(const minorId of ids){const map=estateDungeonMap({site:'minor-site',minorId,floor:0});for(let y=1;y<14;y++)for(let x=1;x<14;x++)if(map[y][x]!==1){const d={site:'minor-site',minorId,floor:0,x,y};const first=estateRoomArchetype(d);assert.equal(estateRoomArchetype({...d}),first);seen.add(first);}}
 for(const archetype of ['grand-stair-hall','conservatory','sculpture-atrium','portrait-gallery','library-study','ruined-ballroom'])assert.ok(seen.has(archetype),archetype);
});

test('estate scene remains the same room while stepping or turning inside it',()=>{
 const ids=['minor-r1-1','minor-r1-4','minor-r1-7','minor-r1-10','minor-r1-13','minor-r1-16','minor-r1-19','minor-r1-22'];
 for(const minorId of ids){const d={site:'minor-site',minorId,floor:0},layout=estateLayout(d);
  for(const space of layout.spaces)for(const {x,y} of space.cells){
   const here=estateScenePlan({...d,x,y,dir:0},1600,900);
   assert.equal(here.spaceId,space.id);
   assert.equal(estateScenePlan({...d,x,y,dir:1},1600,900).spaceId,space.id);
   assert.equal(estateScenePlan({...d,x,y,dir:1},1600,900).facing,1);
   for(const [dx,dy] of [[1,0],[0,1]])if(estateSpaceAt(d,x+dx,y+dy)===space.id)
    assert.equal(estateRoomArchetype({...d,x:x+dx,y:y+dy}),here.archetype,`${minorId}: room changes at ${x+dx},${y+dy}`);
  }
  for(const {x,y,from,to} of layout.thresholds){assert.notEqual(from,to);assert.ok(layout.spaces.some(space=>space.id===estateSpaceAt(d,x,y)));}
 }
});

test('narrow estate passages use the carved corridor scene and cellars stay enclosed',()=>{
 const base={site:'minor-site',minorId:'minor-r1-10',floor:0};
 assert.equal(estateRoomArchetype({...base,x:11,y:9}),'carved-corridor','center of broad lower circulation route');
 assert.notEqual(estateRoomArchetype({...base,x:1,y:1}),'carved-corridor','entrance-hall corner remains a chamber');
 const cellar={site:'minor-site',minorId:'minor-r1-1',floor:1,x:7,y:8};assert.equal(estateRoomArchetype(cellar),'service-vault');assert.equal(estateScenePlan(cellar,1600,900).asset,ESTATE_ROOM_ASSETS['service-vault']);
});

test('cellar atmosphere adds only a tint and never screen-fixed casks over walls',()=>{
 const calls={fills:0,strokes:0},c={save(){},restore(){},fillRect(){calls.fills++;},strokeRect(){calls.strokes++;}};
 drawEstateAtmosphere(c,1600,900,{site:'minor-site',minorId:'minor-r1-1',floor:1},0);
 assert.deepEqual(calls,{fills:1,strokes:0});
});

test('every estate archetype has a project-bound authored backdrop and cover-fit plan',async()=>{
 const expected=['carved-corridor','conservatory','grand-stair-hall','library-study','portrait-gallery','ruined-ballroom','sculpture-atrium','service-vault'];
 assert.deepEqual(Object.keys(ESTATE_ROOM_ASSETS).sort(),expected);
 assert.equal(new Set(Object.values(ESTATE_ROOM_ASSETS)).size,expected.length);
 for(const asset of Object.values(ESTATE_ROOM_ASSETS))await access(new URL('../public'+asset,import.meta.url));
 const plan=estateScenePlan({site:'minor-site',minorId:'minor-r1-4',floor:0,x:5,y:5},1600,900);
 assert.equal(plan.backdropFit,'cover');assert.equal(plan.foregroundOcclusion,false);
});

test('estate scene views resolve to matching corridor, threshold, wall, and cellar artwork',async()=>{
 const views=estateRender.ESTATE_VIEW_ASSETS;
 assert.ok(views,'estate view registry exists');
 for(const role of ['corridor-straight','corridor-turn','room-threshold','corridor-return','hall-side-wall','gallery-side-wall','cellar-aisle','cellar-threshold']){
  assert.ok(views[role]?.src,`${role} has art`);
  await access(new URL('../public'+views[role].src,import.meta.url));
  assert.equal(views[role].floorRole,role.startsWith('cellar-')?'cellar':'ground');
 }
});

test('estate scene uses map-facing walls and corridor openings instead of one backdrop in every direction',()=>{
 const d={site:'minor-site',minorId:'minor-r1-7',floor:0,x:1,y:1};
 assert.equal(estateScenePlan({...d,dir:0},1600,900).viewRole,'hall-side-wall');
 assert.equal(estateScenePlan({...d,dir:2},1600,900).spaceId,'entrance-hall');
 const corridor={...d,x:11,y:9};
 assert.ok(['corridor-straight','corridor-turn','room-threshold'].includes(estateScenePlan({...corridor,dir:1},1600,900).viewRole));
});
test('turning through the Elarion hall changes the visible architecture',()=>{
 const d={site:'minor-site',minorId:'minor-r1-7',floor:0,x:6,y:6};
 const views=[0,1,2,3].map(dir=>estateScenePlan({...d,dir},1600,900));
 assert.equal(new Set(views.map(view=>`${view.asset}:${view.mirror}`)).size,4);
 assert.equal(views[1].viewRole,'hall-side-wall');
 assert.equal(views[3].mirror,true);
});

test('preloading estate art invalidates the render cache when an image loads',async()=>{
 assert.equal(typeof estateRender.preloadEstateFloorArt,'function');
 const {artRevision}=await import('../public/game/art-revision.js');
 const before=artRevision,PreviousImage=globalThis.Image;
 class LoadedImage{complete=true;naturalWidth=1600;naturalHeight=900;set src(value){this.url=value;queueMicrotask(()=>this.onload?.());}}
 globalThis.Image=LoadedImage;
 try{await estateRender.preloadEstateFloorArt({site:'minor-site',minorId:'minor-r1-7',floor:0});}
 finally{globalThis.Image=PreviousImage;}
 const {artRevision:after}=await import('../public/game/art-revision.js');
 assert.ok(after>before);
});
