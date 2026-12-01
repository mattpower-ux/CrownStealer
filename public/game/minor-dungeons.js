import {isSplitRock} from './kerrbear.js';
import {MONSTER_BY_ID,monsterStats} from './bestiary.js';
import {isOpenAirCemetery,minorSiteDefinition} from './minor-sites.js';
import {secretAlcove} from './secret-alcoves.js';
import {GROVE_ENEMIES} from './wild-sites.js';
import {shrineForDungeon,charityPitMap} from './shrine-deities.js';
import {estateContainers,estateDungeonMap,isPelagosEstateDungeon} from './pelagos-estates.js';
import {BARRENS_ENEMIES} from './whispering-barrens.js';
import {TITANIUS_UNDEAD} from './titanius.js';

const guardians={
  koboldCave:{id:'grove-goblin',name:'Kobold Cave Watcher',kind:'swift',weakness:'quick strikes',art:{sheet:'monsters-grove',index:0}},
  ruinedShrine:{...MONSTER_BY_ID['bell-gargoyle'],name:'Shrine Gargoyle'},
  cemetery:{...MONSTER_BY_ID['depth-0-skeleton-warrior'],name:'Cemetery Skeleton'},
};
const caveGuardians={
  thegn:[{id:'lizard-thegn',name:'Lizard Thegn Hunter',kind:'swift',weakness:'guard then counter',attackType:'ranged'},
    {id:'lizard-thegn',name:'Lizard Thegn Wagonguard',kind:'armored',weakness:'guard then counter'}],
  goblin:[{...GROVE_ENEMIES[0],name:'Goblin Digger'},GROVE_ENEMIES[1],GROVE_ENEMIES[2]],
  troll:[{id:'cave-troll',name:'Cave Troll',kind:'brute',weakness:'guard then counter',art:{sheet:'bridge-troll',index:0}}],
  ogre:[{id:'titanius-ogre',name:'War Ogre',kind:'brute',weakness:'quick strikes',art:{sheet:'dungeon-monsters',index:9}}],
  fireImp:[{id:'firedrak-imp',name:'Fire Imp',kind:'swift',element:'fire',weakness:'quick strikes',art:{sheet:'firedrak-monsters',index:0}}],
  wyrm:[
    {...MONSTER_BY_ID['ember-drake'],name:'Coal-Eating Wyrm',element:'fire',attackType:'ranged'},
    {...MONSTER_BY_ID['ember-drake'],name:'Lava-Rock Wyrm',element:'fire',attackType:'ranged'},
  ],
  demon:BARRENS_ENEMIES,
};
const caveGuardianLevels={thegn:7,goblin:16,troll:26,ogre:35,fireImp:8,wyrm:10,demon:16};
const gearKinds=new Set(['weapon','armor','ring','necklace','shield','head','hands','boots']);

// The waypoints double as room centers. A zero-sized room leaves a corridor bend.
const layouts={
  koboldCave:offset=>[[1,1],[4,3,1,1],[5,8+offset,1,1],[10,10],[13,13,1,1]],
  ruinedShrine:offset=>[[1,1],[7+offset,3,2,1],[7+offset,8,2,2],[11,10],[13,13,1,1]],
  cemetery:offset=>[[1,1],[3,4+offset,1,2],[10,7+offset,2,1],[11,11],[13,13,1,1]],
  tunnel:offset=>[[1,1],[4+offset,4],[10,9+offset],[13,13]],
};

function definitionFor(d) {
  if(d?.site!=='minor-site')return null;
  const site=minorSiteDefinition(d.minorId);
  return site&&Number.isInteger(d.floor)&&d.floor>=0&&d.floor<site.floors?site:null;
}

