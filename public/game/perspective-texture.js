const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const fract=value=>value-Math.floor(value);

export function surfaceRow(d,w,h,y,kind='floor',repeats=4){
 const horizon=h*.5,span=kind==='ceiling'?horizon:h-horizon;
 const depth=Math.max(.035,Math.abs(y-horizon)/span),distance=.58/depth;
 const pixelsPerWorld=w/(distance*1.7),tileWidth=Math.max(14,Math.min(w*.12,pixelsPerWorld/repeats));
 const [dx,dy]=DIRS[d.dir]||DIRS[0],rightX=-dy,rightY=dx,px=(d.x??0)+.5,py=(d.y??0)+.5;
 return {tileWidth,offset:-fract((px*rightX+py*rightY)*repeats)*tileWidth,sourceY:fract((px*dx+py*dy+distance)*repeats)};
}

export function drawPerspectiveTexture(c,image,w,h,d,kind='floor',repeats=4,alpha=.9){
 if(!image?.naturalWidth)return;
 const horizon=Math.floor(h*.5),start=kind==='ceiling'?0:horizon,end=kind==='ceiling'?horizon:h;
 c.save();c.beginPath();c.rect(0,start,w,end-start);c.clip();c.globalAlpha=alpha;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 for(let y=start;y<end;y+=2){const row=surfaceRow(d,w,h,y,kind,repeats),sourceY=Math.min(image.naturalHeight-2,Math.floor(row.sourceY*(image.naturalHeight-2)));let x=row.offset%row.tileWidth;if(x>0)x-=row.tileWidth;for(;x<w;x+=row.tileWidth)c.drawImage(image,0,sourceY,image.naturalWidth,2,x,y,row.tileWidth+1,2);}
 c.restore();
}
