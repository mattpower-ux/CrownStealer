import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('dwarven mines retain anchored paving without post and beam overlays',async()=>{
 const source=await readFile(new URL('../public/game/render.js',import.meta.url),'utf8');
 assert.match(source,/dwarvenHallSections/);
 assert.match(source,/drawDwarvenPaving/);
 assert.doesNotMatch(source,/drawDwarvenVault/);
 assert.doesNotMatch(source,/dwarvenWallInk/);
 assert.doesNotMatch(source,/drawDwarvenSurfaces/);
});