export function minorDungeonMap(d,{courtyard=true}={}) {
  if(d.charityPit)return charityPitMap();
  if(isPelagosEstateDungeon(d))return estateDungeonMap(d);
  const map=Array.from({length:15},()=>Array(15).fill(1));
  const site=definitionFor(d);
  if(!site)return map;

  const offset=(Math.floor(site.seed/3)+d.floor)%3;
  const transpose=(site.seed+d.floor)%2===1;
  const rooms=layouts[site.kind](offset);
  const carve=(left,top,right,bottom)=>{
    for(let y=top;y<=Math.min(13,bottom);y++)for(let x=left;x<=Math.min(13,right);x++){
      if(transpose)map[x][y]=0;
      else map[y][x]=0;
    }
  };
  for(const [i,[x,y,w=0,h=0]] of rooms.entries()){
    carve(x-w,y-h,x+w,y+h);
    if(i===0)continue;
    const [fromX,fromY]=rooms[i-1];
    carve(fromX,fromY,x,fromY);
    carve(x,fromY,x,y);
  }
  if(site.kind==='koboldCave'){
    // Keep the old route and open one of three deterministic additions around
    // it. Old saves therefore remain on connected floor while new caves read
    // as round grottos, forked chambers, or a long narrow throat with pockets.
    const variant=(site.seed+d.floor)%3;
    const layoutsByVariant=[
      [[3.3,3.1,3.25,2.8+offset*.15],[6.6+offset*.35,7.1,3.8,3.8],[10.8,10.9,3.2+offset*.1,3.3]],
      [[3.1,4.2,3.1,3.5],[8.1,7.1,3.3,2.6],[10.9,3.5,2.1,2.2],[11.1,11.2,2.5,2.1]],
      [[2.8,3.2,2.4,3.2],[6.4,7.0,2.1,4.0],[10.8,10.7,3.2,2.6]],
    ][variant];
    for(let y=1;y<=13;y++)for(let x=1;x<=13;x++){
      if(layoutsByVariant.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1))carve(x,y,x,y);
    }
    if(variant===1){
      carve(8,6,11,6);carve(10,4,10,6); // forked upper chamber
    }else if(variant===2){
      carve(5,5,5,9);carve(5,7,8,7); // a cramped throat between larger pockets
    }
  }
  // Open a broad ceremonial room without removing any old walkable tiles.
  if(site.kind==='ruinedShrine')for(let y=4;y<=11;y++)for(let x=3;x<=11;x++)map[y][x]=0;
  if(site.kind==='tunnel'){
    // Short blind spurs branch from the old connected route; existing saves stay walkable.
    const bx=4+offset;carve(bx,2,bx+3,2);carve(bx,2,bx,4);
    carve(7,9+offset,10,9+offset);carve(7,9+offset,7,13);
    // A second blind nook makes each tunnel feel like a throat with a choice,
    // and leaves a one-wall-deep alcove for its secret cache.
    carve(10,5+offset,12,5+offset);carve(12,5+offset,12,7+offset);
  }
  map[1][1]=3;
  map[13][13]=2;
  if(courtyard&&isOpenAirCemetery(d)){
    const secret=secretAlcove(d,map,{originalLayout:true});
    for(let y=1;y<=13;y++)for(let x=1;x<=13;x++){
      // Preserve the old secret door and its surrounding masonry.
      if(map[y][x]===1&&(!secret||Math.abs(x-secret.x)+Math.abs(y-secret.y)>1))map[y][x]=0;
    }
    // Above-ground burial vaults stand shoulder-high to the camera and make
    // the cemetery a set of narrow processional lanes rather than an empty yard.
    const vaultBlocks=[[3,2,4,5],[3,8,4,12],[7,3,8,7],[7,10,8,12],[11,2,12,5],[11,8,12,11]];
    for(const [left,top,right,bottom] of vaultBlocks)for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      if(!secret||Math.abs(x-secret.x)+Math.abs(y-secret.y)>1)map[y][x]=1;
    }
    map[1][1]=3;map[13][13]=2;
  }
  return map;
}

