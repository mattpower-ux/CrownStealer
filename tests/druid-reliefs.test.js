import test from 'node:test';
import assert from 'node:assert/strict';
import {caveProfile} from '../public/game/cave-profiles.js';
import {DRUID_SITE} from '../public/game/druid-grove.js';
import {DRUID_RELIEF_ASSET,druidReliefIndex,isDruidReliefDungeon} from '../public/game/druid-reliefs.js';

test('carved reliefs are scoped to druid groves and root walled potion caverns',()=>{
 assert.equal(isDruidReliefDungeon({site:DRUID_SITE},null),true);
 for(const id of ['wild-1-cave-0','wild-9-cave-0'])assert.equal(isDruidReliefDungeon({expedition:id},caveProfile(id)),true,id);
 for(const id of ['wild-5-cave-0','wild-5-cave-1','wild-9-cave-1'])assert.equal(isDruidReliefDungeon({expedition:id},caveProfile(id)),false,id);
 assert.equal(isDruidReliefDungeon({site:'royal-dungeon'},null),false);
 assert.equal(DRUID_RELIEF_ASSET,'/assets/druid-carved-reliefs.webp');
});

test('relief selection stays fixed to a wall cell and cycles through all six carvings',()=>{
 assert.equal(druidReliefIndex(3,5,1,true),druidReliefIndex(3,5,1,true));
 assert.deepEqual(new Set(Array.from({length:6},(_,x)=>druidReliefIndex(x,5,1,false))).size,6);
 assert.notEqual(druidReliefIndex(3,5,1,false),druidReliefIndex(3,5,1,true));
});
