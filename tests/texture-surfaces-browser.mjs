import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';
const require=createRequire('C:/Users/mattp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
console.log('Texture review browser launched.');
const errors=[];
try{
 await mkdir('artifacts',{recursive:true});
 for(const scene of [{name:'broken-altar',minorId:'minor-r0-4',region:0},{name:'troll-habitat',minorId:'minor-r3-3',region:3}]){
  const page=await browser.newPage({viewport:{width:1440,height:900},serviceWorkers:'block'});page.on('pageerror',error=>errors.push(error.message));
  await page.route('http://review.test/**',async route=>{let path=new URL(route.request().url()).pathname;if(path==='/')path='/index.html';try{await route.fulfill({body:await readFile('public'+path),contentType:path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.html')?'text/html':path.endsWith('.png')?'image/png':'image/webp'});}catch{await route.fulfill({status:404,body:''});}});
  console.log('Loading '+scene.name+'.');
  await page.goto('http://review.test/');
  await page.evaluate(async scene=>{const {createGame,saveGame,minorSiteList}=await import('/game/engine.js');const s=createGame('Texture review');s.flags.royalQuest='banished';s.region=scene.region;const door=minorSiteList(s).find(site=>site.id===scene.minorId);s.x=door.x;s.y=door.y;s.mode='dungeon';s.dungeon={site:'minor-site',minorId:scene.minorId,index:scene.region*2,floor:0,x:7,y:8,dir:0,ladderLayout:1};localStorage.setItem('crownstealer-save-v1',saveGame(s));},scene);
  await page.reload();await page.locator('.studio-splash').click({timeout:800}).catch(()=>{});await page.locator('#continue-game').click();
  await page.waitForTimeout(1200);console.log('Game visible: '+await page.locator('#game:visible').count());await page.screenshot({path:`artifacts/${scene.name}-surfaces.png`,fullPage:false});
  if(scene.name==='broken-altar'){
   await page.getByRole('button',{name:'Turn right'}).click();await page.screenshot({path:'artifacts/broken-altar-surfaces-turned.png',fullPage:false});
   const before=await page.locator('#scene').screenshot();
   const forward=page.getByRole('button',{name:'Move forward'});if(await forward.isEnabled()){await forward.click();const after=await page.locator('#scene').screenshot();assert.notDeepEqual(after,before,'the shrine floor and ceiling must move with the dungeon position');await page.screenshot({path:'artifacts/broken-altar-surfaces-moved.png',fullPage:false});}
  }
  if(scene.name==='troll-habitat'){
   const before=await page.locator('#scene').screenshot();
   const forward=page.getByRole('button',{name:'Move forward'});if(await forward.isEnabled()){await forward.click();await page.waitForTimeout(120);const after=await page.locator('#scene').screenshot();assert.notDeepEqual(after,before,'moving through a troll cave must shift the world-anchored bone floor');await page.screenshot({path:'artifacts/troll-habitat-surfaces-moved.png',fullPage:false});}
  }
  console.log('Captured '+scene.name+'.');
  assert.equal(await page.locator('#game:visible').count(),1);await page.close();
 }
 assert.deepEqual(errors,[]);console.log('Broken Altar and troll texture scenes rendered without browser errors.');
}catch(error){console.error(error);process.exitCode=1;}finally{await browser.close();process.exit(process.exitCode??0);}
