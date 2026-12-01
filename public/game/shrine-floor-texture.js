import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

let floorImage;
export const SHRINE_SURFACE_TEXTURE='/assets/shrine-stone-floor.webp';
export const SHRINE_FLOOR_TEXTURE_OPTIONS={tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,alpha:.94,averageBands:true,worldLocked:true,worldPeriod:2.75};
export const SHRINE_CEILING_TEXTURE_OPTIONS={tilesAcross:2,tilesDeep:1,maxTileFraction:.62,perspectiveScale:1.45,alpha:.82,averageBands:true,worldLocked:true,worldPeriod:2.75};
function shrineSurfaceImage(){
 if(typeof Image==='undefined')return null;
 if(!floorImage){floorImage=new Image();floorImage.onload=artLoaded;floorImage.src=SHRINE_SURFACE_TEXTURE;}
 return floorImage.complete&&floorImage.naturalWidth?floorImage:null;
}
export function drawShrineStoneFloor(c,w,h,d){
 const image=shrineSurfaceImage();if(!image)return;
 drawPerspectiveTexture(c,image,w,h,d,'ceiling',SHRINE_CEILING_TEXTURE_OPTIONS);
 drawPerspectiveTexture(c,image,w,h,d,'floor',SHRINE_FLOOR_TEXTURE_OPTIONS);
}
