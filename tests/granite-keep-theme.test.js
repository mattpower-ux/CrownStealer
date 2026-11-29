import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,act} from '../public/game/engine.js';
import {TOWNS} from '../public/game/content.js';
import {townPlaces} from '../public/game/town.js';
import {casinoName,dealerName,innName,palaceName} from '../public/game/town-names.js';

test('Granite Keep uses its giant establishments and corrected building lots',()=>{
 const places=Object.fromEntries(townPlaces({location:'granite-keep'}).map(place=>[place.id,place]));
 assert.equal(places.inn.name,"Allfather's Inn");
 assert.equal(places.casino.name,"Jack's Folly");
 assert.equal(places.court.name,"Chieftain's Palace");
 assert.deepEqual([places.casino.bx,places.casino.by],[1,4]);
 assert.deepEqual([places.court.bx,places.court.by],[9,4]);
 assert.deepEqual([places.quests.bx,places.quests.by],[1,7]);
 assert.deepEqual([places.fortune.bx,places.fortune.by],[9,7]);
 assert.equal(casinoName('granite-keep'),"Jack's Folly");
 assert.equal(dealerName('granite-keep'),'Brunhildt');
 assert.equal(palaceName('granite-keep'),"Chieftain's Palace");
});

test('every working town has a distinct inn name',()=>{
 const names=TOWNS.map(town=>innName(town.id));
 assert.equal(new Set(names).size,names.length);
});

test('Granite Keep palace guards are giant, doubled, and attack every other round',()=>{
 const challenge=location=>{let state=createGame('Guard test');state.mode='town';state.location=location;state.hp=state.maxHp=100000;return act(state,{type:'challenge'});};
 const normal=challenge('mothbridge'),giant=challenge('granite-keep');
 assert.equal(giant.enemy.maxHp,normal.enemy.maxHp*2);
 assert.equal(giant.enemy.attack,normal.enemy.attack*2);
 assert.equal(giant.enemy.giantGuard,true);
 giant.enemy.hp=999999;giant.enemy.maxHp=999999;giant.enemy.attack=20;giant.attack=1;giant.rng=1234;
 const afterFirst=act(giant,{type:'attack'}),hpAfterFirst=afterFirst.hp;
 const afterSecond=act(afterFirst,{type:'attack'});
 assert.ok(hpAfterFirst<100000,'giant attacks on its first combat round');
 assert.equal(afterSecond.hp,hpAfterFirst,'giant spends its second combat round recovering');
 assert.match(afterSecond.log.at(-1),/recovers|braces|slow/i);
});
