import test from 'node:test';
import assert from 'node:assert/strict';
import {dwarvenWallInk,dwarvenHallSections,isCopperWastes} from '../public/game/copper-wastes.js';

test('dwarven carved walls are keyed to map faces rather than the camera',()=>{
 assert.equal(isCopperWastes({dungeon:{expedition:'wild-3-cave-1'}}),true);
 const samples=[];
 for(let x=1;x<8;x++)samples.push(Array.from({length:20},(_,i)=>dwarvenWallInk(x,4,0,.3+i*.02,.5)).join('|'));
 assert.ok(new Set(samples).size>2,'different wall tiles have different nooks and carvings');
 assert.equal(dwarvenWallInk(3,4,0,.05,.5),dwarvenWallInk(3,4,0,.05,.5));
});
test('vault sections keep their map coordinates as the player walks and turns',()=>{
 const map=Array.from({length:12},()=>Array(12).fill(0));
 const first=dwarvenHallSections({x:3,y:5,dir:1},map),step=dwarvenHallSections({x:4,y:5,dir:1},map);
 assert.deepEqual(first.find(section=>section.x===6),{x:6,y:5,depth:3,arch:false});
 assert.deepEqual(step.find(section=>section.x===6),{x:6,y:5,depth:2,arch:false});
 assert.ok(dwarvenHallSections({x:3,y:5,dir:0},map).every(section=>section.x===3));
});
