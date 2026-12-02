import {shipyardProfile} from './shipyard-view.js';
import {dungeonChestExplosionDamage} from './chest-traps.js';
import {DAVEY_JONES_ID,DROWNED_ADMIRAL_CUTLASS,HAUNTED_SHIPYARD_AREA,HAUNTED_SHIPYARD_ID,hauntedShipyardMap,isHauntedShipyardDungeon} from './haunted-shipyard.js';
import {triggerKoboldSnare,koboldSnareAction,validKoboldSnare} from './kobold-snare.js';
import {silverAcornAction,silverTree,validSilverAcorn} from './silver-acorn.js';
import {redGlobeAction,fulfillRedGlobe,validRedGlobe,cursedByGlobe} from './red-globe.js';
import {prepareEvilRoute,validateEvilRoute} from './evil-route.js';
import {exileEvilRuler,resolvePercivalRound,startPercivalFight} from './percival-reckoning.js';
import {evilCreatureDisposition,evilFearStopsTurn,evilRecognitionLine} from './evil-disposition.js';
import {beginEvilTakeover} from './evil-takeover.js';
import {characterLook} from './character-looks.js';
import {kerrbearAction,kerrbearStrike} from './kerrbear.js';
import {caveStoryAction,finishCaveStoryBattle,validCaveStories,validCaveStoryBattle} from './cave-stories.js';
import {GUARDED_SLEEP,campAmbushChance,idleEncounterChance,canCamp} from './wilderness-camp.js';
import {adjustAlignment,applyAlignmentImpact,alignmentIsNeutral,alignmentPoints} from './alignment.js';
import {DRUID_SITE,DRUID_STAFF,DRUID_SHIELD,ROOTING_POTION,druidHistory,druidOffering,enterDruidGrove,druidKeeper,druidMapIndex,druidKeeperAt,startDruidEnemy,finishDruidEnemy,druidAnswer,rootActive,rootTraveler,validDruidDungeon,validDruidChestId,validDruidProgress} from './druid-grove.js';
import {SAGE_MAZE_ID,SAGE_SCROLL_ID,failSageMaze,sageMap,sageAction,sageSave,validSageState} from './sage-challenge.js';
import {maybeBridgeTroll,bridgeTrollAction,validBridgeTrollState} from './bridge-trolls.js';
import {startMinorResident,validMinorResidents} from './minor-residents.js';
import {lightNearestCemeteryTorch} from './cemetery-light.js';
import {colonyAction,COLONY_GREETING,prepareLeprosy} from './leper-colony.js';
import {isDungeonCombat,battlefieldDistance,isBow,weaponReach,initializeDungeonCombat,validDungeonCombatState,deferDungeonEnemyTurn,resolveDungeonCombatAction} from './dungeon-ranged.js';
import {handleBeansAction,beansBlocksEnemy,tickBeansRound,validBeansState} from './bucket-beans.js';
import {charityAction,percivalTrialAction,validShrineState,shrineOffering,defaceShrine} from './shrine-deities.js';
import {isCemeteryDungeon} from './cemetery-render.js';
import {wizardAction,wizardInvisible,validWizardState,revokeWizard} from './wizard-apprentice.js';
import {TWINKLESTAR_TOWER_ID,twinklestarTowerSite,twinklestarTowerMap,twinklestarEnemy,twinklestarGuardian,validTwinklestarTower} from './twinklestar-tower.js';
import {PELAGIOS_TOWER_ID,PELAGIOS_TOWER_SITE,PELAGIOS_BOSS_AT,SCORNRAVEN_ID,pelagiosTowerSite,pelagiosTowerMap,pelagiosFloorName,pelagiosEnemy,finishPelagiosEnemy,scornravenTurn,validPelagiosTower} from './pelagios-tower.js';
import {PERCIVAL_CASTLE_ID,percivalCastleSite,percivalCastleMap,percivalEnemy,percivalThreat,validPercivalCastle} from './percival-castle.js';
import {wildernessDiscoveries,revealNearbyDiscoveries,searchWildernessDiscovery,validDiscoveryState,robDiscoveryChest} from './wilderness-discoveries.js';
import {validateChampionState,finishChampionChallenge} from './champion-titles.js';
import {merchantFor,canBuyMerchantSupply,canMerchantBuy,isMerchantResaleItem} from './merchant-catalog.js';
import {stockForMerchant} from './merchant-inventory.js';
import {CLIMBING_GEAR,climbingGearDrop,hasClimbingGear} from './exploration-loot.js';
import {BRIAR_AREA,BATTLE_BEAR_HP,briarAnimalMeeting,enterBriarBattle,acceptBriarHelp,androsStrike,androsHurt,ordinaryWildAnimal,refusesEvilTraveler} from './briar-animals.js';
import {strikeHeroGhost} from './hero-help.js';
import {isPaladin,handlePaladinOath,paladinOathBlocks,revokeBrokenOath,turnDead,paladinWeaponMultiplier,validPaladinState} from './paladin-oath.js';
import {POISON_ITEMS,poisonDamage,spendPoisonRound,validWeaponCoating} from './weapon-poisons.js';
import {minorSites,minorSiteDefinition} from './minor-sites.js';
import {minorDungeonMap,minorGuardian,hiddenCaveGuardian} from './minor-dungeons.js';
import {rareGearEffect,randomEncounterMultiplier,randomLegendaryGearLoot} from './rare-gear.js';
import {WILDERNESS_EVENTS,WILDERNESS_EVENT_CHANCE,startWildernessEvent,wildernessEventAction,validateWildernessEvents} from './wilderness-events.js';
import {ROADSIDE_CRYPT,roadsideCryptMap,enterRoadsideCrypt,cryptGuardian,rolandAction,validRolandState,ROLAND_CAVE,AVENGER_SWORD} from './roadside-crypt.js';
import {WORLD_WIDTH,WORLD_HEIGHT,WORLD_MAP_VERSION,worldSize,migrateWorldSize} from './world-size.js';
import {landscapeTile} from './wilderness-landscape.js';
import {halAction,prepareHal,validHalChallenge} from './hal-challenge.js';
import {dragonFlying,dragonSupport,captureDragon,dragonOrder,waitingDragonCheck} from './dragon.js';
import {MOUNTS,DRAGON_BRIDLE,mountFor,prepareMountState,validMountState} from './mounts.js';
import {alienAction,alienDrop,bossRelic} from './alien-loot.js';
import {merchantItemRemaining,recordMerchantPurchase} from './merchant-supplies.js';
import {planetaryAttack} from './planetary-monsters.js';
import {inlandWater,waterAccess,pumpLake} from './nautical.js';
import {SPELL_ITEMS,prepareWands,validateSpellState,castSpellItem,spellItem,randomSpellDrop,undead} from './spell-items.js';
import {rollAttackDamage} from './combat-belt.js';
import {GAG_ITEMS,gagActive,gagDrop,applyGag,HELIUM_REFUSAL} from './gag-potions.js';
import {lowLevelLoot,travelSteps} from './junk-loot.js';
import {secretAlcove,secretAlcoves,secretMap,secretRoomKey,secretDungeonForKey,seeHiddenChance,hiddenSecretNearby,revealSecretRoom} from './secret-alcoves.js';
import {HOUR_MS,DAY_MS,worldTimeMs,prepareClock,expireBuffs,advanceClock,setTimedBuff,wildernessChance,nightEnemy} from './world-clock.js';
import {CHARACTER_FACES,characterCameo,faceChangeBlocked,FACE_CHANGE_REFUSAL} from './character-faces.js';
import {gossipFor} from './gossip.js';
import {migrateRangedGear,randomAttributeLoot} from './treasure.js';
import {CEMETERY_DUNGEONS} from './dungeon-populations.js';
import {allocateAttribute,applyAttributeItem,applyLevelDrain,attributeBenefits,attributeLabel,attributeSave,effectiveAttributes,effectiveLevel,expireAttributeEffects,prepareAttributes,syncAttributeHealth,validateAttributeState,WILDERNESS_RECOVERY_HP,wildernessRecoveryInterval} from './attributes.js';
import {dungeonFloors} from './dungeon-depths.js';
import {dungeonLadders,rememberDungeonLadder} from './dungeon-ladders.js';
import {rememberDungeonExploration} from './dungeon-exploration.js';
import {BOTTOMLESS_PIT,PIT_MAP_SEED,BALROG_ID,BALROG_ATTACKS,BALROG_WHIP,ROYAL_BALROG_TRIAL,pitBottomAction,pitVictory} from './bottomless-pit.js';
import {PUTRID_PALACE,PUTRID_PALACE_SEED,WANG_ID,WANG_TRIAL_DIALOGUE,freeGalen,castGalenRing,turnInWang} from './royal-trials.js';
import {castleChestAt,castleInteractionsAt,castleLayout,castleAction,castleFineFor,castleGuardResponse,castleThievery,exitCastle,validCastleState} from './castle-interiors.js';
import {tryChampionChallenge,arenaAction,arenaVictory,arenaDefeat,arenaStrikeTurn,arenaDefenseBonus,imprisonInArena,preserveArenaAfterTownChange,validArenaState} from './gladiator-arena.js';
import {finishGuardConsultation} from './castle-guard-audience.js';
import {DRAGONSTONE_CHEST_ID,ROYAL_CAMPAIGN_ENDINGS,isRoyalCampaign,royalCampaignObjective,royalCampaignTownAdmission,reportRoyalCampaign,deliverRoyalMessage,chooseRoyalCampaignEnding,royalHeroAction,dismissHeroEncounter,migrateRoyalCampaign,validRoyalCampaignState} from './royal-campaign.js';
import {ROYAL_DUNGEON_ID,ROYAL_DUNGEON_NAME,royalDungeonMap,royalDungeonStairAt,royalDungeonAt,royalDungeonAction,royalDungeonVictory,royalDungeonHeckle,validRoyalDungeonState,leaveRoyalDungeon} from './royal-dungeon.js';
import {atMultiverseTube,SNOUT_ENDING,snoutState} from './snout.js';
import {AREAS,areaFor,areaTile,areaSites,branchGates,teleporterSite,visitedLands,shipMap,expeditionName,explorationAction} from './exploration.js';
import {firehavenAction,firehavenFireResistance,wyrmbaneMultiplier} from './firehaven.js';
import {cityOf,cityTick,cityAction,claimCity,validateCities} from './city-rule.js';
import {WILD_SITES,gameDay,forestMap,mountainTile} from './wild-sites.js';
import {TREASURE_ITEMS,dungeonChests,dungeonMonsterLoot,gearKey,equipmentKeys,equippedAccessories,gearPower,hash,random} from './treasure.js';
import {ROYAL_INTRO,ROYAL_ENDINGS,royalObjective,royalCell,hasRoyalAdmission} from './royal-story.js';
import {buildEncounter} from './encounters.js';
import {demonWeaponMultiplier,truthArrowStrike,truthBurnDamage} from './whispering-barrens.js';
import {casinoAction,validCasino} from './casino.js';
import {townWalkable,townPosition,townPlace,townExitAt} from './town.js';
import {isPebbleRun,PEBBLE_RUN_ID,peeblesAction,peeblesTravelsWith} from './peebles.js';
import {WEAPONS,UNARMED,armorProtection,itemById,isCombatWeapon,isMagicEquipment,merchantBuyPrice,merchantSellPrice,weaponAccuracy,weaponMagicDamage} from './items.js';
import {REGIONS,TOWNS,DUNGEONS,CHAPTERS,ENEMIES,ENDINGS,SIDE_QUESTS} from './content.js';
export const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rand(s){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296;}
function tradePlace(s,a){const traveler=s.flags.travelMerchant;if(s.mode==='world'&&s.region===2&&traveler&&traveler.x===s.x&&traveler.y===s.y&&(!a?.merchant||a.merchant==='travel-merchant'))return {id:'travel-merchant',merchant:'traveling',name:'Quentin’s Traveling Market'};if(s.mode!=='town'||s.castle)return null;const p=townPlace(s);if(!p||a?.merchant&&a.merchant!==p.id)return null;return {...p,...merchantFor(s.location,p.id)};}
function note(s,text){s.log.push(text);s.log=s.log.slice(-60);}
const hasRegionRelics=(s,region)=>DUNGEONS.filter(dungeon=>dungeon.region===region).every(dungeon=>s.relics.includes(dungeon.id));
function canTakeCaravan(s,destination){if(mountFor(s)===MOUNTS.dragon)return true;for(let region=s.region;region<destination;region++){if(!hasRegionRelics(s,region))return false;}return true;}
function advance(s,chapter){if(chapter>s.chapter){s.chapter=chapter;note(s,CHAPTERS[chapter].text);}}
export function createGame(name='Wanderer',gender='him',cameo){
 const town=TOWNS[0];return prepareAttributes({...(characterCameo(cameo)?{cameo}:{}),...(characterLook(cameo)?{look:cameo}:{}),attributeHealthAdjustment:0,wildernessTerrainVersion:3,worldMapVersion:WORLD_MAP_VERSION,wandCharges:{},wandSerial:0,spellEffects:{},worldTimeMs:8*HOUR_MS,buffExpiry:{},gender:CHARACTER_FACES.some(f=>f.id===gender)?gender:'him',cities:{},treasureSeed:hash(String(name)),openedChests:[],buffs:{},equippedBelt:null,equippedRing2:null,equippedHands:null,equippedHead:null,equippedBoots:null,equippedShield:null,equippedRing:null,equippedNecklace:null,version:1,torchSupplyVersion:1,bag:['road-sword','travel-armor','scroll-return',...Array(20).fill('torch')],equipped:'road-sword',equippedArmor:'travel-armor',equipmentVersion:1,pendingLoot:[],name:String(name).trim().slice(0,24)||'Wanderer',region:0,x:town.x-1,y:town.y,mode:'world',location:null,hp:80,maxHp:80,gold:65,meals:3,level:1,xp:0,weapon:1,armor:1,potions:3,chapter:0,relics:[],quests:[],wanted:[0,0,0,0],reputation:0,alignment:0,alignmentPoints:500,flags:{victories:0,guardVictories:0,transport:false,mounts:[],stabledMounts:[],stableDebt:0},log:['The crown has called for a hero. Unfortunately, it has found you.',CHAPTERS[0].text],rng:187441,turns:0,dungeon:null,enemy:null,returnMode:'world',ending:null});
}
export function createRoyalGame(name,gender,cameo){const s=createGame(name,gender,cameo),court=TOWNS[1];s.treasureSeed=crypto.getRandomValues(new Uint32Array(1))[0];s.mode='town';s.location=court.id;s.x=court.x;s.y=court.y;s.townPosition={x:6,y:11};s.gold=1;s.meals=1;s.potions=0;s.bag=['rusty-sword','travel-armor','scroll-return','starter-healing','starter-healing',...Array(20).fill('torch')];s.equipped='rusty-sword';s.equippedArmor=null;s.flags.royalStoryVersion=2;s.flags.royalQuest='opening';s.flags.royalEntranceSeen=false;s.flags.royalIntroLine=0;s.log=[ROYAL_INTRO[0].text];return s;}
export function dungeonMap(d){if(d.site===DRUID_SITE)return makeDungeon(druidMapIndex(d),d.floor);if(d.site===HAUNTED_SHIPYARD_ID)return secretMap(d,hauntedShipyardMap(d.floor));if(d.site===SAGE_MAZE_ID)return sageMap(d);if(d.site===PELAGIOS_TOWER_ID)return secretMap(d,pelagiosTowerMap(d));if(d.site===TWINKLESTAR_TOWER_ID)return secretMap(d,twinklestarTowerMap(d));if(d.site===PERCIVAL_CASTLE_ID)return secretMap(d,percivalCastleMap(d));if(d.site===ROYAL_DUNGEON_ID)return royalDungeonMap(d);return secretMap(d, d.site==='minor-site'?minorDungeonMap(d):[ROADSIDE_CRYPT,ROLAND_CAVE].includes(d.site)?roadsideCryptMap(d):d.ship?shipMap():d.site==='elf-village'?forestMap(d.floor):d.royal==='cell'?royalCell():makeDungeon(d.expedition?100+hash(d.expedition)%10000:d.royal==='sewer'?8:d.site===BOTTOMLESS_PIT.id?PIT_MAP_SEED:d.site===PUTRID_PALACE.id?PUTRID_PALACE_SEED:d.index,d.floor));}
export function dungeonName(d){if(d.site===DRUID_SITE)return druidKeeper(d.circleId)+'’s Grove · Floor '+(d.floor+1);if(d.site===HAUNTED_SHIPYARD_ID)return 'Haunted Shipyard · Drowned Level '+(d.floor+1);if(d.site===SAGE_MAZE_ID)return 'The Secret Maze of the Sage';if(d.site===PELAGIOS_TOWER_ID)return 'Tower of Pelagios · '+pelagiosFloorName(d.floor);if(d.site===TWINKLESTAR_TOWER_ID)return 'Twinklestar Tower · Floor '+(d.floor+1);if(d.site===PERCIVAL_CASTLE_ID)return 'Percival’s Lament · Level '+(d.floor+1);return d.site===ROYAL_DUNGEON_ID?ROYAL_DUNGEON_NAME:d.site===ROADSIDE_CRYPT?'Forgotten Roadside Crypt':d.site===BOTTOMLESS_PIT.id?BOTTOMLESS_PIT.name:d.site===PUTRID_PALACE.id?PUTRID_PALACE.name:d.site==='firedrak'?'Mount Firedrake':d.ship?'Alien Spacecraft · Command Deck':d.expedition?expeditionName(d)+' · Level '+(d.floor+1):d.site==='elf-village'?'The Abandoned Elven Village · Level '+(d.floor+1):d.royal==='cell'?'The Royal Dungeon':d.royal==='sewer'?'The Royal Sewers':DUNGEONS[d.index].name;}
function banishRoyal(s){const c=TOWNS[1];s.flags.royalQuest='banished';s.flags.royalIntroLine=ROYAL_INTRO.length-1;s.mode='world';s.location=null;s.x=c.x-1;s.y=c.y;s.dungeon=null;note(s,isRoyalCampaign(s)?'King Malachi sends you out with a rusty sword, a moldy meal, and one gold piece. Earn 500 gold and bring it back to him.':'You are kicked outside Bellwether with a rusty sword, a moldy meal and one gold piece. Return with 500 gold. Rock Troll toes are not required.');}
export function worldTile(region,x,y){
 if(x<1||x>WORLD_WIDTH-2||y<1||y>WORLD_HEIGHT-2)return 'water';
 if(pumpLake(region,x,y))return 'water';
 const points=[...TOWNS,...DUNGEONS,PELAGIOS_TOWER_SITE].filter(p=>p.region===region);
 if(WILD_SITES.some(p=>p.region===region&&Math.abs(x-p.x)<=1&&Math.abs(y-p.y)<=1))return 'grass';
 if(points.some(p=>Math.abs(x-p.x)<=1&&Math.abs(y-p.y)<=1))return 'grass';
 if(x===64||y===48||TOWNS.filter(p=>p.region===region).some(p=>(y===p.y&&x>=Math.min(64,p.x)&&x<=Math.max(64,p.x))))return landscapeTile(region,null,x,y,'road');
 if(region===0&&x>=92&&x<=110&&y>=68&&y<=81)return 'grass';
 if(inlandWater(region,x,y))return 'water';
 const n=((x*73856093)^(y*19349663)^(region*83492791))>>>0;
 const mountain=mountainTile(region,x,y)&&!(region===2&&x>=76&&y>=56)&&DIRS.some(([dx,dy])=>mountainTile(region,x+dx,y+dy)&&landscapeTile(region,null,x+dx,y+dy,'mountain')==='mountain');
 const base=mountain?'mountain':n%7<3?'forest':'grass';
 return landscapeTile(region,null,x,y,base);
}
export function wildernessStepDelay(s,action){
 if(s.mode!=='world'||!['move','mapStep'].includes(action.type))return 210;
 let {dx,dy}=action;
 if(action.type==='mapStep')for(let i=0;i<(s.flags.mapFacing||0);i++)[dx,dy]=[-dy,dx];
 if(dragonFlying(s))return 135;
 const area=areaFor(s);
 const terrainAt=(x,y)=>area?areaTile(s,x,y):worldTile(s.region,x,y);
 const tile=terrainAt(s.x+dx,s.y+dy);
 if(tile==='water')return 450;
 if(tile==='road'||tile==='bridge')return 185;
 if(tile==='swamp')return 540;
 if(area&&/fen|marsh|mire|drowned heath/i.test(area.name))return 540;
 if(tile==='forest')return 430;
 return 150;
}
const dungeonCache=new Map();
export function makeDungeon(index,floor){
 const key=index+':'+floor;if(dungeonCache.has(key))return dungeonCache.get(key);
 const m=Array.from({length:15},()=>Array(15).fill(1));let seed=783+index*379+floor*829;
 const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const stack=[[1,1]];m[1][1]=0;
 while(stack.length){const [x,y]=stack.at(-1);const opts=DIRS.filter(([dx,dy])=>{const nx=x+dx*2,ny=y+dy*2;return nx>0&&ny>0&&nx<14&&ny<14&&m[ny][nx]===1;});if(!opts.length){stack.pop();continue;}const [dx,dy]=opts[Math.floor(r()*opts.length)];m[y+dy][x+dx]=0;m[y+dy*2][x+dx*2]=0;stack.push([x+dx*2,y+dy*2]);}
 if(index===0)for(let y=5;y<=9;y++)for(let x=5;x<=9;x++)m[y][x]=0;
 m[1][1]=3;m[13][13]=2;dungeonCache.set(key,m);return m;
}
function arriveAtLadder(d,direction) {
 const ladder=dungeonLadders(d,dungeonMap(d)).find(l=>l.direction===direction);
 d.x=ladder?.x??(direction==='up'?1:13);
 d.y=ladder?.y??(direction==='up'?1:13);
 d.dir=openDungeonDirection(d);
}
function changeDungeonFloor(d,delta) {
 delete d.secretRoom;
 d.floor+=delta;
 arriveAtLadder(d,delta>0?'up':'down');
}
function openDungeonDirection(d){const m=dungeonMap(d);return Math.max(0,DIRS.findIndex(([dx,dy])=>m[d.y+dy]?.[d.x+dx]!==undefined&&m[d.y+dy][d.x+dx]!==1));}
export function dungeonNavigation(d){const m=dungeonMap(d);const clear=dir=>{const [dx,dy]=DIRS[(dir+4)%4];return m[d.y+dy]?.[d.x+dx]!==undefined&&m[d.y+dy][d.x+dx]!==1;};return {forward:clear(d.dir),back:clear(d.dir+2),left:clear(d.dir-1),right:clear(d.dir+1),facing:['north','east','south','west'][d.dir]};}
// Turn in place only when a wall would hide the encounter portrait.
function faceEncounterPassage(d){
 if(dungeonNavigation(d).forward)return false;
 const m=dungeonMap(d),open=[];
 for(const offset of [-1,1,2]){const dir=(d.dir+offset+4)%4,[dx,dy]=DIRS[dir];let distance=0;
  while(m[d.y+dy*(distance+1)]?.[d.x+dx*(distance+1)]!==undefined&&m[d.y+dy*(distance+1)][d.x+dx*(distance+1)]!==1)distance++;
  if(distance)open.push({dir,turn:Math.abs(offset),distance});
 }
 open.sort((a,b)=>a.turn-b.turn||b.distance-a.distance);if(!open.length)return false;d.dir=open[0].dir;return true;
}
const minorSiteCache=new Map();
export function minorSiteList(s){
 const area=areaFor(s);if(area?.kind==='planet'||s.dungeon?.ship)return [];
 const key=area?.id??s.region;
 if(!minorSiteCache.has(key)){
  const landmarks=area?areaSites(s):[...branchGates(s.region),teleporterSite(s.region),PUTRID_PALACE,PELAGIOS_TOWER_SITE,...WILD_SITES,...TOWNS,...DUNGEONS].filter(p=>p.region===s.region);
  const sites=minorSites(s,{tileAt:(x,y)=>area?areaTile(s,x,y):worldTile(s.region,x,y),landmarks});
  minorSiteCache.set(key,sites.map(site=>site.id==='minor-w4-21'?{...site,name:'Quench',minorKind:site.kind,kind:'town'}:site.kind==='shipyard'?site:{...site,minorKind:site.kind,kind:'minorSite'}));
 }
 return minorSiteCache.get(key);
}
const shipyardCache=new Map();
export function shipyardList(s){
 const area=areaFor(s);if(area?.kind==='planet'||s.dungeon?.ship)return [];
 if(area&&Number(area.id.slice(5))%3!==0)return [];
 const key=area?.id??s.region;if(shipyardCache.has(key))return shipyardCache.get(key);
 const tile=(x,y)=>area?areaTile(s,x,y):worldTile(s.region,x,y);
 const anchor=area?areaSites(s).find(p=>p.kind==='returnGate'):{x:64,y:48};
 const marks=area?areaSites(s):[...TOWNS,...DUNGEONS,PELAGIOS_TOWER_SITE,...WILD_SITES,...branchGates(s.region)].filter(p=>p.region===s.region);
 const queue=[anchor],seen=new Set(),candidates=[];
 for(let i=0;i<queue.length;i++){
  const {x,y}=queue[i],id=x+','+y;
  if(x<1||x>WORLD_WIDTH-2||y<1||y>WORLD_HEIGHT-2||seen.has(id)||['water','mountain'].includes(tile(x,y)))continue;
  seen.add(id);
  if((x<25||x>WORLD_WIDTH-26||y<25||y>WORLD_HEIGHT-26)&&marks.every(p=>Math.abs(p.x-x)+Math.abs(p.y-y)>5)&&DIRS.some(([dx,dy])=>tile(x+dx,y+dy)==='water'))candidates.push({x,y});
  for(const [dx,dy]of DIRS)queue.push({x:x+dx,y:y+dy});
 }
 const targetY=18+s.region*17;
 candidates.sort((a,b)=>(Math.abs(a.y-targetY)+a.x)-(Math.abs(b.y-targetY)+b.x)||a.y-b.y||a.x-b.x);
 const chosen=candidates[0],id=key===HAUNTED_SHIPYARD_AREA?HAUNTED_SHIPYARD_ID:'shipyard-'+key;
 const result=chosen?[{...chosen,id,kind:'shipyard',region:s.region,name:shipyardProfile(id).name,price:250}]:[];
 shipyardCache.set(key,result);return result;
}
export function pointAt(s){const tree=silverTree(s);if(tree&&tree.x===s.x&&tree.y===s.y)return tree;if(areaFor(s))return [...(twinklestarTowerSite(s)?[twinklestarTowerSite(s)]:[]),...shipyardList(s),...areaSites(s),...minorSiteList(s),...wildernessDiscoveries(s)].find(p=>p.x===s.x&&p.y===s.y);return [...(pelagiosTowerSite(s)?[pelagiosTowerSite(s)]:[]),...(percivalCastleSite(s)?[percivalCastleSite(s)]:[]),...shipyardList(s),...branchGates(s.region),teleporterSite(s.region),PUTRID_PALACE,...WILD_SITES,...TOWNS.filter(p=>!p.area).map(p=>({...p,kind:'town'})),...DUNGEONS.map((p,index)=>({...p,index,kind:'dungeon'})),...minorSiteList(s),...wildernessDiscoveries(s)].find(p=>p.region===s.region&&p.x===s.x&&p.y===s.y);}
export function canCampHere(s){return canCamp(s)&&(areaFor(s)?areaTile(s,s.x,s.y):worldTile(s.region,s.x,s.y))!=='water';}
function validMinorDungeon(s){
 const d=s.dungeon,site=minorSiteDefinition(d?.minorId);
 if(d?.site!=='minor-site'||!site||site.region!==s.region||(s.exploration?.area??null)!==site.area||d.index!==site.index||d.ship||d.royal||d.expedition)return false;
 const entrance=minorSiteList(s).find(p=>p.id===site.id&&p.x===s.x&&p.y===s.y);
 if(!entrance)return false;
 return site.kind==='tunnel'?d.tunnelExit?.x===entrance.other?.x&&d.tunnelExit?.y===entrance.other?.y:d.tunnelExit===undefined;
}
const validHauntedShipyardChestId=id=>/^haunted-shipyard:[0-9]:(?:[0-5]|secret|boss)$/.test(id);
function validMinorChestId(id){
 if(validHauntedShipyardChestId(id))return true;
 const estate=/^minor:(minor-r1-\d+):([0-4])(?::([0-4]|secret-estate))?$/.exec(id);
 if(estate){const site=minorSiteDefinition(estate[1]),floor=Number(estate[2]);return site?.kind==='ruinedEstate'&&floor<site.floors;}
 const secret=/^(minor:minor-(?:r[0-3]|w(?:[0-9]|1[01]))-\d+:[0-2]):secret(2)?$/.exec(id);if(secret)return !!secretDungeonForKey(secret[1])&&(!secret[2]||minorSiteDefinition(secret[1].split(':')[1])?.kind==='koboldCave');
 const match=/^minor:(minor-(?:r[0-3]|w(?:[0-9]|1[01]))-\d+):([0-2])$/.exec(id);if(!match)return false;const site=minorSiteDefinition(match[1]);return !!site&&(site.treasure||site.trapped)&&Number(match[2])===site.floors-1;
}
function minorGuardianAt(s){
 if(startMinorResident(s,'move',note))return true;
 if(s.dungeon?.site!=='minor-site'||s.flags['minorCleared:'+s.dungeon.minorId]||s.flags['minorSpared:'+s.dungeon.minorId]||Math.abs(s.dungeon.x-13)+Math.abs(s.dungeon.y-13)>1)return false;
 const enemy=minorGuardian(s);if(!enemy)return false;
 if(evilCreatureDisposition(s,enemy)==='neutral'){s.flags['minorSpared:'+s.dungeon.minorId]=true;note(s,/giant/i.test(enemy.name)&&s.flags.giantFaction>=2?enemy.name+' recognizes your service to the Giants and stands aside.':enemy.name+' recognizes your evil and stands aside.');return false;}
 s.enemy={...enemy,combatDistance:1};s.returnMode='dungeon';s.mode='battle';s.flags.guarded=false;s.flags.combo=0;faceEncounterPassage(s.dungeon);note(s,enemy.name+' guards the far chamber.');return true;
}

