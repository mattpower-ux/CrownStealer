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

const facing=[[0,-1],[1,0],[0,1],[-1,0]];
export function dwarvenHallSections(d,map){
 const [dx,dy]=facing[d.dir]||facing[0],sections=[];
 for(let depth=1;depth<=8;depth++){
  const x=d.x+dx*depth,y=d.y+dy*depth;
  if(map[y]?.[x]!==0)break;
  sections.push({x,y,depth,arch:(x+y)%2===0});
 }
 return sections;
}

export function drawDwarvenPaving(c,w,h,sections){
 c.save();c.strokeStyle='#927b58';c.lineCap='round';
 for(const {depth} of [...sections].reverse()){
  const far=depth+.55,near=depth-.45;
  const fy=h*.5+h*.36/far,ny=Math.min(h*1.12,h*.5+h*.36/near);
  const fw=w*.49/far,nw=w*.49/near;
  c.fillStyle=depth%2?'#6d625632':'#a1886236';
  c.beginPath();c.moveTo(w*.5-fw,fy);c.lineTo(w*.5+fw,fy);c.lineTo(w*.5+nw,ny);c.lineTo(w*.5-nw,ny);c.closePath();c.fill();
  c.lineWidth=Math.max(1,3/depth);c.beginPath();c.moveTo(w*.5-fw,fy);c.lineTo(w*.5+fw,fy);c.stroke();
  const seam=(depth%2?.22:-.22)*w/depth;
  c.beginPath();c.moveTo(w*.5+seam,fy);c.lineTo(w*.5+seam*1.5,ny);c.stroke();
 }
 c.restore();
}

export function drawDwarvenVault(c,w,h,sections){
 c.save();c.lineCap='round';
 for(const section of [...sections].reverse()){
  if(!section.arch)continue;
  const depth=section.depth,span=w*.47/depth,cx=w*.5;
  const spring=h*.5-h*.14/depth,apex=h*.5-h*.44/depth,foot=Math.min(h,h*.5+h*.34/depth);
  for(const side of [-1,1]){
   const x=cx+side*span;
   c.fillStyle='#302c27';c.fillRect(x-side*8/depth,spring,side*19/depth,foot-spring);
   c.fillStyle='#a68b62';c.fillRect(x-side*8/depth,spring,side*16/depth,foot-spring);
   c.fillStyle='#d0ae77';c.fillRect(x-side*4/depth,spring,side*2/depth,foot-spring);
   c.fillStyle='#b59767';c.fillRect(x-side*17/depth,spring-12/depth,side*34/depth,13/depth);
   c.fillStyle='#5b4934';c.fillRect(x-side*20/depth,spring-15/depth,side*40/depth,3/depth);
  }
  c.beginPath();c.moveTo(cx-span,spring);c.quadraticCurveTo(cx,2*apex-spring,cx+span,spring);
  c.strokeStyle='#3f3529';c.lineWidth=Math.max(3,23/depth);c.stroke();
  c.strokeStyle='#c6a56f';c.lineWidth=Math.max(2,12/depth);c.stroke();
  c.beginPath();c.moveTo(cx-span,spring-8/depth);c.quadraticCurveTo(cx,2*apex-spring-8/depth,cx+span,spring-8/depth);
  c.strokeStyle='#6d573b';c.lineWidth=Math.max(1,3/depth);c.stroke();
  for(const t of [-.7,-.35,0,.35,.7]){
   const x=cx+span*t,y=spring+(apex-spring)*(1-t*t)*.95;
   c.fillStyle='#604932';c.beginPath();c.arc(x,y,Math.max(1,3/depth),0,Math.PI*2);c.fill();
  }
 }
 c.restore();
}
