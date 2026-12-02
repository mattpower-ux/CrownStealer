import test from 'node:test';
import assert from 'node:assert/strict';
import {cemeteryMonsterArt,cemeterySkeletonProfile} from '../public/game/dungeon-populations.js';
import {DEPTH_SPECIES} from '../public/game/dungeon-populations.js';
import {createGame} from '../public/game/engine.js';
import {minorResidents,startMinorResident} from '../public/game/minor-residents.js';

test('grave ghouls use the flesh-and-bone ghoul portrait in both cemetery encounter paths',()=>{
 const depth=DEPTH_SPECIES.find(species=>species.id==='depth-0-grave-ghoul');
 assert.deepEqual(depth.art,{sheet:'monsters-hearth',index:9});
 const s=createGame();s.mode='dungeon';s.dungeon={site:'minor-site',minorId:'minor-r0-2',floor:0,x:1,y:1,dir:0};
 const ghoul=minorResidents(s).find(resident=>resident.name==='Grave Ghoul');
 Object.assign(s.dungeon,{x:ghoul.x,y:ghoul.y});
 assert.equal(startMinorResident(s,'move',()=>{}),true);
 assert.deepEqual(s.enemy.art,{sheet:'monsters-hearth',index:9});
});

test('cemetery skeletons and grave ghouls select distinct grounded encounter art',()=>{
 assert.equal(cemeteryMonsterArt({speciesId:'depth-0-skeleton-warrior'}),'skeleton');
 assert.equal(cemeteryMonsterArt({speciesId:'depth-6-grave-ghoul'}),'ghoul');
 assert.notEqual(cemeteryMonsterArt({speciesId:'depth-1-skeleton-warrior'}),cemeteryMonsterArt({speciesId:'depth-1-grave-ghoul'}));
 assert.deepEqual(DEPTH_SPECIES.find(species=>species.id==='depth-0-skeleton-warrior').art,{sheet:'monsters-depth',index:5});
 const s=createGame();s.mode='dungeon';s.dungeon={site:'minor-site',minorId:'minor-r0-2',floor:0,x:1,y:1,dir:0};
 const skeleton=minorResidents(s).find(resident=>resident.name==='Cemetery Skeleton');
 Object.assign(s.dungeon,{x:skeleton.x,y:skeleton.y});
 assert.equal(startMinorResident(s,'move',()=>{}),true);
 assert.deepEqual(s.enemy.art,{sheet:'monsters-depth',index:5});
});

test('spectral cemetery species retain their own spectral artwork',()=>{
 assert.equal(cemeteryMonsterArt({speciesId:'depth-0-crypt-ghost'}),null);
 assert.equal(cemeteryMonsterArt({speciesId:'depth-0-elder-lich'}),null);
});

test('cemetery skeleton combat art uses a human warrior silhouette instead of a round-head placeholder',()=>{
 const profile=cemeterySkeletonProfile(200,300);
 assert.ok(profile.skull.width<profile.shoulders.width*.7);
 assert.ok(profile.height>profile.skull.height*3);
 assert.ok(profile.legs.length===2);
 assert.ok(profile.ribs>=5);
});
