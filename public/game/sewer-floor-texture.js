import {artLoaded} from './art-revision.js';
import {drawPerspectiveTexture} from './perspective-texture.js';

let floorImage;
export const SEWER_FLOOR_TEXTURE='/assets/sewer-floor-grate.png';
export const SEWER_FLOOR_TEXTURE_OPTIONS={tilesAcross:3,tilesDeep:3,maxTileFraction:.48,perspectiveScale:1.4,alpha:.96,averageBands:true,worldLocked:true};

export function isSewerDungeon(d={}){
 return d.royal==='sewer'||[d.site,d.expedition].some(value=>typeof value==='string'&&/\bsewer\b/i.test(value.replaceAll('-',' ')));
}

function sewerFloorImage(){
 if(typeof Image==='undefined')return null;
 if(!floorImage){floorImage=new Image();floorImage.onload=artLoaded;floorImage.src=SEWER_FLOOR_TEXTURE;}
 return floorImage.complete&&floorImage.naturalWidth?floorImage:null;
}

export function drawSewerGrateFloor(c,w,h,d){
 const image=sewerFloorImage();
 if(image)drawPerspectiveTexture(c,image,w,h,d,'floor',SEWER_FLOOR_TEXTURE_OPTIONS);
}
