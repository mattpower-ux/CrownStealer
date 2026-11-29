import test from 'node:test';
import assert from 'node:assert/strict';
import {evilCreatureDisposition,evilRecognitionLine} from '../public/game/evil-disposition.js';
import {createGame,act,loadGame,saveGame} from '../public/game/engine.js';
import {SIDE_QUESTS} from '../public/game/content.js';
import {oddJobsView} from '../public/game/odd-jobs-view.js';
import {startBridgeTroll,bridgeTrollAction} from '../public/game/bridge-trolls.js';
import {minorResidents,startMinorResident} from '../public/game/minor-residents.js';

const evil={flags:{redGlobeCurse:true},evilRoute:{version:1,phase:'empowered'}};
test('evil creatures stand down while animals and aliens remain hostile',()=>{
 for(const enemy of [{species:'goblin'},{species:'orc'},{species:'troll'},{undead:true}])assert.equal(evilCreatureDisposition(evil,enemy,{}),'neutral');
 for(const enemy of [{animal:true},{alien:true}])assert.equal(evilCreatureDisposition(evil,enemy,{}),'hostile');
});
test('direct attacks provoke enemies while scripted evil encounters remain peaceful',()=>{
 const goblin={species:'goblin'};
 assert.equal(evilCreatureDisposition(evil,goblin,{provoked:true}),'hostile');
 assert.equal(evilCreatureDisposition(evil,goblin,{storyHostile:true}),'neutral');
 assert.equal(evilCreatureDisposition({},goblin,{}),'hostile');
});
test('maximum evil alignment alone makes trolls, goblins, orcs and undead nonaggressive',()=>{
 const s=createGame();s.alignmentPoints=0;s.alignment=-100;s.flags.evilAlignmentLocked=true;
 for(const enemy of [{speciesId:'bridge-troll'},{speciesId:'cave-goblin'},{speciesId:'orc-raider'},{undead:true,name:'Skeleton'},{speciesId:'rock-troll',boss:true},{speciesId:'lesser-demon'},{speciesId:'sooty-imp'},{speciesId:'pit-devil'}])assert.equal(evilCreatureDisposition(s,enemy,{storyHostile:true}),'neutral');
 for(const enemy of [{animal:true,name:'Wolf'},{name:'Human Guard',guard:true},{name:'Dwarf Miner'},{name:'Elf Ranger'},{alien:true,name:'Alien'}])assert.equal(evilCreatureDisposition(s,enemy),'hostile');
});
test('grave ghouls in cemetery rooms do not attack a fully evil traveler',()=>{
 const s=createGame();s.mode='dungeon';s.returnMode='dungeon';s.dungeon={site:'minor-site',minorId:'minor-r0-2',floor:0,x:1,y:1,dir:0};s.alignmentPoints=0;s.alignment=-100;
 const ghoul=minorResidents(s).find(resident=>resident.name==='Grave Ghoul');
 assert.ok(ghoul);Object.assign(s.dungeon,{x:ghoul.x,y:ghoul.y});
 assert.equal(startMinorResident(s,'move',(state,line)=>state.log.push(line)),false);
 assert.equal(s.mode,'dungeon');
});
test('a bridge troll appears and gives a maximally evil traveler 50 gold',()=>{
 const s=createGame();s.alignmentPoints=0;s.alignment=-100;s.flags.evilAlignmentLocked=true;
 const gold=s.gold,notes=[];startBridgeTroll(s,'r0:80:14',(_s,line)=>notes.push(line));
 assert.equal(s.flags.bridgeTroll.tribute,true);assert.equal(s.gold,gold);
 assert.match(notes.at(-1),/bows/);
 const pending=act(s,{type:'bridgeTroll',choice:'acceptGift'});
 assert.equal(pending.mode,'world');assert.equal(pending.enemy,null);assert.equal(pending.gold,gold+50);
 assert.ok(pending.flags.bridgeTrollPaid.includes('r0:80:14'));
 assert.equal(loadGame(saveGame(pending)).gold,gold+50);
});
test('a troll still grovels once when a former toll payer becomes fully evil',()=>{
 const s=createGame();s.alignmentPoints=0;s.alignment=-100;s.flags.evilAlignmentLocked=true;
 s.flags.bridgeTrollPaid=['r0:80:14'];
 assert.equal(startBridgeTroll(s,'r0:80:14',()=>{}),true);
 assert.equal(s.flags.bridgeTroll.tribute,true);
 const gold=s.gold;
 bridgeTrollAction(s,{type:'bridgeTroll',choice:'acceptGift'},()=>{});
 assert.equal(s.gold,gold+50);
 assert.deepEqual(s.flags.bridgeTrollGifted,['r0:80:14']);
 assert.equal(startBridgeTroll(s,'r0:80:14',()=>{}),false);
 assert.deepEqual(loadGame(saveGame(s)).flags.bridgeTrollGifted,['r0:80:14']);
});
test('a saved bridge troll encounter yields on reload for a maximally evil player',()=>{
 let s=createGame();s.alignmentPoints=0;s.alignment=-100;s.flags.evilAlignmentLocked=true;
 s.mode='battle';s.returnMode='world';s.enemy={speciesId:'bridge-troll',name:'Bridge Troll',level:4,hp:90,maxHp:90,attack:12,armor:3,gold:500,xp:55,kind:'brute',weakness:'quick strikes',firstContact:true,bridgeTrollKey:'r0:80:14'};
 s=loadGame(saveGame(s));
 assert.equal(s.mode,'world');assert.equal(s.enemy,null);
 assert.ok(s.flags.bridgeTrollPaid.includes('r0:80:14'));
 assert.match(s.log.at(-1),/stands aside/);
});
test('a troll defends itself if the evil player explicitly starts a fight',()=>{
 const s=createGame();s.alignmentPoints=0;s.alignment=-100;s.flags.evilAlignmentLocked=true;
 s.flags.bridgeTroll={key:'r0:80:21',x:s.x,y:s.y,backX:s.x-1,backY:s.y,toll:500};
 bridgeTrollAction(s,{type:'bridgeTroll',choice:'fight'},()=>{});
 assert.equal(s.enemy.provoked,true);
 assert.equal(loadGame(saveGame(s)).mode,'battle');
});
test('an imp apologizes to its evil master instead of attacking',()=>{
 const imp={speciesId:'sooty-imp',name:'Sooty Imp'};
 assert.equal(evilRecognitionLine(imp),'"Oh, so sorry master. I didn\'t recognize you."');
});
test('unconquered towns refuse max-evil trade, lodging and odd jobs; conquered towns serve their ruler',()=>{
 const base=createGame();base.mode='town';base.location='mothbridge';base.gold=1000;base.alignmentPoints=0;base.alignment=-100;base.flags.evilAlignmentLocked=true;
 const job=SIDE_QUESTS.find(q=>q.town==='mothbridge'&&q.need==='gold');
 for(const action of [{type:'buy',item:'food'},{type:'buyItem',id:'torch'},{type:'sellItem',id:'road-sword'},{type:'rest'},{type:'quest',id:job.id}]){
  const s=structuredClone(base);s.townPosition={x:action.type==='rest'?3:9,y:5};
  const after=act(s,action);
  assert.equal(after.gold,s.gold,action.type);assert.equal(after.hp,s.hp,action.type);
  assert.match(after.log.at(-1),/refuses|shuts the door|No one will offer/,action.type);
 }
 assert.match(oddJobsView(base,null,()=>'',String),/No one will offer odd jobs/);
 const owned=structuredClone(base);owned.cities.mothbridge={claimed:0,paidThrough:0,tribute:'waiting',deadline:10,guards:0,destroyed:false,disputes:0,case:null};owned.townPosition={x:3,y:5};
 const rested=act(owned,{type:'rest'});assert.equal(rested.gold,992);assert.equal(rested.hp,rested.maxHp);
});
