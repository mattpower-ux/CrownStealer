import test from 'node:test';
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {coffinVariantFor,COFFIN_ART} from '../public/game/coffin-art.js';

test('coffins keep desert and science fiction designs in their own locations',()=>{
 const cemetery={region:0,dungeon:{site:'minor-site',minorId:'minor-r0-2'}};
 assert.equal(coffinVariantFor(cemetery,{id:'a'}),'wood');
 const desert={region:1,dungeon:{site:'minor-site',minorId:'minor-r1-2'}};
 assert.deepEqual(new Set(['a','b','c','d','e','f'].map(id=>coffinVariantFor(desert,{id}))),new Set(['wood','egyptian']));
 assert.equal(coffinVariantFor({region:0,dungeon:{ship:true}},{id:'a'}),'metal');
 assert.equal(coffinVariantFor({region:0,dungeon:{expedition:'planet-1-cave-0'}},{id:'b'}),'metal');
});
test('open and closed coffin sprite sheets are bundled',async()=>{
 for(const src of Object.values(COFFIN_ART))await access(new URL('../public'+src,import.meta.url));
});