export function minorDungeonChests(s,items) {
  if(s.dungeon?.charityPit)return [];
  const d=s.dungeon,site=definitionFor(d);
 if(isPelagosEstateDungeon(d))return estateContainers(s,minorDungeonMap(d),items);
  if(!site||(site.kind!=='cemetery'&&(d.floor!==site.floors-1||(!site.treasure&&!site.trapped))))return [];

  const id=`minor:${site.id}:${d.floor}`;
  const found=[];
  let gold=0;
  if(site.treasure||site.kind==='cemetery'){
    let seed=((s.treasureSeed??187441)^Math.imul(site.seed+1,0x9e3779b1)^d.floor)>>>0;
    const roll=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const choose=pool=>pool[Math.floor(roll()*pool.length)];
    const tier=Math.min(3,site.region+1);
    const gear=Object.values(items).filter(item=>gearKinds.has(item.kind)&&item.tier===tier&&
      !item.unique&&!item.encounterOnly&&!item.bottomOnly&&!item.alien&&!item.elven&&!item.lowLoot&&!item.minLevel);
    const rarity=roll()<.3?'rare':'common';
    const primary=choose(gear.filter(item=>item.rarity===rarity).sort((a,b)=>a.id.localeCompare(b.id)));
    if(primary)found.push(primary.id);
    const gems=['small-emerald','small-pearl','small-sapphire','small-diamond'].filter(id=>items[id]);
    if(!primary||roll()<.35){
      const gem=choose(gems);
      if(gem)found.push(gem);
    }
    gold=20+site.region*12+d.floor*5+Math.floor(roll()*16);
  }
  const deity=shrineForDungeon(d);
  if(site.treasure&&deity?.loot){const gifts=deity.loot.filter(id=>items[id]);if(gifts.length)found.splice(0,found.length,...gifts);}
  if(site.kind==='tunnel'){found.splice(0,found.length,...['tusk-mountain-history','armyates-scroll','old-lockpicks','small-sapphire','rusty-mountain-sword','miners-cap'].filter(id=>items[id]));gold=45;}
  if(site.kind==='ruinedShrine'&&site.treasure&&items['ancient-shrine-tablet'])found.push('ancient-shrine-tablet');
  return [{
    id,x:13,y:13,item:found[0]??null,items:found,rarity:items[found[0]]?.rarity??'common',
    gold,trap:site.trapped,opened:s.openedChests?.includes(id)??false,
  }];
}

export function minorGuardian(s) {
  const d=s.dungeon,site=definitionFor(d);
  const shrineGuardian=shrineForDungeon(d)?.guardian;
  if(isSplitRock(d)||site?.story||!site||!site.guarded&&!shrineGuardian||d.floor!==site.floors-1)return null;
  const inhabitants=caveGuardians[site.occupant];
  const giantGrave=site.area==='wild-11'&&site.kind==='cemetery';
  const species=inhabitants?inhabitants[site.seed%inhabitants.length]:giantGrave?TITANIUS_UNDEAD[2+site.seed%3]:shrineGuardian||guardians[site.kind];
  const level=giantGrave?species.level+d.floor:(caveGuardianLevels[site.occupant]??[2,7,13,20][site.region])+d.floor;
  const stats=monsterStats(species,level);
  const guardian={
    ...stats,speciesId:species.id,name:species.name,art:species.art,kind:species.kind,
    weakness:species.weakness,appearance:species.appearance,undead:!!species.undead,demon:!!species.demon,level,maxHp:stats.hp,
    ...(inhabitants&&species.element?{element:species.element}:{}),
    ...(inhabitants&&species.attackType?{attackType:species.attackType}:{}),
    firstContact:true,minorGuardian:site.id,
  };
  if(site.occupant==='troll'||site.occupant==='ogre'){
    const groupSize=site.occupant==='ogre'?3+site.seed%2:2+site.seed%2;
    Object.assign(guardian,{
      groupSize,memberHp:stats.hp,hp:stats.hp*groupSize,maxHp:stats.hp*groupSize,gold:stats.gold*groupSize,xp:stats.xp*groupSize,
      variantAssets:site.occupant==='ogre'?['/assets/titanius-war-ogre.webp']:['/assets/cave-troll-eyepatch.webp','/assets/cave-troll-shaggy.webp','/assets/cave-troll-scarred.webp'],
    });
  }
  return guardian;
}
export function hiddenCaveGuardian(s){
 const site=definitionFor(s.dungeon);if(site?.kind!=='koboldCave')return null;
 const pool=caveGuardians[site.occupant]||caveGuardians.goblin;
 const species=pool[(site.seed+1)%pool.length],level=Math.max(2,(caveGuardianLevels[site.occupant]??3)-1+s.dungeon.floor),stats=monsterStats(species,level);
 return {...stats,speciesId:species.id,name:species.name,art:species.art,kind:species.kind,weakness:species.weakness,level,maxHp:stats.hp,firstContact:true,secretCaveEncounter:site.id+':'+s.dungeon.floor};
}
