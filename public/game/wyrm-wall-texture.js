import {artLoaded} from './art-revision.js';

const sourceUrl='/assets/wyrm-flesh-walls.png';
let source=null,pixels=null;

function image(){
 if(typeof Image==='undefined')return null;
 if(!source){source=new Image();source.onload=artLoaded;source.src=sourceUrl;}
 return source.complete&&source.naturalWidth?source:null;
}

export function isWyrmWallTitle(title){return /\bwyrm\b/i.test(String(title||''));}
export function usesWyrmObsidianSurfaces(title){return isWyrmWallTitle(title);}

function fract(value){return value-Math.floor(value);}
function noise(x,y){return fract(Math.sin(x*12.9898+y*78.233)*43758.5453);}

export function wyrmObsidianWorldPoint(u,proximity,{x=0,y=0,dir=0}={}){
 const directions=[[0,-1],[1,0],[0,1],[-1,0]],[forwardX,forwardY]=directions[Math.abs(dir)%4];
 const depth=.58/Math.max(.035,proximity),lateral=(u-.5)*depth*1.62;
 return {x:x+.5+forwardX*depth-forwardY*lateral,y:y+.5+forwardY*depth+forwardX*lateral};
}

export function wyrmObsidianPixel(worldX,worldY,light=1){
 const fleck=noise(Math.floor(worldX*40),Math.floor(worldY*40))>.997;
 const scale=10,cx=Math.floor(worldX*scale),cy=Math.floor(worldY*scale),localX=fract(worldX*scale)-.5-(noise(cx,cy)-.5)*.68,localY=fract(worldY*scale)-.5-(noise(cy,cx)-.5)*.68;
 const angle=Math.atan2(localY,localX),stretchX=.72+noise(cx+29,cy-5)*.8,stretchY=.72+noise(cx-7,cy+31)*.8;
 const distance=(localX*stretchX)**2+(localY*stretchY)**2,radius=.028+noise(cx+17,cy-11)*.15+Math.sin(angle*5+noise(cx,cy)*8)*.012,occupied=noise(cx+3,cy-7)>.38,nodule=occupied&&distance<radius,rim=occupied&&!nodule&&distance<radius+.027;
 const crumble=noise(Math.floor(worldX*3),Math.floor(worldY*3));
 const raisedEdge=nodule&&distance>radius*.7&&localX+localY<0;
 let value=raisedEdge?28+Math.floor(crumble*9):nodule?2+Math.floor(crumble*5):rim?17+Math.floor(crumble*7):12+Math.floor((Math.sin(worldX*9.1)+Math.sin(worldY*10.7)+2)*3.4);
 if(fleck)value=155+Math.floor(crumble*75);
 const shade=Math.max(.24,Math.min(1,light)),r=Math.floor(value*shade),g=Math.floor((value+(fleck?2:0))*shade),b=Math.floor((value+(fleck?5:3))*shade);
 return (255<<24)|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r);
}

export function drawWyrmObsidianSurfaces(c,w,h,d){
 const imageData=c.createImageData(w,h),pixels=new Uint32Array(imageData.data.buffer),step=2,horizon=Math.floor(h*.505);
 for(let y=0;y<h;y+=step){
  const ceiling=y<horizon,proximity=Math.max(.012,ceiling?(horizon-y)/horizon:(y-horizon)/(h-horizon));
  const light=(ceiling?.28:.38)+proximity*(ceiling?.34:.52);
  for(let x=0;x<w;x+=step){
   const point=wyrmObsidianWorldPoint((x+.5)/w,proximity,d),color=wyrmObsidianPixel(point.x,point.y,light);
   for(let yy=y;yy<Math.min(h,y+step);yy++)for(let xx=x;xx<Math.min(w,x+step);xx++)pixels[yy*w+xx]=color;
  }
 }
 c.putImageData(imageData,0,0);
}

export function wyrmPanelSamplePosition(panel,u,width){
 const cell=width/4,inset=Math.max(4,Math.floor(cell*.018));
 return Math.floor(Math.abs(panel)%4*cell+inset+Math.max(0,Math.min(.999,u))*(cell-inset*2));
}

export function wyrmWallPixel(panel,u,v,light){
 const art=image();if(!art)return null;
 if(!pixels){const canvas=document.createElement('canvas');canvas.width=art.naturalWidth;canvas.height=art.naturalHeight;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(art,0,0);pixels=context.getImageData(0,0,canvas.width,canvas.height);}
 const x=wyrmPanelSamplePosition(panel,u,pixels.width),inset=Math.max(4,Math.floor(pixels.height*.012));
 const y=Math.min(pixels.height-inset-1,Math.floor(inset+Math.max(0,Math.min(.999,v))*(pixels.height-inset*2)));
 const offset=(y*pixels.width+x)*4,shade=Math.max(.27,Math.min(.9,light*1.02)),luma=(pixels.data[offset]*.3+pixels.data[offset+1]*.59+pixels.data[offset+2]*.11)/255;
 const recess=.63+.37*Math.min(1,luma*1.5),channel=index=>Math.max(0,Math.min(255,Math.round((pixels.data[offset+index]*.82+29)*shade*recess)));
 return (255<<24)|(channel(2)<<16)|(channel(1)<<8)|channel(0);
}
