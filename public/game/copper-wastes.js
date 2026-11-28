export const COPPER_WASTES='wild-3';
export const COPPER_WASTES_HISTORY='The goblin clans stole the Copper Wastes from the dwarves after a generation-long siege. The surviving dwarves sealed their forges and marched away, leaving deep copper and gold mines, vaulted roads, carved halls, and beautiful underground cities beneath the goblin camps.';

const species=[
 ['copper-goblin-scout','Copper Wastes Goblin Scout','swift',12],
 ['copper-goblin-miner','Goblin Miner','brute',13],
 ['copper-goblin-sapper','Goblin Tunnel Sapper','swift',14,'fire'],
 ['copper-goblin-shield','Goblin Dwarf-Shield Thief','armored',15],
 ['copper-goblin-rune','Goblin Rune Defacer','spectral',16],
 ['copper-goblin-cart','Goblin Minecart Raider','swift',16],
 ['copper-goblin-forge','Goblin Forge Robber','armored',17,'fire'],
 ['copper-goblin-city','Goblin Under-City Guard','armored',18],
 ['copper-goblin-boss','Goblin Mine Boss','brute',19],
 ['copper-goblin-king','Goblin King of the Stolen Halls','brute',20],
];
export const COPPER_GOBLINS=species.map(([id,name,kind,level,element])=>({id,name,kind,level,element,region:1,wild:true,goblin:true,weakness:kind==='armored'?'steady pressure':kind==='brute'?'guard then counter':'quick strikes'}));
export const COPPER_GOBLIN_LAIRS=['Goblin Copper Dig','Goblin-Occupied Dwarven Mine','Goblin Minecart Shaft','Goblin Forge Camp','Goblin Under-City Gate','Goblin Smelter Den','Goblin Gold-Seam Dig','Goblin Hall of Stolen Hammers'];
export const isCopperWastes=state=>state?.exploration?.area===COPPER_WASTES||state?.dungeon?.expedition?.startsWith(COPPER_WASTES+'-cave-')||state?.dungeon?.minorId?.startsWith('minor-w3-');

// Every mark is addressed by a map wall tile and face. Ray casting projects it
// with that wall, so carvings and furnishings stay put while the player turns.
export function dwarvenWallInk(tileX,tileY,face,u,v){
 const room=Math.abs(tileX*17+tileY*31+face*7)%7;
 const rib=Math.min(Math.abs(u-.05),Math.abs(u-.95));
 if(rib<.026)return rib<.009?'#c49b62':'#66553e';
 if(v<.13){const arc=.13+.055*(1-Math.pow(Math.abs(u-.5)*2,2));if(Math.abs(v-arc)<.018)return '#b99969';if(Math.abs(v-arc)<.034)return '#403628';}
 if(v>.83&&v<.89)return '#aa8c61';
 if(v>.88&&v<.91)return '#342e27';
 if((room===0||room===4)&&u>.25&&u<.75&&v>.28&&v<.78){
  const archTop=.41-.12*Math.sqrt(Math.max(0,1-Math.pow((u-.5)/.25,2)));
  if(v<archTop)return null;
  if(Math.abs(v-archTop)<.025||Math.abs(u-.25)<.018||Math.abs(u-.75)<.018)return '#af9060';
  if(v>.72&&v<.76)return '#8e7650';
  if(room===0){if(v>.61&&v<.69&&u>.31&&u<.69)return '#89724f';if(v>.52&&v<.6&&u>.36&&u<.64)return '#a79169';}
  else {if(v>.56&&v<.66&&u>.3&&u<.7)return '#8d5c3d';if(v>.45&&v<.56&&u>.39&&u<.61)return '#c5a666';}
  return '#171915';
 }
 if(room===2&&u>.28&&u<.72&&v>.25&&v<.67){
  if(Math.abs(u-.28)<.018||Math.abs(u-.72)<.018||Math.abs(v-.25)<.018)return '#ac8c58';
  if(v>.35&&v<.58&&u>.36&&u<.64){if(Math.abs(u+v-.92)<.025||Math.abs(u-v)<.025)return '#c2a168';return '#76563c';}
  return '#322e29';
 }
 if(room===3&&v>.35&&v<.64&&u>.34&&u<.66){
  if(Math.abs(u-.34)<.02||Math.abs(u-.66)<.02||Math.abs(v-.35)<.02)return '#b49767';
  if(v>.49&&v<.59)return '#806b4a';
  return '#292923';
 }
 if(room===5&&u>.33&&u<.67&&v>.16&&v<.54){
  if(v<.19)return '#a98c63';
  if(Math.abs(u-.5)<.018)return '#b19664';
  if(Math.abs(v-.38)<.015)return '#b19664';
  return '#6d3428';
 }
 if(v>.21&&v<.76&&(Math.abs(u-.15)<.011||Math.abs(u-.85)<.011))return '#746951';
 return null;
}
