const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const fract=value=>value-Math.floor(value);
const orientedTextures=new WeakMap();
const sourcePixels=new WeakMap();
export const rayWallIsVertical=(fracX,fracY)=>Math.min(fracX,1-fracX)<=Math.min(fracY,1-fracY);
const settingsFor=(options,legacyAlpha)=>typeof options==='number'
 ?{tilesAcross:options,tilesDeep:options,maxTileFraction:.12,perspectiveScale:1.7,alpha:legacyAlpha??.9,averageBands:false,worldLocked:false,worldPeriod:null,rowStep:2}
 :{tilesAcross:2,tilesDeep:1,maxTileFraction:.5,perspectiveScale:1.45,alpha:.9,averageBands:true,worldLocked:false,worldPeriod:null,rowStep:2,...options};

function orientedTexture(image,dir){
 if(!image||typeof document==='undefined')return image;
 let variants=orientedTextures.get(image);if(!variants){variants=[];orientedTextures.set(image,variants);}
 const facing=((dir??0)%4+4)%4;if(variants[facing])return variants[facing];
 const sideways=facing===1||facing===3,canvas=document.createElement('canvas');canvas.width=sideways?image.naturalHeight:image.naturalWidth;canvas.height=sideways?image.naturalWidth:image.naturalHeight;
 const c=canvas.getContext('2d');
 if(facing===0){c.translate(0,canvas.height);c.scale(1,-1);}
 else if(facing===1){c.translate(canvas.width,0);c.rotate(Math.PI/2);}
 else if(facing===2){c.translate(canvas.width,0);c.scale(-1,1);}
 else{c.translate(0,canvas.height);c.rotate(-Math.PI/2);}
 c.drawImage(image,0,0);variants[facing]=canvas;return canvas;
}

export function surfaceRow(d,w,h,y,kind='floor',options={}){
 const settings=settingsFor(options),{tilesAcross,tilesDeep,maxTileFraction,perspectiveScale}=settings;
 const horizon=h*.5,span=kind==='ceiling'?horizon:h-horizon;
 const depth=Math.max(.035,Math.abs(y-horizon)/span),distance=.58/depth;
 const [dx,dy]=DIRS[d.dir]||DIRS[0],rightX=-dy,rightY=dx,px=(d.x??0)+.5,py=(d.y??0)+.5;
 if(settings.worldLocked){
  const period=Number.isFinite(settings.worldPeriod)&&settings.worldPeriod>0?settings.worldPeriod:null;
  const frequencyX=period?1/period:tilesAcross,frequencyY=period?1/period:tilesDeep;
  const centerX=px+dx*distance,centerY=py+dy*distance,centerU=fract(centerX*frequencyX),centerV=fract(centerY*frequencyY),sideways=d.dir===1||d.dir===3,lateralFrequency=sideways?frequencyY:frequencyX;
  const tileWidth=Math.max(14,Math.min(w*maxTileFraction,w/(distance*perspectiveScale*lateralFrequency)));
  const lateralPhase=d.dir===0?centerU:d.dir===1?fract(-centerV):d.dir===2?fract(-centerU):centerV;
  const sourceY=d.dir===0?fract(-centerV):d.dir===1?centerU:d.dir===2?centerV:fract(-centerU);
  return {tileWidth,offset:w/2-lateralPhase*tileWidth,sourceY,centerU,centerV};
 }
 const pixelsPerWorld=w/(distance*perspectiveScale),tileWidth=Math.max(14,Math.min(w*maxTileFraction,pixelsPerWorld/tilesAcross));
 return {tileWidth,offset:-fract((px*rightX+py*rightY)*tilesAcross)*tileWidth,sourceY:fract((px*dx+py*dy+distance)*tilesDeep)};
}

