import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const require=createRequire('C:/Users/mattp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:800}}),errors=[],sounds=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('request',request=>{if(request.url().endsWith('sfx-chest-explosion.mp3'))sounds.push(request.url());});
 await page.route('http://review.test/**',async route=>{let path=new URL(route.request().url()).pathname;if(path==='/')path='/index.html';try{await route.fulfill({body:await readFile('public'+path),contentType:path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.html')?'text/html':path.endsWith('.mp3')?'audio/mpeg':'image/webp'});}catch{await route.fulfill({status:404,body:''});}});
 await page.goto('http://review.test/');
 await page.evaluate(async()=>{
  const {act,createGame,saveGame,dungeonMap}=await import('/game/engine.js');
  const {dungeonChests}=await import('/game/treasure.js');
  let chosen=null;
  for(let seed=1;seed<1000&&!chosen;seed++){
   let s=createGame('Chest blast reviewer');s.mode='dungeon';s.dungeon={index:0,floor:0,x:1,y:1,dir:2};s.treasureSeed=seed;s.rng=seed;
   const map=dungeonMap(s.dungeon),chest=dungeonChests(s,map).find(box=>box.locked);if(!chest)continue;
   const approach=[[0,-1,2],[1,0,3],[0,1,0],[-1,0,1]].map(([dx,dy,dir])=>({x:chest.x+dx,y:chest.y+dy,dir})).find(p=>map[p.y]?.[p.x]!==1);if(!approach)continue;
   Object.assign(s.dungeon,approach);const pending=act(s,{type:'inspectChest',id:chest.id});
   const result=act(structuredClone(pending),{type:'pickChestLock',id:chest.id});
   if(result.flags['chestDestroyed:'+chest.id])chosen=pending;
  }
  if(!chosen)throw Error('No failed lock pick found');
  localStorage.setItem('crownstealer-save-v1',saveGame(chosen));
 });
 await page.reload();
 if(await page.locator('#continue-game').isVisible())await page.locator('#continue-game').click();
 await page.getByRole('button',{name:'PICK LOCK',exact:true}).click();
 await page.locator('.chest-explosion').waitFor();
 assert.match(await page.locator('.chest-explosion strong').textContent(),/CREAKS/);
 assert.equal(await page.locator('.chest-explosion').evaluate(el=>el.classList.contains('is-creaking')),true);
 await page.waitForFunction(()=>document.querySelector('.chest-explosion')?.classList.contains('is-booming'),null,{timeout:5000});
 assert.match(await page.locator('.chest-explosion strong').textContent(),/DAMAGE/);
 assert.notEqual(await page.locator('.chest-explosion-burst').evaluate(el=>getComputedStyle(el).animationName),'none');
 await page.screenshot({path:'artifacts/chest-explosion.png'});
 await page.waitForTimeout(300);
 assert.ok(sounds.length>0,'the supplied boom recording is requested');
 assert.deepEqual(errors,[]);
 console.log('Failed lock pick explodes with animation and boom sound.');
}finally{await browser.close();}
