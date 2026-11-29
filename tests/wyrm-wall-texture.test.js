import test from 'node:test';
import assert from 'node:assert/strict';
import {minorSiteDefinition} from '../public/game/minor-sites.js';
import {isWyrmWallTitle,wyrmPanelSamplePosition,usesWyrmObsidianSurfaces} from '../public/game/wyrm-wall-texture.js';

test('every 3D location whose title contains the word wyrm selects the flesh wall',()=>{
 const sites=Array.from({length:24},(_,slot)=>minorSiteDefinition('minor-w4-'+slot)).filter(Boolean);
 const wyrmSites=sites.filter(site=>/\bwyrm\b/i.test(site.name));
 assert.equal(wyrmSites.length,8);
 for(const site of wyrmSites)assert.equal(isWyrmWallTitle(site.name),true,site.name);
 for(const title of ['Goblin-Occupied Dwarven Mine','Giant Bonefield','Wyrmbane Arsenal','Fire Imp Lair'])assert.equal(isWyrmWallTitle(title),false,title);
});

test('only red-walled Wyrm dungeons receive obsidian floors and ceilings',()=>{
 for(const title of ['Coaljaw Wyrm Hole','Cindercoil Wyrm Nest','Black Clinker Wyrm Hole'])assert.equal(usesWyrmObsidianSurfaces(title),true,title);
 for(const title of ['Fire Imp Lair','Mount Firedrake','Goblin-Occupied Dwarven Mine','Wyrmbane Arsenal'])assert.equal(usesWyrmObsidianSurfaces(title),false,title);
});

test('the four supplied flesh panels sample inside their own gutters',()=>{
 for(let panel=0;panel<4;panel++){
  const left=wyrmPanelSamplePosition(panel,0,1920),right=wyrmPanelSamplePosition(panel,.999,1920);
  assert.ok(left>panel*480);
  assert.ok(right<(panel+1)*480);
 }
});
