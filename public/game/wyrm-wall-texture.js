import {artLoaded} from './art-revision.js';

const sourceUrl='/assets/wyrm-flesh-walls.png';
let source=null,pixels=null;

function image(){
 if(typeof Image==='undefined')return null;
 if(!source){source=new Image();source.onload=artLoaded;source.src=sourceUrl;}
 return source.complete&&source.naturalWidth?source:null;
}

export function isWyrmWallTitle(title){return /\bwyrm\b/i.test(String(title||''));}

export function wyrmPanelSamplePosition(panel,u,width){
 const cell=width/4,inset=Math.max(4,Math.floor(cell*.018));
 return Math.floor(Math.abs(panel)%4*cell+inset+Math.max(0,Math.min(.999,u))*(cell-inset*2));
}

export function wyrmWallPixel(panel,u,v,light){
 const art=image();if(!art)return null;
 if(!pixels){const canvas=document.createElement('canvas');canvas.width=art.naturalWidth;canvas.height=art.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(art,0,0);pixels=context.getImageData(0,0,canvas.width,canvas.height);}
 const x=wyrmPanelSamplePosition(panel,u,pixels.width),inset=Math.max(4,Math.floor(pixels.height*.012));
 const y=Math.min(pixels.height-inset-1,Math.floor(inset+Math.max(0,Math.min(.999,v))*(pixels.height-inset*2)));
 const offset=(y*pixels.width+x)*4,shade=Math.max(.32,Math.min(1.18,light*1.34)),channel=index=>Math.max(0,Math.min(255,Math.round(pixels.data[offset+index]*shade)));
 return (255<<24)|(channel(2)<<16)|(channel(1)<<8)|channel(0);
}