export function surfaceWorldPoint(d,w,h,x,y,options={}){
 const settings=settingsFor(options),span=h*.5,depth=Math.max(.035,Math.abs(y-span)/span);
 const distance=.58/depth,[dx,dy]=DIRS[d.dir]||DIRS[0];
 const lateral=(x/w-.5)*distance*settings.perspectiveScale;
 return {x:(d.x??0)+.5+dx*distance-dy*lateral,y:(d.y??0)+.5+dy*distance+dx*lateral,distance};
}

function pixelsFor(image){
 let pixels=sourcePixels.get(image);if(pixels)return pixels;
 const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);
 pixels=context.getImageData(0,0,canvas.width,canvas.height);sourcePixels.set(image,pixels);return pixels;
}

function drawWorldLockedTexture(c,image,w,h,d,kind,settings){
 const source=pixelsFor(image),period=settings.worldPeriod||1,half=Math.floor(h*.5);
 const start=kind==='ceiling'?0:half,end=kind==='ceiling'?half:h;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=end-start;
 const context=canvas.getContext('2d');const output=context.createImageData(w,end-start);
 const [dx,dy]=DIRS[d.dir]||DIRS[0];
 for(let row=0;row<end-start;row++){
  const origin=surfaceWorldPoint(d,w,h,0,start+row+.5,settings);
  const lateralStep=origin.distance*settings.perspectiveScale/w;
  let worldX=origin.x,worldY=origin.y;
  for(let col=0;col<w;col++){
   const sourceX=Math.floor(fract(worldX/period)*source.width),sourceY=Math.floor(fract(worldY/period)*source.height);
   const from=(sourceY*source.width+sourceX)*4,to=(row*w+col)*4;
   output.data[to]=source.data[from];output.data[to+1]=source.data[from+1];output.data[to+2]=source.data[from+2];output.data[to+3]=255;
   worldX-=dy*lateralStep;worldY+=dx*lateralStep;
  }
 }
 context.putImageData(output,0,0);c.save();c.globalAlpha=settings.alpha;c.drawImage(canvas,0,start);c.restore();
}

export function textureSampleBand(sourceY,nextSourceY,imageHeight){
 let delta=Math.abs(nextSourceY-sourceY);delta=Math.min(delta,1-delta);
 const height=Math.max(4,Math.min(Math.floor(imageHeight*.3),Math.ceil(delta*imageHeight)+4));
 return {y:Math.max(0,Math.min(imageHeight-height,Math.floor(sourceY*imageHeight-height/2))),height};
}

export function drawPerspectiveTexture(c,image,w,h,d,kind='floor',options={},legacyAlpha){
 if(!image?.naturalWidth)return;
 const settings=settingsFor(options,legacyAlpha),alpha=settings.alpha;
 if(settings.worldLocked&&typeof document!=='undefined'){
  drawWorldLockedTexture(c,image,w,h,d,kind,settings);return;
 }
 const texture=settings.worldLocked?orientedTexture(image,d.dir):image;
 const horizon=Math.floor(h*.5),start=kind==='ceiling'?0:horizon,end=kind==='ceiling'?horizon:h;
 c.save();c.beginPath();c.rect(0,start,w,end-start);c.clip();c.globalAlpha=alpha;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const rowStep=Math.max(1,Math.floor(settings.rowStep));
 for(let y=start;y<end;y+=rowStep){const height=Math.min(rowStep,end-y),row=surfaceRow(d,w,h,y,kind,settings),next=surfaceRow(d,w,h,Math.min(end-1,y+height),kind,settings),band=settings.averageBands?textureSampleBand(row.sourceY,next.sourceY,texture.height||texture.naturalHeight):{y:Math.min((texture.height||texture.naturalHeight)-height,Math.floor(row.sourceY*((texture.height||texture.naturalHeight)-height))),height};let x=row.offset%row.tileWidth;if(x>0)x-=row.tileWidth;for(;x<w;x+=row.tileWidth)c.drawImage(texture,0,band.y,texture.width||texture.naturalWidth,band.height,x,y,row.tileWidth+1,height);}
 c.restore();
}
