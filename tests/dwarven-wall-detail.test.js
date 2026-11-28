import test from 'node:test';
import assert from 'node:assert/strict';
import {dwarvenWallInk,isCopperWastes} from '../public/game/copper-wastes.js';

test('dwarven carved walls are keyed to map faces rather than the camera',()=>{
 assert.equal(isCopperWastes({dungeon:{expedition:'wild-3-cave-1'}}),true);
 const samples=[];
 for(let x=1;x<8;x++)samples.push(Array.from({length:20},(_,i)=>dwarvenWallInk(x,4,0,.3+i*.02,.5)).join('|'));
 assert.ok(new Set(samples).size>2,'different wall tiles have different nooks and carvings');
 assert.equal(dwarvenWallInk(3,4,0,.05,.5),dwarvenWallInk(3,4,0,.05,.5));
});
