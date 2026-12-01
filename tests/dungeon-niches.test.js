import test from 'node:test';
import assert from 'node:assert/strict';
import {dungeonNicheInk,wallDetail} from '../public/game/wall-details.js';

test('ordinary dungeon walls contain distinct recessed statue, helmet and jug niches',()=>{
 for(const kind of [0,1,2]){
  assert.equal(dungeonNicheInk(kind,.5,.3,0),'#1a201d');
  assert.ok(dungeonNicheInk(kind,.5,.6,0));
  assert.equal(wallDetail(kind,.5,.6,0,0),dungeonNicheInk(kind,.5,.6,0));
 }
 assert.notEqual(dungeonNicheInk(0,.5,.6),dungeonNicheInk(1,.5,.6));
 assert.notEqual(dungeonNicheInk(1,.5,.6),dungeonNicheInk(2,.5,.6));
 assert.equal(dungeonNicheInk(4,.5,.6),null);
});
