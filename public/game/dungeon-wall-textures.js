const paths={moss:'/assets/moss-stone.webp',mine:'/assets/mine-beams.webp',roots:'/assets/gnarled-roots.webp',shrine:'/assets/shrine-limestone.webp'};
const images=new Map(),pixels=new Map();

function source(kind){
 if(typeof Image==='undefined')return null;
 if(!images.has(kind)){const image=new Image();image.onload=artLoaded;image.src=paths[kind];images.set(kind,image);}
 const image=images.get(kind);
 return image.complete&&image.naturalWidth?image:null;
}

export function dungeonTexturePixel(kind,u,v,light){
 const image=source(kind);if(!image)return null;
 if(!pixels.has(kind)){
  const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
  const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
  pixels.set(kind,context.getImageData(0,0,canvas.width,canvas.height));
 }
 const data=pixels.get(kind),x=Math.min(data.width-1,Math.floor(Math.max(0,Math.min(.999,u))*data.width)),y=Math.min(data.height-1,Math.floor(Math.max(0,Math.min(.999,v))*data.height));
 const at=(y*data.width+x)*4,shade=Math.max(.22,Math.min(1.25,light*1.5));
 return (255<<24)|(Math.min(255,Math.floor(data.data[at+2]*shade))<<16)|(Math.min(255,Math.floor(data.data[at+1]*shade))<<8)|Math.min(255,Math.floor(data.data[at]*shade));
}
import {artLoaded} from './art-revision.js';
