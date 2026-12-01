import test from 'node:test';
import assert from 'node:assert/strict';
import {isTrollCave,trollRockPixel,trollPanelSamplePosition,trollFloorVariant,TROLL_CAMP_ASSETS,TROLL_WALL_ATLAS,TROLL_FLOOR_TEXTURES,TROLL_FLOOR_TEXTURE_OPTIONS} from '../public/game/troll-cave-render.js';
import {isKoboldBurrow} from '../public/game/burrow-render.js';
import {readFile,stat} from 'node:fs/promises';

test('only regional troll caves receive the high-vault camp scene',()=>{
 assert.equal(isTrollCave({site:'minor-site',minorId:'minor-r3-3'}),true);
 assert.equal(isKoboldBurrow({site:'minor-site',minorId:'minor-r3-3'}),false);
 assert.equal(isTrollCave({site:'minor-site',minorId:'minor-r0-0'}),false);
 assert.equal(isTrollCave({index:7,floor:0}),false);
});
test('rough troll rock varies across a wall without bitmap weight',()=>{
 const samples=new Set(Array.from({length:20},(_,i)=>trollRockPixel(i/20,(i*7%19)/19,.8,4)));
 assert.ok(samples.size>8);
});
test('troll walls use four alternate atlas panels without sampling divider seams',async()=>{
 assert.equal(TROLL_WALL_ATLAS,'/assets/troll-walls-four.png');
 const points=Array.from({length:4},(_,face)=>trollPanelSamplePosition(face,.5,.5,2048,1152));
 assert.equal(new Set(points.map(point=>point.x+':'+point.y)).size,4);
 for(const face of [0,1,2,3])for(const u of [0,.5,1])for(const v of [0,.5,1]){
  const point=trollPanelSamplePosition(face,u,v,2048,1152);
  assert.ok(Math.abs(point.x-1024)>10,`face ${face} x ${point.x}`);
  assert.ok(Math.abs(point.y-576)>10,`face ${face} y ${point.y}`);
  assert.ok(point.x>10&&point.x<2038&&point.y>10&&point.y<1142);
 }
 for(const oblique of [false,true])for(let face=0;face<4;face++){
  const left=trollPanelSamplePosition(face,0,.5,2048,1152,oblique),right=trollPanelSamplePosition(face,1,.5,2048,1152,oblique);
  assert.ok(right.x-left.x>=540&&right.x-left.x<=575,`face ${face} must center-crop its wide panel to square wall proportions`);
 }
 assert.equal(new Set(Array.from({length:4},(_,face)=>{const p=trollPanelSamplePosition(face,.5,.5,2048,1152,true);return p.x+':'+p.y;})).size,4,'oblique walls still alternate all four source panels');
 const file=await stat(new URL('../public'+TROLL_WALL_ATLAS,import.meta.url));
 assert.ok(file.size>500_000);
});
test('troll habitats choose one of two anchored bone-field floor textures',async()=>{
 assert.deepEqual(TROLL_FLOOR_TEXTURES,['/assets/troll-bone-floor-dark.png','/assets/troll-bone-floor-pale.png']);
 assert.equal(trollFloorVariant({minorId:'minor-r3-3'}),trollFloorVariant({minorId:'minor-r3-3',x:12,y:9,dir:2}));
 assert.notEqual(trollFloorVariant({minorId:'minor-r3-3'}),trollFloorVariant({minorId:'minor-r3-6'}));
 assert.equal(TROLL_FLOOR_TEXTURE_OPTIONS.worldLocked,true);
 assert.ok(TROLL_FLOOR_TEXTURE_OPTIONS.worldPeriod>2&&TROLL_FLOOR_TEXTURE_OPTIONS.worldPeriod<3);
 assert.equal(TROLL_FLOOR_TEXTURE_OPTIONS.rowStep,1,'bone detail renders at full vertical resolution');
 for(const path of TROLL_FLOOR_TEXTURES){const file=await stat(new URL('../public'+path,import.meta.url));assert.ok(file.size>500_000);}
});
test('raycast gives troll wall panels priority over legacy burrow roots',async()=>{
 const source=await readFile(new URL('../public/game/render.js',import.meta.url),'utf8');
 assert.match(source,/else if\(troll\)\{color=trollRockPixel\(tex,v,light,cryptFace,vertical\);\}else if\(burrow\)/);
});
test('troll camp uses four separate optimized realistic prop assets',async()=>{
 assert.deepEqual(Object.keys(TROLL_CAMP_ASSETS).sort(),['bonesBoar','bonesHorned','fire','hammer']);
 for(const path of Object.values(TROLL_CAMP_ASSETS)){
  assert.match(path,/^\/assets\/troll-.+\.webp$/);
  const file=await stat(new URL('../public'+path,import.meta.url));
  assert.ok(file.size>20_000&&file.size<180_000,`${path}: ${file.size}`);
 }
});