export function nextObjective(s){const campaign=royalCampaignObjective(s);if(campaign)return campaign;if(s.flags.dragonCaptured)return 'Rescue your dragon from Drake the Defiler on level 10 of Firedrak Mountain in the Cinder Dominion (108, 68).';if(s.dungeon?.ship)return 'Find the control station at (7, 5) to select one of three alien planets. To return home, find a planetary teleportation scroll or P-Hopper.';if(areaFor(s)?.kind==='planet')return 'Explore this planet’s three alien dungeons. '+['Hal 2000','AGI Seven','Rosie the Riveter'][Number(s.exploration.area.split('-')[1])]+' awaits in the deepest chamber of the Echo Laboratory.';if(areaFor(s))return 'Explore the caves and monuments. Alien disk pieces: '+(s.exploration.artifacts?.length||0)+'/10. Return through the southern gate.';const royal=royalObjective(s);if(royal)return royal;const d=DUNGEONS.find(d=>!s.relics.includes(d.id));return d?.id==='tithe-vault'?'Recover the Hearth Seal from Haghilda on level 4 of the abandoned elven village.':d?.id==='widows-bell'?'Recover the Witness Bell on level 10 of the Widow’s Bell. Beware the level-12 Rock Troll.':d?`Recover ${d.relic} from ${d.name}.`:'Return to the royal court and decide the fate of the crown.';}
function guardsFear(s){return (s.flags.guardVictories||0)>=3;}
function briarQuietStep(s){
 if(s.previewRules?.noRandom||s.flags.royalHero||s.spellEffects?.invisibleMoves>0||s.buffs?.invisibility>0||wizardInvisible(s)||dragonFlying(s))return;
 const roll=random(hash('briar:'+s.rng+':'+s.turns+':'+s.x+':'+s.y));
 if(roll()>=.075)return;
 const animal=briarAnimalMeeting(s,roll(),roll());
 if(animal.peaceful){s.flags.peacefulEncounter=animal;note(s,animal.name+' approaches peacefully.');}
 else enterBriarBattle(s,animal,false,note);
}
function encounter(s,boss=false,guard=false,challenged=false,provoked=false){
 if(guard&&!challenged&&guardsFear(s)){note(s,'The guards recognize you and reluctantly back away, terrified. None dares start another fight.');return;}
 if(!boss&&!guard&&s.mode==='world'&&s.flags.stoneShipReady&&s.flags.activeBoat==='stone'&&(areaFor(s)?areaTile(s,s.x,s.y):worldTile(s.region,s.x,s.y))==='water'){note(s,'The stone ship glides past hostile creatures. Its hull cannot be harmed.');return;}
 delete s.flags.clockStopped;
 if(s.previewRules?.noRandom&&!boss&&!guard)return;
 if(!boss&&!guard&&(s.spellEffects?.invisibleMoves>0||s.buffs?.invisibility>0||wizardInvisible(s))){note(s,'You pass unseen through the shadows.');return;}

 if(!boss&&!guard&&s.mode==='world'&&areaFor(s)?.kind!=='planet'&&!dragonFlying(s)&&(areaFor(s)?areaTile(s,s.x,s.y):worldTile(s.region,s.x,s.y))!=='water'&&rand(s)<WILDERNESS_EVENT_CHANCE/.08){startWildernessEvent(s,WILDERNESS_EVENTS[Math.floor(rand(s)*WILDERNESS_EVENTS.length)],wildernessContext(s));return;}
 if(s.mode==='dungeon'&&faceEncounterPassage(s.dungeon))note(s,'You turn toward the open passage as a creature blocks your way.');
 let enemy=s.dungeon?.site===PELAGIOS_TOWER_ID&&!guard?pelagiosEnemy(s,{boss,roll:rand(s)}):s.dungeon?.site===TWINKLESTAR_TOWER_ID&&!guard?twinklestarEnemy(s,{boss,roll:rand(s)}):s.dungeon?.site===PERCIVAL_CASTLE_ID&&!guard?percivalEnemy(s,{boss,roll:rand(s)}):buildEncounter(s,rand(s),boss,guard);if(guard)enemy.guardChallenge=challenged;if(provoked)enemy.provoked=true;
 if(guard&&s.castle&&s.location!=='bellwether'){for(const key of ['hp','maxHp','attack','armor'])enemy[key]=Math.max(1,Math.round(enemy[key]*7/10));enemy.level=35;enemy.name='Governor’s Palace Guard';}
 if(guard&&s.location==='granite-keep'){enemy={...enemy,name:'Granite Keep Giant Guard',speciesId:'granite-giant-guard',giantGuard:true,hp:enemy.hp*2,maxHp:enemy.maxHp*2,attack:enemy.attack*2};}
 const field=!boss&&!guard&&s.mode==='world'&&areaFor(s)?.kind!=='planet';
 const chance=random(hash('meeting:'+s.rng+':'+s.turns+':'+s.region))();
 const atSea=field&&(areaFor(s)?areaTile(s,s.x,s.y):worldTile(s.region,s.x,s.y))==='water';
 if(atSea&&!dragonFlying(s)){
  const name=chance<.015?'Legendary Kraken':chance<.12?'Leviathan':chance<.40?'Giant Squid':chance<.67?'Crazed Crab':'Sea Monster';
  const bonus=name==='Legendary Kraken'?12:name==='Leviathan'?5:2;
  const speciesId={'Legendary Kraken':'juvenile-leviathan',Leviathan:'juvenile-leviathan','Giant Squid':'memory-eel','Crazed Crab':'boiler-crab','Sea Monster':'pressure-nautilus'}[name];
  enemy={...enemy,name,speciesId,level:enemy.level+bonus,hp:enemy.hp+bonus*12,maxHp:enemy.maxHp+bonus*12,attack:enemy.attack+bonus*2,armor:enemy.armor+bonus,gold:enemy.gold+bonus,xp:enemy.xp+bonus*5};
 }else if(field&&!s.flags.royalHero&&s.turns>10&&chance<.12+attributeBenefits(s,itemById).merchantDiscount&&!(refusesEvilTraveler(s)&&ordinaryWildAnimal(enemy))){
  s.flags.peacefulEncounter={name:enemy.name,speciesId:enemy.speciesId,offer:chance<.04?'gold':chance<.08?'trade':'sell',amount:Math.max(2,enemy.level)};
  note(s,enemy.name+' approaches with an offer.');
  return;
 }
 if(field&&chance>=.12&&chance<.30)enemy.surprised=true;
 if(!boss&&!guard&&s.exploration?.area==='wild-11'&&s.mode==='world'&&/ogre/i.test(enemy.speciesId||enemy.name)&&chance>=.80){const count=chance>=.94?4:3;enemy={...enemy,groupSize:count,memberHp:enemy.maxHp,hp:enemy.maxHp*count,maxHp:enemy.maxHp*count,gold:enemy.gold*count,xp:enemy.xp*count};}
 else if(!boss&&!guard&&!atSea&&s.dungeon?.site!==BOTTOMLESS_PIT.id&&s.level>=4&&enemy.level<=s.level+2&&chance>=.80&&chance<.94){
  const count=chance>=.91&&s.level>=8?3:2;
  enemy={...enemy,groupSize:count,memberHp:enemy.maxHp,hp:enemy.maxHp*count,maxHp:enemy.maxHp*count,gold:enemy.gold*count,xp:enemy.xp*count};
 }
 if(evilCreatureDisposition(s,enemy,{storyHostile:boss||guard||enemy.storyHostile,provoked:enemy.provoked})==='neutral'){s.flags.lastSpecies=enemy.speciesId;note(s,/giant/i.test(enemy.name)&&s.flags.giantFaction>=2?enemy.name+' recognizes your service to the Giants and stands aside.':evilRecognitionLine(enemy));return;}
 s.returnMode=s.mode;s.flags.guarded=false;s.flags.combo=0;s.enemy=enemy;s.flags.lastSpecies=enemy.speciesId;s.mode='battle';note(s,`${s.enemy.groupSize?s.enemy.groupSize+' × '+s.enemy.name:s.enemy.name} (level ${s.enemy.level}) bars your way. Armor: ${s.enemy.armor}. Weakness: ${s.enemy.weakness}. ${guard?(s.enemy.level===35?'Level 35 palace guard: weaker than the royal guard, but still dangerous.':'Level 50 royal brute with enchanted weapons: retreat unless well prepared.'):boss?'There will be no quiet passage.':'Fight, defend, use magic, or retreat.'}`);
}
function startCastleGuard(s,forced=false) {
 encounter(s,false,true,forced);
}
function resetPalaceAttempt(s){if(s.enemy?.gateGuard){delete s.flags.gateAttemptWins;delete s.flags.gateAttemptId;}}
function recover(s,events=[]){if(s.dungeon?.site===SAGE_MAZE_ID){s.hp=Math.max(1,Math.ceil(s.maxHp/2));failSageMaze(s,note,'The Sage drags you out of the rat nest and bars her hut for eight days.');return;}if(finishChampionChallenge(s,false,note,events))return;if(arenaDefeat(s,note,events))return;if(isRoyalCampaign(s)&&s.dungeon?.royal&&['imprisoned','sewers'].includes(s.flags.royalQuest))s.flags.royalQuest='commission';captureDragon(s);s.spellEffects.stunnedTurns=0;const rescue=message=>{s.flags.rescuePending=true;s.flags.rescueMessage=message;note(s,message);};if(s.enemy?.castleDuel){exitCastle(s,true);s.enemy=null;s.hp=s.maxHp;s.dungeon=null;rescue('The palace guard carries you outside to recover.');return;}if(s.enemy?.castleRobbery){
 resetPalaceAttempt(s);exitCastle(s,true);s.enemy=null;s.hp=s.maxHp;s.dungeon=null;
 rescue('The castle guards carry you outside. Pay the 2,000-gold fine at the town gate.');
 return;
 }const palace=s.enemy?.guard&&!s.enemy.castleRoyalDefense&&!s.enemy.tributeTown&&!s.enemy.gossipGuard&&!s.enemy.gateGuard&&s.location!=='bellwether'?TOWNS.find(t=>t.id===s.location):null;resetPalaceAttempt(s);if(palace){s.flags['palaceBan:'+palace.id]=true;s.gold=Math.floor(s.gold/2);s.hp=s.maxHp;s.enemy=null;s.dungeon=null;s.mode='world';s.returnMode='world';s.location=null;s.x=palace.x-1;s.y=palace.y;delete s.casino;rescue('The palace guards confiscate half your gold and throw you outside '+palace.name+'. You are barred until you pay 5,000 gold to the governor through the entrance guards.');return;}if(s.exploration)s.exploration.area=null;s.hp=s.maxHp;s.gold=Math.floor(s.gold*.8);s.enemy=null;s.dungeon=null;s.mode='world';const town=TOWNS.find(t=>t.region===s.region);s.x=town.x-1;s.y=town.y;rescue('A weary pilgrim drags you to safety. You lose a fifth of your gold, but your story continues.');}
function clock(s){s.turns++;}
function applyHauntedDrowning(s,events=[]){
 if(!isHauntedShipyardDungeon(s.dungeon)||(s.buffExpiry?.waterBreathing||0)>worldTimeMs(s)){delete s.flags.hauntedDrowningRounds;return false;}
 const round=s.flags.hauntedDrowningRounds=(s.flags.hauntedDrowningRounds||0)+1,damage=Math.min(60,12+(round-1)*8);
 s.hp=Math.max(0,s.hp-damage);note(s,'You are drowning! The crushing water deals '+damage+' damage. Drink Water Breathing or retreat to the surface.');
 events.push({kind:'drowning',target:'hero',amount:damage,sound:'hurt'});
 if(!s.hp){recover(s,events);return true;}return false;
}
function vampireBite(s){
 const d=s.dungeon,e=s.enemy;
 if(s.hp<=0||s.returnMode!=='dungeon'||!d||d.royal||d.site||d.expedition||d.ship||e.boss||e.guard||!CEMETERY_DUNGEONS.has(d.index)||e.speciesId!==`depth-${d.index}-crypt-vampire`||effectiveLevel(s)<=1)return;
 if(attributeSave(s,'constitution',()=>rand(s),itemById)){note(s,'Your Constitution save repels the vampire’s bite.');return;}
 if(applyLevelDrain(s)){
  syncAttributeHealth(s,itemById);
  note(s,`${e.name} drains one level. It returns after 30 game minutes without another drain.`);
 }
}
function enemyTurn(s,defending=false,events=[],multiplier=1,keepCoating=false){if(!s.enemy)return;if(applyHauntedDrowning(s,events))return;if(s.enemy.giantGuard){s.enemy.giantAttackRound=(s.enemy.giantAttackRound||0)+1;if(s.enemy.giantAttackRound%2===0){const message=s.enemy.name+' braces its enormous weapon and recovers from the last swing.';note(s,message);events.push({kind:'guard',target:'enemy',amount:0,sound:'block',message});return;}}if(s.enemy.truthBurn){const burn=truthBurnDamage(()=>rand(s));s.enemy.hp-=burn;note(s,'Truth-fire burns '+s.enemy.name+' for '+burn+' damage.');events.push({kind:'magic',target:'enemy',amount:burn,sound:'fire-whoosh'});if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);return;}}if(deferDungeonEnemyTurn(s,defending,events,multiplier,keepCoating))return;if(evilFearStopsTurn(s,s.enemy,()=>rand(s))){const message=s.enemy.name+' recoils from your infernal presence and loses the round.';note(s,message);events.push({kind:'fear',target:'enemy',amount:0,sound:'miss',message});return;}if(beansBlocksEnemy(s)){note(s,'The gas drives the living enemy back.');return;}if(!keepCoating&&spendPoisonRound(s))note(s,'Your weapon poison wears off.');if(s.enemy.surprised){delete s.enemy.surprised;note(s,s.enemy.name+' is caught off guard and misses its turn.');return;}if(dragonSupport(s,events)&&s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);return;}if(s.flags.clockStopped>0){s.flags.clockStopped--;note(s,'The clock holds your enemy outside time.');return;}if(s.previewRules?.invulnerable){
 const protectedTurn=structuredClone(s),feedback=[];
 protectedTurn.hp=protectedTurn.maxHp=Number.MAX_SAFE_INTEGER;
 resolveEnemyAttack(protectedTurn,defending,feedback,multiplier);
 for(const hit of feedback)if(hit.enemyImpact||hit.target==='hero'&&hit.kind==='miss'){
  events.push({...hit,amount:0,hpAfter:s.hp,message:hit.kind==='miss'?'The enemy misses.':'The enemy lands a hit. Developer protection absorbs the damage.'});
 }
 note(s,'Developer preview: incoming damage prevented.');
 return;
 }
 resolveEnemyAttack(s,defending,events,multiplier);
}
function resolveEnemyAttack(s,defending,events,multiplier){s.buffs??={};if(s.enemy.luteNumb>0){s.enemy.luteNumb--;note(s,s.enemy.name+' is still numb from the ballad.');return;}if(s.enemy.frozen>0){s.enemy.frozen--;note(s,s.enemy.name+' is frozen and cannot attack.');return;}if(s.buffs.invisibility>0||(s.spellEffects?.invisibleMoves>0||wizardInvisible(s))&&!s.enemy.boss){note(s,'The enemy strikes at empty air.');return;}if(s.equippedShield==='mirrored-shield'&&!s.enemy.boss&&!s.enemy.guard&&!s.enemy.sewerChestGuard&&rand(s)<.05){const message=s.enemy.name+' sees a monster in your shield and runs. It was looking at itself.';note(s,message);events.push({kind:'retreat',target:'enemy',amount:0,sound:'step',message});s.enemy=null;s.mode=s.returnMode;s.spellEffects.stunnedTurns=0;return;}if(s.equipped==='lute-of-lousy-lyrics'&&rand(s)<.05){s.enemy.luteNumb=1;const message='The Ballad of Dingo Dobble leaves '+s.enemy.name+' numb and defenseless for two rounds!';note(s,message);events.push({kind:'stun',target:'enemy',amount:0,sound:'block',message});return;}if(s.enemy.speciesId==='leviathan-levity'){const e=s.enemy;e.breathCooldown=Math.max(0,(e.breathCooldown||0)-1);if(!e.breathCooldown&&rand(s)<.3){s.spellEffects.stunnedTurns=2;e.breathCooldown=4;const message='The Leviathan belches: “Cod you believe that smell?” Horrendous breath stuns you for TWO ROUNDS!';note(s,message);events.push({kind:'stun',target:'hero',amount:0,sound:'magic',message});return;}const jokes=['“I used to be a sole musician. Now I play the bass!”','“Two tridents? I like to keep my options pronged!”','“You think my jokes stink? Wait until I breathe!”'];note(s,jokes[(e.jokeIndex||0)%jokes.length]);e.jokeIndex=(e.jokeIndex||0)+1;}
 if(s.enemy.speciesId===BALROG_ID){
  const balrog=s.enemy;
  for(const attack of BALROG_ATTACKS){
   if(s.enemy!==balrog)break;
   enemyStrike(s,defending,events,multiplier,attack);
  }
  return;
 }
 if(s.enemy.speciesId===SCORNRAVEN_ID){
  const turn=scornravenTurn(s.enemy);note(s,turn.message);
  if(turn.kind==='shadow')enemyStrike(s,defending,events,multiplier,turn);
  else events.push({kind:turn.kind==='summon'?'summon':'magic',target:'enemy',amount:0,sound:'magic',message:turn.message});
  return;
 }
 if(s.enemy.speciesId===WANG_ID){
  const wang=s.enemy;
  wang.slugs=Math.min(100_000,(wang.slugs||0)+100);
  note(s,'Wang summons 100 one-hit-point slugs!');
  enemyStrike(s,defending,events,multiplier,{verb:'swings his first sledgehammer'});
  if(s.enemy===wang)enemyStrike(s,defending,events,multiplier,{verb:'swings his second sledgehammer'});
  if(s.enemy===wang)enemyStrike(s,defending,events,multiplier,{verb:'sends his slugs crawling over you',power:Math.min(30,Math.ceil(wang.slugs/20))});
  return;
 }
 if(s.enemy.royalDungeonNpc==='royal-heckler'){
  const speechStart=events.length;
  royalDungeonHeckle(s,note,events);
  const taunt=events.splice(speechStart).find(event=>event.voice);
  enemyStrike(s,defending,events,multiplier,{verb:'heckles you',mental:true,element:'psychic',sound:'psychic-crackle',voice:taunt?.voice,message:taunt?.message});
  return;
 }
 const gladiator=s.enemy,arenaTurn=arenaStrikeTurn(gladiator);
 if(arenaTurn){
  if(arenaTurn.message){
   note(s,arenaTurn.message);
   events.push({kind:'arenaStance',target:'enemy',amount:0,message:arenaTurn.message});
  }
  for(const blow of arenaTurn.blows){
   if(s.enemy!==gladiator)break;
   enemyStrike(s,defending,events,multiplier,blow);
  }
  return;
 }
 enemyStrike(s,defending,events,multiplier);
}
function enemyStrike(s,defending,events,multiplier,attack){
 const alienAttack=attack??planetaryAttack(s.enemy),mental=!!alienAttack?.mental||s.enemy.attackType==='mental',wards=equippedAccessories(s),benefits=attributeBenefits(s,itemById);
 const attackElement=attack?(attack.element??null):alienAttack?.element||s.enemy.element||(/frost|ice|snow|winter/i.test(s.enemy.name)?'frost':/fire|flame|ember|cinder/i.test(s.enemy.name)?'fire':s.enemy.speciesId==='haghilda'?'poison':null);
 const element=attackElement==='cold'?'frost':attackElement;
 const elemental=['fire','frost','poison'].includes(element)?benefits.elementalResistance:0;
 const magical=mental||['caster','spectral'].includes(s.enemy.kind)||s.enemy.attackType==='magic'||['magic','psychic'].includes(element)?benefits.magicResistance:0;
 const resistance=Math.min(.75,wards.filter(i=>i.resistance===element).reduce((n,i)=>n+i.resistPercent/100,0)+elemental+magical+(element==='fire'?firehavenFireResistance(s)+(s.buffs?.fireResist>0?.35:0):0));
 const shield=wards.filter(i=>i.kind!=='armor').reduce((n,i)=>n+(i.protection||0),0),evasion=Math.min(.4,wards.reduce((n,i)=>n+(i.evasion||0),benefits.evasion))+(s.enemy.confused&&s.enemy.attackType!=='ranged'&&s.enemy.kind!=='caster'?.3:0);if(!mental&&evasion&&rand(s)<evasion){events.push({kind:'miss',target:'hero',amount:0,sound:'miss'});note(s,s.enemy.confused?'The confused enemy swings wide and misses.':'You evade the blow.');return;}const attackers=s.enemy.memberHp?Math.max(1,Math.ceil(s.enemy.hp/s.enemy.memberHp)):1;const damage=Math.max(1,Math.floor((attack?.power??s.enemy.attack)*(attack?.multiplier??1)*(1+.55*(attackers-1))*(.7+rand(s)*.7)*(s.enemy.speciesId==='haghilda'&&s.enemy.peppered?.5:1)*(1-resistance)-(mental||s.enemy.druidSwarm?0:armorProtection(s)*1.3+shield)))*multiplier;const ward=TREASURE_ITEMS[s.equippedShield],blocked=!mental&&ward?.block?ward.block[0]+Math.floor(rand(s)*(ward.block[1]-ward.block[0]+1)):0,taken=Math.max(0,(defending?Math.ceil(damage/3):damage)-blocked-(s.enemy.insulted?2:0));const wardBlock=s.spellEffects?.wardTurns>0?10:0;if(wardBlock)s.spellEffects.wardTurns--;const oak=s.equippedShield===DRUID_SHIELD;const finalTaken=oak&&element==='fire'?0:Math.max(0,taken-wardBlock-(oak&&(magical||mental||s.enemy.druidSwarm)?5:0));s.hp-=finalTaken;note(s,`${s.enemy.name}${alienAttack?' '+alienAttack.verb:s.enemy.speciesId==='haghilda'?' blasts suffocating toxic snot':' strikes'} for ${finalTaken}.${wardBlock?' Protective Ward absorbs '+Math.min(wardBlock,taken)+'.':''}${blocked?' Frostburn blocks '+Math.min(blocked,defending?Math.ceil(damage/3):damage)+'.':''}`);if(finalTaken>0)vampireBite(s);androsHurt(s,finalTaken,note);events.push({kind:defending?'block':'hit',target:'hero',hpAfter:Math.max(0,s.hp),amount:finalTaken,enemyImpact:finalTaken>0&&!mental,sound:attack?.sound||(defending?'block':'hurt'),...(mental?{mental:true}:{}),...(attack?{message:attack.message||s.log.at(-1),...(attack.voice?{voice:attack.voice}:{})}:{})});
 if(!mental&&ward?.retaliation){
  const ice=ward.retaliation[0]+Math.floor(rand(s)*(ward.retaliation[1]-ward.retaliation[0]+1))+benefits.magicDamage;
  const damage=rollAttackDamage(s,ice,()=>rand(s),note);
  s.enemy.hp-=damage.amount;
  events.push({kind:'magic',target:'enemy',...damage,sound:'magic'});
  note(s,'Frostburn launches sharp ice projectiles for '+damage.amount+' damage.');
 }
 if(s.hp>0&&s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);return;}if(s.hp>0){const regen=wards.reduce((n,i)=>n+(i.regeneration||0),0);if(regen){s.hp=Math.min(s.maxHp,s.hp+regen);note(s,'Your enchanted gear restores '+regen+' health.');}}if(s.hp<=0){events.push({kind:'defeat',target:'hero',amount:0,sound:'defeat'});recover(s,events);}}
function clearWangSlugs(s, damage) {
 if(s.enemy?.speciesId!==WANG_ID||!s.enemy.slugs||damage<=0)return;
 const killed=Math.min(s.enemy.slugs,damage);
 s.enemy.slugs-=killed;
 note(s,'The fireball burns '+killed+' of Wang’s slugs.');
}
function fearStopsAttack(s,events) {
 if(isPaladin(s))return false;
 if(s.enemy?.speciesId!==BALROG_ID||attributeSave(s,'wisdom',()=>rand(s),itemById))return false;
 const message='You stand gibbering in terror and miss your attack.';
 s.flags.guarded=false;s.flags.combo=0;
 note(s,message);
 events.push({kind:'stun',target:'hero',amount:0,sound:'block',message});
 enemyTurn(s,false,events);
 return true;
}
function advanceRoyalAudience(s) {
 if(isRoyalCampaign(s)||s.flags.royalQuest==='resolved')return;
 if(!s.flags.wangTrialComplete){
  if(s.flags.royalQuest!=='wang')for(const line of WANG_TRIAL_DIALOGUE)note(s,line.speaker+': '+line.text);
  s.flags.royalQuest='wang';
 }else if(!s.flags['garrison:0']){
  s.flags.royalQuest='escaped';
  note(s,'Malachi accepts the sceptre. Defeat his royal garrison before demanding to see Bunnyfoot.');
 }else if(!s.flags.balrogTrialComplete){
  if(s.flags.royalQuest!=='trial')for(const line of ROYAL_BALROG_TRIAL)note(s,line.speaker+': '+line.text);
  s.flags.royalQuest='trial';
 }else s.flags.royalQuest='audience';
}
function grantSlimeBoots(s){if(s.flags.slimeBootsAwarded)return;s.flags.slimeBootsAwarded=true;if(!s.bag.includes('boots-slime-skating')){s.bag.push('boots-slime-skating');s.pendingLoot.unshift('boots-slime-skating');note(s,'Haghilda leaves Epic Boots of Slime Skating. Equip them in your boots slot.');}}
function wildernessContext(s){return {note,random:()=>rand(s),recover,enterCrypt:enterRoadsideCrypt};}
function roadsideGuardian(s){
 if(s.dungeon?.site!==ROADSIDE_CRYPT||s.dungeon.rolandCell||s.flags['cryptCleared:'+s.dungeon.cryptId])return false;
 const chest=dungeonChests(s,dungeonMap(s.dungeon))[0];if(Math.abs(chest.x-s.dungeon.x)+Math.abs(chest.y-s.dungeon.y)>1)return false;
 s.enemy={...cryptGuardian(s),combatDistance:1};s.returnMode='dungeon';s.mode='battle';faceEncounterPassage(s.dungeon);note(s,'An undead guardian rises before the crypt chest.');return true;
}
function sewerGuardian(s){if(s.dungeon?.royal!=='sewer'||s.flags.sewerSpiderDefeated)return false;const chest=dungeonChests(s,dungeonMap(s.dungeon))[0];if(chest.opened||Math.abs(chest.x-s.dungeon.x)+Math.abs(chest.y-s.dungeon.y)>1)return false;faceEncounterPassage(s.dungeon);s.returnMode='dungeon';s.mode='battle';s.flags.guarded=false;s.flags.combo=0;s.enemy={...sewerChestEnemy(),combatDistance:1};note(s,'A huge spider drops from its web, guarding the only chest in the sewers.');return true;}

