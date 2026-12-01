import {isMossyGlobeShrine} from './red-globe.js';
import {isOpenAirCemetery,minorSiteDefinition} from './minor-sites.js';
import {minorDungeonMap} from './minor-dungeons.js';
import {effectiveAttributes} from './attributes.js';
import {TREASURE_ITEMS} from './treasure.js';
import {seeHiddenBonus} from './see-hidden.js';
import {isBarrensShrine} from './whispering-barrens.js';
import {estateSecretStash,isPelagosEstateDungeon} from './pelagos-estates.js';

export function secretAlcove(d,map,{originalLayout=false,state=null}={}){
 if(isMossyGlobeShrine(d))return d.secretRoom||{x:2,y:8};
 const site=d.site==='minor-site'?minorSiteDefinition(d.minorId):null,barrensShrine=isBarrensShrine(d)&&site?.kind==='ruinedShrine',estate=isPelagosEstateDungeon(d),kobold=d.site==='minor-site'&&['koboldCave','cemetery','tunnel'].includes(site?.kind),minorSecret=kobold||barrensShrine||estate;
 if(barrensShrine&&state&&(state.alignment??0)<=0)return null;
 if(d.royal||d.ship||d.expedition||d.site&&!minorSecret||!minorSecret&&(d.floor+1)%5!==0)return null;
 if(d.secretRoom)return d.secretRoom;
 if(!originalLayout&&isOpenAirCemetery(d))map=minorDungeonMap(d,{courtyard:false});
 const cells=[];
 // Preserve the original even-grid choice for existing main-dungeon saves.
 for(let y=kobold?1:2;y<14-(kobold?0:1);y+=kobold?1:2)for(let x=kobold?1:2;x<14-(kobold?0:1);x+=kobold?1:2){
  if(map[y]?.[x]!==1)continue;
  const open=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>map[y+dy]?.[x+dx]!==undefined&&map[y+dy][x+dx]!==1).length;
  if(open===1)cells.push({x,y});
 }
 return cells.length?cells[((d.index||0)*11+d.floor*7)%cells.length]:null;
}
export function secretAlcoves(d,map){
 if(d.site==='minor-site'&&minorSiteDefinition(d.minorId)?.kind==='koboldCave')map=minorDungeonMap(d);
 const first=secretAlcove({...d,secretRoom:undefined},map);
 if(!first)return [];
 const site=d.site==='minor-site'?minorSiteDefinition(d.minorId):null;
 if(site?.kind!=='koboldCave')return [first];
 const cells=[];
 for(let y=1;y<14;y++)for(let x=1;x<14;x++){
  if(map[y]?.[x]!==1||Math.abs(x-first.x)+Math.abs(y-first.y)<4)continue;
  if([[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>map[y+dy]?.[x+dx]!==undefined&&map[y+dy][x+dx]!==1).length===1)cells.push({x,y});
 }
 const second=cells.length?cells[(site.seed+d.floor*7)%cells.length]:null;
 return second?[first,second]:[first];
}
export function secretMap(d,map){if(!d.secretRoom&&!d.secretRoom2)return map;const copy=map.map(row=>[...row]);for(const room of [d.secretRoom,d.secretRoom2])if(room)copy[room.y][room.x]=0;if(isMossyGlobeShrine(d)&&d.secretRoom)for(let y=6;y<=10;y++)copy[y][1]=0;return copy;}
export function secretRoomKey(d){
 if(isMossyGlobeShrine(d))return 'minor:'+d.minorId+':'+d.floor;
 if(isPelagosEstateDungeon(d))return 'minor:'+d.minorId+':'+d.floor;
 if(d.royal||d.ship||d.expedition||d.site&&d.site!=='minor-site'||d.site==='minor-site'&&!['koboldCave','cemetery','tunnel'].includes(minorSiteDefinition(d.minorId)?.kind)&&!isBarrensShrine(d))return null;
 return (d.site==='minor-site'?'minor:'+d.minorId:d.index)+':'+d.floor;
}
export function secretDungeonForKey(key){
 const normal=/^([0-7]):([0-9]{1,2})$/.exec(key);
 if(normal)return {index:Number(normal[1]),floor:Number(normal[2])};
 const minor=/^minor:(minor-(?:r[0-3]|w(?:[0-9]|1[01]))-\d+):([0-4])$/.exec(key);
 const site=minor&&minorSiteDefinition(minor[1]);
 return (['koboldCave','cemetery','tunnel','ruinedEstate'].includes(site?.kind)||site?.kind==='ruinedShrine'&&/^minor-w2-/.test(site.id)||isMossyGlobeShrine({site:'minor-site',minorId:site?.id}))&&Number(minor[2])<site.floors?{site:'minor-site',minorId:site.id,index:site.index,floor:Number(minor[2])}:null;
}
// Read equipped attribute bonuses only when calculating a check. Importing the
// full items module here makes its eager weapon registry run before treasure
// has initialized when treasure itself is the application's entry point.
export function seeHiddenChance(s){return Math.min(.95,.10+effectiveAttributes(s,id=>TREASURE_ITEMS[id]).intelligence*.01+seeHiddenBonus(s));}
export function hiddenSecretNearby(s,map){
 if(s.mode!=='dungeon'||!s.dungeon)return null;
 const rooms=secretAlcoves(s.dungeon,map);
 return rooms.find((room,i)=>!s.dungeon[i?'secretRoom2':'secretRoom']&&Math.abs(room.x-s.dungeon.x)+Math.abs(room.y-s.dungeon.y)===1)||null;
}
export function revealSecretRoom(s,room){
 const index=secretAlcoves(s.dungeon,minorDungeonMap(s.dungeon)).findIndex(r=>r.x===room.x&&r.y===room.y);
 const second=index===1,key=secretRoomKey(s.dungeon);
 s.dungeon[second?'secretRoom2':'secretRoom']={...room};s.flags[(second?'secretRoom2:':'secretRoom:')+key]={...room};
}
export function secretStash(s){
 const d=s.dungeon;
 if((!d?.secretRoom&&!d?.secretRoom2)||d.site!=='minor-site')return [];
 if(isPelagosEstateDungeon(d))return estateSecretStash(s);
 if(isMossyGlobeShrine(d)){const id=secretRoomKey(d)+':globe-chest';return [{x:1,y:7,id,item:'small-ruby',items:['small-ruby'],gold:50,rarity:'rare',trap:false,opened:!!s.openedChests?.includes(id)}];}
 const site=minorSiteDefinition(d.minorId);
 if(site.kind==='ruinedShrine'&&/^minor-w2-/.test(site.id)){
  const id=secretRoomKey(d)+':sanctuary',items=['legendary-ultra-healing','demon-slayer-longsword','arrows-of-truth',...(site.id.endsWith('-1')?['last-knight-journal']:[])];
  return [{...d.secretRoom,id,item:items[0],items,rarity:'legendary',gold:0,trap:false,opened:!!s.openedChests?.includes(id)}];
 }
 if(!['koboldCave','cemetery','tunnel'].includes(site?.kind))return [];
 if(site.kind==='tunnel'){
  const id=secretRoomKey(d)+':secret',items=['miners-cap','small-sapphire','old-lockpicks'].filter(item=>TREASURE_ITEMS[item]);
  return [{...d.secretRoom,id,item:items[0]??null,items,rarity:'rare',gold:30,trap:false,opened:!!s.openedChests?.includes(id)}];
 }
 if(site.kind==='cemetery'){const id=secretRoomKey(d)+':secret',items=['rare-ring-'+Math.min(3,site.region+1),'small-diamond'];return [{...d.secretRoom,id,item:items[0],items,rarity:'rare',gold:120+site.region*50,trap:false,sarcophagus:true,opened:!!s.openedChests?.includes(id)}];}
 const id=secretRoomKey(d)+':secret',items=['common-lesser-healing',['small-emerald','small-pearl','small-sapphire'][site.seed%3]];
 const first=d.secretRoom?[{...d.secretRoom,id,item:items[0],items,rarity:'common',gold:25+site.region*10,trap:true,opened:!!s.openedChests?.includes(id)}]:[];
 if(!d.secretRoom2)return first;
 const secondId=id+'2',secondItems=['common-greater-healing','small-diamond'].filter(item=>TREASURE_ITEMS[item]);
 return [...first,{...d.secretRoom2,id:secondId,item:secondItems[0],items:secondItems,rarity:'rare',gold:55+site.region*15,trap:false,opened:!!s.openedChests?.includes(secondId)}];
}
