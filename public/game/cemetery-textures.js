import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

let floorImage,wallImage,wallPixels;
export const CEMETERY_RAY_STEP=1;
const load=(key,src)=>{if(typeof Image==='undefined')return null;let entry=key==='floor'?floorImage:wallImage;if(!entry){entry=new Image();entry.onload=artLoaded;entry.src=src;if(key==='floor')floorImage=entry;else wallImage=entry;}return entry.complete&&entry.naturalWidth?entry:null;};
export function drawCemeteryFloor(c,w,h,d){drawPerspectiveTexture(c,load('floor','/assets/cemetery-floor.png'),w,h,d,'floor',{tilesAcross:1,tilesDeep:1,maxTileFraction:1,alpha:.9});}

export function cemeteryPanelSamplePosition(kind,u,v,width,height){
 const variant=Math.abs(kind)%4,col=variant%2,row=Math.floor(variant/2),cellW=width/2,cellH=height/2;
 const inset=Math.max(12,Math.floor(Math.min(cellW,cellH)*.022));
 return {
  x:Math.floor(col*cellW+inset+Math.max(0,Math.min(.999,u))*(cellW-inset*2)),
  y:Math.floor(row*cellH+inset+Math.max(0,Math.min(.999,v))*(cellH-inset*2)),
 };
}

export function cemeteryFallbackWallPixel(kind,u,v,light){
 const course=Math.floor(v*5),mortar=(v*5)%1<.035||(u*4+(course%2)*.5)%1<.025;
 const grain=Math.sin(u*83+v*137+kind*17)*5+Math.sin(u*211-v*79)*3;
 const shade=Math.max(.25,Math.min(1.15,light*1.35));
 const stone=mortar?34:70+grain,red=Math.floor(stone*.88*shade),green=Math.floor(stone*.94*shade),blue=Math.floor(stone*.91*shade);
 return (255<<24)|(blue<<16)|(green<<8)|red;
}
export function cemeteryWallPixel(kind,u,v,light){const source=load('wall','/assets/cemetery-walls-four.png');if(!source)return null;if(!wallPixels){const canvas=document.createElement('canvas');canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(source,0,0);wallPixels=context.getImageData(0,0,canvas.width,canvas.height);}const data=wallPixels,{x,y}=cemeteryPanelSamplePosition(kind,u,v,data.width,data.height),k=(y*data.width+x)*4,shade=Math.max(.25,Math.min(1.15,light*1.35));return (255<<24)|(Math.min(255,Math.floor(data.data[k+2]*shade))<<16)|(Math.min(255,Math.floor(data.data[k+1]*shade))<<8)|Math.min(255,Math.floor(data.data[k]*shade));}