function sewerChestEnemy(){return {name:'Great Sewer Spider',speciesId:'giant-grove-spider',art:{sheet:'monsters-grove',index:1},level:6,hp:110,maxHp:110,attack:15,armor:3,gold:6,xp:30,kind:'brute',firstContact:true,boss:true,sewerChestGuard:true,weakness:'A huge spider guards the skeleton key chest.'};}
// Share guard existence and line of sight between rendering and interaction.
export function visibleDungeonGuardian(s){
 if(s.mode!=='dungeon'||!s.dungeon)return null;
 const d=s.dungeon,m=dungeonMap(d);let enemy=null,x=13,y=13;
 if(d.site==='minor-site'&&!s.flags['minorCleared:'+d.minorId])enemy=minorGuardian(s);
 else if(d.site===ROADSIDE_CRYPT&&!d.rolandCell&&!s.flags['cryptCleared:'+d.cryptId]){enemy=cryptGuardian(s);({x,y}=dungeonChests(s,m)[0]);}
 else if(d.royal==='sewer'&&!s.flags.sewerSpiderDefeated){const chest=dungeonChests(s,m)[0];if(chest&&!chest.opened){enemy=sewerChestEnemy();({x,y}=chest);}}
 if(!enemy)return null;
 const [dx,dy]=DIRS[d.dir],vx=x-d.x,vy=y-d.y,depth=vx*dx+vy*dy,side=vy*dx-vx*dy;
 if(depth<1||depth>4||Math.abs(side)>depth*Math.tan(Math.PI/5.2))return null;
 const steps=Math.ceil(Math.hypot(vx,vy)*20);
 for(let i=1;i<=steps;i++){
  const px=Math.floor(d.x+.5+vx*i/steps),py=Math.floor(d.y+.5+vy*i/steps);
  if(m[py]?.[px]===undefined||m[py][px]===1)return null;
 }
 return {enemy,distance:depth,side,x,y};
}

export const xpForNextLevel=s=>s.level*50;
const STARTER_WEAPONS=['sword','mace','spear','axe'].flatMap(family=>['common-'+family+'-1','common-'+family+'-1-v1']);
function recordPalaceVictory(s,count,note){
 if(!s.location||s.location==='bellwether'||s.flags['townGarrison:'+s.location])return;
 const key='palaceWins:'+s.location;
 s.flags[key]=Math.min(5,(s.flags[key]||0)+count);
 note(s,'Palace guards defeated: '+s.flags[key]+'/5.');
 if(s.flags[key]>=5){s.flags['townGarrison:'+s.location]=true;claimCity(s,note);if(s.castle?.pursuit){s.castle.alarm=false;delete s.castle.pursuit;delete s.castle.guardPositions;delete s.flags['castleBan:'+s.location];}}
}
function victory(s,events=[]){delete s.weaponCoating;s.spellEffects.stunnedTurns=0;const e=s.enemy;if(!alignmentIsNeutral(s)){if(e.guard)applyAlignmentImpact(s,-100,'Killing a guard');else if(e.evil===true||e.alignment==='evil')applyAlignmentImpact(s,1,'Defeating an evil creature');}finishCaveStoryBattle(s,note);if(beginEvilTakeover(s,e,note))return;if(e.kerrbear)s.flags.kerrbearDefeated=true;if(e.androsWild)s.flags.andros=0;if(finishDruidEnemy(s,note)){
 s.xp+=e.xp;
 s.flags.victories++;if(/ogre/i.test(e.speciesId||e.name))s.flags.ogreVictories=(s.flags.ogreVictories||0)+1;if(/imp|dragon|drake|salamander|fire.shaman/i.test(e.speciesId||e.name))s.flags.flameVictories=(s.flags.flameVictories||0)+1;
 while(s.xp>=xpForNextLevel(s)){s.xp-=xpForNextLevel(s);s.level++;s.maxHp+=14;s.hp=Math.min(s.maxHp,s.hp+30);note(s,'Level '+s.level+'.');}
 return;
 }if(s.dungeon?.site===SAGE_MAZE_ID){s.mode='dungeon';s.enemy=null;note(s,'The last rat falls. The way is clear.');return;}if(finishChampionChallenge(s,true,note,events))return;if(arenaVictory(s,note,events))return;if(royalDungeonVictory(s,e,note))return;if(e.castleDuel){if(s.location!=='bellwether'){s.flags['castleGuardDefeated:'+s.location+':'+e.castleDuel]=true;recordPalaceVictory(s,1,note);}s.mode=s.returnMode;s.enemy=null;note(s,'The '+e.name+' falls.');return;}if(e.castleRoyalDefense){if(e.castleRoyalDefense==='governor')recordPalaceVictory(s,e.groupSize||1,note);s.mode=s.returnMode;s.enemy=null;note(s,e.castleRoyalDefense==='governor'?'You defeat the governor’s guards. The palace yields.':'You drive back the throne guard and escape the palace. The royal family remains protected.');exitCastle(s,true);return;}if(e.percivalGuardian!==undefined)s.flags['percivalFloorCleared'+e.percivalGuardian]=true;if(e.bridgeTrollKey){s.flags.bridgeTrollPaid??=[];if(!s.flags.bridgeTrollPaid.includes(e.bridgeTrollKey))s.flags.bridgeTrollPaid.push(e.bridgeTrollKey);}if(e.minorResident){s.flags.minorResidentsDefeated??=[];if(!s.flags.minorResidentsDefeated.includes(e.minorResident))s.flags.minorResidentsDefeated.push(e.minorResident);}if(e.minorGuardian)s.flags['minorCleared:'+e.minorGuardian]=true;if(e.secretCaveEncounter)s.flags['secretCaveCleared:'+secretRoomKey(s.dungeon)]=true;if(e.cryptGuardian)s.flags['cryptCleared:'+e.cryptGuardian]=true;if(e.guard){s.flags.guardVictories=(s.flags.guardVictories||0)+1;if(s.flags.guardVictories===3)note(s,'Three guards have fallen. Word spreads: the guards are terrified and will leave you alone for the rest of your adventure.');}if(s.dungeon&&!e.guard){const job=SIDE_QUESTS.find(q=>q.questItem&&(q.keepsakeKind!=='tooth'||/dragon|drake/i.test(e.speciesId||e.name))&&!s.quests.includes(q.id)&&!s.bag.includes(q.questItem)&&TOWNS.find(t=>t.id===q.town)?.region===s.region);if(job){s.bag.push(job.questItem);s.pendingLoot.push(job.questItem);}}if(s.dungeon&&!e.boss&&!e.guard&&rand(s)<.30){
 const item=dungeonMonsterLoot(s,rand(s),rand(s));
 if(item){s.bag.push(item);s.pendingLoot.push(item);note(s,'You found '+TREASURE_ITEMS[item].name+'.');}
}const planet=!!s.dungeon?.expedition?.startsWith('planet-');if(planet&&!e.boss){const id=alienDrop(rand(s),rand(s));if(id){s.bag.push(id);s.pendingLoot.push(id);note(s,'Alien salvage found.');}}if(!e.boss&&!e.guard){const spellLoot=randomSpellDrop(e.level||1,rand(s),rand(s));if(spellLoot){s.bag.push(spellLoot);s.pendingLoot.push(spellLoot);note(s,'You found '+SPELL_ITEMS[spellLoot].name+'.');}}if(!e.boss&&!e.guard){const prank=gagDrop(rand(s),rand(s));if(prank){s.bag.push(prank);s.pendingLoot.push(prank);note(s,'You found '+GAG_ITEMS[prank].name+'.');}}if(!e.boss&&!e.guard&&e.level<=5){const found=lowLevelLoot(e.level,rand(s),rand(s));if(found){s.bag.push(found);s.pendingLoot.push(found);note(s,'You found '+TREASURE_ITEMS[found].name+'.');}}if(e.speciesId==='ghost-dragon'){s.flags.ghostDragonDefeated=true;if(!s.flags.frostburnAwarded){s.flags.frostburnAwarded=true;s.bag.push('shield-frostburn');s.pendingLoot.push('shield-frostburn');note(s,'The dragon leaves an Epic Shield of Frostburn.');}}const attributeLoot=randomAttributeLoot(s.level,e.level||1,random(hash(s.rng+':'+s.flags.victories+':attribute-loot'))(),random(hash(s.rng+':'+s.flags.victories+':attribute-choice'))());if(attributeLoot){s.bag.push(attributeLoot);s.pendingLoot.push(attributeLoot);note(s,'You found '+TREASURE_ITEMS[attributeLoot].name+'.');}const legendaryGear=randomLegendaryGearLoot(s.level,e.level||1,random(hash(s.rng+':'+s.flags.victories+':legendary-gear'))());if(legendaryGear){s.bag.push(legendaryGear);s.pendingLoot.push(legendaryGear);note(s,'You found '+TREASURE_ITEMS[legendaryGear].name+'.');}s.gold+=e.gold;s.xp+=e.xp??(e.boss?60:20);s.flags.victories++;if(/ogre/i.test(e.speciesId||e.name))s.flags.ogreVictories=(s.flags.ogreVictories||0)+1;if(/imp|dragon|drake|salamander|fire.shaman/i.test(e.speciesId||e.name))s.flags.flameVictories=(s.flags.flameVictories||0)+1;
 if(!e.guard&&!s.flags.climbingGearFound&&!s.bag.includes(CLIMBING_GEAR)){
  const roll=random(hash(s.treasureSeed+':climbing-gear:'+s.flags.victories))();
  const gear=climbingGearDrop(s.level,e.level,roll);
  if(gear){s.flags.climbingGearFound=true;s.bag.push(gear);s.pendingLoot.push(gear);note(s,'You found '+TREASURE_ITEMS[gear].name+'.');}
 }
 // Independent treasure rolls leave the existing loot table intact.
 for(const [id,chance] of [['dungeon-elevator',.05],['teleporter-crystal',.005]]){
  if(id==='dungeon-elevator'&&s.returnMode!=='dungeon')continue;
  if(random(hash(s.rng+':'+s.flags.victories+':'+id))()<chance){s.bag.push(id);s.pendingLoot.push(id);note(s,'You found '+TREASURE_ITEMS[id].name+'.');}
 }
 if(s.level>5&&!e.guard&&!s.flags.websterFound&&!s.bag.includes('webster')&&rand(s)<.01){s.flags.websterFound=true;s.bag.push('webster');s.pendingLoot.push('webster');note(s,'A crystal amulet grins up at you. You found Webster.');}if(!planet&&!e.sewerChestGuard&&(e.boss||s.flags.victories%3===1)){
  const starter=s.region===0&&s.flags.victories===1&&!e.boss&&!e.guard;
  const smitingDrop=s.region===0&&!starter&&!e.guard&&!s.flags.smitingDrop&&!s.bag.includes('smiting')
   &&random(hash(s.treasureSeed+':smiting:'+s.flags.victories))()<.01;
  const available=(starter?STARTER_WEAPONS:Object.keys(WEAPONS).slice(1+s.region*2,3+s.region*2))
   .filter(id=>id!=='smiting'&&!s.bag.includes(id));
  const found=smitingDrop?'smiting':starter
   ?available[Math.floor(random(hash(s.treasureSeed+':first-weapon'))()*available.length)]
   :available[0];
  if(found){
   if(smitingDrop)s.flags.smitingDrop=true;
   s.bag.push(found);s.pendingLoot.push(found);
   note(s,'You found '+WEAPONS[found].name+'.');
  }
 }
 if(e.speciesId==='drake-defiler'){s.flags.drakeDefeated=true;if(s.flags.dragonCaptured){s.flags.dragonCaptured=false;s.flags.mount='dragon';s.flags.dragonHp=350;s.flags.dragonWatch={hp:350,maxHp:350,moves:0};s.flags.dragonNotice='Drake falls! Your dragon breaks free and waits at the mountain entrance. GLEEEEEP!';note(s,s.flags.dragonNotice);}}if(e.sewerChestGuard){s.flags.sewerSpiderDefeated=true;note(s,'The spider falls. The skeleton key chest is safe to open.');}else if(e.speciesId==='haghilda'){s.flags.haghildaDefeated=true;grantSlimeBoots(s);grantHearthSeal(s);}else if(e.speciesId===BALROG_ID){
 if(pitVictory(s))note(s,'You take the Balrog’s whip. The elevator at the bottom of the Pit groans into life.');
 }else if(finishPelagiosEnemy(s,e,text=>note(s,text))){}else if(e.speciesId==='twinklestar-jailer'){s.flags.twinklestarGuardianDefeated=true;note(s,'The jailer falls. The White Wizard waits to be rescued in the ninth-floor chamber.');}else if(e.speciesId==='percival-liche'){s.flags.percivalLicheDefeated=true;note(s,'The Liche crumbles. Sir Percival, the last Knight of the Round Table, appears in the final chamber.');}else if(e.speciesId===WANG_ID){
 if(!s.flags.wangDefeated){s.flags.wangDefeated=true;s.bag.push('wang-sceptre');s.pendingLoot.unshift('wang-sceptre');note(s,'You recover Wang’s sceptre.');}
 }else if(e.speciesId===DAVEY_JONES_ID){s.flags.daveyJonesDefeated=true;s.flags.underwaterGalleonRevealed=true;if(!s.bag.includes(DROWNED_ADMIRAL_CUTLASS)){s.bag.push(DROWNED_ADMIRAL_CUTLASS);s.pendingLoot.unshift(DROWNED_ADMIRAL_CUTLASS);}note(s,'Davey Jones dissolves into black seawater. Beyond the gate, the Underwater Galleon emerges from the gloom. You claim the Drowned Admiral Cutlass; the discovery is recorded in your journal.');
 }else if(e.boss&&s.dungeon?.expedition){s.flags['expedition:'+s.dungeon.expedition]=true;const id=bossRelic[e.speciesId]||'alien-'+s.dungeon.expedition.split('-')[1]+'-'+s.dungeon.expedition.split('-').at(-1);if(planet){const gems=Object.values(TREASURE_ITEMS).filter(i=>i.kind==='gem');if(gems.length){const gem=gems[Math.floor(rand(s)*gems.length)].id;s.bag.push(gem);s.pendingLoot.push(gem);}}if(s.dungeon.expedition.startsWith('planet-')&&TREASURE_ITEMS[id]){s.bag.push(id);s.pendingLoot.push(id);}}else if(e.boss&&e.speciesId!=='drake-defiler')s.flags['boss:'+s.dungeon.index]=true;if(e.guard){if(e.castlePursuitGuard)s.flags['castleGuardDefeated:'+s.location+':'+e.castlePursuitGuard]=true;if(e.gateGuard){s.flags.gateAttemptWins=(s.flags.gateAttemptWins||0)+1;note(s,'Border guards defeated: '+s.flags.gateAttemptWins+'/3.');if(s.flags.gateAttemptWins===3){s.flags['gateChallengeWon:'+e.gateGuard]=true;delete s.flags.gateAttemptWins;delete s.flags.gateAttemptId;note(s,'All three guards yield. The border still requires both relics from this land.');}}else if(e.gossipGuard){note(s,'The square falls silent. This bully will collect no more gossip fees.');}else if(e.tributeTown){const city=cityOf(s,e.tributeTown);if(city){city.guards++;if(city.guards>=2){note(s,'Both tax guards are defeated, but the King’s fire threat remains. Send 1,000 gold through Giacomo before the deadline to guarantee the town’s safety.');}else note(s,'One tax guard remains. Return to Town Hall to challenge him.');}}else if(s.location==='bellwether'){s.flags.royalGuardWins=(s.flags.royalGuardWins||0)+1;note(s,'Royal guards defeated: '+s.flags.royalGuardWins+'/20.');if(s.flags.royalGuardWins>=20){s.flags['townGarrison:bellwether']=true;s.flags['garrison:0']=true;note(s,'The royal garrison surrenders.');advanceRoyalAudience(s);}}else if(s.location){recordPalaceVictory(s,1,note);}s.wanted[s.region]=Math.max(0,s.wanted[s.region]-1);s.reputation-=3;}note(s,`${e.name} is defeated. You find ${e.gold} gold.`);s.mode=s.returnMode;s.enemy=null;while(s.xp>=xpForNextLevel(s)){s.xp-=xpForNextLevel(s);s.level++;s.maxHp+=14;s.hp=Math.min(s.maxHp,s.hp+30);note(s,`Level ${s.level}. Rumors of your competence are becoming difficult to deny.`);}if(e.gateGuard&&s.flags.gateAttemptId===e.gateGuard)startGateGuard(s,e.gateGuard);if(e.castleRobbery)castleGuardResponse(s,{startGuard:startCastleGuard,events});else if(e.guard&&!e.tributeTown&&!e.gossipGuard&&!e.gateGuard&&s.location&&s.location!=='bellwether'&&!s.flags['townGarrison:'+s.location]&&(e.guardChallenge||!guardsFear(s))){encounter(s,false,true,!!e.guardChallenge);s.enemy.name='Palace Guard '+((s.flags['palaceWins:'+s.location]||0)+1)+' of 5';}}
