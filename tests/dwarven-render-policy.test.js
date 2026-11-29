import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('dwarven mines use the approved anchored paving and vault instead of the rejected gray surface panels',async()=>{
 const source=await readFile(new URL('../public/game/render.js',import.meta.url),'utf8');
 assert.match(source,/dwarvenHallSections/);
 assert.match(source,/drawDwarvenPaving/);
 assert.match(source,/drawDwarvenVault/);
 assert.doesNotMatch(source,/drawDwarvenSurfaces/);
});
