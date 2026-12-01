import test from 'node:test';
import assert from 'node:assert/strict';
import {SHRINE_SURFACE_TEXTURE,SHRINE_FLOOR_TEXTURE_OPTIONS,SHRINE_CEILING_TEXTURE_OPTIONS} from '../public/game/shrine-floor-texture.js';

test('ruined shrines use one coherent high-resolution stone material on floor and ceiling',()=>{
 assert.equal(SHRINE_SURFACE_TEXTURE,'/assets/shrine-stone-floor.webp');
 assert.deepEqual(SHRINE_FLOOR_TEXTURE_OPTIONS,{tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,alpha:.94,averageBands:true,worldLocked:true,worldPeriod:2.75});
 assert.deepEqual(SHRINE_CEILING_TEXTURE_OPTIONS,{tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,alpha:.82,averageBands:true,worldLocked:true,worldPeriod:2.75});
});
