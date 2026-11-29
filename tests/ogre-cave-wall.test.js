import test from 'node:test';
import assert from 'node:assert/strict';
import {ogreHandprintInk,wallDetail} from '../public/game/wall-details.js';

test('Titanius ogre wall mark is a four-fingered bloody handprint',()=>{
 const kind=6;
 assert.ok(ogreHandprintInk(.48,.48,kind));
 for(const [x,y] of [[-.085,-.185],[-.028,-.225],[.032,-.215],[.09,-.165]]){
  assert.ok(ogreHandprintInk(.48+x,.47+y,kind),`finger at ${x},${y}`);
 }
 assert.ok(ogreHandprintInk(.48+.045,.47+.23,kind),'blood drip');
 assert.equal(ogreHandprintInk(.48,.48,7),null,'some stones stay unmarked');
 assert.ok(wallDetail(7,.5,.34,0,6),'the ordinary clock motif remains available outside the ogre cave');
});
