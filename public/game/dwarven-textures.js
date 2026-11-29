import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

const files={wall:'/assets/dwarven-wall.webp',ceiling:'/assets/dwarven-ceiling.webp',floor:'/assets/dwarven-floor.webp'};
const images={};
const pixels={};
export const DWARVEN_RAY_STEP=1;

function image(kind){
 if(typeof Image==='undefined')return null;
 if(!images[kind]){const entry=new Image();entry.onload=artLoaded;entry.src=files[kind];images[kind]=entry;}
 return images[kind].complete&&images[kind].naturalWidth?images[kind]:null;
}

export function dwarvenWallPixel(kind,u,v,light){
 const source=image('wall');if(!source)return null;
 if(!pixels.wall){const canvas=document.createElement('canvas');canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(source,0,0);pixels.wall=context.getImageData(0,0,canvas.width,canvas.height);}
 const data=pixels.wall,section=Math.abs(kind)%3;
 const x=dwarvenPanelSamplePosition(section,u,data.width);
 const y=Math.min(data.height-1,Math.floor(Math.max(0,Math.min(.999,v))*data.height));
 const offset=(y*data.width+x)*4,shade=Math.max(.32,Math.min(1.25,light*1.5));
 return (255<<24)|(Math.min(255,Math.floor(data.data[offset+2]*shade))<<16)|(Math.min(255,Math.floor(data.data[offset+1]*shade))<<8)|Math.min(255,Math.floor(data.data[offset]*shade));
}

export function dwarvenPanelSamplePosition(section,u,width){const panel=width/3,inset=Math.max(3,Math.floor(panel*.018));return Math.floor(section*panel+inset+Math.max(0,Math.min(.999,u))*(panel-inset*2));}

export function drawDwarvenSurfaces(c,w,h,d){
 const ceiling=image('ceiling'),floor=image('floor');
 drawPerspectiveTexture(c,ceiling,w,h,d,'ceiling',10,.82);
 drawPerspectiveTexture(c,floor,w,h,d,'floor',10,.88);
}