export function act(input,action,events=[],previewRules={}){
 if(action?.type==='percivalFight'){
  const s=structuredClone(input);startPercivalFight(s,note);return s;
 }
 if(action?.type==='percivalRun'){
  const s=structuredClone(input);exileEvilRuler(s,'run',note);return s;
 }
 if(action?.type==='acknowledgePercivalDefeat'){
  const s=structuredClone(input);delete s.flags.percivalDefeatEpilogue;return s;
 }
 if(input.enemy?.percivalReckoning&&['attack','guard','useItem','useMagic','advanceCombat','retreat'].includes(action?.type)){
  input=structuredClone(input);resolvePercivalRound(input,events,note);
 }
 if(action?.type==='changeFace'){
  if(faceChangeBlocked(input)){const s=structuredClone(input);note(s,FACE_CHANGE_REFUSAL);return s;}
  return characterCameo(action.id)?{...input,cameo:action.id}:input;
 }
 if(snoutState(input)){
  const stage=input.flags.snoutStage;
  if(action?.type==='snoutChoose'&&stage==='cradle'&&['tell','pretend'].includes(action.choice)){
   return {...input,flags:{...input.flags,snoutStage:action.choice==='tell'?'reply':'epilogue'}};
  }
  if(action?.type==='snoutEpilogue'&&stage==='reply')return {...input,flags:{...input.flags,snoutStage:'epilogue'}};
  return input;
 }
 if(action?.type==='snoutReconfigure'){
  if(!atMultiverseTube(input))return input;
  const piglet=createGame(input.name,input.gender);
  Object.assign(piglet,{mode:'ending',ending:SNOUT_ENDING,gold:0,meals:0,potions:0,bag:[],equipped:null,equippedArmor:null,log:['You awaken in the land of Snout.']});
  piglet.flags.snoutStage='cradle';
  return piglet;
 }
 if(input.flags?.sageChallenge||String(action?.type).startsWith('sage')){const sageState=structuredClone(input);if(sageAction(sageState,action||{},note))return sageState;}

 if(rootActive(input)&&['move','forward','back','strafe','attack','advanceCombat'].includes(action?.type)){
  const s=structuredClone(input);note(s,'Your roots hold you in place until the potion wears off.');return s;
 }
 const dungeonStep=input.mode==='dungeon'&&['forward','back','strafe'].includes(action?.type);
 const townStep=input.mode==='town'&&action?.type==='move';
 const companionStep=peeblesTravelsWith(input)&&(dungeonStep||townStep);
 if(!previewRules.singleSpeedStep&&(dungeonStep||townStep)&&(companionStep||rareGearEffect(input,'movementBonus')>0)){
  let state=companionStep?structuredClone(input):input;
  const steps=companionStep?travelSteps(state):1+rareGearEffect(input,'movementBonus');
  if(!steps){
   note(state,'You pause while Professor Peebles catches up.');
   return state;
  }
  const position=s=>s.mode==='dungeon'?s.dungeon:s.castle||townPosition(s);
  for(let step=0;step<steps;step++){
   const before=position(state),x=before?.x,y=before?.y,castle=!!state.castle;
   state=act(state,action,events,{...previewRules,singleSpeedStep:true});
   const after=position(state);
   if(state.mode!==input.mode||castle!==!!state.castle||after?.x===x&&after?.y===y)break;
   if(state.mode==='town'&&(state.castle?castleChestAt(state)||royalDungeonStairAt(state)||castleInteractionsAt(state).length:townPlace(state)))break;
   if(state.mode==='dungeon'){
    const d=state.dungeon,map=dungeonMap(d);
    if(d.x===13&&d.y===13||d.site==='elf-village'&&d.floor>=2&&d.x===7&&d.y===7||d.royal==='cell'&&d.x===3&&d.y===3||d.ship&&d.x===7&&d.y===5)break;
    if(royalDungeonAt(state)||map[d.y]?.[d.x]===2||dungeonLadders(d,map).some(p=>p.x===d.x&&p.y===d.y)||dungeonChests(state,map).some(p=>!p.opened&&p.x===d.x&&p.y===d.y))break;
   }
   // A speed burst must never skip a possible turn; open rooms use careful steps.
   const dx=after.x-x,dy=after.y-y;
   const open=(px,py)=>{
    if(state.mode==='dungeon'){const map=dungeonMap(state.dungeon);return map[py]?.[px]!==undefined&&map[py][px]!==1;}
    if(state.castle){const tile=castleLayout(state.location).tiles[py]?.[px];return !!tile&&tile!=='wall';}
    return townWalkable(px,py,state);
   };
   if(open(after.x-dy,after.y+dx)||open(after.x+dy,after.y-dx))break;
  }
  return state;
 }
 if(action?.type==='autoTorches'){const s=structuredClone(input);s.flags.autoTorches=action.enabled===true;if(s.flags.autoTorches&&s.mode==='dungeon'&&lightNearestCemeteryTorch(s,dungeonMap(s.dungeon)))note(s,s.bag.filter(id=>id==='torch').length+' Torches Left');return s;}
 const actionEventStart=events.length;
 const s=resolveDungeonCombatAction({...input,previewRules},action,events,{execute:actInner,enemyTurn,random:rand,note,itemById});
 if(action?.type==='askSilverTree'&&s.hp<=0)recover(s,events);
 if(s.flags.autoTorches&&s.mode==='dungeon'&&['enter','forward','back','strafe','ascend','descend'].includes(action?.type)&&lightNearestCemeteryTorch(s,dungeonMap(s.dungeon)))note(s,s.bag.filter(id=>id==='torch').length+' Torches Left');
 if(isDungeonCombat(s)&&(input.mode!=='battle'||events.slice(actionEventStart).some(e=>e.kind==='victory')))initializeDungeonCombat(s,()=>rand(s));
 if(input.mode!=='battle'&&input.flags?.beansRounds&&['move','forward','back','strafe'].includes(action?.type)&&s.turns>input.turns)for(let step=0;step<s.turns-input.turns;step++)tickBeansRound(s,note);
 triggerKoboldSnare(input,s,action,note);
 fulfillRedGlobe(input,s,action,events.slice(actionEventStart),note);
 revokeBrokenOath(input,s,action||{},events.slice(actionEventStart),note,itemById);
 revokeWizard(input,s,action||{},events.slice(actionEventStart),note,itemById);
 dismissHeroEncounter(s,note);
 if(previewRules.noEncounters&&!['engageGuardian','druidAnswer'].includes(action?.type)&&!(action?.type==='descend'&&input.dungeon?.site===DRUID_SITE)&&s.mode==='battle'&&input.mode!=='battle'){s.mode=s.returnMode;s.enemy=null;events.splice(actionEventStart);}
 delete s.previewRules;
 if(s.gold>0)delete s.flags.fineAdmissionTown;
 else if(s.gold<input.gold&&['pardon','payCastleFine','payGovernor'].includes(action?.type)){
  const paidTown=input.mode==='town'?input.location:TOWNS.find(t=>t.region===input.region&&t.x===input.x&&t.y===input.y)?.id;
  if(paidTown)s.flags.fineAdmissionTown=paidTown;
 }
 if(input.mode==='battle'&&s.mode!=='battle'||s.equipped!==input.equipped)delete s.weaponCoating;
 if(input.flags?.impaledMoves&&(input.mode!==s.mode||input.region!==s.region||input.x!==s.x||input.y!==s.y||input.exploration?.area!==s.exploration?.area))delete s.flags.impaledMoves;
 if(s.mode==='dungeon'&&input.mode==='world'&&s.dungeon&&!s.dungeon.ship&&s.dungeon.ladderLayout===1)s.dungeon.dir=openDungeonDirection(s.dungeon);
 if(s.mode==='dungeon'&&input.mode!=='dungeon'&&input.mode!=='battle')s.flags.chestVisitStart=s.openedChests?.length??0;
 if(input.mode!=='dungeon'&&s.mode==='dungeon'&&s.dungeon){const d=s.dungeon,cleared=d.expedition?s.flags['expedition:'+d.expedition]:d.site==='elf-village'?s.flags.haghildaDefeated:d.site==='firedrak'?s.flags.drakeDefeated:d.site===BOTTOMLESS_PIT.id?s.flags.balrogDefeated:d.site===PUTRID_PALACE.id?s.flags.wangDefeated:!d.royal&&!d.ship&&s.flags['boss:'+d.index];if(cleared)note(s,'This place looks eerily familiar, and empty.');}

 prepareHal(s);
 syncAttributeHealth(s,itemById);


 if(s.mode==='world'&&areaFor(s)?.kind!=='planet'){
  const before=visitedLands(input), after=visitedLands(s);
  if(!s.flags.visitedLands||after.some(id=>!before.includes(id)))s.flags.visitedLands=[...new Set([...before,...after])];
 }
 if(input.arena&&!input.arena.prisoner&&input.mode==='battle'&&action?.type==='flee'&&s.mode==='town'&&events.some(e=>e.kind==='retreat'&&e.target==='hero')){const paid=Math.min(5,s.gold);s.gold-=paid;s.flags.arenaRetreatNotice={paid};note(s,'The crowd jeers as you retreat! The Coliseum takes '+paid+' gold from your purse.');}
 if(input.mode==='battle'&&s.enemy&&(events.length||action?.type==='flee'))s.enemy.firstContact=false;
 if(s.dungeon){const key=secretRoomKey(s.dungeon);for(const [field,prefix] of [['secretRoom','secretRoom:'],['secretRoom2','secretRoom2:']]){const room=s.flags[prefix+key];if(room)s.dungeon[field]={...room};}}
 if(s.flags.mount==='dragon'&&!s.flags.dragonCaptured&&input.mode==='world'&&s.mode==='dungeon'&&!s.dungeon.ship&&!s.dungeon.expedition?.startsWith('planet-'))s.flags.dragonWatch={hp:s.flags.dragonHp||350,maxHp:350,moves:0};
 if(s.flags.dragonWatch&&s.mode==='dungeon'&&input.mode==='dungeon'&&s.turns>input.turns&&!s.flags.dragonWatch.enemy)waitingDragonCheck(s,rand(s));
 if(s.mode==='world'&&input.mode==='dungeon'&&s.flags.dragonWatch){s.flags.dragonHp=s.flags.dragonWatch.hp;delete s.flags.dragonWatch;}
 prepareWands(s);
 if(s.equippedMagic&&!s.bag.includes(s.equippedMagic))s.equippedMagic=null;
 if(s.spellEffects.invisibleMoves>0||s.flags.strengthMoves>0||s.flags.heatWardMoves>0||s.flags.everlightMoves>0){
  const moving=['move','forward','back','strafe'].includes(action?.type),p=input.mode==='town'?input.castle||input.townPosition||{x:6,y:11}:input.mode==='dungeon'?input.dungeon:input,q=s.mode==='town'?s.castle||s.townPosition||{x:6,y:11}:s.mode==='dungeon'?s.dungeon:s;
  let moves=moving&&(p?.x!==q?.x||p?.y!==q?.y)?input.mode===s.mode&&input.region===s.region?Math.max(1,Math.abs(p.x-q.x)+Math.abs(p.y-q.y)):1:input.mode==='battle'&&(events.length||['attack','guard','flee'].includes(action?.type))?1:0;
  if(s.spellEffects.invisibleMoves>0&&!(action?.type==='useItem'&&spellItem(action.id,s)?.spell==='invisibility'))s.spellEffects.invisibleMoves=Math.max(0,s.spellEffects.invisibleMoves-moves);
  if(s.flags.strengthMoves>0&&!(action?.type==='useItem'&&TREASURE_ITEMS[action.id]?.effect==='strength')){s.flags.strengthMoves=Math.max(0,s.flags.strengthMoves-moves);if(!s.flags.strengthMoves)s.buffs.strength=0;}
  if(s.flags.heatWardMoves>0&&!(action?.type==='useItem'&&action.id==='potion-cinder-ward'))s.flags.heatWardMoves=Math.max(0,s.flags.heatWardMoves-moves);
  if(s.flags.everlightMoves>0&&!(action?.type==='useItem'&&action.id==='scroll-everlight'))s.flags.everlightMoves=Math.max(0,s.flags.everlightMoves-moves);
 }
 if(s.mode==='world'&&!dragonFlying(s)&&!waterAccess(s)&&(areaFor(s)?areaTile(s,s.x,s.y):worldTile(s.region,s.x,s.y))==='water'){let shore=null,best=Infinity;for(let y=1;y<worldSize(s).height-1;y++)for(let x=1;x<worldSize(s).width-1;x++){const tile=areaFor(s)?areaTile(s,x,y):worldTile(s.region,x,y),distance=Math.abs(x-s.x)+Math.abs(y-s.y);if(tile!=='water'&&tile!=='mountain'&&distance<best){best=distance;shore={x,y};}}if(shore){Object.assign(s,shore);note(s,'Your water breathing fades. You swim back to the nearest safe shore.');}}
 cityTick(s,note,()=>rand(s));
 preserveArenaAfterTownChange(s);
 if(s.mode==='town'&&!s.arena&&s.gold===0&&s.flags.fineAdmissionTown!==s.location&&!cityOf(s)&&!s.casino?.active&&!hasRoyalAdmission(s,s.location)&&!royalCampaignTownAdmission(s,s.location)){const t=TOWNS.find(t=>t.id===s.location)||TOWNS.find(t=>t.region===s.region);s.mode='world';s.location=null;s.x=t.x-1;s.y=t.y;note(s,'Being escorted out of the town. Return when you have some gold in your possession.');}
 if(s.mode==='world'&&!areaFor(s)?.id?.startsWith('planet-')){
  for(const site of minorSiteList(s))if(Math.max(Math.abs(site.x-s.x),Math.abs(site.y-s.y))<=2&&!s.flags.minorDiscovered?.includes(site.id)){
   s.flags.minorDiscovered??=[];s.flags.minorDiscovered.push(site.id);note(s,'Off the road, you notice '+site.name+'.');
  }
 }
 if(s.mode==='dungeon'&&input.mode==='dungeon'&&['forward','back','strafe'].includes(action?.type)&&(input.dungeon?.x!==s.dungeon.x||input.dungeon?.y!==s.dungeon.y)){const room=hiddenSecretNearby(s,dungeonMap(s.dungeon)),key=secretRoomKey(s.dungeon);if(room){const index=secretAlcoves(s.dungeon,dungeonMap(s.dungeon)).findIndex(r=>r.x===room.x&&r.y===room.y),check=index===1?key+':2':key;if(!s.flags.secretChecks?.includes(check)){s.flags.secretChecks??=[];s.flags.secretChecks.push(check);if(rand(s)<seeHiddenChance(s)){revealSecretRoom(s,room);note(s,'You notice a hidden door. A secret stash lies beyond it.');}}}}
 if(s.mode==='dungeon'&&input.mode==='dungeon'&&s.dungeon?.secretRoom2&&s.dungeon.x===s.dungeon.secretRoom2.x&&s.dungeon.y===s.dungeon.secretRoom2.y&&!s.flags['secretCaveCleared:'+secretRoomKey(s.dungeon)]){const enemy=hiddenCaveGuardian(s);if(enemy){s.enemy={...enemy,combatDistance:1};s.returnMode='dungeon';s.mode='battle';note(s,enemy.name+' emerges from the hidden chamber and guards its treasure.');}}
 const bank=input.enemy?.bridgeApproach;if(input.mode==='battle'&&s.mode==='world'&&bank&&!s.flags.bridgeTrollPaid?.includes(input.enemy.bridgeTrollKey)&&s.region===bank.region&&(s.exploration?.area??null)===bank.area&&s.x===bank.atX&&s.y===bank.atY){s.x=bank.x;s.y=bank.y;note(s,'You withdraw to the approach bank. The troll still controls this crossing.');}
 const toll=s.flags.bridgeTroll;if(toll&&(s.mode!=='world'||s.x!==toll.x||s.y!==toll.y||!toll.key.startsWith((s.exploration?.area??'r'+s.region)+':')))delete s.flags.bridgeTroll;
 revealNearbyDiscoveries(s,note);
 if(s.dungeon&&(s.mode==='dungeon'||s.mode==='battle'&&s.returnMode==='dungeon')){
  const beforeDungeon=input.dungeon;
  if(s.mode!==input.mode||s.dungeon.x!==beforeDungeon?.x||s.dungeon.y!==beforeDungeon?.y||s.dungeon.floor!==beforeDungeon?.floor||s.dungeon.charityPit!==beforeDungeon?.charityPit||s.dungeon.site!==beforeDungeon?.site){
   if(beforeDungeon&&input.mode==='dungeon')rememberDungeonLadder({...s,dungeon:beforeDungeon},dungeonMap(beforeDungeon));
   rememberDungeonLadder(s,dungeonMap(s.dungeon));
  }
  // Initial placement can be blocked by a wall, but it still reveals the area
  // around the explorer. Recording every dungeon tick also restores old saves
  // that predate exploration memory.
  rememberDungeonExploration(s,dungeonMap(s.dungeon));
 }
 if(s.equipped===AVENGER_SWORD&&!isPaladin(s))s.equipped=null;if(s.castle&&(!['town','battle'].includes(s.mode)||s.location!==input.location))delete s.castle;
 return s;
}
function settleStableFees(s){
 if(!s.flags.stabledMounts.length)return;const week=Math.floor(worldTimeMs(s)/(7*DAY_MS));
 if(s.flags.stableServiceWeek===undefined){s.flags.stableServiceWeek=week;return;}if(week<=s.flags.stableServiceWeek)return;
 const due=(week-s.flags.stableServiceWeek)*3;s.flags.stableServiceWeek=week;if(s.gold>=due){s.gold-=due;note(s,'Stable service collects '+due+' gold for '+(due===3?'the week':'the elapsed weeks')+'.');}else{s.flags.stableDebt+=due;note(s,'Your mounts remain safe, but '+due+' gold in stable fees is now overdue.');}
}
function actInner(input,action,events=[]){
 input=prepareEvilRoute(structuredClone(input));
 prepareMountState(input);
 settleStableFees(input);
 const s=structuredClone(input);migrateRangedGear(s);prepareWands(s);prepareAttributes(s);prepareClock(s);prepareLeprosy(s);finishGuardConsultation(s,note,events);const a={...(action||{})};
 // Roadside offers are strictly wilderness encounters. Old saves could carry one
 // into a dungeon, where no dungeon action could resolve it and the modal reopened.
 if(s.mode!=='world'&&s.flags.peacefulEncounter)delete s.flags.peacefulEncounter;
 if(a.type==='retreatHauntedShipyard'&&isHauntedShipyardDungeon(s.dungeon)){const yard=shipyardList(s)[0];s.mode=s.returnMode='world';s.location=null;s.dungeon=null;s.enemy=null;if(yard){s.x=yard.x;s.y=yard.y;}delete s.flags.hauntedDrowningRounds;note(s,'You force your way up the flooded stairs and break the surface at the Haunted Shipyard.');return s;}if(koboldSnareAction(s,a,note,()=>rand(s),events,itemById)){if(s.hp<=0){delete s.flags.koboldSnare;recover(s,events);}return s;}if(silverAcornAction(s,a,note)||redGlobeAction(s,a,note)||rolandAction(s,a,note,percivalCastleSite)||peeblesAction(s,a,note)||kerrbearAction(s,a,note))return s;if(a.id===AVENGER_SWORD&&['equip','switchCombatWeapon'].includes(a.type)&&!isPaladin(s)){note(s,'Only a sworn Paladin can wield the Sword of the Avenger.');return s;}if(isDungeonCombat(s)&&a.type==='attack'&&battlefieldDistance(s)>weaponReach(itemById(s.equipped,s))){note(s,'The enemy is out of melee reach. Use a bow or wand, or close the distance.');return s;}if(isDungeonCombat(s)&&['equipMagic','unequipMagic'].includes(a.type)){note(s,'Changing combat weapons takes one round. Use Switch weapon.');return s;}const wizardResult=wizardAction(s,a,note,itemById,{canTeleport:a.type!=='wizardTeleport'||TOWNS.some(t=>t.region===s.region&&t.id!=='bellwether'&&!s.flags['palaceBan:'+t.id]&&!castleFineFor(s,t.id)&&!cityOf(s,t.id)?.destroyed)});if(wizardResult==='teleport'){s.bag.push('scroll-return');a.type='useItem';a.id='scroll-return';}else if(wizardResult)return s;if(handlePaladinOath(s,a,note,itemById)||paladinOathBlocks(s,a,note,itemById))return s;if(a.type==='acknowledgeArenaRetreat'){delete s.flags.arenaRetreatNotice;return s;}if(arenaAction(s,a,note,itemById))return s;if(a.type==='lightCemeteryTorch'){const torch=s.dungeon?lightNearestCemeteryTorch(s,dungeonMap(s.dungeon)):null;if(torch)note(s,s.bag.filter(id=>id==='torch').length+' Torches Left');else if(!s.bag.includes('torch'))note(s,'0 Torches Left. Find more torches or purchase them from a merchant.');return s;}if(a.type==='equipMagic'){const item=itemById(a.id,s);if(isMagicEquipment(item)&&s.bag.includes(a.id)&&!(item.kind==='scroll'&&effectiveLevel(s)<item.minLevel)){s.equippedMagic=a.id;note(s,'Magic equipped: '+item.name+'.');}else note(s,'Choose a usable magic item from your bag.');return s;}if(a.type==='unequipMagic'){s.equippedMagic=null;return s;}if(a.type==='useMagic'){if(!s.equippedMagic||!s.bag.includes(s.equippedMagic)||!isMagicEquipment(itemById(s.equippedMagic,s))){s.equippedMagic=null;note(s,'Equip a magic item in your inventory first.');return s;}a.type='useItem';a.id=s.equippedMagic;}if(a.type==='useItem'&&a.id===GUARDED_SLEEP.id){if(!canCampHere(s)||!s.bag.includes(a.id)){note(s,'Read Guarded Sleep while traveling on dry land.');return s;}if(s.flags.guardedSleep){note(s,'Your next camp is already guarded.');return s;}s.bag.splice(s.bag.indexOf(a.id),1);if(s.equippedMagic===a.id)s.equippedMagic=null;s.flags.guardedSleep=true;note(s,'A quiet ward will guard your next night’s sleep.');return s;}
if(caveStoryAction(s,a,note))return s;
if(a.type==='setCamp'){if(!canCampHere(s))return s;const ambush=!s.previewRules?.noEncounters&&rand(s)<campAmbushChance(s);delete s.flags.guardedSleep;s.turns++;advanceClock(s,8*HOUR_MS/48);if(ambush){s.enemy=nightEnemy(s,buildEncounter(s,rand(s)));s.returnMode='world';s.mode='battle';s.flags.guarded=false;s.flags.combo=0;note(s,'Ambushed while sleeping! You regain no health.');}else{s.hp=s.maxHp;s.wildernessHealProgress=0;note(s,'You sleep through the night and wake fully healed.');}return s;}
if(a.type==='fish'){
 if(s.mode!=='world'){note(s,'Fish outdoors beside a body of water.');return s;}
 if(s.equipped!=='fishing-pole'){note(s,'Equip the Fishing Pole before casting.');return s;}
 const tileAt=(x,y)=>areaFor(s)?areaTile(s,x,y):worldTile(s.region,x,y);
 if(!DIRS.some(([dx,dy])=>tileAt(s.x+dx,s.y+dy)==='water')){note(s,'Stand next to a body of water before casting.');return s;}
 s.turns++;advanceClock(s,5*60000/48);
 const treasure=rand(s)<.01,fish=rand(s)<.10,caught=[];
 if(treasure){const pool=Object.values(TREASURE_ITEMS).filter(item=>!item.unique&&!item.notForSale&&!['supply','relic','mount','quest'].includes(item.kind)&&item.id!=='fresh-fish');const item=pool[Math.floor(rand(s)*pool.length)];if(item){s.bag.push(item.id);s.pendingLoot.push(item.id);caught.push(item.name);}}
 if(fish){s.bag.push('fresh-fish');s.pendingLoot.push('fresh-fish');caught.push('a fresh fish');}
 note(s,caught.length?'You cast your line and catch '+caught.join(' and ')+'!':'You cast your line, but catch nothing this time.');return s;
}
if(a.type==='idleEncounter'){if(!canCamp(s)||s.flags.travelMerchant||s.spellEffects?.invisibleMoves>0||s.previewRules?.noEncounters)return s;const base=mountFor(s)?.reduction!==undefined?.08*(1-mountFor(s).reduction):s.flags.transport?.06:.08;const chance=areaFor(s)?wildernessChance(s,.07):wildernessChance(s,base)*(1-(TREASURE_ITEMS[s.equippedBoots]?.encounterReduction||0));if(rand(s)<idleEncounterChance(chance))encounter(s);return s;}
if(a.type==='acknowledgeDragon'){delete s.flags.dragonGreeting;delete s.flags.dragonNotice;return s;}if(a.type==='dragonOrder'){dragonOrder(s,a.order,()=>rand(s));return s;}if(s.flags.dragonWatch?.enemy&&s.mode==='dungeon'){note(s,'Your dragon needs orders outside. Resolve its battle before continuing.');return s;}if(a.type==='acknowledgeRescue'){delete s.flags.rescuePending;delete s.flags.rescueMessage;return s;}if(a.type==='useItem'&&SPELL_ITEMS[a.id]?.kind==='wand')a.id=s.bag.find(id=>id.startsWith(a.id+'~'))||a.id;expireBuffs(s);expireAttributeEffects(s);syncAttributeHealth(s,itemById);if(a.type==='clockTick'){
 const previousHour=Math.floor(worldTimeMs(s)/HOUR_MS);
 const previousTime=worldTimeMs(s);
 const levelBefore=effectiveLevel(s);
 if(s.mode==='world'&&s.hp>0&&Number.isFinite(a.elapsedMs)&&a.elapsedMs>=0&&a.elapsedMs<=3600000){
  if(s.hp>=s.maxHp)s.wildernessHealProgress=0;
  else{
   const progress=(s.wildernessHealProgress||0)+a.elapsedMs/wildernessRecoveryInterval(s,itemById);
   const pulses=Math.floor(progress+1e-9);
   const recovery=worldTimeMs(s)<(s.flags.fishRecoveryUntil||0)?WILDERNESS_RECOVERY_HP*2:WILDERNESS_RECOVERY_HP;
   s.hp=Math.min(s.maxHp,s.hp+pulses*recovery);
   s.wildernessHealProgress=s.hp===s.maxHp?0:Math.max(0,progress-pulses);
  }
 }
 advanceClock(s,a.elapsedMs);
 finishGuardConsultation(s,note,events);
 expireAttributeEffects(s);
 syncAttributeHealth(s,itemById);
 if(effectiveLevel(s)>levelBefore)note(s,'The vampire’s hold fades. Your drained levels return.');
 if(s.equipped==='holy-avenger'&&s.mode!=='ending'){
  const interval=5*60000;
  const due=(s.flags.holyAvengerHealAt??previousTime+interval);
  s.flags.holyAvengerHealAt=due;
  if(worldTimeMs(s)>=due){
   const pulses=1+Math.floor((worldTimeMs(s)-due)/interval);
   s.flags.holyAvengerHealAt=due+pulses*interval;
   const healed=Math.min(s.maxHp-s.hp,Math.ceil(s.maxHp/2)*pulses);
   if(healed>0){s.hp+=healed;note(s,'The Holy Avenger restores '+healed+' health.');}
  }
 }else delete s.flags.holyAvengerHealAt;
 if(s.flags.drakeDefeated&&s.flags.mounts?.includes('dragon')&&!s.flags.dragonCaptured&&s.mode!=='ending'&&!s.dungeon?.ship&&!s.exploration?.area?.startsWith('planet-')){
  const elapsedHours=Math.floor(worldTimeMs(s)/HOUR_MS)-previousHour;
  for(let hour=0;hour<elapsedHours;hour++){
   if(rand(s)>=.01)continue;
   s.flags.mounts=s.flags.mounts.filter(id=>id!=='dragon');
   if(s.flags.mount==='dragon')delete s.flags.mount;
   delete s.flags.dragonWatch;
   s.flags.dragonDeparted=true;
   s.flags.dragonNotice='Gleep found his true love. He licks your face one last time before they fly away together.';
   note(s,s.flags.dragonNotice);
   break;
  }
 }
 return s;
}if(s.mode==='battle'&&s.spellEffects.stunnedTurns>0&&['attack','guard','flee','useItem','alienUse','heal','eat','turnDead','switchCombatWeapon','advanceCombat','beansWait','eatBeans'].includes(a.type)){s.spellEffects.stunnedTurns--;const message='You are stunned by the codfish’s breath and lose this round. '+s.spellEffects.stunnedTurns+' stunned rounds remain.';note(s,message);events.push({kind:'stun',target:'hero',amount:0,sound:'block',message});enemyTurn(s,false,events);return s;}
 if(halAction(s,a,{random:()=>rand(s),note,victory:state=>victory(state,events),recover}))return s;
 const townTrade=['buy','buyItem','sellItem','buyMount','buyRowboat','buyCureAll'];
 if(s.mode==='town'&&s.location==='minor-w4-21'&&alignmentPoints(s)<500&&townTrade.includes(a.type)){note(s,'The Flame Druids of Quench refuse to trade with evil travelers.');return s;}
 if(s.mode==='town'&&alignmentPoints(s)===0&&!cityOf(s)&&[...townTrade,'rest'].includes(a.type)){note(s,a.type==='rest'?'The innkeeper shuts the door. No bed for you in a town you do not rule.':'The merchant sees your evil horns and refuses to buy or sell in a town you do not rule.');return s;}
 if(cursedByGlobe(s)&&(['gamble'].includes(a.type)||a.type?.startsWith('casino')||townTrade.includes(a.type)&&!(s.mode==='town'&&cityOf(s)))){note(s,'Your devil horns betray the curse. Merchants and gambling houses shun you. Seek the White Mountain of Purity in the far north.');return s;}
 if(gagActive(s,'helium')&&(['talk','gossipBegin','gossipNext','gossipGuardPay','payGovernor','buy','buyItem','sellItem','rest','pardon','quest','gamble','buyCureAll'].includes(a.type)||a.type?.startsWith('city'))){note(s,HELIUM_REFUSAL);return s;}
 if(a.type==='acknowledgeGag'){delete s.flags.gagReveal;return s;}
 if(a.type==='leaveTravelMerchant'){delete s.flags.travelMerchant;return s;}
  if(a.type==='buyItem'||a.type==='sellItem'){
   const merchant=tradePlace(s,a),item=itemById(a.id,s),quantity=a.quantity??1;
   if(!merchant?.merchant||!isMerchantResaleItem(item)||!Number.isInteger(quantity)||quantity<1||quantity>99)return s;
   if(merchant.merchant!=='traveling'&&s.wanted[s.region]>=4&&!s.flags['townGarrison:'+s.location]){note(s,'Settle your bounty before trading.');return s;}
   if(a.type==='buyItem'){
    if(!stockForMerchant(s,merchant).includes(a.id)){note(s,'This merchant does not sell that item.');return s;}
    if(quantity>merchantItemRemaining(s,item,merchant.id)){note(s,'This merchant does not have that many left.');return s;}
    const price=merchantBuyPrice(s,item.value)*quantity;
    if(s.gold<price){note(s,'You cannot afford this purchase.');return s;}
    s.gold-=price;recordMerchantPurchase(s,item,merchant.id,quantity);
    for(let n=0;n<quantity;n++)s.bag.push(a.id);
    note(s,'Purchased '+quantity+' × '+item.name+' for '+price+' gold.');
   }else{
    if(!canMerchantBuy(merchant,item)){note(s,'This merchant does not buy that type of item.');return s;}
    if(s.bag.filter(id=>id===a.id).length<quantity)return s;
    if(equipmentKeys.some(k=>s[k]===a.id)){note(s,'Unequip this item before selling it.');return s;}
    const price=merchantSellPrice(s,item)*quantity;
    if(s.gold+price>10000000)return s;
    for(let n=0;n<quantity;n++)s.bag.splice(s.bag.indexOf(a.id),1);
    s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));s.gold+=price;
    note(s,'Sold '+quantity+' × '+item.name+' for '+price+' gold.');
   }
   return s;
  }
 if(a.type==='buyCureAll'){const merchant=s.flags.travelMerchant,price=merchantBuyPrice(s,5000);if(s.mode!=='world'||s.region!==2||!merchant||merchant.x!==s.x||merchant.y!==s.y||merchant.sold||s.gold<price)return s;s.gold-=price;s.bag.push('potion-cure-all');merchant.sold=true;note(s,'You purchase a Potion of Cure-All for '+price.toLocaleString('en-US')+' gold.');return s;}
 const alienResult=alienAction(s,a,note,resetPalaceAttempt);if(alienResult){if(alienResult==='spent'&&s.mode==='battle')enemyTurn(s,false,events);return s;}
 const beansEventStart=events.length;if(handleBeansAction(s,a,note,events)){if(s.mode==='battle'&&events.slice(beansEventStart).some(e=>e.kind==='beans'))enemyTurn(s,false,events);return s;}
 if(a.type==='turnDead'){
  if(!turnDead(s,events,note))return s;
  if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);}else enemyTurn(s,false,events);
  return s;
 }
 if(a.type==='useItem'&&a.id==='horn-of-help'){
  if(!s.bag.includes(a.id))return s;
  if(s.mode!=='battle'||!s.enemy){note(s,'Sound the Horn of Help during combat. No call is spent.');return s;}
  if(s.enemy.heroGhost){note(s,'The hero’s ghost is already fighting beside you.');return s;}
  if(!(s.flags.hornHelpCharges>0)){note(s,'The Horn of Help has no calls left.');return s;}
  s.flags.hornHelpCharges--;s.enemy.heroGhost=true;s.enemy.firstContact=false;
  const message='The Horn of Help summons a hero’s ghost! '+s.flags.hornHelpCharges+' calls remain.';
  note(s,message);events.push({kind:'magic',target:'hero',amount:0,sound:'magic',heroGhost:true,message});
  enemyTurn(s,false,events);return s;
 }
 if(a.type==='useItem'&&(a.id===ROOTING_POTION||a.id==='woad')&&s.mode!=='ending'){
  const index=s.bag.indexOf(a.id);
  if(index<0)return s;
  s.bag.splice(index,1);
  if(a.id===ROOTING_POTION){rootTraveler(s);note(s,'Roots grow from your feet. You become a tree for ten game minutes.');}
  else{s.flags.druidWoad=true;note(s,'You paint two blue druidic stripes on your face.');}
  if(s.mode==='battle')enemyTurn(s,false,events);
  return s;
 }
 if(a.type==='useItem'&&a.id===SAGE_SCROLL_ID&&s.mode!=='battle'&&s.mode!=='ending'){
  const index=s.bag.indexOf(a.id);
  if(index>=0&&applyAttributeItem(s,itemById(a.id,s))){
   s.bag.splice(index,1);
   if(s.equippedMagic===a.id)s.equippedMagic=null;
   note(s,'Clarissa’s scroll grants one permanent point of Intelligence.');
  }
  return s;
 }
 if(a.type==='useItem'&&TREASURE_ITEMS[a.id]?.attributeEffect){
  const item=TREASURE_ITEMS[a.id],index=s.bag.indexOf(a.id),name=attributeLabel(item.attributeEffect.attribute);
  if(index<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;
  if(effectiveLevel(s)<item.minLevel){note(s,'You must be level '+item.minLevel+' to read '+item.name+'. You keep the scroll.');return s;}
  const amount=applyAttributeItem(s,item);
  if(!amount){note(s,name+' is already at its maximum. You keep '+item.name+'.');return s;}
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));
  syncAttributeHealth(s,itemById);
  note(s,'Used '+item.name+'. '+name+' +'+amount+(item.rarity==='legendary'?' permanently.':' for '+item.attributeEffect.durationMinutes+' game minutes.'));
  if(s.mode==='battle')enemyTurn(s,false,events);
  return s;
 }
 if(a.type==='useItem'&&TREASURE_ITEMS[a.id]?.thieveryBoost){
  const item=TREASURE_ITEMS[a.id],index=s.bag.indexOf(a.id);
  if(index<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;
  if(castleThievery(s)>=100){note(s,'Your Thievery skill is already at its maximum. You keep '+item.name+'.');return s;}
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));
  if(s.equippedMagic===a.id)s.equippedMagic=null;
  s.flags.thieverySkill=Math.min(100,castleThievery(s)+item.thieveryBoost);
  note(s,'Used '+item.name+'. Thievery is now '+s.flags.thieverySkill+'%.');
  if(s.mode==='battle')enemyTurn(s,false,events);
  return s;
 }
 if(firehavenAction(s,a,message=>note(s,message)))return s;
 if(a.type==='useItem'&&a.id==='galen-fireball-ring'){
  if(s.mode!=='battle'){note(s,'Use Galen’s ring in battle.');return s;}
  if(!s.bag.includes(a.id)||!s.flags.galenRingCharges){note(s,'Galen’s ring has no charges left.');return s;}
  if(fearStopsAttack(s,events))return s;
  const damage=rollAttackDamage(s,castGalenRing(s,()=>rand(s)),()=>rand(s),note);
  const {amount}=damage;
  s.enemy.hp-=amount;
  note(s,'Galen’s ring casts Fireball for '+amount+' damage.');
  clearWangSlugs(s,amount);
  events.push({kind:'magic',target:'enemy',...damage,sound:'fire-whoosh',spell:'fireball'});
  if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);}
  else enemyTurn(s,false,events);
  return s;
 }
 if(a.type==='useItem'&&castSpellItem(s,a.id,{
  random:()=>rand(s),note,events,enemyTurn,victory:state=>victory(state,events),resetAttempt:resetPalaceAttempt,
  magicBonus:()=>attributeBenefits(s,itemById).magicDamage,
  beforeCast:utility=>utility||!fearStopsAttack(s,events),
  onDamage:(spell,amount)=>{if(spell==='fireball')clearWangSlugs(s,amount);},
 }))return s;
 if(a.type==='useItem'&&GAG_ITEMS[a.id]){const index=s.bag.indexOf(a.id);if(index<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));note(s,applyGag(s,GAG_ITEMS[a.id]));if(s.mode==='battle')enemyTurn(s,false,events);return s;}
 if(bridgeTrollAction(s,a,note))return s;
 if(wildernessEventAction(s,a,wildernessContext(s)))return s;
 if(royalDungeonAction(s,a,note,events))return s;
 if(royalHeroAction(s,a,note))return s;
 if(isRoyalCampaign(s)&&a.type==='royalChoice'){chooseRoyalCampaignEnding(s,a.choice,note,events);return s;}
 if(isRoyalCampaign(s)&&(a.type==='ending'||a.type==='continue'&&s.mode==='ending'))return s;
 if(castleAction(s,a,{note,clock,random:()=>rand(s),dexterity:()=>effectiveAttributes(s,itemById).dexterity,startGuard:startCastleGuard,reportRoyalProgress:state=>isRoyalCampaign(state)?reportRoyalCampaign(state,note):advanceRoyalAudience(state),deliverRoyalMessage:state=>deliverRoyalMessage(state,note),imprison:state=>imprisonInArena(state,note),events}))return s;
 if(cityAction(s,a,note,state=>encounter(state,false,true,true)))return s;
 const branch=s.mode==='world'&&!areaFor(s)&&branchGates(s.region).find(p=>p.x===s.x&&p.y===s.y);
 if(branch&&!branch.boatOnly&&!dragonFlying(s)&&(a.type==='enter'||a.type==='move'&&(a.dx<0&&branch.direction==='west'||a.dy<0&&branch.direction==='north'||a.dy>0&&branch.direction==='south'))&&!hasRegionRelics(s,s.region)){s.flags.borderTauntPending=true;s.flags.borderVoice=Math.floor(rand(s)*3);note(s,'Two relics, you wandering turnip! The guards lock the gate and laugh.');return s;}
 if(s.flags.peacefulEncounter&&s.mode==='world'){
  const offer=s.flags.peacefulEncounter;
  if(refusesEvilTraveler(s)&&ordinaryWildAnimal(offer)){
   delete s.flags.peacefulEncounter;
   if(offer.peaceful&&s.exploration?.area===BRIAR_AREA)enterBriarBattle(s,offer,false,note);
   else note(s,offer.name+' recoils from your evil presence and refuses to help.');
   return s;
  }
  if(offer.peaceful&&s.exploration?.area===BRIAR_AREA){
   if(['peacefulAccept','peacefulLeave','peacefulProvoke','move'].includes(a.type))delete s.flags.peacefulEncounter;
   if(a.type==='peacefulProvoke')enterBriarBattle(s,offer,true,note);
   if(a.type==='peacefulAccept')acceptBriarHelp(s,offer,note);
   if(a.type.startsWith('peaceful'))return s;
  }else if(a.type==='peacefulAccept'){
   if(offer.offer==='gold')s.gold+=offer.amount;
   else if(offer.offer==='trade'&&s.meals>0){s.meals--;s.bag.push('starter-healing');}
   else if(offer.offer==='sell'&&s.gold>=offer.amount){s.gold-=offer.amount;s.bag.push('starter-healing');}
   else return s;
   if(offer.offer==='gold')applyAlignmentImpact(s,1,'Leaving a creature in peace');
   note(s,'You and '+offer.name+' part ways peacefully.');
  }
  if(['peacefulAccept','peacefulLeave','move'].includes(a.type))delete s.flags.peacefulEncounter;
  if(a.type.startsWith('peaceful'))return s;
 }
 if(a.type==='attackWatcher'){startMinorResident(s,'attack',note);return s;}
 if(a.type==='percivalTrial'){percivalTrialAction(s,a,note);return s;}
 if(a.type==='shrineOffering'){shrineOffering(s,a,note,events);return s;}
 if(a.type==='shrineDeface'){defaceShrine(s,()=>rand(s),note);return s;}
 if(a.type==='shrineCharity'){if(charityAction(s,a,{random:()=>rand(s),note,events})==='defeated')recover(s,events);return s;}
 if(a.type==='leave'&&s.mode==='dungeon'&&s.dungeon?.charityPit){if(s.dungeon.x===1&&s.dungeon.y===1){delete s.dungeon.charityPit;s.dungeon.x=7;s.dungeon.y=9;s.dungeon.dir=2;note(s,'You climb out of the pit. The other cheapskates wish you better luck.');}else note(s,'Reach the ladder at (1, 1) to climb out of the pit.');return s;}
 if(a.type==='searchSecrets'&&s.mode==='dungeon'){s.turns++;advanceClock(s,6250);const room=hiddenSecretNearby(s,dungeonMap(s.dungeon));if(room&&rand(s)<seeHiddenChance(s)){revealSecretRoom(s,room);note(s,'Your careful search reveals a hidden door and a secret stash.');}else note(s,'You search the nearby walls for five game minutes, but find nothing new.');return s;}
 if(a.type==='robDiscoveryChest'){if(robDiscoveryChest(s,a.id,{random:()=>rand(s),note,events})==='defeated')recover(s,events);return s;}
 if(a.type==='enter'&&s.mode==='world'&&pointAt(s)?.id===PELAGIOS_TOWER_ID){s.mode=s.returnMode='dungeon';s.location=PELAGIOS_TOWER_ID;s.dungeon={index:PELAGIOS_TOWER_SITE.index,floor:0,x:13,y:23,dir:0,site:PELAGIOS_TOWER_ID};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,'You pass beneath the shattered alabaster arch of Pelagios. Twelve hexagonal levels rise above the drowned elven courts.');return s;}
 if(a.type==='enter'&&s.mode==='world'&&pointAt(s)?.id===TWINKLESTAR_TOWER_ID){if(!s.flags.rowboatReady&&!s.flags.sailboatReady){note(s,'Twinklestar Tower can only be reached by boat. Bring a launched rowboat or sailboat to its island.');return s;}s.mode=s.returnMode='dungeon';s.location=TWINKLESTAR_TOWER_ID;s.dungeon={index:6,floor:0,x:1,y:1,dir:1,site:TWINKLESTAR_TOWER_ID,ladderLayout:1};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,'You moor your boat beneath Twinklestar Tower. The White Wizard is imprisoned on the ninth floor.');return s;}
 if(['druidOffer','enterDruidGrove'].includes(a.type)){
  const site=wildernessDiscoveries(s).find(point=>point.id===a.id&&point.type==='standing-stones');
  if(a.type==='druidOffer')druidOffering(s,site,a.choice,{random:()=>rand(s),note});
  else if(enterDruidGrove(s,site,DUNGEONS.findIndex(d=>d.region===s.region),note))s.dungeon.dir=openDungeonDirection(s.dungeon);
  return s;
 }
 if(a.type==='druidAnswer'){druidAnswer(s,a.answer,note);return s;}
 if(a.type==='searchDiscovery'){searchWildernessDiscovery(s,a.id,note);return s;}
 if(colonyAction(s,a,{random:()=>rand(s),note,events}))return s;
 if(a.type==='mothbridgeAid'){
  const atGate=s.mode==='world'&&pointAt(s)?.id==='mothbridge';
  if((atGate||s.mode==='town'&&s.location==='mothbridge')&&s.hp<s.maxHp&&!s.flags.mothbridgeAid&&s.level<=3){
   s.flags.mothbridgeAid=true;s.hp=s.maxHp;note(s,'Mothbridge offers you a clean bandage and a hot bowl. Health restored.');
  }
  return s;
 }
 if(a.type==='dungeonElevator'){
  const d=s.dungeon,id='dungeon-elevator',index=s.bag.indexOf(id);
  if(s.mode!=='dungeon'||!d||d.royal||d.ship||index<0||!Number.isInteger(a.floor)||a.floor<0||a.floor>dungeonFloors(d)||a.floor===d.floor+1)return s;
  s.bag.splice(index,1);
  s.pendingLoot=s.pendingLoot.filter(item=>item!==id||s.bag.includes(id));
  if(a.floor===0){
   if(d.site===ROYAL_DUNGEON_ID)leaveRoyalDungeon(s,note);
   else{s.mode='world';s.dungeon=null;s.location=null;note(s,'The scroll whisks you back to the surface.');}
  }else{
   delete d.secretRoom;d.floor=a.floor-1;arriveAtLadder(d,'up');
   note(s,'The scroll whisks you to level '+a.floor+'.');
  }
  return s;
 }
 if(a.type==='crystalTravel'){
  const id='teleporter-crystal',index=s.bag.indexOf(id),area=AREAS.find(area=>area.kind==='wild'&&area.id===a.land);
  if(s.mode!=='world'||pointAt(s)?.kind!=='teleporter'||index<0||!visitedLands(s).includes(a.land)||a.land===(areaFor(s)?.id??s.region)||(!area&&(!Number.isInteger(a.land)||a.land<0||a.land>=REGIONS.length)))return s;
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(item=>item!==id||s.bag.includes(id));
  s.region=area?.region??a.land;s.location=null;delete s.flags.travelMerchant;
  s.exploration??={artifacts:[]};s.exploration.area=area?.id??null;
  if(area){const gate=branchGates(area.region).find(gate=>gate.area===area.id);s.exploration.home={region:area.region,x:gate.x,y:gate.y};}
  const booth=area?areaSites(s).find(site=>site.kind==='teleporter'):teleporterSite(s.region);s.x=booth.x;s.y=booth.y;
  note(s,'The Alien Artifact delivers you to '+(area?.name??REGIONS[s.region].name)+'.');
  return s;
 }
 if(a.type==='buyRowboat'){
  const yard=s.mode==='world'?pointAt(s):null;
  if(yard?.kind!=='shipyard')return s;
  if(s.flags.rowboatReady){note(s,'You already own a rowboat.');return s;}
  if(s.gold<yard.price){note(s,'A sturdy rowboat costs '+yard.price+' gold.');return s;}
  s.gold-=yard.price;s.flags.rowboatReady=true;
  note(s,'Your rowboat is ready. Walk into the water to launch; step onto land to disembark.');return s;
 }
 if(a.type==='buyStoneShip'){
  const yard=s.mode==='world'?pointAt(s):null;
  if(yard?.id!=='minor-w11-18')return s;
  if(s.flags.stoneShipReady){note(s,'Your stone ship already waits at the water.');return s;}
  if(s.gold<yard.price){note(s,'The masons ask '+yard.price+' gold for a stone ship.');return s;}
  s.gold-=yard.price;s.flags.stoneShipReady=true;s.flags.activeBoat='stone';
  note(s,'Your indestructible stone ship is ready. At sea it moves one square every two turns, and hostile creatures cannot board or harm it.');return s;
 }
 if(a.type==='buyShipyardWaterBreathing'){
  const yard=s.mode==='world'?pointAt(s):null;
  if(yard?.id!==HAUNTED_SHIPYARD_ID)return s;
  if(s.gold<180){note(s,'A Water Breathing Potion costs 180 gold.');return s;}
  s.gold-=180;s.bag.push('water-breathing-potion');
  note(s,'You buy a Water Breathing Potion. One draught lasts a full game day.');return s;
 }
 if(a.type==='enterHauntedShipyard'){
  const yard=s.mode==='world'?pointAt(s):null;
  if(yard?.id!==HAUNTED_SHIPYARD_ID)return s;
  if((s.buffExpiry?.waterBreathing||0)<=worldTimeMs(s)){
   note(s,'The flooded stairs are impassable without Water Breathing. Drink a potion before descending.');return s;
  }
  s.mode=s.returnMode='dungeon';s.location=HAUNTED_SHIPYARD_ID;
  s.dungeon={site:HAUNTED_SHIPYARD_ID,index:4,floor:0,x:1,y:1,dir:1,ladderLayout:1};
  s.dungeon.dir=openDungeonDirection(s.dungeon);
  note(s,'You descend the flooded stairs beneath the Haunted Shipyard. Green-black water closes over the last daylight.');return s;
 }
 if(a.type==='enter'&&s.mode==='world'&&pointAt(s)?.kind==='minorSite'){
  const site=pointAt(s);s.dungeon={site:'minor-site',minorId:site.id,index:site.index,floor:0,x:1,y:1,dir:2,ladderLayout:1,...(site.other?{tunnelExit:{...site.other}}:{})};
  s.mode=s.returnMode='dungeon';s.location=site.id;s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,site.occupant==='wyrm'
   ?'You enter '+site.name+'. Gnawed coal and lava rock litter the floor alongside an adventurer’s scorched pack.'
   :'You explore '+site.name+'. '+site.floors+' level'+(site.floors===1?'':'s')+' lie within.');
  if(site.minorKind==='koboldCave'&&!site.occupant)note(s,'It smells like wet dog in here.');
  return s;
 }
 if(a.type==='enter'&&s.mode==='world'&&areaFor(s)&&TOWNS.some(t=>t.area===areaFor(s).id&&t.id===pointAt(s)?.id)){
  const town=TOWNS.find(t=>t.id===pointAt(s).id);
  s.mode=s.returnMode='town';s.location=town.id;s.townPosition={x:6,y:11};note(s,town.greeting);return s;
 }
 if(explorationAction(s,a,{note,encounter,clock,pointAt,briarQuietStep,random:()=>rand(s),championChallenge:tryChampionChallenge,bridgeStep:(s,previous)=>!dragonFlying(s)&&maybeBridgeTroll(s,previous,(x,y)=>areaTile(s,x,y),note)}))return s;
 if(a.type==='attackBorderGuards'){const gate=pointAt(s);if(s.mode!=='world'||!s.flags.borderTauntPending||!gate||!['gate','branchGate'].includes(gate.kind)||s.flags['gateAccess:'+gate.id]||s.flags['gateChallengeWon:'+gate.id]||s.flags.royalHero)return s;delete s.flags.borderTauntPending;s.flags.gateAttemptWins=0;s.flags.gateAttemptId=gate.id;startGateGuard(s,gate.id);return s;}
 if(a.type==='acknowledgeBorder'){delete s.flags.borderTauntPending;return s;}
 if(s.flags.royalQuest==='opening'){
  if(a.type==='royalEntranceEnd'){s.flags.royalEntranceSeen=true;return s;}
  if(a.type==='royalIntroNext'){s.flags.royalIntroLine++;if(s.flags.royalIntroLine>=ROYAL_INTRO.length)banishRoyal(s);}
  else if(a.type==='royalIntroSkip')banishRoyal(s);
  return s;
 }
 if(a.type==='allocateAttribute'){
  if(s.mode!=='ending'&&allocateAttribute(s,a.attribute))note(s,attributeLabel(a.attribute)+' increased to '+s.attributes[a.attribute]+'.');
  return s;
 }
 if(a.type==='rummageChest'&&s.mode==='dungeon'){const chest=dungeonChests(s,dungeonMap(s.dungeon)).find(c=>c.x===s.dungeon.x&&c.y===s.dungeon.y&&c.opened);if(!chest||s.dungeon.site==='minor-site'&&!minorSiteDefinition(s.dungeon.minorId)?.treasure||s.openedChests.indexOf(chest.id)>=(s.flags.chestVisitStart??s.openedChests.length)||s.flags['missedCoins:'+chest.id])return s;const coins=1+Math.floor(rand(s)*2);s.flags['missedCoins:'+chest.id]=true;s.gold+=coins;note(s,'Someone was here before you. They missed a few coins.');return s;}
 const openDungeonChest=chest=>{
  if(!chest||chest.opened)return false;
  if(!s.previewRules?.noEncounters&&(sewerGuardian(s)||roadsideGuardian(s)||minorGuardianAt(s)||startMinorResident(s,'theft',note)))return true;
  s.openedChests??=[];s.openedChests.push(chest.id);delete s.flags.pendingChestLock;
  if(chest.trap&&!s.flags['chestDisarmed:'+chest.id]&&!s.flags['chestTrapSpent:'+chest.id]){
   const damage=5+s.region*5+(s.dungeon.floor||0)*2+(chest.rarity==='legendary'?20:chest.rarity==='epic'?10:0)+Math.floor(rand(s)*11);
   s.flags['chestTrapSpent:'+chest.id]=true;s.hp=Math.max(0,s.hp-damage);
   note(s,'The chest trap springs! You take '+damage+' damage.');if(!s.hp){recover(s,events);return true;}
  }
  const loot=[...(chest.items||[chest.item].filter(Boolean))];if(hash(chest.id+':torches')%3===0)loot.push('torch','torch','torch');s.bag.push(...loot);s.pendingLoot.push(...loot);if(loot.includes('arrows-of-truth')&&s.flags.truthArrows===undefined)s.flags.truthArrows=12;s.gold+=chest.gold;if(chest.id===DRAGONSTONE_CHEST_ID)note(s,'You recover the Dragonstone from the lowest level of Mount Firedrake.');else note(s,`${isCemeteryDungeon(s.dungeon)?'Coffin':'Chest'} opened: ${[...loot.map(id=>itemById(id).name),chest.gold+' gold'].join(' and ')}.`);return true;
 };
 const chestInView=id=>{
  const map=dungeonMap(s.dungeon),chest=dungeonChests(s,map).find(c=>c.id===id&&!c.opened);if(!chest)return null;
  const [dx,dy]=DIRS[s.dungeon.dir],rx=chest.x-s.dungeon.x,ry=chest.y-s.dungeon.y,depth=rx*dx+ry*dy,side=-rx*dy+ry*dx;
  if(Math.abs(rx)+Math.abs(ry)<=1)return chest;
  if(depth<=0||depth>12||Math.abs(side/depth)>.65)return null;
  const distance=Math.hypot(rx,ry);for(let t=.1;t<distance;t+=.12)if(map[Math.floor(s.dungeon.y+.5+ry*t/distance)]?.[Math.floor(s.dungeon.x+.5+rx*t/distance)]===1)return null;
  return chest;
 };
 if(a.type==='disarmChest'&&s.mode==='dungeon'){
  const chest=chestInView(a.id);
  if(!chest||Math.abs(chest.x-s.dungeon.x)+Math.abs(chest.y-s.dungeon.y)>1){note(s,'Stand one square from the chest to disarm its trap.');return s;}
  if(!chest.trap||s.flags['chestDisarmed:'+chest.id]||s.flags['chestTrapSpent:'+chest.id]){note(s,'There is no active trap on this chest.');return s;}
  const chance=Math.min(.95,effectiveAttributes(s,itemById).dexterity/100+rareGearEffect(s,'disarmBonus'));
  if(rand(s)<chance){s.flags['chestDisarmed:'+chest.id]=true;note(s,'You carefully disarm the chest trap.');}
  else{const damage=5+s.region*5+(s.dungeon.floor||0)*2+(chest.rarity==='legendary'?20:chest.rarity==='epic'?10:0)+Math.floor(rand(s)*11);s.flags['chestTrapSpent:'+chest.id]=true;s.hp=Math.max(0,s.hp-damage);note(s,'The trap springs as you try to disarm it! You take '+damage+' damage.');if(!s.hp)recover(s,events);}
  return s;
 }
 if(a.type==='inspectChest'&&s.mode==='dungeon'){
  const chest=chestInView(a.id);if(!chest||Math.abs(chest.x-s.dungeon.x)+Math.abs(chest.y-s.dungeon.y)>1){note(s,'Stand one square from the chest to open it.');return s;}
  if(chest.locked&&!s.flags['chestUnlocked:'+chest.id]){s.flags.pendingChestLock=chest.id;note(s,'The chest is locked. PICK LOCK?');return s;}
  openDungeonChest(chest);return s;
 }
 if(a.type==='pickChestLock'&&s.mode==='dungeon'){
  const id=s.flags.pendingChestLock;if(!id||a.id&&a.id!==id)return s;const chest=chestInView(id);if(!chest){delete s.flags.pendingChestLock;return s;}
  const chance=Math.min(.9,.25+effectiveAttributes(s,itemById).dexterity/150+rareGearEffect(s,'disarmBonus'));
  if(rand(s)<chance){s.flags['chestUnlocked:'+id]=true;note(s,'The lock clicks open.');openDungeonChest(chest);return s;}
  const damage=dungeonChestExplosionDamage(s,rand(s));s.hp=Math.max(0,s.hp-damage);
  s.openedChests??=[];s.openedChests.push(id);s.flags['chestDestroyed:'+id]=true;delete s.flags.pendingChestLock;
  const container=isCemeteryDungeon(s.dungeon)?'coffin':'chest';
  events.push({kind:'chestExplosion',target:'hero',amount:damage,hpAfter:s.hp,sound:'chestExplosion',container,message:'The '+container+' explodes!'});
  note(s,'The '+container+' explodes! You take '+damage+' damage, and everything inside is destroyed.');
  if(!s.hp)recover(s,events);return s;
 }
 if(a.type==='cancelChestLock'){delete s.flags.pendingChestLock;return s;}
 if(a.type==='openChest'&&s.mode==='dungeon'){const chest=a.id?chestInView(a.id):dungeonChests(s,dungeonMap(s.dungeon)).find(c=>c.x===s.dungeon.x&&c.y===s.dungeon.y&&!c.opened);if(!chest||Math.abs(chest.x-s.dungeon.x)+Math.abs(chest.y-s.dungeon.y)>1){note(s,'Stand one square from an unopened '+(isCemeteryDungeon(s.dungeon)?'coffin':'chest')+' to search it.');return s;}if(!s.previewRules?.noEncounters&&(sewerGuardian(s)||roadsideGuardian(s)||minorGuardianAt(s)||startMinorResident(s,'theft',note)))return s;if(chest.locked&&!s.flags['chestUnlocked:'+chest.id]){s.flags.pendingChestLock=chest.id;note(s,'The chest is locked. PICK LOCK?');return s;}openDungeonChest(chest);return s;}
 if(a.type==='eat'){if(s.meals<1||s.mode==='ending')return s;s.meals--;s.buffs??={};s.buffs.meal=6;setTimedBuff(s,'meal',30);note(s,'A hearty meal grants +4 damage for 30 game minutes. Eating again refreshes the effect.');if(s.mode==='battle')enemyTurn(s,false,events);return s;}
 if(a.type==='pepper'){if(s.mode!=='battle'||s.enemy.speciesId!=='haghilda'||s.enemy.peppered||!s.bag.includes('holy-pepper-grenade'))return s;s.bag.splice(s.bag.indexOf('holy-pepper-grenade'),1);s.pendingLoot=s.pendingLoot.filter(id=>id!=='holy-pepper-grenade');s.enemy.peppered=true;s.enemy.firstContact=false;note(s,'The Holy Pepper Grenade bursts! Haghilda sneezes violently. Her toxic snot damage is reduced by 50% for this battle.');events.push({kind:'magic',target:'enemy',amount:0,sound:'magic'});enemyTurn(s,false,events);return s;}
  if(a.type==='useItem'&&['scroll-vomit','scroll-find-secrets'].includes(a.id)){const i=s.bag.indexOf(a.id);if(i<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;if(a.id==='scroll-find-secrets'){if(s.mode!=='dungeon'){note(s,'Read this scroll while exploring a dungeon.');return s;}const room=secretAlcoves(s.dungeon,dungeonMap(s.dungeon)).find((room,index)=>!s.dungeon[index?'secretRoom2':'secretRoom']);if(!room){note(s,'No undiscovered secret doors on this level. You keep the scroll.');return s;}revealSecretRoom(s,room);note(s,'A secret door swings open! A hidden potion alcove is revealed at ('+room.x+', '+room.y+').');}else{s.hp=Math.max(0,s.hp-20);s.flags.poisoned=false;s.buffs.poison=0;events.push({kind:'hit',target:'hero',amount:20,hpAfter:s.hp,sound:'vomit'});note(s,'You vomit spectacularly. You lose 20 health, but the poison is purged.');}s.bag.splice(i,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));if(s.hp<=0)recover(s,events);else if(s.mode==='battle')enemyTurn(s,false,events);return s;}
 if(a.type==='useItem'&&a.id==='scroll-return'){if(s.exploration?.area?.startsWith('planet-')||s.dungeon?.ship){note(s,'This scroll cannot cross space. Find a planetary teleporter or P-Hopper.');return s;}const i=s.bag.indexOf(a.id);if(i<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;const town=TOWNS.filter(t=>t.region===s.region&&t.id!=='bellwether'&&!s.flags['palaceBan:'+t.id]&&!castleFineFor(s,t.id)&&!cityOf(s,t.id)?.destroyed).sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];if(!town)return s;s.bag.splice(i,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));if(['imprisoned','sewers'].includes(s.flags.royalQuest))s.flags.royalQuest=isRoyalCampaign(s)?'commission':'escaped';if(s.exploration)s.exploration.area=null;s.mode='town';s.returnMode='town';s.enemy=null;s.dungeon=null;s.location=town.id;s.x=town.x;s.y=town.y;delete s.castle;s.townPosition={x:6,y:11};delete s.casino;delete s.flags.guardTauntPending;delete s.flags.borderTauntPending;s.turns++;note(s,'The Scroll of Return carries you safely to '+town.name+'.');return s;}
 if(a.type==='useItem'&&a.id==='horn-ship-summoning'&&s.bag.includes(a.id)){
  if(s.mode!=='world'){note(s,'Blow the horn outdoors at the ocean shore.');return s;}
  if(!s.flags.rowboatReady&&!s.flags.sailboatReady){note(s,'The horn calls across the water, but you own no ship to answer.');return s;}
  const tileAt=(x,y)=>areaFor(s)?areaTile(s,x,y):worldTile(s.region,x,y),shore=DIRS.map(([dx,dy])=>({x:s.x+dx,y:s.y+dy})).find(p=>tileAt(p.x,p.y)==='water');
  if(!shore){note(s,'Stand beside a body of water before blowing the horn.');return s;}
  Object.assign(s,shore);s.flags.summonedShip=s.flags.sailboatReady?'sailboat':'rowboat';s.turns++;note(s,'The runes flare. Your '+(s.flags.sailboatReady?'sailboat':'rowboat')+' answers the Horn of Ship Summoning and carries you from shore.');return s;
 }
 if(a.type==='useItem'&&['boat-amulet','shrinkable-sailboat'].includes(a.id)&&s.bag.includes(a.id)){const sailboat=a.id==='shrinkable-sailboat';if(s.mode!=='world'){note(s,'Use the boat outdoors beside the water.');return s;}s.flags[sailboat?'sailboatReady':'rowboatReady']=true;s.flags.boatReveal=sailboat?'sailboat':true;note(s,sailboat?'Bawb’s sailboat unfolds. You can now sail across lakes and open water.':'The amulet unfolds into a full-size rowboat. Lakes and coastal water can now be crossed.');return s;}
 if(a.type==='useItem'&&a.id==='fresh-fish'&&s.bag.includes(a.id)){s.bag.splice(s.bag.indexOf(a.id),1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));s.flags.fishRecoveryUntil=worldTimeMs(s)+3*HOUR_MS;note(s,'The fresh fish restores your vigor. Wilderness recovery is doubled for three game hours.');return s;}
 if(a.type==='acknowledgeArtifact'){delete s.flags.artifactReveal;return s;}
 if(a.type==='acknowledgeBoat'){delete s.flags.boatReveal;return s;}
 if(a.type==='acknowledgeDragonMeal'){delete s.flags.dragonAteMount;return s;}
 if(a.type==='removeDragonBridle'){
  if(![...s.flags.mounts,...s.flags.stabledMounts].includes('dragon')||!s.flags.dragonBridled)return s;
  s.flags.dragonBridled=false;if(!s.bag.includes(DRAGON_BRIDLE.id))s.bag.push(DRAGON_BRIDLE.id);
  const dragonCarried=s.flags.mounts.includes('dragon'),eaten=s.flags.mounts.filter(id=>id!=='dragon');s.flags.mounts=dragonCarried?['dragon']:[];if(eaten.includes(s.flags.mount)){if(dragonCarried)s.flags.mount='dragon';else delete s.flags.mount;}
  if(eaten.length){s.flags.dragonAteMount={mounts:eaten,names:eaten.map(id=>MOUNTS[id].name)};note(s,'The unbridled dragon immediately eats '+eaten.map(id=>MOUNTS[id].name).join(' and ')+'. Your stabled mounts remain safe.');}else note(s,'You remove the Dragon Bridle. Your dragon can bite and breathe fire again.');
  return s;
 }
 if(a.type==='equipDragonBridle'||a.type==='useItem'&&a.id===DRAGON_BRIDLE.id){
  const i=s.bag.indexOf(DRAGON_BRIDLE.id);if(![...s.flags.mounts,...s.flags.stabledMounts].includes('dragon')||i<0)return s;s.bag.splice(i,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==DRAGON_BRIDLE.id||s.bag.includes(id));s.flags.dragonBridled=true;note(s,'You equip the Dragon Bridle. Your other mounts are safe, but the dragon cannot bite or breathe fire.');return s;
 }
 if(a.type==='equipMount'||a.type==='dismount'){if(!['world','town'].includes(s.mode)){note(s,'Mounts can only be equipped or left in safety outside dungeons and combat.');return s;}if(a.type==='dismount'){delete s.flags.mount;note(s,'You dismount. Your mount remains owned and can be equipped from inventory.');return s;}if(!MOUNTS[a.id]||!s.flags.mounts?.includes(a.id))return s;if(a.id==='dragon'&&s.flags.dragonCaptured){note(s,'Rescue your dragon from Firedrak Mountain before equipping it.');return s;}s.flags.mount=a.id;note(s,'Equipped '+MOUNTS[a.id].name+'. You will ride it in the wilderness.');return s;}
 if(['buyMount','dismount','stableMount','retrieveMount','payStableDebt','enclaveHeal','enclaveCure'].includes(a.type)){
 if(s.mode!=='town'||gagActive(s,'helium'))return s;
 const trading=tradePlace(s,a);if(!trading)return s;
 if(['stableMount','retrieveMount','payStableDebt'].includes(a.type)){
  if(trading.merchant!=='mount')return s;const week=Math.floor(worldTimeMs(s)/(7*DAY_MS));
  if(a.type==='payStableDebt'){if(!s.flags.stableDebt)return s;if(s.gold<s.flags.stableDebt){note(s,'You owe '+s.flags.stableDebt+' gold in stable fees.');return s;}s.gold-=s.flags.stableDebt;s.flags.stableDebt=0;note(s,'Your stable account is paid in full.');return s;}
  if(a.type==='stableMount'){if(!MOUNTS[a.id]||!s.flags.mounts.includes(a.id)||s.flags.mount===a.id){note(s,s.flags.mount===a.id?'Dismount before placing that mount in stable service.':'That mount is not available to stable.');return s;}if(!s.flags.stabledMounts.length&&s.flags.stableServiceWeek!==week){if(s.gold<3){note(s,'Stable service costs 3 gold for the week.');return s;}s.gold-=3;s.flags.stableServiceWeek=week;}s.flags.mounts=s.flags.mounts.filter(id=>id!==a.id);s.flags.stabledMounts.push(a.id);note(s,MOUNTS[a.id].name+' is safe in stable service.');return s;}
  if(s.flags.stableDebt){note(s,'Pay '+s.flags.stableDebt+' gold in overdue stable fees before retrieving a mount.');return s;}if(!s.flags.stabledMounts.includes(a.id))return s;s.flags.stabledMounts=s.flags.stabledMounts.filter(id=>id!==a.id);s.flags.mounts.push(a.id);note(s,'You retrieve '+MOUNTS[a.id].name+' from stable service.');return s;
 }
 if(a.type==='dismount'){delete s.flags.mount;note(s,'Your mount waits in safe stabling. Select it at the Mount Shop when you return.');return s;}
 if(a.type==='buyMount'){const m=MOUNTS[a.id];if(s.location!=='mothbridge'||trading.merchant!=='mount'||!m)return s;if(a.id==='dragon'&&s.flags.dragonCaptured){note(s,'Your dragon is imprisoned in Firedrak Mountain. Rescue it before riding again.');return s;}s.flags.mounts??=[];if(!s.flags.mounts.includes(a.id)){const price=merchantBuyPrice(s,m.price);if(s.gold<price){note(s,'The stablemaster declines your generous offer of insufficient money.');return s;}s.gold-=price;if(a.id!=='dragon'&&s.flags.mounts.includes('dragon')&&!s.flags.dragonBridled){s.flags.dragonAteMount={mounts:[a.id],names:[m.name]};note(s,'Your unbridled dragon looks extremely happy. He just ate your new mount.');return s;}s.flags.mounts.push(a.id);if(a.id==='dragon'){delete s.flags.mount;s.flags.dragonGreeting=true;s.flags.dragonBridled=true;s.bag=s.bag.filter(id=>id!==DRAGON_BRIDLE.id);}}if(a.id==='dragon')s.flags.dragonHp??=350;note(s,'You own '+m.name+'. Equip it from inventory before riding.');return s;}
 if(s.location!=='salt-choir'||trading.merchant!=='enclave')return s;const cost=merchantBuyPrice(s,a.type==='enclaveHeal'?80:60);if(s.gold<cost){note(s,'The Healing Enclave requires '+cost+' gold.');return s;}if(a.type==='enclaveHeal'&&s.hp===s.maxHp){note(s,'You are already at full health.');return s;}s.gold-=cost;if(a.type==='enclaveHeal')s.hp=s.maxHp;else{s.flags.poisoned=false;s.buffs.poison=0;}note(s,a.type==='enclaveHeal'?'The Enclave restores your health.':'The Enclave cleanses poison. Other potion curses remain unchanged.');return s;
 }
 if(a.type==='useItem'&&POISON_ITEMS[a.id]){
  const index=s.bag.indexOf(a.id),poison=POISON_ITEMS[a.id];
  if(index<0||s.mode==='ending'||s.flags.royalQuest==='opening')return s;
  if(!s.equipped||!WEAPONS[s.equipped]){note(s,'Equip a weapon before applying poison.');return s;}
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));
  s.weaponCoating={id:a.id,weapon:s.equipped,rounds:poison.rounds};
  note(s,poison.name+' coats your weapon: +'+poison.damageBonus+' damage for '+poison.rounds+' combat rounds.');
  if(s.mode==='battle')enemyTurn(s,false,events,1,true);
  return s;
 }
 if(a.type==='useItem'&&TREASURE_ITEMS[a.id]?.gadget&&s.bag.includes(a.id)){
 if(a.id==='pocket-teleporter'){if(s.exploration?.area||s.dungeon?.ship){note(s,'This teleporter cannot cross space.');return s;}s.bag.splice(s.bag.indexOf(a.id),1);s.bag.push('scroll-return');return act(s,{type:'useItem',id:'scroll-return'},events);}
 if(s.mode!=='battle'){note(s,'Use this gadget during a fight.');return s;}s.bag.splice(s.bag.indexOf(a.id),1);
 if(a.id==='clock-stop'){s.flags.clockStopped=3;note(s,'Time stops for your enemy for three turns.');}
 if(a.id==='feign-collar'){delete s.flags.clockStopped;resetPalaceAttempt(s);s.enemy=null;s.mode=s.returnMode;events.push({kind:'retreat',target:'hero',amount:0,sound:'door'});note(s,'Your performance is embarrassingly convincing. You escape.');}
 if(a.id==='brass-grenade'){
  const damage=rollAttackDamage(s,35+Math.floor(rand(s)*21),()=>rand(s),note);
  s.enemy.hp-=damage.amount;
  events.push({kind:'magic',target:'enemy',...damage,sound:'fire-whoosh',spell:'fireball'});
  if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);}
  else enemyTurn(s,false,events);
 }return s;
 }
 if(a.type==='useItem'){
  const item=TREASURE_ITEMS[a.id],index=s.bag.indexOf(a.id);if(item?.kind!=='potion'||index<0||s.mode==='ending')return s;
  const halfHealth=Math.ceil(s.maxHp/2);if(item.healsToHalf&&s.hp>=halfHealth){note(s,'You are already at half health or higher.');return s;}if(item.healing&&s.hp===s.maxHp){note(s,'You are already at full health.');return s;}
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==a.id||s.bag.includes(id));s.buffs??={};
  if(item.healing||item.healsToHalf){const amount=item.healsToHalf?halfHealth-s.hp:Math.min(s.maxHp-s.hp,Math.floor(item.healing));s.hp+=amount;events.push({kind:'heal',target:'hero',amount,sound:'magic'});}
  else if(item.durationMoves){if(item.effect==='strength'){s.flags.strengthMoves=item.durationMoves;s.buffs.strength=1;s.buffs.strengthPower=item.power;delete s.buffExpiry.strength;}else{s.spellEffects??={};s.spellEffects.invisibleMoves=item.durationMoves;s.buffs.invisibility=0;delete s.buffExpiry.invisibility;}}
  else{if(item.effect==='strength')s.flags.strengthMoves=0;if(item.effect==='invisibility')s.spellEffects.invisibleMoves=0;s.buffs[item.effect]=item.effect==='waterBreathing'?1:item.duration;setTimedBuff(s,item.effect,item.effect==='waterBreathing'?24*60:item.duration*5);if(item.effect==='waterBreathing')delete s.flags.hauntedDrowningRounds;s.buffs.strengthPower=item.effect==='strength'?item.power:s.buffs.strengthPower||0;}
  note(s,'Used '+item.name+'. '+item.description);if(s.mode==='battle')enemyTurn(s,false,events);return s;
 }
 if(a.type==='acknowledgeGuards'){delete s.flags.pennilessTown;delete s.flags.guardTauntPending;return s;}
 if(a.type==='royalSearch'&&s.mode==='dungeon'&&s.dungeon?.royal==='cell'){s.flags.royalTrapFound=true;note(s,'Behind the royal chamber pot you find a trapdoor at (3, 3). The lid reads: EMERGENCY EXIT. NO REFUNDS.');return s;}
 if(a.type==='royalSewerReturn'&&s.mode==='town'&&hasRoyalAdmission(s,s.location)&&!s.flags.galenFreed){
  s.mode=s.returnMode='dungeon';s.location=null;
  s.dungeon={index:0,floor:0,x:13,y:13,dir:0,royal:'sewer'};
  s.dungeon.dir=openDungeonDirection(s.dungeon);
  note(s,'You slip through the loose stones beneath Bellwether and return to Galen’s cell.');
  return s;
 }
 if(a.type==='royalWang'&&s.mode==='town'&&s.location==='bellwether'&&(s.flags.royalQuest==='wang'||isRoyalCampaign(s)&&s.bag.includes('wang-sceptre'))){
  if(turnInWang(s)){const index=s.bag.indexOf('wang-sceptre');s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!=='wang-sceptre');if(isRoyalCampaign(s))note(s,'Malachi accepts Wang’s sceptre and the 5,000 gold as a separate tribute.');else advanceRoyalAudience(s);}
  else note(s,'Malachi demands Wang’s sceptre and the full 5,000 gold.');
  return s;
 }
 if(a.type==='royalWhip'&&s.mode==='town'&&s.location==='bellwether'&&s.flags.royalQuest==='trial'){
  const index=s.bag.indexOf(BALROG_WHIP);
  if(index<0||!s.flags.balrogDefeated){note(s,'Malachi is still waiting for the Balrog’s whip.');return s;}
  s.bag.splice(index,1);s.pendingLoot=s.pendingLoot.filter(id=>id!==BALROG_WHIP);
  s.flags.balrogTrialComplete=true;s.flags.royalQuest='audience';
  note(s,'Malachi gingerly accepts the whip. Bunnyfoot asks him to put it down and let you speak.');
  return s;
 }
 if(a.type==='royalChoice'&&s.mode==='town'&&s.location==='bellwether'&&['escaped','wang','trial','audience'].includes(s.flags.royalQuest)&&s.flags['garrison:0']&&Object.hasOwn(ROYAL_ENDINGS,a.choice)){
 if(!s.flags.balrogTrialComplete){advanceRoyalAudience(s);return s;}
 s.flags.royalQuest='resolved';s.flags.royalEnding=a.choice;s.flags.princessImprisoned=a.choice==='tyrant';s.flags.married=a.choice==='marriage';s.flags.kingUsurped=a.choice==='tyrant';if(a.choice==='tyrant')s.reputation-=10;s.ending=a.choice;s.mode='ending';note(s,ROYAL_ENDINGS[a.choice]);return s;}
 if(s.casino?.active&&s.mode==='town'&&!['casinoDouble','casinoHit','casinoStand','casinoHold','casinoDraw','casinoShoot','casinoRouletteReveal','gamble','rename'].includes(a.type)){note(s,'Finish your current casino game before leaving the table.');return s;}
 if(a.type==='rename'){const name=String(a.name??'').replace(/[\x00-\x1f\x7f]/g,'').trim().slice(0,24);if(name)s.name=name;return s;}
 if(a.type==='acknowledgeLoot'){s.pendingLoot?.shift();return s;}
 if(a.type==='sageBuyIntelligence'){
  if(s.mode!=='town'||s.location!=='mothbridge'||s.castle||townPlace(s)?.id!=='fortune'||!s.flags.sageWonkOffer)return s;
  if(s.attributes.intelligence>=50){note(s,'The Sage smiles: your Intelligence has already reached its limit.');return s;}
  if(s.gold<5000){note(s,'The Sage’s lesson costs 5,000 gold. Come back when you can afford it.');return s;}
  if(applyAttributeItem(s,{kind:'potion',rarity:'legendary',attributeEffect:{attribute:'intelligence',amount:1}})){s.gold-=5000;delete s.flags.sageWonkOffer;note(s,'The Sage of Wonk grants you one permanent point of Intelligence for 5,000 gold.');}
  return s;
 }
 if(a.type==='sageRemoveHelm'){if(s.mode==='town'&&s.location==='mothbridge'&&!s.castle&&townPlace(s)?.id==='fortune'&&s.equippedHead==='helm-thinkiness'){s.equippedHead=null;s.flags.sageWonkOffer=true;note(s,'The Sage of Wonk taps your helmet with a spoon. It pops free! The Helm of Thinkiness is back in your bag. No payment needed.');}return s;}
 if(a.type==='equip'){const item=itemById(a.id,s);if(item?.giantSized){note(s,'This Giant gear is too large for you to equip.');return s;}if(item?.kind==='head'&&itemById(s.equippedHead,s)?.cursed&&s.equippedHead!==a.id){note(s,'The cursed Helm of Thinkiness refuses to budge. Visit the Sage of Wonk in Mothbridge.');return s;}if(s.mode==='battle'||!s.bag?.includes(a.id)||!gearKey(item?.kind))return s;const slot=item.kind==='ring'?(a.slot==='ring'||a.slot==='ring2'?a.slot:!s.equippedRing?'ring':!s.equippedRing2?'ring2':'ring'):item.kind,key=gearKey(slot);if(item.kind==='ring'){const other=slot==='ring'?'equippedRing2':'equippedRing';if(s[other]===a.id&&s.bag.filter(id=>id===a.id).length<2)s[other]=null;}s[key]=a.id;note(s,`Equipped ${item.name}.`);return s;}
 if(a.type==='unequip'){const key=gearKey(a.slot);if(key&&itemById(s[key],s)?.cursed){note(s,'The cursed Helm of Thinkiness refuses to budge. Visit the Sage of Wonk in Mothbridge.');return s;}if(key&&s.mode!=='battle'&&s[key]){note(s,`You put ${itemById(s[key],s).name} in your bag.`);s[key]=null;}return s;}
 if(s.mode==='ending'&&!['continue'].includes(a.type))return s;
 if(a.type==='continue'){s.mode='world';s.ending=null;s.dungeon=null;s.location=null;return s;}
 if(a.type==='heal'){if(s.potions>0&&s.hp<s.maxHp){s.potions--;events.push({kind:'heal',target:'hero',amount:Math.min(45,s.maxHp-s.hp),sound:'magic'});s.hp=Math.min(s.maxHp,s.hp+45);note(s,'The tonic tastes like regret. It restores 45 health.');if(s.mode==='battle')enemyTurn(s,false,events);}return s;}
 if(s.mode==='battle'){
  if(a.type==='retreat'&&s.dungeon?.site===SAGE_MAZE_ID){failSageMaze(s,note,'You flee the rats. The Sage bars her hut for eight days.');events.push({kind:'retreat',target:'hero',amount:0});return s;}
  if(a.type==='druidTame'&&s.equipped===DRUID_STAFF){
   if(s.enemy.boss||!/(?:^|[- ])(?:rat|wolf|bear|bat|boar|fox|snake|crab|moth|weasel|spider|stag|deer|hound|eagle)s?(?:$|[- ])/i.test(s.enemy.speciesId+' '+s.enemy.name)){note(s,'The staff can tame only wild animals.');return s;}
   note(s,s.enemy.name+' calms and leaves you in peace.');
   events.push({kind:'retreat',target:'enemy',amount:0,sound:'magic',message:s.log.at(-1)});
   s.enemy=null;s.mode=s.returnMode;return s;
  }
  if(a.type==='beansWait'){enemyTurn(s,false,events);return s;}
  if(isDungeonCombat(s)&&a.type==='advanceCombat'){if(battlefieldDistance(s)>1){note(s,'You close the distance with your foe.');enemyTurn(s,false,events);}return s;}
  if(a.type==='switchCombatWeapon'){const item=itemById(a.id,s);if(item?.giantSized){note(s,'This Giant weapon is too large for you to wield.');return s;}if(!s.bag.includes(a.id)||!(isCombatWeapon(item)||item?.kind==='wand'))return s;const key=item.kind==='wand'?'equippedMagic':'equipped';if(s[key]===a.id)return s;s[key]=a.id;note(s,'You ready '+item.name+'; changing weapons takes this round.');enemyTurn(s,false,events);return s;}
  if(a.type==='evade'&&s.enemy.firstContact&&s.enemy.surprised){note(s,'You slip past before '+s.enemy.name+' notices you.');s.enemy=null;s.mode=s.returnMode;return s;}
  if(a.type==='attack'&&fearStopsAttack(s,events))return s;
  if(a.type==='attack'&&WEAPONS[s.equipped]?.explosionChance&&rand(s)<WEAPONS[s.equipped].explosionChance){const broken=s.equipped,index=s.bag.indexOf(broken);if(index>=0)s.bag.splice(index,1);s.equipped=null;s.pendingLoot=s.pendingLoot.filter(id=>id!==broken||s.bag.includes(id));s.hp-=100;s.enemy.hp-=100;const message='Your Alien weapon Exploded, doing 100 points of damage to you and your foe!';note(s,message);events.push({kind:'explosion',target:'enemy',amount:100,sound:'fire-whoosh',message},{kind:'hit',target:'hero',amount:100,hpAfter:Math.max(0,s.hp),sound:'hurt',message});if(s.hp<=0){events.push({kind:'defeat',target:'hero',amount:0,sound:'defeat'});recover(s,events);}else if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);}else enemyTurn(s,false,events);return s;}
  if(a.type==='attack'){
   const advantage=s.enemy.surprised,weakness=s.enemy.weakness;
   const effective=weakness==='quick strikes'||weakness==='guard then counter'&&s.flags.guarded||weakness==='steady pressure'&&s.flags.combo>=1;
   const gear=WEAPONS[s.equipped]||UNARMED,benefits=attributeBenefits(s,itemById);
   const accuracy=weaponAccuracy(s,benefits.accuracy)+(advantage?20:0)-(s.enemy.kind==='swift'?8:0);
   if(rand(s)*100>=Math.max(5,accuracy)){
    s.flags.guarded=false;s.flags.combo=0;
    events.push({kind:'miss',target:'enemy',amount:0,sound:'miss'});
    note(s,'Your weapon misses.');
    strikeHeroGhost(s,events,note);androsStrike(s,events,note);kerrbearStrike(s,events,note);
    if(s.enemy.hp<=0){events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);return s;}
    enemyTurn(s,false,events);return s;
   }
   const roll=gear.damage[0]+Math.floor(rand(s)*(gear.damage[1]-gear.damage[0]+1));
   const base=roll+(s.equipped?s.weapon*4:0)+effectiveLevel(s)*2+benefits.meleeDamage+(s.buffs?.strength>0?s.buffs.strengthPower||0:0)+gearPower(s);
   const raw=Math.floor((base+(s.buffs?.meal>0?4:0))*(gagActive(s,'tiny')?.5:1)*(effective?1.4:1)*(advantage?1.25:1));
   const protection=s.enemy.luteNumb>0?0:Math.floor(s.enemy.armor||0)+arenaDefenseBonus(s.enemy);
   const multiplier=(s.equipped==='holy-avenger'&&undead(s.enemy)?3:paladinWeaponMultiplier(s,s.enemy))*demonWeaponMultiplier(gear,s.enemy)*wyrmbaneMultiplier(gear,s.enemy);
   const flameBane=gear.flameBane&&/imp|dragon|drake|salamander|fire.shaman/i.test(`${s.enemy.speciesId||''} ${s.enemy.name||''}`)?gear.flameBane:0;
   const baseDamage=multiplier*(Math.max(1,raw-protection)+weaponMagicDamage(gear,benefits.magicDamage)+flameBane)+poisonDamage(s);
   if(gear.freezeChance&&rand(s)<gear.freezeChance){s.enemy.frozen=1;note(s,'Frost freezes the enemy in place!');}
   s.flags.guarded=false;s.flags.combo=(s.flags.combo||0)+1;
   const attackDamage=rollAttackDamage(s,baseDamage,()=>rand(s),note);
   const {amount}=attackDamage;
   s.enemy.hp-=amount;
   if(gear.lifeSteal){s.hp=Math.min(s.maxHp,s.hp+gear.lifeSteal);note(s,'Your weapon drains '+gear.lifeSteal+' health from the enemy.');}
   const truthArrow=truthArrowStrike(s,gear);events.push({kind:'hit',target:'enemy',...attackDamage,sound:'hit',...(isBow(gear)?{projectile:'arrow'}:{}),...(truthArrow?{truthFire:true}:{})});
   if(truthArrow)note(s,'An Arrow of Truth lodges in the infernal creature. '+s.flags.truthArrows+' remain; sacred fire will burn it each round.');
   note(s,`Your weapon deals ${amount} damage.${effective?' You exploit its weakness.':''}${protection?' Its armor absorbs '+Math.min(protection,raw-1)+' damage.':''}`);
   strikeHeroGhost(s,events,note);androsStrike(s,events,note);kerrbearStrike(s,events,note);
   if(s.enemy.hp<=0){
    events.push({kind:'victory',target:'enemy',amount:0,sound:'victory'});victory(s,events);
   }else{
    if(s.equipped==='dagger-of-insult'&&rand(s)<.2){
     const insults=["You smell like a clam digger's boot!","You're as weak as a baby goblin with a stick!","I thought slime was ugly, but you set a new low record!"];
     const message=insults[Math.floor(rand(s)*insults.length)]+' The enemy loses morale and deals 2 less damage.';
     s.enemy.insulted=true;note(s,message);
     events.push({kind:'taunt',target:'enemy',amount:0,sound:'click',message});
    }
    enemyTurn(s,false,events);
   }
  }
  else if(a.type==='guard'){s.flags.guarded=true;s.flags.combo=0;s.hp=Math.min(s.maxHp,s.hp+3);enemyTurn(s,true,events);}
  else if(a.type==='flee'){resetPalaceAttempt(s);if(rand(s)<.5){note(s,'Your enemy lunges as you retreat — a hit deals double damage!');enemyTurn(s,false,events,2);}if(s.mode==='battle'&&s.enemy){s.mode=s.returnMode;s.enemy=null;s.spellEffects.stunnedTurns=0;if(s.dungeon)arriveAtLadder(s.dungeon,'up');events.push({kind:'retreat',target:'hero',amount:0,sound:'step'});note(s,'You escape. Discretion is a very respectable kind of panic.');}}

  return s;
 }
 if(a.type==='move'&&s.mode==='world'){
  if(!Number.isInteger(a.dx)||!Number.isInteger(a.dy)||Math.abs(a.dx)+Math.abs(a.dy)!==1)return s;
  const mountainAhead=areaFor(s)?areaTile(s,s.x+a.dx,s.y+a.dy):worldTile(s.region,s.x+a.dx,s.y+a.dy);
  if(!dragonFlying(s)&&mountainAhead==='mountain'&&!hasClimbingGear(s)){note(s,'Tough terrain. Try riding a goat, unless you have a rope and hooks?');return s;}
  const steps=travelSteps(s);if(!steps){note(s,peeblesTravelsWith(s)?'You pause while Professor Peebles catches up.':'Your snowshoes drag. One square takes two moves away from snow.');return s;}for(let step=0;step<steps;step++){const x=s.x+a.dx,y=s.y+a.dy;const gate=pointAt(s);if(gate?.kind==='gate'&&a.dy===0&&(gate.target>s.region?a.dx>0:a.dx<0)){crossBorder(s,gate);return s;}const tile=worldTile(s.region,x,y);if(x<1||x>WORLD_WIDTH-2||y<1||y>WORLD_HEIGHT-2||!dragonFlying(s)&&(tile==='water'&&!waterAccess(s,x,y)||tile==='mountain'&&!hasClimbingGear(s))){note(s,'That route is impassable. Follow the paths around it.');return s;}const previous={mode:s.mode,region:s.region,x:s.x,y:s.y,exploration:s.exploration};s.x=x;s.y=y;delete s.flags.travelMerchant;clock(s);if(!dragonFlying(s)&&maybeBridgeTroll(s,previous,(x,y)=>worldTile(s.region,x,y),note))return s;if(tile==='bridge')continue;const bones=WILD_SITES.find(p=>p.kind==='dragon');if(s.region===bones.region&&!s.flags.ghostDragonDefeated&&!(s.spellEffects?.invisibleMoves>0)&&Math.max(Math.abs(s.x-bones.x),Math.abs(s.y-bones.y))<=1){s.returnMode='world';s.enemy={speciesId:'ghost-dragon',name:'Ghost of the Ancient Dragon',level:12,hp:220,maxHp:220,attack:28,armor:9,gold:260,xp:180,kind:'spectral',weakness:'steady pressure',firstContact:true};s.enemy=nightEnemy(s,s.enemy);s.mode='battle';s.flags.guarded=false;s.flags.combo=0;note(s,'The BEWARE sign shudders. A level-12 ghost dragon rises from its bones!');return s;}if(s.turns>4&&!pointAt(s)&&tryChampionChallenge(s,()=>rand(s),note))return s;if(s.turns>4&&!pointAt(s)&&rand(s)<wildernessChance(s,mountFor(s)?.reduction!==undefined?.08*(1-mountFor(s).reduction):s.flags.transport?.06:.08)*(1-(TREASURE_ITEMS[s.equippedBoots]?.encounterReduction||0)))encounter(s);if(s.mode==='world'&&s.region===2&&!areaFor(s)&&!pointAt(s)&&rand(s)<.02){s.flags.travelMerchant={x:s.x,y:s.y};note(s,'A traveling merchant appears with a suspiciously expensive cure.');return s;}if(s.mode!=='world'||s.flags.wildernessEvent||s.flags.impaledMoves||s.flags.peacefulEncounter||pointAt(s))return s;}return s;
 }
 if(a.type==='payGovernor'&&s.mode==='world'){const p=pointAt(s);if(p?.kind!=='town'||!s.flags['palaceBan:'+p.id])return s;if(s.gold<5000){note(s,'The entrance guards demand the full 5,000 gold.');return s;}s.gold-=5000;delete s.flags['palaceBan:'+p.id];s.wanted[p.region]=0;note(s,'The guards deliver 5,000 gold to the governor. You may enter '+p.name+' again.');return s;}
 if(a.type==='enter'&&s.mode==='world'){
  const p=pointAt(s);if(!p){note(s,'There is nothing to enter here. Follow the map to a settlement or ruin.');return s;}
  if(p.id===PERCIVAL_CASTLE_ID){s.mode=s.returnMode='dungeon';s.location=p.id;s.dungeon={index:2,floor:0,x:1,y:1,dir:1,site:p.id,ladderLayout:1};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,'You enter Percival’s Lament. Ghosts, ghouls and zombies haunt three levels beneath the broken Round Table.');return s;}
  if(p.id===PUTRID_PALACE.id){s.mode='dungeon';s.returnMode='dungeon';s.location=p.id;s.dungeon={index:p.index,floor:0,x:1,y:1,dir:1,site:p.id,ladderLayout:1};note(s,'You enter the Putrid Palace. Wang the Nauseating lurks on level 15.');return s;}
  if(p.id==='firedrak-mountain'){s.mode='dungeon';s.location=p.id;s.dungeon={index:2,floor:0,x:1,y:1,dir:1,site:'firedrak',ladderLayout:1};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,isRoyalCampaign(s)&&s.flags.royalQuest==='dragonstone'?'You enter Mount Firedrake. The Dragonstone lies on its tenth and lowest level.':'You enter Mount Firedrake. Ten levels of imps and fire elementals lie below. Drake the Defiler holds captured dragons on the bottom level.');return s;}
  if(p.id==='leviathan-pump'&&!s.flags.rowboatReady&&!dragonFlying(s)){note(s,'The Leviathan Pump stands on an island in rough water. Find the Boat Amulet in the Drowned Conservatory’s bottom-floor chest.');return s;}
  if(p.kind==='leperColony'){note(s,COLONY_GREETING);return s;}
  if(p.kind==='teleporter')return s;
  if(p.kind==='gate'){crossBorder(s,p);return s;}
  if(p.kind==='dragon'){note(s,s.flags.ghostDragonDefeated?'The old bones finally lie quiet.':'The sign reads BEWARE. A chill hangs over the bones.');return s;}
  if(p.kind==='fountain'){const day=gameDay(s);if(s.flags.fountainDay===day)note(s,`The fountain rests. It renews in ${Math.ceil((DAY_MS-worldTimeMs(s)%DAY_MS)/HOUR_MS)} game hours.`);else if(s.hp===s.maxHp)note(s,'You are already healthy. The fountain keeps its blessing for later.');else{s.hp=s.maxHp;s.flags.fountainDay=day;note(s,'Cool silver water restores all your health. The fountain will renew tomorrow.');}return s;}
  if(p.kind==='forest'){s.mode='dungeon';s.location=p.id;s.dungeon={index:0,floor:0,x:1,y:1,dir:1,site:'elf-village'};note(s,p.description);return s;}
  if(p.kind==='town'&&castleFineFor(s,p.id)){note(s,'The guards bar entry to '+p.name+'. Pay the 2,000-gold robbery fine at the gate.');return s;}
  if(p.kind==='town'&&s.flags['palaceBan:'+p.id]){note(s,'The guards bar entry to '+p.name+'. Pay the governor 5,000 gold at this entrance to lift the ban.');return s;}
  if(p.kind==='town'&&cityOf(s,p.id)?.destroyed){note(s,'This town lies in ashes. Rebuild it for 500 gold.');return s;}
  if(p.kind==='town'&&s.gold===0&&s.flags.fineAdmissionTown!==p.id&&!cityOf(s,p.id)&&!hasRoyalAdmission(s,p.id)&&!royalCampaignTownAdmission(s,p.id)){s.flags.guardTauntPending=true;s.flags.pennilessTown=p.id;s.flags.pennilessVoice=Math.floor(rand(s)*3);note(s,'The guards refuse entry. Return with some gold in your possession.');return s;}
  if(p.id==='bellwether'&&!isRoyalCampaign(s)&&!s.flags['garrison:0'])s.flags.guardTauntPending=true;
  const firstRoyalReturn=p.id==='bellwether'&&isRoyalCampaign(s)&&s.flags.royalQuest==='banished';
  if(firstRoyalReturn){
   if(s.gold<500){note(s,'King Malachi asked you to bring back 500 gold. Return when you have it.');return s;}
   s.flags.royalQuest='commission';
  }else if(p.id==='bellwether'&&!isRoyalCampaign(s)&&s.flags.royalQuest&&s.flags.royalQuest!=='resolved'){
   if(s.gold<500&&s.flags.fineAdmissionTown!==p.id&&!s.flags['garrison:0']&&!hasRoyalAdmission(s,p.id)){note(s,'The royal guards refuse entry. You need 500 gold in hand. Rock Troll toes are optional.');return s;}
   if(s.flags.royalQuest==='banished'){s.flags.royalQuest='imprisoned';s.flags.royalTrapFound=false;s.mode='dungeon';s.location=null;s.dungeon={index:0,floor:0,x:1,y:1,dir:1,royal:'cell'};note(s,'Malachi the Ineffable refuses to let you see Bunnyfoot. “Five hundred gold? Excellent. Arrest this suspiciously prosperous knave!” You are locked in the royal dungeon. Search for a way out.');return s;}
  }
  s.location=p.id;if(p.kind==='town'){s.mode='town';s.townPosition={x:6,y:11};note(s,firstRoyalReturn?'The guard counts your five hundred gold and waves you through. Report to King Malachi in the throne room.':s.flags.royalHero?'The townspeople bow in silence as you arrive.':p.greeting);if(s.flags.legacy)note(s,`The ${s.flags.legacy} settlement has changed the town. People remember the hand that moved the crown.`);if(s.wanted[s.region]>=3&&!s.flags['townGarrison:'+s.location]){note(s,'Wanted notices bear a surprisingly flattering sketch of you. Guards are watching.');if(s.wanted[s.region]>=4)encounter(s,false,true);}}
  else{s.mode='dungeon';s.dungeon={index:p.index,floor:0,x:1,y:1,dir:1,ladderLayout:1};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,p.description);}return s;
 }
 if(a.type==='leave'){
  if(s.mode==='town'){s.mode='world';s.location=null;}
  else if(s.mode==='dungeon'){if(s.dungeon.royal){note(s,'The door behind you is locked. Find the trapdoor or the sewer exit.');return s;}const d=s.dungeon,up=dungeonLadders(d,dungeonMap(d)).find(l=>l.direction==='up');
  if(d.x===up?.x&&d.y===up.y){if(d.floor>0)changeDungeonFloor(d,-1);else{s.mode='world';s.returnMode='world';s.dungeon=null;s.location=null;}}
  else note(s,'Return to the upward ladder to leave this floor.');}return s;
 }
 if(s.mode==='dungeon'){
  if(a.type==='engageGuardian'){
   const target=visibleDungeonGuardian(s);
   if(target){s.enemy={...target.enemy,combatDistance:target.distance};s.returnMode='dungeon';s.mode='battle';s.flags.guarded=false;s.flags.combo=0;note(s,target.enemy.name+' guards the passage '+target.distance+' squares ahead.');}
   return s;
  }
  const d=s.dungeon,m=dungeonMap(d),ladders=dungeonLadders(d,m);
  const lower=ladders.find(l=>l.direction==='down');
  const canDescend=lower?.x===d.x&&lower.y===d.y;
  const atEndpoint=d.x===13&&d.y===13;
  const bottom=d.floor===dungeonFloors(d)-1;
  if(a.type==='turn'&&[-1,1].includes(a.delta))d.dir=(d.dir+a.delta+4)%4;
  if(a.type==='forward'||a.type==='back'||a.type==='strafe'){if(s.equippedBoots==='snowshoes'&&!peeblesTravelsWith(s)&&!travelSteps(s)){note(s,'Your snowshoes drag on the dungeon floor.');return s;}const [dx,dy]=DIRS[(d.dir+(a.type==='strafe'?(a.delta<0?-1:1):0)+4)%4],n=a.type==='back'?-1:1;const x=d.x+dx*n,y=d.y+dy*n;if(m[y]?.[x]!==undefined&&m[y][x]!==1){d.x=x;d.y=y;clock(s);if(d.expedition==='wild-0-cave-1'){const key='amberWardSteps:'+d.floor;s.flags[key]=(s.flags[key]||0)+1;}if(applyHauntedDrowning(s,events))return s;if(s.mode==='dungeon'&&(sewerGuardian(s)||roadsideGuardian(s)||minorGuardianAt(s)))return s;if(s.mode==='dungeon'&&d.site!==DRUID_SITE&&d.site!==ROADSIDE_CRYPT&&d.site!==ROLAND_CAVE&&d.site!==ROYAL_DUNGEON_ID&&d.site!=='minor-site'&&!d.ship&&d.royal!=='cell'&&!(x===1&&y===1)&&!(x===13&&y===13)&&!ladders.some(l=>l.x===x&&l.y===y)&&(rand(s)<.055*(gagActive(s,'tiny')?.5:1)*randomEncounterMultiplier(s)||d.expedition==='wild-0-cave-1'&&s.flags['amberWardSteps:'+d.floor]%8===0))encounter(s);}else note(s,d.ship?'The ship’s bulkhead blocks your path.':d.site==='elf-village'?'Dense roots and ruined timber block your path.':'Cold stone blocks your path.');}
  if(d.ship||[ROADSIDE_CRYPT,ROLAND_CAVE,ROYAL_DUNGEON_ID].includes(d.site))return s;
  if(d.site===DRUID_SITE){
   if(a.type==='descend'&&canDescend){
    if(!druidHistory(s,d.circleId).cleared?.includes(d.floor))startDruidEnemy(s,false,note);
    else changeDungeonFloor(d,1);
   }else if(a.type==='descend'&&druidKeeperAt(s))note(s,druidKeeper(d.circleId)+' waits for your answer.');
   return s;
  }
  if(d.site===TWINKLESTAR_TOWER_ID){
   if(a.type==='descend'&&canDescend)changeDungeonFloor(d,1);
   else if(a.type==='descend'&&bottom&&atEndpoint){if(twinklestarGuardian(s))encounter(s,true);else note(s,s.flags.twinklestarWizardRescued?'The White Wizard’s chamber is quiet.':'The White Wizard awaits rescue in the ninth-floor chamber.');}
   return s;
  }
  if(d.site===PELAGIOS_TOWER_ID){
   if(a.type==='descend'&&canDescend)changeDungeonFloor(d,1);
   else if(a.type==='descend'&&bottom&&d.x===PELAGIOS_BOSS_AT.x&&d.y===PELAGIOS_BOSS_AT.y){if(!s.flags.scornravenDefeated)encounter(s,true);else note(s,'The ruined observatory is silent. Scornraven will not return.');}
   else if(a.type==='descend'&&bottom)note(s,'Scornraven waits in the observatory on the far side of the ring.');
   return s;
  }
  if(d.site===PERCIVAL_CASTLE_ID){
   if(a.type==='descend'&&(canDescend||bottom&&atEndpoint)){
    const threat=percivalThreat(s);
    if(threat){s.enemy=threat;s.returnMode='dungeon';s.mode='battle';s.flags.guarded=false;s.flags.combo=0;faceEncounterPassage(d);note(s,threat.name+' bars your passage.');}
    else if(canDescend)changeDungeonFloor(d,1);
    else note(s,s.flags.percivalOath?'The final chamber is still.':'Sir Percival awaits you beside the broken Round Table.');
   }return s;
  }
  if(d.site===BOTTOMLESS_PIT.id){
   if(a.type==='descend'&&canDescend)changeDungeonFloor(d,1);
   const action=pitBottomAction(s);
   if(a.type==='descend'&&action==='fightBalrog')encounter(s,true);
   else if(['descend','pitElevator'].includes(a.type)&&action==='pitElevator'){
    s.mode='world';s.returnMode='world';s.dungeon=null;s.location=null;s.x=BOTTOMLESS_PIT.x;s.y=BOTTOMLESS_PIT.y;
    note(s,'The iron elevator carries you all the way back to the Whispering Barrens.');
   }
   return s;
  }
  if(d.site===HAUNTED_SHIPYARD_ID){
   if(a.type==='descend'&&canDescend){changeDungeonFloor(d,1);note(s,'You descend to drowned level '+(d.floor+1)+'. The pressure and darkness deepen.');}
   else if(a.type==='descend'&&bottom&&atEndpoint){if(!s.flags.daveyJonesDefeated)encounter(s,true);else note(s,'The barnacled gate hangs open. The Underwater Galleon waits in the black water beyond.');}
   else if(a.type==='descend'&&bottom)note(s,'Davey Jones waits beside the barnacled gate at (13, 13).');
   return s;
  }
  if(d.site==='minor-site'){
   const site=minorSiteDefinition(d.minorId);
   if(a.type==='descend'&&canDescend)changeDungeonFloor(d,1);
   else if(a.type==='descend'&&site.kind==='tunnel'&&d.x===13&&d.y===13){const exit=d.tunnelExit;s.mode=s.returnMode='world';s.location=null;s.dungeon=null;s.x=exit.x;s.y=exit.y;note(s,'You emerge from the tunnel on the other side of the mountains.');}
   return s;
  }
  if(d.site===PUTRID_PALACE.id){
   if(a.type==='descend'&&canDescend)changeDungeonFloor(d,1);
   else if(a.type==='descend'&&bottom&&atEndpoint&&!s.flags.wangDefeated)encounter(s,true);
   return s;
  }
  if(d.expedition){if(a.type==='descend'){if(canDescend)changeDungeonFloor(d,1);else if(bottom&&atEndpoint){if(!s.flags['expedition:'+d.expedition])encounter(s,true);else note(s,'The guardian is defeated. Search the remaining chests or return to the entrance.');}}return s;}
  if(d.site==='firedrak'){if(a.type==='descend'){if(canDescend)changeDungeonFloor(d,1);else if(bottom&&atEndpoint){if(!s.flags.drakeDefeated||s.flags.dragonCaptured)encounter(s,true);else note(s,'The dragon cells stand open.');}}return s;}
  if(d.site==='elf-village'){
   if(a.type==='searchElf'&&d.floor===2&&d.x===7&&d.y===7){if(!s.flags.pepperFound){s.flags.pepperFound=true;s.bag.push('holy-pepper-grenade');s.pendingLoot.push('holy-pepper-grenade');note(s,'On the fallen elf you find The Holy Pepper Grenade and a note: Haghilda fears the sacred sneeze. It halves her suffocating snot attack.');}else note(s,'The fallen elf has already been searched.');}
   if(a.type==='descend'){if(!((d.x===13&&d.y===13)||(d.floor===3&&d.x===7&&d.y===7)))note(s,d.floor===3?'Find Haghilda in the central sky chamber at (7, 7).':'Find the root door at (13, 13).');else if(d.floor<3){delete d.secretRoom;d.floor++;d.x=1;d.y=1;d.dir=openDungeonDirection(d);note(s,'You climb through the tree door to elven village level '+(d.floor+1)+'. The creatures here are stronger.');}else if(!s.flags.haghildaDefeated){d.x=7;d.y=7;encounter(s,true);}else note(s,'Haghilda is defeated. The village is free of her toxic reign.');}
   return s;
  }
  if(d.royal){if(a.type==='descend'){
   if(d.royal==='cell'&&d.x===3&&d.y===3){if(!s.flags.royalTrapFound){note(s,'Search the cell for the hidden exit before opening this trapdoor.');return s;}s.flags.royalQuest='sewers';s.dungeon={index:0,floor:0,x:1,y:1,dir:1,royal:'sewer'};s.dungeon.dir=openDungeonDirection(s.dungeon);note(s,'You lift the trapdoor and descend into the royal sewers. Find the golden exit.');}
   else if(d.royal==='sewer'&&atEndpoint){
    if(!s.flags.galenFreed){
     if(freeGalen(s))note(s,'You unlock Galen Goodfriend of Gaunt’s cell. He gives you a ring with three Fireball charges and points out some loose stones.');
     else note(s,'Galen Goodfriend of Gaunt calls from behind the bars. Find the skeleton key to free him.');
     return s;
    }
    if(!hasRoyalAdmission(s,'bellwether'))s.flags.royalQuest=isRoyalCampaign(s)?'commission':'escaped';
    s.mode='town';s.returnMode='town';s.dungeon=null;s.location='bellwether';s.townPosition={x:6,y:11};s.x=TOWNS[1].x;s.y=TOWNS[1].y;
    note(s,'You push through the loose stones and emerge inside Bellwether. Find the king at the castle.');
   }
   else note(s,d.royal==='cell'?'Reach the trapdoor at (3, 3).':'Find the sewer exit at (13, 13).');
  }return s;}
  if(a.type==='descend'&&canDescend){changeDungeonFloor(d,1);note(s,`Depth ${d.floor+1}. The air grows still.`);}
  else if(a.type==='descend'&&atEndpoint&&bottom){if(s.relics.includes(DUNGEONS[d.index].id))note(s,'The empty reliquary remembers you.');else if(!s.flags['boss:'+d.index])encounter(s,true,false,false,true);else if(d.index===0)note(s,'The Hearth Seal was stolen by Haghilda in the abandoned elven village.');else claimRelic(s);}
  if(a.type==='claim'&&d.x===13&&d.y===13&&d.floor===(dungeonFloors(d)-1)&&d.index!==0&&s.flags['boss:'+d.index])claimRelic(s);
  return s;
 }
 if(s.mode==='town'){
  if(a.type==='move'){const p=townPosition(s);if(!Number.isInteger(a.dx)||!Number.isInteger(a.dy)||Math.abs(a.dx)+Math.abs(a.dy)!==1)return s;if(s.equippedBoots==='snowshoes'&&!peeblesTravelsWith(s)&&!travelSteps(s)){note(s,'Your snowshoes drag on the cobblestones.');return s;}const x=p.x+a.dx,y=p.y+a.dy;if(townWalkable(x,y,s)){s.townPosition={x,y};s.turns++;if(townExitAt(x,y,s)){s.mode='world';s.returnMode='world';s.location=null;}}else note(s,'A building or town wall blocks your path. Follow the streets to its entrance.');return s;}
  const town=TOWNS.find(t=>t.id===s.location)||TOWNS.find(t=>t.region===s.region);
  if(a.type==='gossipBegin'){if(!s.flags.gossipGuardTown)s.flags.gossipVisitCount=1;return s;}
  if(a.type==='gossipNext'){if(s.flags.gossipGuardTown)return s;s.flags.gossipVisitCount=(s.flags.gossipVisitCount||1)+1;if(s.flags.gossipVisitCount>=2)s.flags.gossipGuardTown=town.id;}
  if(['gossipGuardPay','gossipGuardLeave','gossipGuardAttack'].includes(a.type)){
   if(s.flags.gossipGuardTown!==town.id)return s;
   if(a.type==='gossipGuardPay'&&s.gold<5){note(s,'The guard holds out his hand. Five gold. Not four.');return s;}
   delete s.flags.gossipGuardTown;delete s.flags.gossipVisitCount;
   if(a.type==='gossipGuardPay'){s.gold-=5;note(s,'The guard pockets five gold and waves you away from the square.');}
   if(a.type==='gossipGuardLeave')note(s,'You leave the gossiping crowd. The guard finds somebody else to bother.');
   if(a.type==='gossipGuardAttack'){s.wanted[s.region]++;encounter(s,false,true,true);s.enemy.gossipGuard=true;s.enemy.name='The Square’s Royal Bully';}
   return s;
  }
  if(a.type==='talk'&&town.id==='bellwether'&&s.flags.princessImprisoned){note(s,'The chamberlain bows. Bunnyfoot remains imprisoned by your order.');return s;}
  if(a.type==='talk'&&town.id==='bellwether'&&['escaped','wang','trial','audience'].includes(s.flags.royalQuest)){advanceRoyalAudience(s);return s;}
  if(a.type==='talk'||a.type==='gossipNext'){s.flags['gossip:'+town.id]=(s.flags['gossip:'+town.id]||0)+1;const gossip=gossipFor(s);note(s,gossip.subject+': '+gossip.text);const n=s.relics.length;if(n===1)advance(s,2);if(n===2&&town.id==='bellwether'){advance(s,4);s.flags.courtBriefing=true;}if(n===4)advance(s,8);if(n===5)advance(s,11);if(n===7)advance(s,15);if(n===8&&town.id==='bellwether')advance(s,18);}
  if(a.type==='rest'){const price=s.wanted[s.region]>=3?20:8;if(s.gold>=price){s.gold-=price;s.hp=s.maxHp;s.flags.innStayCount=(s.flags.innStayCount||0)+1;s.flags.innStayTown=s.location;note(s,'A bed, a bowl of soup, and eight hours without prophecy. Health restored.');}else{ s.hp=Math.min(s.maxHp,s.hp+20);note(s,'You work in the kitchens for a meal and a bench. Some health restored.');}}
  if(a.type==='tavernDrink'){if(s.gold<1){note(s,'You need one gold for a tavern grog.');return s;}s.gold--;applyAlignmentImpact(s,-1,'Drinking alcohol in a tavern');note(s,'The tavern grog tastes like a poor decision.');}
  if(a.type==='buy'){
   const place=tradePlace(s,a),quantity=a.quantity??1;
   if(!canBuyMerchantSupply(place,a.item)||!Number.isInteger(quantity)||quantity<1||quantity>99||['weapon','armor','transport'].includes(a.item)&&quantity!==1)return s;
   if(a.item==='potion'&&quantity>merchantItemRemaining(s,'potion',place.id)){note(s,'This merchant is sold out of Bitter tonic.');return s;}
   if(a.item==='food'&&s.meals+quantity*3>999)return s;
   const prices={food:10,potion:18,weapon:45*s.weapon,armor:40*s.armor,transport:150};const price=merchantBuyPrice(s,prices[a.item])*quantity;
   if(!price||s.gold<price){note(s,'Your purse declines on your behalf.');return s;}
   if(s.wanted[s.region]>=4&&!s.flags['townGarrison:'+s.location]){note(s,'The merchant closes the shutters. Settle your bounty first.');return s;}
   if(a.item==='transport'&&s.flags.transport)return s;
   s.gold-=price;if(a.item==='food')s.meals+=3*quantity;
   if(a.item==='potion'){s.potions+=quantity;recordMerchantPurchase(s,'potion',place.id,quantity);}
   if(a.item==='weapon')s.weapon++;if(a.item==='armor')s.armor++;if(a.item==='transport')s.flags.transport=true;
   note(s,`Purchased ${quantity} × ${a.item}.`);
  }
  if(a.type==='steal'){s.wanted[s.region]++;s.reputation-=2;const haul=12+Math.floor(rand(s)*30);s.gold+=haul;note(s,`You lift ${haul} gold. A witness develops an inconvenient memory. Local bounty: ${s.wanted[s.region]*25} gold.`);if(s.wanted[s.region]>=4&&!s.flags['townGarrison:'+s.location])encounter(s,false,true);}
  if(a.type==='pardon'){const cost=s.wanted[s.region]*25;if(s.gold>=cost){s.gold-=cost;s.wanted[s.region]=0;note(s,'Your fine is paid. The law discovers your excellent character.');}else note(s,`The clerk requires ${cost} gold. Kitchen work and wilderness treasure remain available.`);}
  if(a.type==='challenge'){if(s.flags['townGarrison:'+s.location])note(s,'The garrison has surrendered. Its empty barracks are a monument to poor career advice.');else{encounter(s,false,true,true);if(s.location!=='bellwether')s.enemy.name='Palace Guard '+((s.flags['palaceWins:'+s.location]||0)+1)+' of 5';}}
 if(a.type==='gamble'||a.type?.startsWith('casino')){
  const validWager=a.type==='gamble'&&Number.isSafeInteger(a.bet)&&a.bet>=1&&a.bet<=s.gold&&['blackjack','poker','roulette','tiddlywinks'].includes(a.game)&&
   (a.game!=='roulette'||['red','black','odd','even',...Array.from({length:37},(_,i)=>String(i))].includes(String(a.choice)));
  const resultBefore=s.casino?.resultId;
  casinoAction(s,a,()=>rand(s),text=>note(s,text));
  if(validWager)applyAlignmentImpact(s,-1,'Gambling');
  if(s.casino?.resultId!==resultBefore&&s.casino?.won){
   const windfallPenalty=Math.max(0,Math.floor((s.casino.payout||0)/1000)-1);
   if(windfallPenalty)applyAlignmentImpact(s,-windfallPenalty,'Large gambling win');
  }
 }
  if(a.type==='quest'&&alignmentPoints(s)===0){note(s,'No one will offer odd jobs to someone so completely evil.');return s;}if(a.type==='quest'){const q=SIDE_QUESTS.find(q=>q.id===a.id&&q.town===town.id);if(!q||s.quests.includes(q.id))return s;const value=q.need==='gold'?s.gold:q.need==='victory'?s.flags.victories:q.need==='ogreVictory'?s.flags.ogreVictories||0:q.need==='flameVictory'?s.flags.flameVictories||0:q.need==='item'?s.bag.filter(id=>id===q.questItem).length:0;if(value<q.target){note(s,`${q.title}: ${q.text} [Need ${q.target} ${q.need}.]`);}else{if(q.need==='gold')s.gold-=q.target;if(q.need==='item'){s.bag.splice(s.bag.indexOf(q.questItem),1);s.pendingLoot=s.pendingLoot.filter(id=>id!==q.questItem);}s.gold+=q.reward;s.xp+=q.xp||15;while(s.xp>=xpForNextLevel(s)){s.xp-=xpForNextLevel(s);s.level++;s.maxHp+=14;s.hp=Math.min(s.maxHp,s.hp+30);}s.quests.push(q.id);adjustAlignment(s,6);s.reputation+=2;if(q.need==='ogreVictory')s.flags.giantFaction=(s.flags.giantFaction||0)+1;note(s,q.conclusion);note(s,`Quest complete: ${q.title}. ${q.reward} gold; reputation +2.`);}}
  if(a.type==='travel'){const region=Number(a.region);if(!Number.isInteger(region)||region<0||region>3)return s;if(!canTakeCaravan(s,region)){note(s,'The route is sealed. Recover both relics from each land you must cross.');return s;}s.region=region;const p=TOWNS.find(t=>t.region===region);s.x=p.x-1;s.y=p.y;s.mode='world';s.location=null;note(s,'You cross into a different sky. The road remembers no titles.');if(region===1&&s.relics.length>=2)advance(s,5);if(region===2&&s.relics.length>=4)advance(s,9);if(region===3&&s.relics.length>=6)advance(s,13);if(region===0&&s.relics.length===8)advance(s,17);}
  if(a.type==='ending'){if(s.relics.length<8||town.id!=='bellwether'){note(s,'The final audience awaits at Bellwether Court with all eight relics.');return s;}if(!Object.hasOwn(ENDINGS,a.choice))return s;s.ending=a.choice;s.flags.legacy=a.choice;s.mode='ending';advance(s,19);if(a.choice==='alliance'){s.reputation+=10;s.wanted=[0,0,0,0];}if(a.choice==='rebel'){s.flags['garrison:0']=true;s.wanted[0]=0;}if(a.choice==='usurper'){s.flags['garrison:0']=true;s.reputation-=10;}note(s,ENDINGS[a.choice]);}
 }
 return s;
}
function claimRelic(s){const d=DUNGEONS[s.dungeon.index];if(s.relics.includes(d.id))return;s.relics.push(d.id);s.pendingLoot??=[];s.pendingLoot.push(d.id);s.gold+=100;s.hp=s.maxHp;note(s,`You recover ${d.relic}.`);advance(s,[0,1,3,6,7,10,12,14,16][s.relics.length]);s.mode='world';s.dungeon=null;s.location=null;}
export function availableActions(s){if(s.mode==='battle')return ['attack','guard','heal','flee'];if(s.mode==='town')return ['talk','rest','buy','gamble','steal','pardon','quest','travel','leave'];if(s.mode==='dungeon')return ['forward','back','strafe','turn','descend','leave','heal'];return ['move','enter','heal'];}
export function saveGame(s){return JSON.stringify({...sageSave(s),savedAt:Date.now()});}
function migrateWildernessTerrain(s){
 if(s.wildernessTerrainVersion===3)return;
 if(s.wildernessTerrainVersion!==undefined&&![1,2].includes(s.wildernessTerrainVersion))throw Error('Invalid wilderness terrain version.');
 if(((s.mode==='world'||s.mode==='battle'&&s.returnMode==='world')&&!s.dungeon||s.dungeon?.site===ROADSIDE_CRYPT)&&!areaFor(s)?.id.startsWith('planet-')&&!dragonFlying(s)){
  const area=areaFor(s),tileAt=(x,y)=>area?areaTile(s,x,y):worldTile(s.region,x,y);
  const accessible=(x,y)=>{const t=tileAt(x,y);return t!=='mountain'&&(t!=='water'||waterAccess(s,x,y));};
  const {width,height}=worldSize(s);
  const hasExit=(x,y)=>DIRS.some(([dx,dy])=>accessible(x+dx,y+dy));
  let reachable=null;
  if(!waterAccess(s)){
   const anchor=area?areaSites(s).find(p=>p.kind==='returnGate'):{x:64,y:48};
   if(anchor){
    reachable=new Set();const queue=[anchor];
    for(let i=0;i<queue.length;i++){
     const {x,y}=queue[i],key=x+','+y;
     if(x<1||y<1||x>=width-1||y>=height-1||reachable.has(key)||!accessible(x,y))continue;
     reachable.add(key);for(const [dx,dy]of DIRS)queue.push({x:x+dx,y:y+dy});
    }
   }
  }
  const safe=(x,y)=>accessible(x,y)&&hasExit(x,y)&&(!reachable||reachable.has(x+','+y));
  if(!safe(s.x,s.y)){
   let nearest=null,distance=Infinity;
   for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
    const d=Math.abs(s.x-x)+Math.abs(s.y-y);
    if(d<distance&&tileAt(x,y)!=='water'&&safe(x,y)){nearest={x,y};distance=d;}
   }
   if(nearest){Object.assign(s,nearest);note(s,'The changing wilderness leaves you safely on nearby dry ground.');}
  }
 }
 s.wildernessTerrainVersion=3;
}
export function loadGame(json){
 let s=JSON.parse(json);if(!s||s.version!==1||typeof s.name!=='string'||s.name.length>24)throw Error('This is not a valid Bar the Gates save.');
 prepareEvilRoute(s);
 prepareMountState(s);
 if(!validSageState(s))throw Error('Invalid Sage challenge.');s=sageSave(s);
 migrateRoyalCampaign(s);
 if(!s.torchSupplyVersion&&Array.isArray(s.bag)){s.bag.push(...Array(20).fill('torch'));s.torchSupplyVersion=1;}
 if(s.flags?.fineAdmissionTown!==undefined&&!TOWNS.some(t=>t.id===s.flags.fineAdmissionTown))throw Error('Invalid fine admission.');
 if(s.flags?.dragonCaptured||s.flags?.drakeDefeated)s.flags.dragonTheftOccurred=true;
 if(s.flags?.dragonTheftOccurred!==undefined&&typeof s.flags.dragonTheftOccurred!=='boolean')throw Error('Invalid dragon theft history.');
 if(!validMountState(s))throw Error('Invalid mount or stable state.');
 if(s.flags?.royalEntranceSeen!==undefined&&typeof s.flags.royalEntranceSeen!=='boolean')throw Error('Invalid royal entrance progress.');
 migrateRangedGear(s);prepareWands(s);validateSpellState(s);s.gender??='him';if(!CHARACTER_FACES.some(f=>f.id===s.gender))throw Error('Invalid character gender / face.');
 if(s.alignment!==undefined&&(!Number.isInteger(s.alignment)||Math.abs(s.alignment)>100))throw Error('Invalid moral alignment.');
 if(s.alignmentPoints!==undefined&&(!Number.isInteger(s.alignmentPoints)||s.alignmentPoints<0||s.alignmentPoints>1000))throw Error('Invalid alignment points.');
 if(s.look!==undefined&&!characterLook(s.look))throw Error('Invalid full-body look.');
 if(s.cameo!==undefined&&!characterCameo(s.cameo))throw Error('Invalid character cameo.');
 validateCities(s);
 validateChampionState(s);
 if(s.wildernessHealProgress!==undefined&&(!Number.isFinite(s.wildernessHealProgress)||s.wildernessHealProgress<0||s.wildernessHealProgress>=1))throw Error('Invalid wilderness recovery progress.');
 if(s.worldTimeMs!==undefined&&(!Number.isSafeInteger(s.worldTimeMs)||s.worldTimeMs<0||s.worldTimeMs>1e15))throw Error('Invalid world clock.');if(s.buffExpiry!==undefined&&(!s.buffExpiry||Array.isArray(s.buffExpiry)||typeof s.buffExpiry!=='object'||Object.entries(s.buffExpiry).some(([key,value])=>!['strength','invisibility','meal','pigFace','tiny','helium','waterBreathing','hairy','seeHidden','fireResist'].includes(key)||!Number.isSafeInteger(value)||value<0||value>1e15)))throw Error('Invalid timed effects.');
 s.meals??=Math.min(999,Math.max(0,Math.floor(s.food||0)));delete s.food;
 if(s.exploration){const e=s.exploration;if(e.area!==null&&areaFor(s)?.region!==s.region)throw Error('Invalid exploration area.');if(!Array.isArray(e.artifacts)||e.artifacts.length>12||new Set(e.artifacts).size!==e.artifacts.length||e.artifacts.some(id=>!AREAS.some(a=>a.kind==='wild'&&a.id===id)))throw Error('Invalid artifacts.');if(e.home&&(!Number.isInteger(e.home.region)||e.home.region<0||e.home.region>3||!Number.isInteger(e.home.x)||e.home.x<1||e.home.x>WORLD_WIDTH-2||!Number.isInteger(e.home.y)||e.home.y<1||e.home.y>WORLD_HEIGHT-2))throw Error('Invalid home route.');}
 if(s.dungeon?.secretRoom){const d=s.dungeon,expected=secretAlcove({...d,secretRoom:undefined},dungeonMap({...d,secretRoom:undefined}));if(!expected||expected.x!==d.secretRoom.x||expected.y!==d.secretRoom.y)throw Error('Invalid secret room.');}
 if(s.dungeon?.secretRoom2){const d=s.dungeon,base={...d,secretRoom:undefined,secretRoom2:undefined},expected=secretAlcoves(base,dungeonMap(base))[1];if(!expected||expected.x!==d.secretRoom2.x||expected.y!==d.secretRoom2.y)throw Error('Invalid second secret room.');}
 if(s.dungeon?.expedition&&!AREAS.some(a=>Array.from({length:a.kind==='planet'?3:2},(_,i)=>a.id+'-cave-'+i).includes(s.dungeon.expedition)&&a.id===s.exploration?.area))throw Error('Invalid expedition.');
 const bounds={region:[0,3],x:[0,WORLD_WIDTH-1],y:[0,WORLD_HEIGHT-1],hp:[0,100000],maxHp:[1,100000],gold:[0,10000000],meals:[0,999],level:[1,1000],xp:[0,1000000],weapon:[1,1000],armor:[1,1000],potions:[0,100000],chapter:[0,19],rng:[0,4294967295],turns:[0,100000000]};
 for(const [k,[min,max]] of Object.entries(bounds))if(typeof s[k]!=='number'||!Number.isFinite(s[k])||s[k]<min||s[k]>max||!Number.isInteger(s[k]))throw Error('Invalid save field: '+k);
 if(!validWeaponCoating(s))throw Error('Invalid weapon poison.');
 validateAttributeState(s);prepareAttributes(s);
 if(s.hp>s.maxHp||!['world','town','dungeon','battle','ending'].includes(s.mode))throw Error('Invalid character state.');
 if(!Array.isArray(s.log)||s.log.length>60||s.log.some(x=>typeof x!=='string'||x.length>10000))throw Error('Invalid journal.');
 for(const [key,allowed] of [['relics',DUNGEONS.map(d=>d.id)],['quests',SIDE_QUESTS.map(q=>q.id)]])if(!Array.isArray(s[key])||s[key].length>allowed.length||new Set(s[key]).size!==s[key].length||s[key].some(x=>!allowed.includes(x)))throw Error('Invalid campaign progress.');
 if(!Array.isArray(s.wanted)||s.wanted.length!==4||s.wanted.some(n=>!Number.isInteger(n)||n<0||n>10000)||!Number.isFinite(s.reputation)||!s.flags||typeof s.flags!=='object'||!Number.isInteger(s.flags.victories)||s.flags.victories<0)throw Error('Invalid reputation data.');
 for(const [key,value]of Object.entries(s.flags))if((key.startsWith('merchantStock:')||key.startsWith('merchantHealing:'))&&(!Number.isInteger(value)||value<0||value>3))throw Error('Invalid merchant stock.');
 for(const key of ['guardedSleep','kerrbearFed','kerrbearHostile','kerrbearDefeated','kerrbearSummoned'])if(s.flags[key]!==undefined&&typeof s.flags[key]!=='boolean')throw Error('Invalid camping or Kerrbear progress.');
 if(s.flags.kerrbearCalls!==undefined&&(!Number.isInteger(s.flags.kerrbearCalls)||s.flags.kerrbearCalls<0||s.flags.kerrbearCalls>2))throw Error('Invalid Kerrbear call count.');
 if(s.flags.secretChecks!==undefined&&(!Array.isArray(s.flags.secretChecks)||s.flags.secretChecks.length>2000||new Set(s.flags.secretChecks).size!==s.flags.secretChecks.length||s.flags.secretChecks.some(key=>typeof key!=='string'||!secretDungeonForKey(key))))throw Error('Invalid secret detection history.');
 if(s.flags.andros!==undefined&&(!Number.isInteger(s.flags.andros)||s.flags.andros<0||s.flags.andros>BATTLE_BEAR_HP))throw Error('Invalid Andros health.');
 if(!validKoboldSnare(s))throw Error('Invalid kobold snare state.');
 if(!validSilverAcorn(s))throw Error('Invalid silver acorn state.');
 if(!validateEvilRoute(s))throw Error('Invalid evil route state.');
 if(!validRedGlobe(s))throw Error('Invalid red globe curse.');
 if(!validShrineState(s))throw Error('Invalid shrine state.');
 if(!validBridgeTrollState(s))throw Error('Invalid bridge troll.');
 if(!validMinorResidents(s))throw Error('Invalid dungeon residents.');
 if(!validCaveStories(s.flags.caveStories))throw Error('Invalid cave stories.');
 if(!validCaveStoryBattle(s))throw Error('Invalid cave story battle.');
 if(!validTwinklestarTower(s))throw Error('Invalid Twinklestar Tower state.');
 if(!validPelagiosTower(s))throw Error('Invalid Tower of Pelagios state.');
 if(!validPercivalCastle(s))throw Error('Invalid Percival castle state.');
 if(!validDiscoveryState(s))throw Error('Invalid wilderness discovery state.');
 if(s.mode==='town'&&!TOWNS.some(t=>t.id===s.location&&t.region===s.region))throw Error('Unknown settlement.');
 validateWildernessEvents(s);
 if(!validCastleState(s))throw Error('Invalid castle state.');
 if(!validArenaState(s,itemById))throw Error('Invalid arena state.');
 if(!validRoyalCampaignState(s))throw Error('Invalid royal campaign state.');
 if(!validRolandState(s))throw Error('Invalid Sir Roland quest.');if(!validRoyalDungeonState(s))throw Error('Invalid royal dungeon.');
 if(s.dungeon!==null){const d=s.dungeon;if(!d||!Number.isInteger(d.index)||!DUNGEONS[d.index]||DUNGEONS[d.index].region!==s.region||!Number.isInteger(d.floor)||d.floor<0||d.floor>(dungeonFloors(d)-1)||!Number.isInteger(d.x)||!Number.isInteger(d.y)||!Number.isInteger(d.dir)||d.dir<0||d.dir>3||dungeonMap(d)[d.y]?.[d.x]===undefined||dungeonMap(d)[d.y][d.x]===1)throw Error('Invalid dungeon position.');}
 if(s.mode==='dungeon'&&!s.dungeon)throw Error('Missing dungeon.');
 if(s.mode==='battle'){if(!s.enemy||!['world','town','dungeon'].includes(s.returnMode)||s.returnMode==='dungeon'&&!s.dungeon||s.enemy.boss&&(s.returnMode!=='dungeon'||!s.dungeon)||s.returnMode==='town'&&!TOWNS.some(t=>t.id===s.location&&t.region===s.region))throw Error('Invalid encounter.');for(const k of ['hp','maxHp','attack','gold'])if(!Number.isFinite(s.enemy[k])||s.enemy[k]<0||s.enemy[k]>100000)throw Error('Invalid enemy.');if(typeof s.enemy.name!=='string'||s.enemy.name.length>100)throw Error('Invalid enemy name.');}
 if(s.mode==='town'||s.returnMode==='town'){s.townPosition??={x:6,y:11};const p=s.townPosition;if(!p||!Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<1||(p.x>11&&!townExitAt(p.x,p.y,s))||p.y<1||p.y>12)throw Error('Invalid town position.');if(!townWalkable(p.x,p.y,s))s.townPosition={x:6,y:11};}
 if(!validHalChallenge(s))throw Error('Invalid Hal challenge save.');
 if(!validCasino(s.casino,s))throw Error('Invalid casino save.');
 if(s.enemy){for(const key of ['level','armor','xp'])if(s.enemy[key]!==undefined&&(!Number.isInteger(s.enemy[key])||s.enemy[key]<0||s.enemy[key]>100000))throw Error('Invalid enemy '+key);}
 s.bag??=['road-sword'];if(s.equipped===undefined)s.equipped='road-sword';s.pendingLoot??=[];
 if(s.equipmentVersion===undefined){if(Array.isArray(s.bag)&&!s.bag.includes('travel-armor'))s.bag.push('travel-armor');s.equippedArmor='travel-armor';s.equipmentVersion=1;}
 if(s.dungeon?.ladderLayout!==undefined&&s.dungeon.ladderLayout!==1)throw Error('Invalid ladder layout.');
 // Older coastal layouts can move a minor site's surface door, never its saved interior.
 if(s.wildernessTerrainVersion!==3&&s.dungeon?.site==='minor-site'){
  const doors=minorSiteList(s).filter(p=>p.id===s.dungeon.minorId);
  const door=doors.sort((a,b)=>(Math.abs(a.x-s.x)+Math.abs(a.y-s.y))-(Math.abs(b.x-s.x)+Math.abs(b.y-s.y)))[0];
  if(door){s.x=door.x;s.y=door.y;if(door.other)s.dungeon.tunnelExit={...door.other};}
 }
 if(s.dungeon?.site&&!(validDruidDungeon(s)||s.dungeon.site===ROLAND_CAVE||s.dungeon.site===ROYAL_DUNGEON_ID||s.dungeon.site===PERCIVAL_CASTLE_ID||s.dungeon.site===TWINKLESTAR_TOWER_ID||s.dungeon.site===PELAGIOS_TOWER_ID||(isHauntedShipyardDungeon(s.dungeon)&&s.exploration?.area===HAUNTED_SHIPYARD_AREA&&s.dungeon.index===4)||(s.dungeon.site==='minor-site'&&validMinorDungeon(s))||(s.dungeon.site===ROADSIDE_CRYPT&&s.dungeon.floor===0&&Number.isSafeInteger(s.dungeon.cryptId)&&s.dungeon.cryptId>0&&!s.exploration?.area?.startsWith('planet-')&&!s.dungeon.royal&&!s.dungeon.ship&&!s.dungeon.expedition)||(s.dungeon.site===BOTTOMLESS_PIT.id&&s.dungeon.index===BOTTOMLESS_PIT.index&&s.exploration?.area===BOTTOMLESS_PIT.area&&!s.dungeon.expedition&&!s.dungeon.royal&&!s.dungeon.ship)||(s.dungeon.site===PUTRID_PALACE.id&&s.dungeon.index===PUTRID_PALACE.index&&!s.exploration?.area&&!s.dungeon.expedition&&!s.dungeon.royal&&!s.dungeon.ship)||(s.dungeon.site==='elf-village'&&s.dungeon.floor>=0&&s.dungeon.floor<=3&&s.dungeon.index===0)||(s.dungeon.site==='firedrak'&&s.dungeon.floor>=0&&s.dungeon.floor<=9&&s.dungeon.index===2)) )throw Error('Invalid forest site.');
 const retiredPebbleGuard='minorCleared:'+PEBBLE_RUN_ID;
 if(s.flags[retiredPebbleGuard]===true)delete s.flags[retiredPebbleGuard];
 if(s.mode==='battle'&&s.returnMode==='dungeon'&&isPebbleRun(s.dungeon)&&s.enemy?.minorGuardian===PEBBLE_RUN_ID){
  s.mode='dungeon';s.enemy=null;
 }
 if(s.dungeon?.minorId!==undefined&&s.dungeon.site!=='minor-site')throw Error('Invalid minor site.');
 if(s.flags.minorDiscovered!==undefined&&(!Array.isArray(s.flags.minorDiscovered)||s.flags.minorDiscovered.length>500||new Set(s.flags.minorDiscovered).size!==s.flags.minorDiscovered.length||s.flags.minorDiscovered.some(id=>!minorSiteDefinition(id))))throw Error('Invalid wilderness discoveries.');
 for(const [key,value] of Object.entries(s.flags))if(key.startsWith('minorCleared:')&&(!minorSiteDefinition(key.slice(13))?.guarded||value!==true))throw Error('Invalid minor guardian progress.');
 if(s.dungeon?.site==='minor-site'&&!(s.mode==='dungeon'||s.mode==='battle'&&s.returnMode==='dungeon'))throw Error('Invalid minor dungeon mode.');
 if(s.enemy?.minorGuardian&&(!validMinorDungeon(s)||!minorGuardian(s)||s.mode!=='battle'||s.returnMode!=='dungeon'||s.enemy.minorGuardian!==s.dungeon.minorId))throw Error('Invalid minor guardian.');
 if(s.flags.fountainDay!==undefined&&(!Number.isInteger(s.flags.fountainDay)||s.flags.fountainDay<0))throw Error('Invalid fountain day.');
 if(s.dungeon?.royal&&!['cell','sewer'].includes(s.dungeon.royal))throw Error('Invalid royal dungeon.');
 for(const [key,value] of Object.entries(s.flags))if(key.startsWith('secretRoom2:')){const dungeon=secretDungeonForKey(key.slice('secretRoom2:'.length)),expected=dungeon?secretAlcoves(dungeon,dungeonMap(dungeon))[1]:null;if(!expected||!value||expected.x!==value.x||expected.y!==value.y)throw Error('Invalid discovered second secret room.');}
 for(const [key,value] of Object.entries(s.flags)){if(key.startsWith('secretRoom:')){const dungeon=secretDungeonForKey(key.slice('secretRoom:'.length));const expected=dungeon?secretAlcove(dungeon,dungeonMap(dungeon)):null;if(!expected||!value||expected.x!==value.x||expected.y!==value.y)throw Error('Invalid discovered secret room.');}if(key.startsWith('gossip:')&&(!TOWNS.some(t=>t.id===key.slice(7))||!Number.isSafeInteger(value)||value<0))throw Error('Invalid gossip progress.');if(key.startsWith('palaceBan:')&&(!TOWNS.some(t=>t.id===key.slice(10)&&t.id!=='bellwether')||typeof value!=='boolean'))throw Error('Invalid palace ban.');}
 for(const [key,value] of Object.entries(s.flags))if(key.startsWith('palaceWins:')&&(!TOWNS.some(t=>t.id===key.slice(11)&&t.id!=='bellwether')||!Number.isInteger(value)||value<0||value>5))throw Error('Invalid palace guard progress.');
 for(const town of TOWNS.filter(t=>t.id!=='bellwether')){
  if((s.flags['palaceWins:'+town.id]||0)<5&&!s.flags['townGarrison:'+town.id])continue;
  s.flags['townGarrison:'+town.id]=true;
  if(!s.cities[town.id]){const location=s.location;s.location=town.id;claimCity(s,note);s.location=location;}
 }
 if(s.flags.royalGuardWins!==undefined&&(!Number.isInteger(s.flags.royalGuardWins)||s.flags.royalGuardWins<0||s.flags.royalGuardWins>10000))throw Error('Invalid royal guard progress.');
 // Relic crossings wrote both flags. A lone eastern gate unlock records three guard wins.
 if(s.flags.guardVictories===undefined){
  let known=Math.max(s.flags.royalGuardWins||0,s.flags['garrison:0']||s.flags['townGarrison:bellwether']?20:0);
  for(const town of TOWNS.filter(t=>t.id!=='bellwether'))known+=Math.max(s.flags['palaceWins:'+town.id]||0,s.flags['townGarrison:'+town.id]?5:0);
  known+=Object.values(s.cities).reduce((n,c)=>n+c.guards,0);
  for(const region of [0,1,2,3])if(s.flags['gateAccess:east-gate-'+region]===true&&!s.flags['returnAccess:'+region])known+=3;
  if(Number.isInteger(s.flags.gateAttemptWins)&&s.flags.gateAttemptWins>0)known+=s.flags.gateAttemptWins;
  s.flags.guardVictories=known;
 }
 if(!Number.isSafeInteger(s.flags.guardVictories)||s.flags.guardVictories<0)throw Error('Invalid guard victory count.');
 if(!isRoyalCampaign(s)&&s.flags.royalQuest&&!['opening','banished','imprisoned','sewers','escaped','wang','trial','audience','resolved'].includes(s.flags.royalQuest))throw Error('Invalid royal quest.');
 for(const key of ['galenFreed','wangDefeated','wangTrialComplete','balrogDefeated','balrogTrialComplete'])if(s.flags[key]!==undefined&&typeof s.flags[key]!=='boolean')throw Error('Invalid royal trial progress.');
 if(s.flags.galenRingCharges!==undefined&&(!Number.isInteger(s.flags.galenRingCharges)||s.flags.galenRingCharges<0||s.flags.galenRingCharges>3))throw Error('Invalid Galen ring charges.');
 if(s.flags.hornHelpCharges!==undefined&&(!Number.isInteger(s.flags.hornHelpCharges)||s.flags.hornHelpCharges<0||s.flags.hornHelpCharges>3))throw Error('Invalid Horn of Help charges.');
 if(!validDruidProgress(s))throw Error('Invalid druid grove progress.');
 if(!validBeansState(s))throw Error('Invalid beans duration.');
 if(!validDungeonCombatState(s))throw Error('Invalid dungeon combat distance.');
 if(!validWizardState(s))throw Error('Invalid wizard apprenticeship.');
 if(s.flags.leprosySince!==undefined&&(!Number.isSafeInteger(s.flags.leprosySince)||s.flags.leprosySince<0||s.flags.leprosySince>worldTimeMs(s)))throw Error('Invalid leprosy onset.');
 if(s.flags.leprosy!==undefined&&typeof s.flags.leprosy!=='boolean')throw Error('Invalid leprosy status.');
 if(!validPaladinState(s))throw Error('Invalid paladin oath.');
 if(s.enemy?.heroGhost!==undefined&&typeof s.enemy.heroGhost!=='boolean')throw Error('Invalid Horn of Help ghost.');
 if(s.enemy?.speciesId===WANG_ID&&(!Number.isInteger(s.enemy.slugs)||s.enemy.slugs<0||s.enemy.slugs>100_000))throw Error('Invalid slug swarm.');
 if(s.flags.royalQuest==='opening'&&(!Number.isInteger(s.flags.royalIntroLine)||s.flags.royalIntroLine<0||s.flags.royalIntroLine>=ROYAL_INTRO.length))throw Error('Invalid introduction.');
 if(s.equipmentVersion!==1||!(s.equippedArmor===null||itemById(s.equippedArmor,s)?.kind==='armor'&&s.bag?.includes(s.equippedArmor)))throw Error('Invalid armor equipment.');
 if(!Array.isArray(s.bag)||s.bag.some(id=>!itemById(id,s)||itemById(id,s).kind==='relic')||s.equipped!==null&&(!Object.hasOwn(WEAPONS,s.equipped)||!s.bag.includes(s.equipped))||!Array.isArray(s.pendingLoot)||s.pendingLoot.some(id=>!itemById(id)||!s.bag.includes(id)&&!s.relics.includes(id)))throw Error('Invalid equipment.');
 s.treasureSeed??=187441;s.openedChests??=[];s.buffs??={};s.equippedBelt??=null;s.equippedRing2??=null;s.equippedHands??=null;s.equippedHead??=null;s.equippedBoots??=null;s.equippedShield??=null;s.equippedRing??=null;s.equippedNecklace??=null;
 if(!Number.isInteger(s.treasureSeed)||s.treasureSeed<0||s.treasureSeed>4294967295||!Array.isArray(s.openedChests)||s.openedChests.length>10000||new Set(s.openedChests).size!==s.openedChests.length||s.openedChests.some(id=>typeof id!=='string'||!validMinorChestId(id)&&!validDruidChestId(id)&&id!==DRAGONSTONE_CHEST_ID&&!/^(?:crypt:[1-9][0-9]*:0|ship:0:[01]|4:19:boat|sewer:0:key|(?:[0-7]:(?:[0-9]|[1-9][0-9])|(?:cell|sewer):0|elf-village:[0-3]|percivals-lament:[0-2]|twinklestar-tower:[0-8]|city-of-pelagios:(?:[0-9]|1[01])|firedrak:[0-9]|bottomless-pit:(?:[0-9]|[1-9][0-9])|putrid-palace:(?:[0-9]|1[0-4])|(?:wild-(?:[0-9]|1[01])-cave-[01]|planet-[0-2]-cave-[0-2]):[0-2]):(?:[0-5]|secret|boss))$/.test(id)))throw Error('Invalid chest progress.');
 for(const kind of ['ring','ring2','necklace','shield','boots','head','hands','belt']){const id=s[gearKey(kind)];if(id!==null&&(itemById(id)?.kind!==(kind==='ring2'?'ring':kind)||!s.bag.includes(id)))throw Error('Invalid jewelry.');}
 if(s.equippedRing&&s.equippedRing===s.equippedRing2&&s.bag.filter(id=>id===s.equippedRing).length<2)throw Error('Two equipped rings require two owned copies.');
 if(s.flags.cemeteryTorches!==undefined&&(!Array.isArray(s.flags.cemeteryTorches)||s.flags.cemeteryTorches.length>10000||s.flags.cemeteryTorches.some(id=>typeof id!=='string'||!/^(?:minor-(?:r[0-3]|w(?:[0-9]|1[01]))-\d+|dungeon-\d+):\d+:\d+:\d+$/.test(id))))throw Error('Invalid cemetery torches.');
 if(s.flags.arenaRetreatNotice!==undefined&&(!s.flags.arenaRetreatNotice||!Number.isInteger(s.flags.arenaRetreatNotice.paid)||s.flags.arenaRetreatNotice.paid<0||s.flags.arenaRetreatNotice.paid>5))throw Error('Invalid arena retreat notice.');
 if(s.flags.strengthMoves!==undefined&&(!Number.isInteger(s.flags.strengthMoves)||s.flags.strengthMoves<0||s.flags.strengthMoves>30))throw Error('Invalid strength potion duration.');
 if(!s.buffs||typeof s.buffs!=='object'||Array.isArray(s.buffs)||Object.entries(s.buffs).some(([k,v])=>!['strength','strengthPower','invisibility','meal','poison','waterBreathing','seeHidden','fireResist'].includes(k)||!Number.isInteger(v)||v<0||v>100))throw Error('Invalid potion effects.');
 if(s.enemy?.frozen!==undefined&&(!Number.isInteger(s.enemy.frozen)||s.enemy.frozen<0||s.enemy.frozen>3))throw Error('Invalid freeze effect.');
 if(s.flags.haghildaDefeated){grantSlimeBoots(s);grantHearthSeal(s);}if(s.mode==='battle'&&s.returnMode==='dungeon')faceEncounterPassage(s.dungeon);
 if(snoutState(s)&&!['cradle','reply','epilogue'].includes(s.flags.snoutStage))throw Error('Invalid Snout ending.');
 if(s.mode==='ending'&&!snoutState(s)&&!Object.hasOwn(ENDINGS,s.ending)&&!Object.hasOwn(ROYAL_ENDINGS,s.ending)&&!Object.hasOwn(ROYAL_CAMPAIGN_ENDINGS,s.ending))throw Error('Unknown ending.');if(!s.savedAt&&s.mode==='dungeon'&&s.dungeon.x===1&&s.dungeon.y===1&&!dungeonNavigation(s.dungeon).forward)s.dungeon.dir=openDungeonDirection(s.dungeon);migrateWorldSize(s);migrateWildernessTerrain(s);const size=worldSize(s);if(s.x>=size.width||s.y>=size.height)throw Error('Invalid world position.');prepareClock(s);prepareLeprosy(s);expireBuffs(s);expireAttributeEffects(s);syncAttributeHealth(s,itemById);if(s.mode==='battle'&&s.enemy?.firstContact&&evilCreatureDisposition(s,s.enemy,{provoked:s.enemy.provoked})==='neutral'){const enemy=s.enemy;if(enemy.bridgeTrollKey){s.flags.bridgeTrollPaid??=[];if(!s.flags.bridgeTrollPaid.includes(enemy.bridgeTrollKey))s.flags.bridgeTrollPaid.push(enemy.bridgeTrollKey);}s.mode=s.returnMode;s.enemy=null;note(s,evilRecognitionLine(enemy));}return s;
}

