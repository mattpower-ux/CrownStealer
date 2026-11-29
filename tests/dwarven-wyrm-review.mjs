import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';

const require=createRequire('C:/Users/mattp/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.route('http://review.test/**',async route=>{const path=new URL(route.request().url()).pathname;try{await route.fulfill({body:await readFile('public'+path),contentType:path.endsWith('.js')?'text/javascript':path.endsWith('.png')?'image/png':'image/webp'});}catch{await route.fulfill({status:404,body:''});}});
 await page.goto('http://review.test/game/engine.js');
 await page.evaluate(async()=>{
  document.body.innerHTML='<canvas style="position:relative;inset:auto;display:block;width:1440px;height:900px"></canvas>';
  document.body.style='margin:0;background:#050807';
  const engine=await import('/game/engine.js'),renderer=await import('/game/render.js'),details=await import('/game/wall-details.js'),ladderModule=await import('/game/dungeon-ladders.js');
  const state=engine.createGame('Surface review');
  Object.assign(state,{mode:'dungeon',region:1,exploration:{area:'wild-3',artifacts:[],home:{region:1,x:1,y:1}}});
  state.dungeon={expedition:'wild-3-cave-1',index:2,floor:0,x:1,y:1,dir:0};
  const map=engine.dungeonMap(state.dungeon),dirs=[[0,-1],[1,0],[0,1],[-1,0]],mounted=new Set(ladderModule.dungeonLadders(state.dungeon,map).map(ladder=>ladder.wallX+','+ladder.wallY));
  outer:for(let y=1;y<map.length-1;y++)for(let x=1;x<map[y].length-1;x++)if(map[y][x]===1&&!mounted.has(x+','+y)&&[0,6,12,18].includes(details.wallDetailKind(x,y,state.dungeon.index)))for(let dir=0;dir<4;dir++){
   const [dx,dy]=dirs[dir],px=x-dx,py=y-dy;if(map[py]?.[px]===0){Object.assign(state.dungeon,{x:px,y:py,dir});break outer;}
  }
  const [fdx,fdy]=dirs[state.dungeon.dir],front={x:state.dungeon.x+fdx,y:state.dungeon.y+fdy};
  window.review={state,renderer,target:{...front,detail:details.wallDetailKind(front.x,front.y,state.dungeon.index)}};renderer.render(document.querySelector('canvas'),state,1200,null,true);
 });
 const target=await page.evaluate(()=>review.target);assert.ok([0,6,12,18].includes(target.detail),JSON.stringify(target));
 await page.waitForTimeout(1200);await page.evaluate(()=>review.renderer.render(document.querySelector('canvas'),review.state,1200,null,true));
 await page.waitForTimeout(800);await page.evaluate(()=>review.renderer.render(document.querySelector('canvas'),review.state,1200,null,true));
 const samples=await page.evaluate(async()=>{const textures=await import('/game/dwarven-textures.js');return [textures.dwarvenWallPixel(0,.5,.5,1,0),textures.dwarvenWallPixel(0,.5,.5,1,null)];});
 assert.notEqual(samples[0],samples[1],'the isolated banner must replace the underlying wall pixels');
 await mkdir('artifacts',{recursive:true});await page.screenshot({path:'artifacts/dwarven-banner-surfaces-review.png'});
 await page.evaluate(async()=>{
  const engine=await import('/game/engine.js'),map=engine.dungeonMap(review.state.dungeon),dirs=[[0,-1],[1,0],[0,1],[-1,0]];let best={depth:0};
  for(let y=1;y<map.length-1;y++)for(let x=1;x<map[y].length-1;x++)if(map[y][x]===0)for(let dir=0;dir<4;dir++){
   const [dx,dy]=dirs[dir];let depth=0;while(map[y+dy*(depth+1)]?.[x+dx*(depth+1)]===0)depth++;if(depth>best.depth)best={x,y,dir,depth};
  }
  Object.assign(review.state.dungeon,best);review.renderer.render(document.querySelector('canvas'),review.state,1200,null,true);
 });
 await page.screenshot({path:'artifacts/dwarven-floor-ceiling-review.png'});
 await page.evaluate(async()=>{
  const engine=await import('/game/engine.js');
  review.state.exploration={area:'wild-4',artifacts:[],home:{region:1,x:1,y:1}};
  review.state.dungeon={site:'minor-site',minorId:'minor-w4-1',index:2,floor:0,x:1,y:1,dir:0};
  const map=engine.dungeonMap(review.state.dungeon),dirs=[[0,-1],[1,0],[0,1],[-1,0]];
  let best={depth:0};for(let y=1;y<map.length-1;y++)for(let x=1;x<map[y].length-1;x++)if(map[y][x]===0)for(let dir=0;dir<4;dir++){
   const [dx,dy]=dirs[dir];let depth=0;while(map[y+dy*(depth+1)]?.[x+dx*(depth+1)]===0)depth++;if(depth>best.depth)best={x,y,dir,depth};
  }Object.assign(review.state.dungeon,best);
  review.renderer.render(document.querySelector('canvas'),review.state,1200,null,true);
 });
 await page.waitForTimeout(1200);await page.evaluate(()=>review.renderer.render(document.querySelector('canvas'),review.state,1200,null,true));
 await page.screenshot({path:'artifacts/wyrm-flesh-walls-review.png'});
 await page.screenshot({path:'artifacts/wyrm-obsidian-surfaces-review.png'});
 assert.deepEqual(errors,[]);
 console.log('Reviewed restored dwarven surfaces, unobstructed banner face, Wyrm flesh walls, and anchored obsidian planes.');
}finally{await browser.close();}
process.exit(0);
