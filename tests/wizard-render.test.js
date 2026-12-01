import test from 'node:test';
import assert from 'node:assert/strict';
import {wizardWallPixel,wizardPlanePixel,wizardCeilingPixel,wizardAtlasSamplePosition,WIZARD_MATERIAL_ATLAS,drawWizardChest,drawWizardCandleGlow} from '../public/game/wizard-render.js';
import {stat} from 'node:fs/promises';
const rgb=p=>[p&255,p>>>8&255,p>>>16&255];
test('tower alabaster stays pale and blue magical flame and stained glass remain luminous',()=>{
 const stone=rgb(wizardWallPixel(2,.32,.64,1));assert.ok(stone.every(n=>n>190));
 const flame=rgb(wizardWallPixel(1,.5,.31,.1));assert.ok(flame[2]>240&&flame[1]>200);
 const glass=rgb(wizardWallPixel(0,.41,.61,.1));assert.ok(Math.max(...glass)>150);
 assert.notDeepEqual(rgb(wizardWallPixel(0,.41,.61,.1)),rgb(wizardWallPixel(2,.41,.61,.1)));
});
test('tower gem chest supports opened and closed states and candle glow animates safely',()=>{
 const fills=[];const grad={addColorStop(){}};const c=new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad,fill(){fills.push(this.fillStyle);}}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
 drawWizardChest(c,120,false);assert.ok(fills.includes('#65cdf6'));assert.ok(fills.includes('#ac74c8'));
 drawWizardChest(c,120,true);assert.ok(fills.includes('#020c19'));
 assert.doesNotThrow(()=>drawWizardCandleGlow(c,1280,720,[{x:.2,y:.4,size:.03,phase:1}],1500));
});

test('tower planes retain their blue-gold palette with fine material variation',()=>{
 const carpet=Array.from({length:24},(_,i)=>rgb(wizardPlanePixel(3.17+i*.013,7.41+i*.019,true,.9)));
 const stone=Array.from({length:24},(_,i)=>rgb(wizardPlanePixel(2.23+i*.017,5.31+i*.011,false,.9)));
 const plaster=Array.from({length:24},(_,i)=>rgb(wizardCeilingPixel(.17+i*.021,.22+i*.014,.9)));
 assert.ok(new Set(carpet.map(String)).size>12,'carpet needs thread-scale variation rather than a flat blue fill');
 assert.ok(new Set(stone.map(String)).size>12,'stone needs pores and mineral variation');
 assert.ok(new Set(plaster.map(String)).size>12,'ceiling plaster needs fine surface variation');
 assert.ok(carpet.every(([r,g,b])=>b>r&&b>g*.9),'the established sapphire carpet palette remains intact');
 assert.ok(stone.every(([r,g,b])=>r>125&&g>125&&b>120),'the established pale stone palette remains intact');
});

test('tower realism atlas keeps each material clear of the divider gutters',async()=>{
 assert.equal(WIZARD_MATERIAL_ATLAS,'/assets/twinklestar-material-atlas.png');
 const centers=Array.from({length:4},(_,quadrant)=>wizardAtlasSamplePosition(quadrant,.5,.5,1254,1254));
 assert.equal(new Set(centers.map(point=>point.x+':'+point.y)).size,4);
 for(let quadrant=0;quadrant<4;quadrant++)for(const u of [0,.5,.999])for(const v of [0,.5,.999]){
  const point=wizardAtlasSamplePosition(quadrant,u,v,1254,1254),left=(quadrant%2)*627,top=Math.floor(quadrant/2)*627;
  assert.ok(point.x>left+3&&point.x<left+623);
  assert.ok(point.y>top+3&&point.y<top+623);
 }
 const file=await stat(new URL('../public'+WIZARD_MATERIAL_ATLAS,import.meta.url));
 assert.ok(file.size>500_000,'material atlas must retain enough detail for close walls and floors');
});
