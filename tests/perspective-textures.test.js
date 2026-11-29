import test from 'node:test';
import assert from 'node:assert/strict';
import * as projection from '../public/game/perspective-texture.js';
import {dwarvenPanelSamplePosition,DWARVEN_RAY_STEP} from '../public/game/dwarven-textures.js';
import {cemeteryPanelSamplePosition} from '../public/game/cemetery-textures.js';

test('cemetery floor keeps its composite legible and anchored to world position',()=>{
 const dungeon={x:4.37,y:7.21,dir:1};
 const cemetery=projection.surfaceRow(dungeon,1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.ok(cemetery.tileWidth>=1600*.75,'cemetery composite spans most of the near floor');
 const moved=projection.surfaceRow({...dungeon,y:8.6},1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.notEqual(moved.offset,cemetery.offset,'moving in the world changes the texture origin');
 const turned=projection.surfaceRow({...dungeon,dir:2},1600,1000,900,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1});
 assert.notDeepEqual([turned.offset,turned.sourceY],[cemetery.offset,cemetery.sourceY]);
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

test('full floor panels advance monotonically instead of wrapping at the horizon',()=>{
 const dungeon={x:4.37,y:7.21,dir:1};
 const rows=[];
 for(let y=500;y<=996;y+=4)rows.push(projection.perspectivePanelRow?.(dungeon,1600,1000,y));
 assert.ok(rows.every(Boolean));
 for(let i=1;i<rows.length;i++)assert.ok(rows[i].sourceY>=rows[i-1].sourceY,'panel rows must not cycle through the source image');
 assert.ok(rows.at(-1).width>1500,'the near floor spans the viewport');
 assert.ok(rows[0].width<rows.at(-1).width*.2,'the far floor converges toward the horizon');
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
