import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,access} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

test('offline cache contains every runtime module and its declared assets exist',async()=>{
 const root=new URL('../public/',import.meta.url),source=await readFile(new URL('sw.js',root),'utf8');
 const files=runInNewContext(source+';[...FILES,...EXTRA_FILES,...NEW_FILES]',{self:{addEventListener(){}}});
 assert.equal(new Set(files).size,files.length,'Duplicate URLs prevent cache.addAll installation');
 for(const file of files)await access(new URL('.'+(file==='/'?'/index.html':file),root));
 for(const file of await readdir(new URL('game/',root)))if(file.endsWith('.js'))assert.ok(files.includes('/game/'+file),'Missing offline module: '+file);
 assert.ok(files.includes('/game/studio-splash.js'));
 for(const file of ['/game/perspective-texture.js','/game/cemetery-textures.js','/game/town-names.js','/game/wyrm-wall-texture.js','/assets/cemetery-floor.png','/assets/cemetery-walls-four.png','/assets/dwarven-banners.png','/assets/wyrm-flesh-walls.png','/assets/brunhildt.png','/assets/giant-guard.png','/assets/palace-granite-keep.png','/assets/town-ground-granite-keep-v2.png'])assert.ok(files.includes(file),'Missing new themed asset from offline cache: '+file);
});

test('Pelagos estate delivery advances the offline cache generation',async()=>{const source=await readFile(new URL('../public/sw.js',import.meta.url),'utf8');assert.match(source,/embers-v(?:20[4-9]|2[1-9]\d|[3-9]\d{2,})/);assert.match(source,/\/game\/pelagos-estates\.js/);assert.match(source,/\/game\/pelagos-estate-render\.js/);});

test('authored High Elf estate rooms are available offline',async()=>{
 const source=await readFile(new URL('../public/sw.js',import.meta.url),'utf8'),files=runInNewContext(source+';[...FILES,...EXTRA_FILES,...NEW_FILES]',{self:{addEventListener(){}}});
 assert.match(source,/const CACHE='embers-v303'/);
 assert.match(source,/\/assets\/twinklestar-material-atlas\.png/);
 for(const name of ['grand-stair-hall','conservatory','sculpture-atrium','portrait-gallery','library-study','ruined-ballroom','carved-corridor','service-vault'])assert.ok(files.includes('/assets/estate-'+name+'.webp'),name);
 for(const file of ['/assets/estate-corridor-turn.webp','/assets/estate-room-threshold.webp','/assets/estate-hall-side-wall.webp','/assets/estate-hall-rear-wall.webp','/assets/estate-wall-material.webp','/assets/coffin-variants-open.webp','/assets/coffin-variants-closed.webp','/assets/sfx-chest-explosion.mp3'])assert.ok(files.includes(file),file);
});
