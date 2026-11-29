import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

let floorImage;
export function drawShrineStoneFloor(c,w,h,d){
 if(typeof Image==='undefined')return;
 if(!floorImage){floorImage=new Image();floorImage.onload=artLoaded;floorImage.src='/assets/shrine-stone-floor.webp';}
 if(!floorImage.complete||!floorImage.naturalWidth)return;
 drawPerspectiveTexture(c,floorImage,w,h,d,'floor',8,.92);
}
