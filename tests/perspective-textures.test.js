import test from 'node:test';
import assert from 'node:assert/strict';
import {surfaceRow} from '../public/game/perspective-texture.js';
import {dwarvenPanelSamplePosition,DWARVEN_RAY_STEP} from '../public/game/dwarven-textures.js';
import {cemeteryPanelSamplePosition} from '../public/game/cemetery-textures.js';

test('perspective floor rows use small repeated tiles anchored to world position',()=>{
 const dungeon={x:4.37,y:7.21,dir:1};
 const near=surfaceRow(dungeon,1600,1000,900,'floor',10);
 assert.ok(near.tileWidth<=1600*.12,'near floor tile stays at paving-stone scale');
 const moved=surfaceRow({...dungeon,y:8.6},1600,1000,900,'floor',5);
 assert.notEqual(moved.offset,near.offset,'moving in the world changes the texture origin');
 const turned=surfaceRow({...dungeon,dir:2},1600,1000,900,'floor',5);
 assert.notDeepEqual([turned.offset,turned.sourceY],[near.offset,near.sourceY]);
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