function crossBorder(s,gate){const forward=gate.target>s.region;if(forward&&!dragonFlying(s)&&!hasRegionRelics(s,s.region)){s.flags.borderTauntPending=true;s.flags.borderVoice=Math.floor(rand(s)*3);note(s,'Three royal guards bar the gate. Recover both relics from this land before crossing. They introduce your head to a barrel of cold water.');return;}if(forward&&hasRegionRelics(s,s.region)){s.flags['gateAccess:'+gate.id]=true;s.flags['returnAccess:'+s.region]=true;}s.region=gate.target;s.x=forward?5:119;s.y=48;s.mode='world';s.dungeon=null;s.location=null;s.turns++;delete s.flags.borderTauntPending;note(s,dragonFlying(s)?'Your dragon soars over the gate.':s.flags.royalHero?'The gate guards bow and let you pass.':'The gate opens. You cross into a new land.');if(s.region===1&&s.relics.length>=2)advance(s,5);if(s.region===2&&s.relics.length>=4)advance(s,9);if(s.region===3&&s.relics.length>=6)advance(s,13);}

function grantHearthSeal(s){if(s.relics.includes('tithe-vault'))return;s.relics.push('tithe-vault');s.pendingLoot??=[];s.pendingLoot.push('tithe-vault');note(s,'Haghilda drops the Hearth Seal, one of the two relics needed at the border. Seek the Witness Bell on level 10 of the Widow’s Bell.');advance(s,3);}

function startGateGuard(s,gateId){encounter(s,false,true,true);s.enemy.gateGuard=gateId;s.enemy.name='Border Guard '+((s.flags.gateAttemptWins||0)+1)+' of 3';}

