import test from 'node:test';import assert from 'node:assert/strict';
import {PREVIEW_KEYS,previewCharacter,previewJump,previewEncounter,previewDestinations,previewMonsters,previewView} from '../public/game/developer-preview.js';
import {act,loadGame,saveGame,dungeonNavigation} from '../public/game/engine.js';
import {slotKeys} from '../public/game/save-slots.js';
import {caveStoryAt} from '../public/game/cave-stories.js';
test('every preview destination and floor saves and reloads',()=>{for(const d of previewDestinations)for(let f=1;f<=(d.floors||1);f++){const s=loadGame(saveGame(previewJump(previewCharacter(),d.id,f)));assert.equal(s.region,d.region);if(s.dungeon){assert.equal(s.dungeon.floor,f-1);assert.ok(dungeonNavigation(s.dungeon).forward);}}});
test('every preview monster can be staged and saved in a dungeon',()=>{for(const m of previewMonsters){const s=loadGame(saveGame(previewEncounter(previewJump(previewCharacter(),'elf',4),m.id)));assert.equal(s.returnMode,'dungeon');assert.equal(s.enemy.speciesId,m.id);}});
test('preview protection is explicit and never stored in saved state',()=>{let s=previewEncounter(previewCharacter(),'royal-pursuer');s.previewRules={invulnerable:true};const normal=act(s,{type:'guard'});assert.ok(normal.hp<s.hp);const protectedState=act(s,{type:'guard'},[],{invulnerable:true});assert.equal(protectedState.hp,s.hp);assert.equal(protectedState.previewRules,undefined);for(const id of [1,2,3])assert.notEqual(PREVIEW_KEYS.save,slotKeys(id).save);});
test('random encounters can be suppressed in preview',()=>{let s=previewJump(previewCharacter(),'dungeon:0',1);for(let i=0;i<150;i++){const next=act(s,{type:i%2?'back':'forward'},[],{noRandom:true});assert.equal(next.mode,'dungeon');s=next;}});

test('Beaver Household preview opens at the unresolved lodge interaction with food',()=>{
 const s=loadGame(saveGame(previewJump(previewCharacter(),'story:beaver-household')));
 assert.equal(s.mode,'dungeon');assert.equal(s.dungeon.site,'minor-site');assert.equal(s.dungeon.minorId,'minor-w1-4');
 assert.deepEqual([s.dungeon.x,s.dungeon.y],[13,12]);assert.ok(s.meals>=1);assert.equal(caveStoryAt(s)?.id,'beaver-household');
 assert.match(previewView(previewCharacter(),{}),/data-destination="story:beaver-household"/);
 const stale=previewCharacter();stale.log=Array(60).fill('Old preview entry');
 assert.doesNotThrow(()=>loadGame(saveGame(previewJump(stale,'story:beaver-household'))));
});

test('Royal Dungeon preview stages the Bellwether ladder rather than the story prison',()=>{
 const s=loadGame(saveGame(previewJump(previewCharacter(),'royal-dungeon')));assert.equal(s.mode,'town');assert.equal(s.location,'bellwether');assert.ok(s.castle);assert.equal(s.dungeon,null);
 const entered=loadGame(saveGame(act(s,{type:'enterRoyalDungeon'})));assert.equal(entered.dungeon.site,'royal-dungeon');assert.equal(entered.dungeon.royal,undefined);
 const legacy=previewJump(s,'cell');assert.equal(legacy.castle,undefined);assert.equal(legacy.dungeon.royal,'cell');assert.match(previewDestinations.find(d=>d.id==='cell').name,/Story prison/);
});

test('every bottom special-area shortcut resets stale preview state before jumping',()=>{
 const stale=previewCharacter();stale.hp=1;stale.mode='battle';stale.enemy={name:'Stale enemy'};stale.log=Array(60).fill('Old preview entry');
 for(const id of ['ship','story:beaver-household','royal-dungeon','cell','sewer']){
  const s=loadGame(saveGame(previewJump(stale,id)));assert.equal(s.hp,234);assert.equal(s.enemy,null);assert.ok(s.log.length<60);
 }
});
