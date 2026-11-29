const files={wall:'/assets/dwarven-wall.webp',ceiling:'/assets/dwarven-ceiling.webp',floor:'/assets/dwarven-floor.webp'};
const images={};
const pixels={};

function image(kind){
 if(typeof Image==='undefined')return null;
 if(!images[kind]){const entry=new Image();entry.onload=artLoaded;entry.src=files[kind];images[kind]=entry;}
 return images[kind].complete&&images[kind].naturalWidth?images[kind]:null;
}

export function dwarvenWallPixel(kind,u,v,light){
 const source=image('wall');if(!source)return null;
 if(!pixels.wall){const canvas=document.createElement('canvas');canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(source,0,0);pixels.wall=context.getImageData(0,0,canvas.width,canvas.height);}
 const data=pixels.wall,section=Math.abs(kind)%3;
 const x=Math.min(data.width-1,Math.floor((section+Math.max(0,Math.min(.999,u)))*data.width/3));
 const y=Math.min(data.height-1,Math.floor(Math.max(0,Math.min(.999,v))*data.height));
 const offset=(y*data.width+x)*4,shade=Math.max(.32,Math.min(1.25,light*1.5));
 return (255<<24)|(Math.min(255,Math.floor(data.data[offset+2]*shade))<<16)|(Math.min(255,Math.floor(data.data[offset+1]*shade))<<8)|Math.min(255,Math.floor(data.data[offset]*shade));
}

export function drawDwarvenSurfaces(c,w,h,d){
 const ceiling=image('ceiling'),floor=image('floor');
 if(ceiling){c.save();c.beginPath();c.rect(0,0,w,h*.5);c.clip();c.globalAlpha=.85;c.drawImage(ceiling,-(d.x%3)*w/3,0,w*2,h*.55);c.restore();}
 if(floor){c.save();c.beginPath();c.rect(0,h*.5,w,h*.5);c.clip();c.globalAlpha=.88;c.drawImage(floor,-(d.y%3)*w/3,h*.5,w*2,h*.5);c.restore();}
}
import {artLoaded} from './art-revision.js';
