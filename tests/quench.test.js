import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,act} from '../public/game/engine.js';
import {merchantFor} from '../public/game/merchant-catalog.js';
import {stockForMerchant} from '../public/game/merchant-inventory.js';
import {TREASURE_ITEMS} from '../public/game/treasure.js';
import {advanceClock} from '../public/game/world-clock.js';

test('Quench stocks Flame Druid weapons, heat armor, and a timed heat potion',()=>{
 const merchant=merchantFor('minor-w4-21');
 assert.equal(merchant?.merchant,'flame-druid');
 const s=createGame();s.region=1;s.location='minor-w4-21';s.level=8;
 const stock=stockForMerchant(s,merchant);
 assert.deepEqual(stock.sort(),['quench-flameblade','quench-flamebow','quench-heat-armor','quench-heat-potion'].sort());
 assert.ok(stock.filter(id=>TREASURE_ITEMS[id].kind==='weapon').every(id=>TREASURE_ITEMS[id].flameBane>0));
 assert.equal(TREASURE_ITEMS['quench-heat-armor'].resistance,'fire');
 s.bag.push('quench-heat-potion');
 const used=act(s,{type:'useItem',id:'quench-heat-potion'});
 assert.equal(used.buffs.fireResist,12);
 advanceClock(used,75000);
 assert.equal(used.buffs.fireResist,0);
});
