import {createRequire} from 'node:module';
import {readFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';

const require=createRequire('C:/Users/mattp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1200,height:800},serviceWorkers:'block'}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.route('http://review.test/**',async route=>{
  let path=new URL(route.request().url()).pathname;
  if(path==='/assets/cemetery-walls-four.png')return route.fulfill({status:404,body:''});
  if(path==='/')path='/index.html';
  try{await route.fulfill({body:await readFile('public'+path),contentType:path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.html')?'text/html':path.endsWith('.png')?'image/png':'image/webp'});}
  catch{await route.fulfill({status:404,body:''});}
 });
 await page.goto('http://review.test/');
 await page.evaluate(async()=>{
  const {createGame,saveGame,minorSiteList}=await import('/game/engine.js');
  const state=createGame('Cemetery loading review'),site=minorSiteList(state).find(site=>site.id==='minor-r0-2');
  state.region=0;state.x=site.x;state.y=site.y;state.mode='dungeon';
  state.dungeon={site:'minor-site',minorId:site.id,index:0,floor:0,x:7,y:8,dir:0,ladderLayout:1};
  localStorage.setItem('crownstealer-save-v1',saveGame(state));
 });
 await page.reload();
 await page.locator('.studio-splash').click({timeout:800}).catch(()=>{});
 await page.locator('#continue-game').click();
 await page.waitForFunction(()=>document.querySelector('#scene')?.dataset.view==='dungeon-3d');
 await mkdir('artifacts',{recursive:true});
 await page.screenshot({path:'artifacts/old-cemetery-loading.png'});
 const sample=await page.locator('#scene').evaluate(canvas=>{
  const {width,height}=canvas,data=canvas.getContext('2d').getImageData(0,0,width,height).data;
  let dark=0,bright=0;
  for(let y=Math.floor(height*.35);y<height*.65;y+=8)for(let x=Math.floor(width*.82);x<width*.95;x+=8){const k=(y*width+x)*4;if(data[k]<105&&data[k+1]<110&&data[k+2]<110)dark++;if(data[k]>145&&data[k+1]>145&&data[k+2]>145)bright++;}
  return {dark,bright};
 });
 assert.ok(sample.dark>sample.bright*3,`unloaded cemetery wall should be dark stone: ${JSON.stringify(sample)}`);
 assert.deepEqual(errors,[]);
 console.log('Old Cemetery loading frame:',sample);
}finally{await browser.close();}
