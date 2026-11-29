import {artLoaded} from './art-revision.js';

let floorImage;
export function drawShrineStoneFloor(c,w,h){
 if(typeof Image==='undefined')return;
 if(!floorImage){floorImage=new Image();floorImage.onload=artLoaded;floorImage.src='/assets/shrine-stone-floor.webp';}
 if(!floorImage.complete||!floorImage.naturalWidth)return;
 const sourceW=floorImage.naturalWidth,sourceH=floorImage.naturalHeight,horizon=Math.floor(h*.5);
 for(let y=horizon;y<h;y+=2){
  const depth=(y-horizon)/(h-horizon),tileWidth=w*(.15+depth*1.65);
  const sourceY=Math.min(sourceH-2,Math.floor(((1/(depth+.1))*sourceH*.22)%sourceH));
  for(let x=w/2-tileWidth*2;x<w;x+=tileWidth)c.drawImage(floorImage,0,sourceY,sourceW,2,x,y,tileWidth,2);
 }
}
