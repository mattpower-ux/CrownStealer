import {drawMetalTube} from './spaceship-scenery.js';
import {drawCoffinSprite} from './coffin-art.js';
import {dungeonChests} from './treasure.js';
const realisticChest=typeof Image==='undefined'?null:new Image();
if(realisticChest)realisticChest.src='/assets/treasure-chest-realistic-v2.webp';
const realisticOpenChest=typeof Image==='undefined'?null:new Image();
if(realisticOpenChest)realisticOpenChest.src='/assets/treasure-chest-realistic-open-v1.webp';
function drawDestroyedChest(c,size){
 c.fillStyle='#211a16';c.beginPath();c.ellipse(0,-size*.08,size*.47,size*.15,0,0,Math.PI*2);c.fill();
 for(let i=0;i<7;i++){const x=size*((i*17%13)/14-.43),y=-size*(.12+(i*7%6)/24),r=size*(.07+(i%3)*.03);c.fillStyle=i%2?'#4a3024':'#73513a';c.beginPath();c.moveTo(x-r,y+r*.4);c.lineTo(x-r*.4,y-r);c.lineTo(x+r,y-r*.2);c.lineTo(x+r*.2,y+r*.7);c.closePath();c.fill();}
}
function visibleDungeonChests(w,h,s,map,dx,dy){
 const visible=[];
 for(const chest of dungeonChests(s,map)){
  const rx=chest.x-s.dungeon.x,ry=chest.y-s.dungeon.y,depth=rx*dx+ry*dy,side=-rx*dy+ry*dx,here=rx===0&&ry===0;
  // Once the player stands on a chest it is underfoot, never floating in front
  // of every facing direction. Interaction controls still allow it to open.
  if(here||depth<=0||Math.abs(side/depth)>.65)continue;
  const distance=Math.hypot(rx,ry);let blocked=false;
  for(let t=.1;t<distance;t+=.12)if(map[Math.floor(s.dungeon.y+.5+ry*t/distance)]?.[Math.floor(s.dungeon.x+.5+rx*t/distance)]===1){blocked=true;break;}
  if(!blocked)visible.push({...chest,depth,here:false,side});
 }
 visible.sort((a,b)=>b.depth-a.depth);
 return visible.map(box=>{const size=Math.min(w*.32,h*.32/box.depth),x=w*.5+box.side/box.depth*w*.72,y=Math.min(h*.86,h*.5+h*.36/box.depth);return {...box,size,x,y};});
}
export function dungeonChestTargets(w,h,s,map,dx,dy){
 return visibleDungeonChests(w,h,s,map,dx,dy).filter(box=>!box.opened).map(box=>({id:box.id,x:box.x,y:box.y-box.size*.35,radius:Math.max(28,box.size*.72)}));
}
export function drawDungeonChests(c,w,h,s,map,dx,dy,customChest=null){
 const style=s.dungeon.site==='elf-village'?['#49674c','#789669','#b6a277']:s.dungeon.royal==='sewer'?['#535646','#7e8064','#9b6846']:[['#805535','#b58b59','#d4b57c'],['#684644','#976d59','#a9b4bd'],['#4b6570','#7b96a0','#d0c9a3'],['#5e5474','#9586ad','#c2d6e9']][s.region];
 for(const box of visibleDungeonChests(w,h,s,map,dx,dy)){const {size,x,y}=box;c.save();c.translate(x,y);c.fillStyle='#0007';c.beginPath();c.ellipse(0,size*.085,size*.46,size*.075,0,0,Math.PI*2);c.fill();if(s.flags?.['chestDestroyed:'+box.id]){drawDestroyedChest(c,size);c.restore();continue;}if(customChest){customChest(c,size,box.opened,box);c.restore();continue;}if(s.dungeon.ship||s.dungeon.expedition?.startsWith('planet-')){if(!drawCoffinSprite(c,size,box.opened,'metal'))drawMetalTube(c,size,box.opened);c.restore();continue;}if(box.opened&&realisticOpenChest?.complete&&realisticOpenChest.naturalWidth){c.drawImage(realisticOpenChest,-size*.67,-size*.8,size*1.34,size*.89);c.restore();continue;}if(!box.opened&&realisticChest?.complete&&realisticChest.naturalWidth){c.drawImage(realisticChest,-size*.675,-size*.81,size*1.35,size*.9);c.restore();continue;}c.fillStyle=box.opened?'#35271c':style[0];c.strokeStyle='#24180f';c.lineWidth=Math.max(1,size*.025);c.fillRect(-size*.5,-size*.43,size,size*.43);c.strokeRect(-size*.5,-size*.43,size,size*.43);c.fillStyle=box.opened?'#36291d':style[1];c.beginPath();c.moveTo(-size*.5,-size*.43);c.lineTo(-size*.37,-size*(box.opened?.82:.62));c.lineTo(size*.37,-size*(box.opened?.82:.62));c.lineTo(size*.5,-size*.43);c.closePath();c.fill();c.stroke();c.fillStyle=style[2];for(const xx of (s.dungeon.index%2?[-.4,-.03,.34]:[-.32,.25]))c.fillRect(size*xx,-size*.59,size*.07,size*.59);c.fillStyle=box.opened?'#15110e':'#e4bd6b';c.fillRect(-size*.09,-size*.41,size*.18,size*.18);c.fillStyle='#24180f';c.fillRect(-size*.02,-size*.36,size*.04,size*.08);c.restore();}
}
