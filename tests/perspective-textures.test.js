import test from 'node:test';
import assert from 'node:assert/strict';
import * as projection from '../public/game/perspective-texture.js';
import {dwarvenPanelSamplePosition,dwarvenBannerPlacement,dwarvenWallTreatment,DWARVEN_RAY_STEP} from '../public/game/dwarven-textures.js';
import {cemeteryPanelSamplePosition,cemeteryFallbackWallPixel,CEMETERY_RAY_STEP} from '../public/game/cemetery-textures.js';

test('cemetery floor keeps its composite legible and anchored to world position',()=>{
 const dungeon={x:4.37,y:7.21,dir:1};
 const cemetery=projection.surfaceRow(dungeon,1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.ok(cemetery.tileWidth>=1600*.75,'cemetery composite spans most of the near floor');
 const moved=projection.surfaceRow({...dungeon,y:8.6},1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.notEqual(moved.offset,cemetery.offset,'moving in the world changes the texture origin');
 const turned=projection.surfaceRow({...dungeon,dir:2},1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.notDeepEqual([turned.offset,turned.sourceY],[cemetery.offset,cemetery.sourceY]);
});

test('world-locked shrine surfaces sample the same dungeon point after a ninety-degree turn',()=>{
 const options={tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,worldLocked:true};
 const east=projection.surfaceRow({x:4.025,y:7.25,dir:1},1000,1000,900,'floor',options);
 const south=projection.surfaceRow({x:4.75,y:6.525,dir:2},1000,1000,900,'floor',options);
 for(const row of [east,south]){
  assert.ok(Math.abs(row.centerU-.5)<1e-9,`expected fixed world U, got ${row.centerU}`);
  assert.ok(Math.abs(row.centerV-.75)<1e-9,`expected fixed world V, got ${row.centerV}`);
 }
});

test('world-locked surfaces advance through a texture instead of repeating every dungeon step',()=>{
 const options={tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,worldLocked:true,worldPeriod:2.75};
 const before=projection.surfaceRow({x:4,y:7,dir:0},1200,900,820,'floor',options);
 const after=projection.surfaceRow({x:4,y:6,dir:0},1200,900,820,'floor',options);
 assert.notEqual(after.sourceY,before.sourceY,'one forward step must visibly move across the anchored material');
 assert.notDeepEqual([after.centerU,after.centerV],[before.centerU,before.centerV]);
});

test('floor and ceiling sampling converges with distance and stays fixed in world space',()=>{
 const options={perspectiveScale:1.45,worldLocked:true,worldPeriod:2.75};
 const center=projection.surfaceWorldPoint({x:4,y:7,dir:0},1000,1000,500,900,options);
 const nearLeft=projection.surfaceWorldPoint({x:4,y:7,dir:0},1000,1000,0,900,options);
 const farLeft=projection.surfaceWorldPoint({x:4,y:7,dir:0},1000,1000,0,550,options);
 assert.equal(center.x,4.5);
 assert.ok(nearLeft.x>farLeft.x,'the visible world width grows with distance');
 assert.ok(farLeft.distance>nearLeft.distance);
 const rotated=projection.surfaceWorldPoint({x:4,y:7,dir:1},1000,1000,500,900,options);
 assert.equal(rotated.x,4.5+center.distance);
 assert.equal(rotated.y,7.5);
 const ceiling=projection.surfaceWorldPoint({x:4,y:7,dir:0},1000,1000,500,100,options);
 assert.deepEqual(ceiling,center,'matching ceiling and floor rows map to the same horizontal world point');
});

test('legacy texture settings remain unchanged while Bonefield is fixed first',()=>{
 const row=projection.surfaceRow({x:4,y:7,dir:1},1600,1000,999,'floor',8);
 assert.ok(row.tileWidth<=1600*.12);
});

test('distant perspective rows sample a broad source band to suppress moire',()=>{
 const band=projection.textureSampleBand?.(.22,.46,1000);
 assert.ok(band&&band.height>=200,'a large source-space jump must be averaged, not sampled from two pixels');
 const fine=projection.textureSampleBand?.(.22,.225,1000);
 assert.ok(fine&&fine.height>=4&&fine.height<band.height);
});

test('high-detail surfaces can render every destination row instead of doubling pixels',()=>{
 const draws=[],context={save(){},beginPath(){},rect(){},clip(){},restore(){},drawImage(...args){draws.push(args);}};
 const image={naturalWidth:128,naturalHeight:128,width:128,height:128};
 projection.drawPerspectiveTexture(context,image,100,20,{x:2,y:3,dir:0},'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1,rowStep:1});
 assert.equal(new Set(draws.map(args=>args[6])).size,10,'the ten floor scanlines are sampled independently');
 assert.deepEqual(new Set(draws.map(args=>args[8])),new Set([1]),'each sampled row occupies one pixel vertically');
});

test('raycast corners choose the nearest grid boundary instead of making stretched sliver faces',()=>{
 assert.equal(projection.rayWallIsVertical(.002,.41),true);
 assert.equal(projection.rayWallIsVertical(.41,.002),false);
 assert.equal(projection.rayWallIsVertical(.015,.002),false,'a corner closer to the horizontal boundary is not misread by a fixed x threshold');
 assert.equal(projection.rayWallIsVertical(.002,.015),true);
});

test('cemetery wall sampling stays clear of both atlas dividers',()=>{
 const width=1920,height=1072;
 for(let section=0;section<4;section++){
  const first=cemeteryPanelSamplePosition(section,0,0,width,height);
  const last=cemeteryPanelSamplePosition(section,.999,.999,width,height);
  const left=(section%2)*width/2,top=Math.floor(section/2)*height/2;
  assert.ok(first.x>=left+10);
  assert.ok(first.y>=top+10);
  assert.ok(last.x<(left+width/2)-10);
  assert.ok(last.y<(top+height/2)-10);
 }
 assert.equal(CEMETERY_RAY_STEP,1,'near cemetery walls render at full horizontal resolution');
});

test('cemetery walls use dark stone while their image is loading',()=>{
 for(const kind of [0,1,2,3])for(const u of [.1,.5,.9])for(const v of [.1,.5,.9]){
  const pixel=cemeteryFallbackWallPixel(kind,u,v,.8),red=pixel&255,green=(pixel>>>8)&255,blue=(pixel>>>16)&255;
  assert.ok(red<100&&green<100&&blue<100,'loading surface must never resemble white marble');
  assert.ok(green>=red&&green>=blue);
 }
});

test('dwarven wall sampling stays out of atlas divider gutters',()=>{
 const width=3000;
 for(let section=0;section<3;section++){
  const first=dwarvenPanelSamplePosition(section,0,width);
  const last=dwarvenPanelSamplePosition(section,.999,width);
  assert.ok(first>section*1000);
  assert.ok(last<(section+1)*1000-1);
 }
 assert.equal(DWARVEN_RAY_STEP,1);
});

test('dwarven banners are intermittent, varied, stable, and avoid occupied wall faces',()=>{
 const placements=Array.from({length:23},(_,detail)=>dwarvenBannerPlacement(detail)).filter(value=>value!==null);
 assert.ok(placements.length>=3&&placements.length<=5,'banners appear intermittently rather than covering every wall');
 assert.deepEqual(new Set(placements),new Set([0,1,2,3]));
 assert.equal(dwarvenBannerPlacement(12),dwarvenBannerPlacement(12),'selection is stable for a wall face');
 for(const blocked of [{mounted:true},{torch:true},{barred:true}])assert.equal(dwarvenBannerPlacement(12,blocked),null);
});

test('a new dwarven banner replaces legacy plaques, carvings and cobwebs on its wall face',()=>{
 const banner=dwarvenWallTreatment(12);
 assert.equal(banner.banner,2);
 assert.equal(banner.legacyInk,false);
 assert.deepEqual(dwarvenWallTreatment(12,{mounted:true}),{banner:null,legacyInk:true});
 assert.deepEqual(dwarvenWallTreatment(5),{banner:null,legacyInk:true});
});
