import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';

const require=createRequire('C:/Users/mattp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:600,height:600}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.route('http://review.test/**',async route=>{let path=new URL(route.request().url()).pathname;if(path==='/')path='/index.html';try{await route.fulfill({body:await readFile('public'+path),contentType:path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':path.endsWith('.webp')?'image/webp':path.endsWith('.png')?'image/png':'text/html'});}catch{await route.fulfill({status:404,body:''});}});
 await page.goto('http://review.test/');
 const result=await page.evaluate(async()=>{
  const {paintMonster}=await import('/game/render.js');
  const {DEPTH_SPECIES}=await import('/game/dungeon-populations.js');
  const enemy=DEPTH_SPECIES.find(species=>species.id==='depth-0-skeleton-warrior');
  const canvas=document.createElement('canvas');canvas.id='avatar-review';canvas.width=512;canvas.height=512;canvas.style.cssText='position:fixed;left:44px;top:44px;z-index:9999;background:#292b26';document.body.append(canvas);
  const context=canvas.getContext('2d');
  for(let attempt=0;attempt<100;attempt++){if(paintMonster(context,enemy,12,8,488,496))break;await new Promise(resolve=>setTimeout(resolve,50));}
  const pixels=context.getImageData(0,0,512,512).data;
  let filled=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>0)filled++;
  return {filled};
 });
 assert.ok(result.filled>10000,'the combat avatar renders from the monster atlas');
 assert.deepEqual(errors,[]);
 const png=await page.locator('#avatar-review').evaluate(canvas=>canvas.toDataURL('image/png').split(',')[1]);
 await writeFile('artifacts/cemetery-warrior-avatar.png',Buffer.from(png,'base64'));
 console.log('Cemetery skeleton renders the armed standing warrior:',result);
}finally{await browser.close();}
