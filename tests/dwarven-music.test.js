import test from 'node:test';
import assert from 'node:assert/strict';
import {musicScene} from '../public/game/location-music.js';
import {recordedMusic} from '../public/game/audio.js';

test('dwarven underground areas play Dwarven Lament',()=>{
 for(const dungeon of [
  {site:'minor-site',minorId:'minor-w3-2',index:2},
  {expedition:'wild-3-cave-0',index:2},
 ])assert.equal(recordedMusic(musicScene({mode:'dungeon',region:1,dungeon})),'/assets/dwarven-lament.mp3');
});

test('shrines, cemeteries, battles and other mines keep their own music',()=>{
 for(const minorId of ['minor-w3-0','minor-w3-1'])assert.notEqual(musicScene({mode:'dungeon',region:1,dungeon:{site:'minor-site',minorId,index:2}}),'dungeon:dwarven');
 assert.equal(musicScene({mode:'battle',region:1,dungeon:{site:'minor-site',minorId:'minor-w3-2'}}),'battle');
 assert.notEqual(musicScene({mode:'dungeon',region:1,dungeon:{site:'minor-site',minorId:'minor-w4-0',index:2}}),'dungeon:dwarven');
});
