import {artLoaded} from './art-revision.js';
import {DRUID_SITE} from './druid-grove.js';

export const DRUID_RELIEF_ASSET='/assets/druid-carved-reliefs.webp';

export function isDruidReliefDungeon(dungeon,cave){
 return dungeon?.site===DRUID_SITE||['Moss Apothecary','Nightdew Cavern'].includes(cave?.name);
}

// The selection belongs to the wall cell, so it does not change as the camera moves.
export function druidReliefIndex(x,y,floor=0,vertical=false){
 return ((x+2*y+floor+(vertical?3:0))%6+6)%6;
}

let pixels=null,width=0,height=0;
if(typeof Image!=='undefined'){
 const image=new Image();
 image.onload=()=>{
  const canvas=document.createElement('canvas');
  width=canvas.width=image.naturalWidth;
  height=canvas.height=image.naturalHeight;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  context.drawImage(image,0,0);
  pixels=context.getImageData(0,0,width,height).data;
  artLoaded();
 };
 image.src=DRUID_RELIEF_ASSET;
}

// Sample the six framed carvings from the supplied 3-by-2 reference atlas.
export function druidReliefPixel(index,u,v,light){
 if(!pixels||u<.22||u>.78||v<.22||v>.78)return null;
 const col=index%3,row=Math.floor(index/3),localU=(u-.22)/.56,localV=(v-.22)/.56;
 const left=[90,694,1308][col]*width/1920,top=[30,552][row]*height/1072;
 const sourceWidth=520*width/1920,sourceHeight=490*height/1072;
 const x=Math.min(width-1,Math.floor(left+localU*sourceWidth));
 const y=Math.min(height-1,Math.floor(top+localV*sourceHeight));
 const offset=(y*width+x)*4;
 const shade=Math.max(.22,Math.min(1,light));
 const r=Math.floor(pixels[offset]*shade),g=Math.floor(pixels[offset+1]*shade),b=Math.floor(pixels[offset+2]*shade);
 return (255<<24)|(b<<16)|(g<<8)|r;
}
