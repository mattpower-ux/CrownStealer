import test from 'node:test';
import assert from 'node:assert/strict';
import {isSewerDungeon,SEWER_FLOOR_TEXTURE,SEWER_FLOOR_TEXTURE_OPTIONS} from '../public/game/sewer-floor-texture.js';
import {surfaceRow} from '../public/game/perspective-texture.js';

test('every sewer classification receives the supplied world-locked grate floor',()=>{
 assert.equal(isSewerDungeon({royal:'sewer'}),true);
 assert.equal(isSewerDungeon({site:'old-city-sewer'}),true);
 assert.equal(isSewerDungeon({expedition:'wild-2-sewer-cave'}),true);
 assert.equal(isSewerDungeon({site:'haunted-shipyard'}),false);
 assert.equal(SEWER_FLOOR_TEXTURE,'/assets/sewer-floor-grate.png');
 assert.equal(SEWER_FLOOR_TEXTURE_OPTIONS.worldLocked,true);
 assert.ok(SEWER_FLOOR_TEXTURE_OPTIONS.tilesAcross>1);
 assert.ok(SEWER_FLOOR_TEXTURE_OPTIONS.tilesDeep>1);
});

test('sewer grate sampling remains fixed to dungeon coordinates while the player turns',()=>{
 const options=SEWER_FLOOR_TEXTURE_OPTIONS,w=1200,h=800,y=680;
 const east=surfaceRow({x:3.9214285714285713,y:7.25,dir:1},w,h,y,'floor',options);
 const south=surfaceRow({x:4.75,y:6.421428571428572,dir:2},w,h,y,'floor',options);
 assert.ok(Math.abs(south.centerU-east.centerU)<1e-9);
 assert.ok(Math.abs(south.centerV-east.centerV)<1e-9);
});
