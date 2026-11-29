import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

const files={wall:'/assets/dwarven-wall.webp',ceiling:'/assets/dwarven-ceiling.webp',floor:'/assets/dwarven-floor.webp',banner:'/assets/dwarven-banners.png'};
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
 const base=(255<<24)|(Math.min(255,Math.floor(data.data[offset+2]*shade))<<16)|(Math.min(255,Math.floor(data.data[offset+1]*shade))<<8)|Math.min(255,Math.floor(data.data[offset]*shade));
 const banner=dwarvenBannerPlacement(kind),bannerSource=image('banner');
 if(banner===null||!bannerSource||u<.12||u>.88||v<.04||v>.97)return base;
 if(!pixels.banner){const canvas=document.createElement('canvas');canvas.width=bannerSource.naturalWidth;canvas.height=bannerSource.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(bannerSource,0,0);pixels.banner=context.getImageData(0,0,canvas.width,canvas.height);}
 const art=pixels.banner,cell=art.width/4,bx=Math.min(art.width-1,Math.floor(banner*cell+(u-.12)/.76*cell)),by=Math.min(art.height-1,Math.floor((v-.04)/.93*art.height)),bannerOffset=(by*art.width+bx)*4,alpha=art.data[bannerOffset+3]/255;
 if(alpha<.04)return base;
 const under=[base&255,(base>>>8)&255,(base>>>16)&255],channel=index=>Math.max(0,Math.min(255,Math.round(under[index]*(1-alpha)+art.data[bannerOffset+index]*shade*alpha)));
 return (255<<24)|(channel(2)<<16)|(channel(1)<<8)|channel(0);
}

export function dwarvenPanelSamplePosition(section,u,width){const panel=width/3,inset=Math.max(3,Math.floor(panel*.018));return Math.floor(section*panel+inset+Math.max(0,Math.min(.999,u))*(panel-inset*2));}

export function dwarvenBannerPlacement(detail,blocked={}){
 if(blocked.mounted||blocked.torch||blocked.barred)return null;
 const kind=Math.abs(detail)%23;
 return kind%6===0?Math.floor(kind/6)%4:null;
}

export function drawDwarvenSurfaces(c,w,h,d){
 const ceiling=image('ceiling'),floor=image('floor');
 drawPerspectiveTexture(c,ceiling,w,h,d,'ceiling',10,.82);
 drawPerspectiveTexture(c,floor,w,h,d,'floor',10,.88);
}
