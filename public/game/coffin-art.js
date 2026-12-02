import {artLoaded} from './art-revision.js';

export const COFFIN_ART={open:'/assets/coffin-variants-open.webp',closed:'/assets/coffin-variants-closed.webp'};
const imageCache=new Map();
const order=['wood','egyptian','metal'];

export function coffinVariantFor(state,chest={}){
 const dungeon=state?.dungeon||{};
 if(dungeon.ship||dungeon.expedition?.startsWith('planet-'))return 'metal';
 const desert=state?.region===1||['wild-2','wild-4','wild-8','planet-0'].includes(state?.exploration?.area);
 if(!desert)return 'wood';
 const id=String(chest.id||`${chest.x||0}:${chest.y||0}`);
 return [...id].reduce((sum,char)=>sum+char.charCodeAt(0),0)%2?'egyptian':'wood';
}

export function drawCoffinSprite(c,size,opened,variant='wood'){
 if(typeof Image==='undefined')return false;
 const src=opened?COFFIN_ART.open:COFFIN_ART.closed;
 let image=imageCache.get(src);
 if(!image){image=new Image();image.decoding='async';image.onload=artLoaded;image.src=src;imageCache.set(src,image);}
 if(!image.complete||!image.naturalWidth)return false;
 const frameWidth=image.naturalWidth/3,index=Math.max(0,order.indexOf(variant));
 c.drawImage(image,frameWidth*index,0,frameWidth,image.naturalHeight,-size*.67,-size*.83,size*1.34,size*.94);
 return true;
}
