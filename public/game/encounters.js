import {planetaryDungeon,planetaryLevel,planetaryPool,planetaryBoss} from './planetary-monsters.js';
import {depthPool,depthWeight} from './dungeon-populations.js';
import {dungeonFloors} from './dungeon-depths.js';
import {nightEnemy} from './world-clock.js';
import {GROVE_ENEMIES} from './wild-sites.js';
import {ENEMIES,DUNGEON_LEVELS,monsterStats} from './bestiary.js';
import {DUNGEONS} from './content.js';
import {BOTTOMLESS_PIT,pitEncounter} from './bottomless-pit.js';
import {PUTRID_PALACE,wangEncounter} from './royal-trials.js';
import {briarThegn} from './briar-animals.js';
import {BARRENS_ENEMIES,isWhisperingBarrens} from './whispering-barrens.js';
import {SULFUR_ENEMIES,isSulfurMarsh} from './sulfur-marsh.js';
import {COPPER_GOBLINS,isCopperWastes} from './copper-wastes.js';
import {DAVEY_JONES_ID,HAUNTED_SHIPYARD_ID} from './haunted-shipyard.js';
import {TITANIUS_ENEMIES,TITANIUS_UNDEAD,titaniusArea,titaniusCave} from './titanius.js';
import {minorSiteDefinition} from './minor-sites.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const REGION_MIN_LEVELS=[1,8,16,26],REGION_MAX_TARGETS=[24,32,44,58],REGION_DUNGEON_BONUS=[0,4,9,16];
export const wildernessTarget=s=>{const region=clamp(s.region||0,0,3);return clamp(REGION_MIN_LEVELS[region]+Math.floor((s.level-1)*.85),REGION_MIN_LEVELS[region],REGION_MAX_TARGETS[region]);};
export function encounterPool(s){if(s.dungeon?.site==='firedrak')return [{id:'firedrak-imp',name:'Firedrak Imp',level:5,kind:'swift',element:'fire',weakness:'quick strikes'},{id:'firedrak-elemental',name:'Fire Elemental',level:8,kind:'brute',element:'fire',weakness:'steady pressure'}];if(s.dungeon?.site==='minor-site'){const site=minorSiteDefinition(s.dungeon.minorId);if(site?.area==='wild-11'&&site.kind==='cemetery')return TITANIUS_UNDEAD;if(site?.area==='wild-11'&&site.occupant==='ogre')return TITANIUS_ENEMIES.filter(enemy=>enemy.ogre);}if(titaniusCave(s.dungeon))return TITANIUS_ENEMIES.filter(enemy=>enemy.ogre);if(titaniusArea(s)&&s.mode==='world')return TITANIUS_ENEMIES;if(isWhisperingBarrens(s))return BARRENS_ENEMIES;if(isSulfurMarsh(s))return SULFUR_ENEMIES;if(isCopperWastes(s))return COPPER_GOBLINS;if(s.mode==='dungeon'&&planetaryDungeon(s.dungeon))return planetaryPool(s.dungeon,ENEMIES);return s.mode==='dungeon'&&s.dungeon.site==='elf-village'?GROVE_ENEMIES:s.mode==='dungeon'?depthPool(s,ENEMIES.filter(m=>m.dungeon===s.dungeon.index||m.legacyDungeon===s.dungeon.index),dungeonFloors(s.dungeon)):ENEMIES.filter(m=>m.wild&&m.region===s.region);}
function baseEncounter(s,roll,boss=false,guard=false){
 if(boss&&s.dungeon?.site===HAUNTED_SHIPYARD_ID)return {speciesId:DAVEY_JONES_ID,name:'Davey Jones',level:58,hp:980,maxHp:980,attack:118,armor:38,gold:600,xp:850,kind:'spectral',element:'frost',undead:true,weakness:'DemonSlayer steel and fire',boss:true,guard:false,firstContact:true};
 if(boss&&s.dungeon?.site==='firedrak')return {speciesId:'drake-defiler',name:'Drake the Defiler',level:25,hp:650,maxHp:650,attack:60,armor:18,gold:300,xp:500,kind:'caster',element:'fire',weakness:'steady pressure',boss:true,firstContact:true};
 if(guard)return {speciesId:'royal-pursuer',name:"King Malachi the Ineffable's Royal Guard",level:50,hp:900,maxHp:900,attack:110,armor:45,element:'fire',gold:170,xp:200,kind:'armored',weakness:'steady pressure',boss:false,guard:true,firstContact:true};
 if(s.dungeon?.site===BOTTOMLESS_PIT.id)return pitEncounter(s.dungeon,roll,boss);
 if(boss&&s.dungeon?.site===PUTRID_PALACE.id)return wangEncounter();
 if(boss&&planetaryDungeon(s.dungeon)){const m=planetaryBoss(s.dungeon,ENEMIES),stats=monsterStats(m,m.level),hp=Math.round(stats.hp*1.6);return {...m,...stats,speciesId:m.id,hp,maxHp:hp,attack:Math.round(stats.attack*1.2),armor:stats.armor+6,gold:m.level*3,xp:m.level*15,weakness:m.weakness,boss:true,guard:false,firstContact:true};}
 if(s.dungeon?.expedition?.startsWith('wild-0-cave-'))return briarThegn(s,roll,boss);
 if(boss&&s.dungeon?.expedition){const level=8+s.region*8+s.dungeon.floor*2,ogre=titaniusCave(s.dungeon);return {speciesId:ogre?'titanius-ogre-chief':'royal-pursuer',name:ogre?'Ogre War Chief':s.dungeon.expedition.startsWith('planet-')?'Alien Vault Sentinel':'Forgotten Cave Guardian',level,hp:100+level*10,maxHp:100+level*10,attack:10+level*2,armor:Math.floor(level/2),gold:level*3,xp:level*15,kind:'armored',weakness:'steady pressure',boss:true,firstContact:true};}
 if(boss&&s.dungeon?.site==='elf-village')return {speciesId:'haghilda',name:'Haghilda the Snot',level:12,hp:260,maxHp:260,attack:29,armor:8,gold:350,xp:260,kind:'brute',weakness:'The Holy Pepper Grenade',boss:true,guard:false,firstContact:true};
 if(boss&&s.dungeon?.index===1)return {speciesId:'rock-troll',name:'Rock Troll',level:12,hp:260,maxHp:260,attack:29,armor:10,gold:250,xp:260,kind:'armored',weakness:'steady pressure',boss:true,guard:false,firstContact:true};
 if(boss&&s.dungeon?.index===5){const level=50,stats=monsterStats({kind:'brute'},level);return {...stats,speciesId:'leviathan-levity',name:'The Leviathan of Levity',level,hp:stats.hp+200,maxHp:stats.hp+200,attack:stats.attack,armor:18,gold:300,xp:500,boss:true,guard:false,kind:'brute',weakness:'guard then counter',firstContact:true,breathCooldown:0};}
 if(boss&&s.dungeon?.index===6){const level=DUNGEON_LEVELS[6]+s.dungeon.floor*2+6,stats=monsterStats({kind:'brute'},level);return {...stats,speciesId:'depth-6-necromancer',name:'The Last Foreman, Necromancer of the Sepulchre',level,maxHp:stats.hp,boss:true,guard:false,kind:'spectral',weakness:'steady pressure',firstContact:true};}
 if(boss){const d=DUNGEONS[s.dungeon.index],level=DUNGEON_LEVELS[s.dungeon.index]+6;const stats={hp:60+level*8,attack:7+Math.floor(level*1.5),armor:Math.floor(level*.3),gold:80+level*7,xp:50+level*5};return {...stats,maxHp:stats.hp,name:d.boss,level,boss:true,guard:false,kind:'brute',weakness:'steady pressure',firstContact:true};}
 const pool=encounterPool(s),inDungeon=s.mode==='dungeon',target=wildernessTarget(s),last=s.flags?.lastSpecies;
 const weights=pool.map(m=>(inDungeon&&!s.dungeon.site&&!planetaryDungeon(s.dungeon)?depthWeight(s,m,dungeonFloors(s.dungeon)):inDungeon?1:1/(1+Math.abs(m.level-target))**2)*(m.id===last&&pool.length>1?0:1));
 let ticket=clamp(roll,0,.999999)*weights.reduce((a,b)=>a+b,0),m=pool.at(-1);for(let i=0;i<pool.length;i++){ticket-=weights[i];if(ticket<0){m=pool[i];break;}}
 // Depth has an absolute difficulty; revisiting does not secretly scale a dungeon to the hero.
 const region=clamp(s.region||0,0,3),regionalBonus=inDungeon&&!planetaryDungeon(s.dungeon)?REGION_DUNGEON_BONUS[region]:0;
 const level=inDungeon&&planetaryDungeon(s.dungeon)?planetaryLevel(s.dungeon,m):inDungeon?m.level+regionalBonus+(s.dungeon.index===1&&!s.dungeon.site?s.dungeon.floor:s.dungeon.floor*2):clamp(Math.round(m.level*.15+target*.85),REGION_MIN_LEVELS[region],REGION_MAX_TARGETS[region]+2),stats=monsterStats(m,level);
 return {...stats,gold:level+Math.floor(clamp((roll*7919)%1,0,.999999)*(2*level+3)),speciesId:m.id,name:m.name,level,maxHp:stats.hp,kind:m.kind,element:m.element,attackType:m.attackType,undead:!!m.undead,demon:!!m.demon,weakness:m.weakness,boss:false,guard:false,firstContact:true};
}

export function buildEncounter(s,roll,boss=false,guard=false){return nightEnemy(s,baseEncounter(s,roll,boss,guard));}
