const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const fract=value=>value-Math.floor(value);
const settingsFor=(options,legacyAlpha)=>typeof options==='number'
 ?{tilesAcross:options,tilesDeep:options,maxTileFraction:.12,perspectiveScale:1.7,alpha:legacyAlpha??.9,averageBands:false}
 :{tilesAcross:2,tilesDeep:1,maxTileFraction:.5,perspectiveScale:1.45,alpha:.9,averageBands:true,...options};

export function surfaceRow(d,w,h,y,kind='floor',options={}){
 const {tilesAcross,tilesDeep,maxTileFraction,perspectiveScale}=settingsFor(options);
 const horizon=h*.5,span=kind==='ceiling'?horizon:h-horizon;
 const depth=Math.max(.035,Math.abs(y-horizon)/span),distance=.58/depth;
 const pixelsPerWorld=w/(distance*perspectiveScale),tileWidth=Math.max(14,Math.min(w*maxTileFraction,pixelsPerWorld/tilesAcross));
 const [dx,dy]=DIRS[d.dir]||DIRS[0],rightX=-dy,rightY=dx,px=(d.x??0)+.5,py=(d.y??0)+.5;
 return {tileWidth,offset:-fract((px*rightX+py*rightY)*tilesAcross)*tileWidth,sourceY:fract((px*dx+py*dy+distance)*tilesDeep)};
}

export function textureSampleBand(sourceY,nextSourceY,imageHeight){
 let delta=Math.abs(nextSourceY-sourceY);delta=Math.min(delta,1-delta);
 const height=Math.max(4,Math.min(Math.floor(imageHeight*.3),Math.ceil(delta*imageHeight)+4));
 return {y:Math.max(0,Math.min(imageHeight-height,Math.floor(sourceY*imageHeight-height/2))),height};
}

export function perspectivePanelRow(d,w,h,y,options={}){
 const horizon=h*(options.horizon??.5),span=Math.max(1,h-horizon),t=Math.max(0,Math.min(1,(y-horizon)/span));
 const eased=t**(options.widthEasing??.72),farWidth=options.farWidth??.08,width=w*(farWidth+(1-farWidth)*eased);
 const [dx,dy]=DIRS[d.dir]||DIRS[0],rightX=-dy,rightY=dx,px=(d.x??0)+.5,py=(d.y??0)+.5;
 return {width,left:(w-width)/2,sourceX:fract((px*rightX+py*rightY)*(options.worldScale??.08)),sourceY:t};
}

export function drawPerspectivePanelTexture(c,image,w,h,d,options={}){
 if(!image?.naturalWidth)return;
 const horizon=Math.floor(h*(options.horizon??.5)),step=options.step??4;
 c.save();c.beginPath();c.rect(0,horizon,w,h-horizon);c.clip();c.globalAlpha=options.alpha??.92;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 for(let y=horizon;y<h;y+=step){
  const row=perspectivePanelRow(d,w,h,y,options),next=perspectivePanelRow(d,w,h,Math.min(h-1,y+step),options);
  const sourceY=Math.floor(row.sourceY*image.naturalHeight),sourceHeight=Math.max(8,Math.min(image.naturalHeight-sourceY,Math.ceil((next.sourceY-row.sourceY)*image.naturalHeight)+6));
  const sourceX=Math.floor(row.sourceX*image.naturalWidth),firstSource=image.naturalWidth-sourceX,firstWidth=row.width*(firstSource/image.naturalWidth);
  c.drawImage(image,sourceX,sourceY,firstSource,sourceHeight,row.left,y,firstWidth,step+1);
  if(sourceX)c.drawImage(image,0,sourceY,sourceX,sourceHeight,row.left+firstWidth,y,row.width-firstWidth+1,step+1);
 }
 c.restore();
}

export function drawPerspectiveTexture(c,image,w,h,d,kind='floor',options={},legacyAlpha){
 if(!image?.naturalWidth)return;
 const settings=settingsFor(options,legacyAlpha),alpha=settings.alpha;
 const horizon=Math.floor(h*.5),start=kind==='ceiling'?0:horizon,end=kind==='ceiling'?horizon:h;
 c.save();c.beginPath();c.rect(0,start,w,end-start);c.clip();c.globalAlpha=alpha;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 for(let y=start;y<end;y+=2){const row=surfaceRow(d,w,h,y,kind,settings),next=surfaceRow(d,w,h,Math.min(end-1,y+2),kind,settings),band=settings.averageBands?textureSampleBand(row.sourceY,next.sourceY,image.naturalHeight):{y:Math.min(image.naturalHeight-2,Math.floor(row.sourceY*(image.naturalHeight-2))),height:2};let x=row.offset%row.tileWidth;if(x>0)x-=row.tileWidth;for(;x<w;x+=row.tileWidth)c.drawImage(image,0,band.y,image.naturalWidth,band.height,x,y,row.tileWidth+1,2);}
 c.restore();
}
