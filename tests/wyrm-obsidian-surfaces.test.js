import test from 'node:test';
import assert from 'node:assert/strict';
import {wyrmObsidianPixel,wyrmObsidianWorldPoint} from '../public/game/wyrm-wall-texture.js';

function rgb(pixel){return {r:pixel&255,g:(pixel>>>8)&255,b:(pixel>>>16)&255};}

test('Wyrm surface material is charred black with sparse white mineral flecks',()=>{
 const colors=[];
 for(let y=0;y<80;y++)for(let x=0;x<80;x++)colors.push(rgb(wyrmObsidianPixel(x/7,y/7,1)));
 const pale=colors.filter(({r,g,b})=>r>120&&g>120&&b>120);
 const jet=colors.filter(({r,g,b})=>r<9&&g<9&&b<11);
 assert.ok(pale.length>8&&pale.length<180,`white flecks: ${pale.length}`);
 assert.ok(jet.length>300,`jet-black nodules: ${jet.length}`);
 assert.ok(colors.filter(({r,g,b})=>r<35&&g<35&&b<40).length>colors.length*.9);
});

test('Wyrm floor and ceiling coordinates stay anchored to dungeon space',()=>{
 const camera={x:4,y:6,dir:1};
 const point=wyrmObsidianWorldPoint(.7,.65,camera);
 const moved=wyrmObsidianWorldPoint(.7,.65,{...camera,x:5});
 assert.equal(moved.x-point.x,1);
 assert.equal(moved.y-point.y,0);
 const turned=wyrmObsidianWorldPoint(.7,.65,{...camera,dir:2});
 assert.notDeepEqual(turned,point);
});
