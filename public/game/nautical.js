export const NAUTICAL_ITEMS={
 'shrinkable-sailboat':{bottomOnly:true,notForSale:true,kind:'necklace',shape:'boat',name:"Bawb's Shrinkable Sailboat",rarity:'rare',value:700,description:'A deluxe sailboat for one, bought from Bawb for 700 gold. Use outdoors to unfold it and sail across lakes and open water. It shrinks back into your pack on land.'},
 'long-distance-eyeglass':{kind:'junk',shape:'eyeglass',name:'Long-Distance Eyeglass',rarity:'rare',value:90,description:'A brass mariner’s spyglass. Fine nautical salvage worth 45 gold to a merchant.'},
 'pirate-arm-hook':{kind:'weapon',family:'mace',shape:'hook',name:'Pirate’s Arm Hook',rarity:'common',value:120,damage:[8,14],toHit:1,description:'A curved steel hook with a leather cuff. Equipped as a melee weapon.'},
 'conservatory-cutlass':{kind:'weapon',family:'sword',shape:'cutlass',name:'Saltwater Cutlass',rarity:'epic',value:280,damage:[12,20],toHit:3,description:'A broad curved boarding blade recovered from a drowned captain.'},
 'drowned-admiral-cutlass':{bottomOnly:true,storyReward:true,notForSale:true,kind:'weapon',family:'sword',shape:'cutlass',name:"Davey Jones’s Drowned Admiral Cutlass",rarity:'legendary',value:2200,damage:[30,46],toHit:7,element:'frost',elementDamage:10,description:'The barnacled command blade of the Underwater Galleon. Adds 10 frost damage.'},
 'trident-despair':{kind:'weapon',family:'spear',shape:'trident',name:'Trident of Despair',rarity:'legendary',value:1400,damage:[20,32],toHit:5,element:'frost',elementDamage:6,freezeChance:.18,description:'Adds 6 frost damage. An 18% chance to freeze the victim’s next attack.'},
 'water-breathing-potion':{kind:'potion',shape:'potion',name:'Water Breathing Potion',rarity:'common',value:180,effect:'waterBreathing',duration:288,description:'Breathe beneath the water for one full game day. If it expires in open water, you return safely to shore.'},
 'boat-amulet':{bottomOnly:true,notForSale:true,kind:'necklace',shape:'boat',name:'Boat Amulet',rarity:'epic',value:850,description:'Use from your inventory outdoors to summon a full-size rowboat. Reusable; no charges. Cross lakes and coastal water, then disembark on land. Locked gates and map boundaries still apply.'}
 ,'horn-ship-summoning':{notForSale:true,kind:'special',shape:'horn',name:'Horn of Ship Summoning',rarity:'legendary',value:2400,description:'An intricately runed horn carved from narwhal ivory. Equip it as magic and blow it beside water to call a ship you own. Unlimited uses.'}
};
for(const [id,i]of Object.entries(NAUTICAL_ITEMS))Object.assign(i,{id,unique:true,nautical:true,tier:3,color:'#b8d9d1'});
export function nauticalLoot(rarity,roll){const pool=Object.values(NAUTICAL_ITEMS).filter(i=>!i.bottomOnly&&i.rarity===rarity);if(!pool.length)return 'conservatory-cutlass';return pool[Math.min(pool.length-1,Math.floor(roll*pool.length))].id;}
function saltwildCoast(x,y){
 const shore=20+Math.sin((y-9)*.48)*1.7;
 const island=((x-28)/1.4)**2+((y-16)/2)**2<=1;
 return y>10&&x>shore&&!island;
}
export const inlandWater=(region,x,y,area)=>{
 if(!area?.startsWith('planet-')){x/=4;y/=4;}
 if(area==='wild-6')return saltwildCoast(x,y);
 if(area)return area==='wild-7'&&((x-11)/3)**2+((y-14)/2)**2<=1;
 return region===2&&(((x-28)/6)**2+((y-5)/5)**2<=1||((x-21)/3)**2+((y-5)/2)**2<=1);
};
export const pumpLake=(region,x,y)=>{x/=4;y/=4;return region===2&&((x-24)/5)**2+((y-18)/3.5)**2<=1&&!(Math.abs(x-24)<=1&&Math.abs(y-18)<=1);};
export const waterAccess=(s,x=s.x,y=s.y)=>s.exploration?.area==='north-sea-exile'?!!s.flags?.rolandExile?.boat:pumpLake(s.region,x,y)&&!s.exploration?.area?!!s.flags?.rowboatReady:!!s.flags?.rowboatReady||!!s.flags?.sailboatReady||!!s.flags?.stoneShipReady||(s.buffExpiry?.waterBreathing||0)>(s.worldTimeMs||0);
export function seaweedInk(kind,u,v){if(kind%3===0)return null;for(let i=0;i<3;i++){const length=.4+((kind+i*3)%7)*.065;if(v>length)continue;const stem=.16+i*.31+Math.sin(v*12+i+kind)*.055;if(Math.abs(u-stem)<.018)return i%2?'#397d54':'#245c40';const leaf=Math.sin(v*35+i);if(Math.abs(u-stem-leaf*.045)<.023&&v%.12<.055)return '#568757';}return null;}
export function drawFishBones(c,w,h,d,map,dx,dy){for(let ahead=4;ahead>=1;ahead--){const x=d.x+dx*ahead,y=d.y+dy*ahead;if(map[y]?.[x]===undefined||map[y][x]===1)continue;let blocked=false;for(let k=1;k<ahead;k++)if(map[d.y+dy*k]?.[d.x+dx*k]===1)blocked=true;if(blocked||(x*7+y*11+d.floor)%3!==0)continue;const size=Math.min(w*.12,h*.15)/ahead,xx=w*.5+Math.sin(x*3+y)*w*.1/ahead,yy=h*.5+h*.36/(ahead+.5);c.save();c.translate(xx,yy);c.scale(size/60,size/150);c.rotate(.18);c.strokeStyle='#b8c7ad';c.lineWidth=4;c.beginPath();c.moveTo(-30,0);c.lineTo(23,0);for(let j=-22;j<20;j+=8){c.moveTo(j,0);c.lineTo(j-5,-15);c.moveTo(j,0);c.lineTo(j-5,15);}c.moveTo(-30,0);c.lineTo(-42,-16);c.lineTo(-42,16);c.lineTo(-30,0);c.stroke();c.fillStyle='#d0d4bd';c.beginPath();c.ellipse(29,0,12,15,0,0,7);c.fill();c.fillStyle='#142921';c.fillRect(30,-7,4,5);c.restore();}}
export const rowboatFootprint=size=>({
 width:size*1.92,height:size*1.26,
 hull:{cx:0,cy:8,rx:76,ry:38,tilt:-.14},
 benches:[[-34,-3,27,9],[-2,4,29,9],[31,11,24,9]],
 oars:[{from:[-38,9],to:[-102,55]},{from:[38,0],to:[108,-47]}],
 wake:[[-87,17,-118,29],[-84,30,-111,47],[-78,42,-98,60]]
});
export function drawRowboat(c,x,y,size){const boat=rowboatFootprint(size);c.save();c.translate(x,y);c.scale(size/100,size/100);for(const [x1,y1,x2,y2] of boat.wake){const g=c.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,'rgba(217,246,239,.55)');g.addColorStop(1,'rgba(217,246,239,0)');c.strokeStyle=g;c.lineWidth=5;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}c.save();c.rotate(boat.hull.tilt);c.fillStyle='#3b2415';c.beginPath();c.ellipse(0,8,80,42,0,0,7);c.fill();c.strokeStyle='#edca83';c.lineWidth=5;c.stroke();c.fillStyle='#9b6538';c.beginPath();c.ellipse(0,7,70,33,0,0,7);c.fill();c.strokeStyle='#4a2c1a';c.lineWidth=3;c.stroke();c.fillStyle='#d9a95d';for(const [bx,by,bw,bh] of boat.benches){c.fillRect(bx,by,bw,bh);c.strokeStyle='#59371e';c.strokeRect(bx,by,bw,bh);}c.restore();c.strokeStyle='#e8c681';c.lineWidth=6;c.lineCap='round';for(const oar of boat.oars){c.beginPath();c.moveTo(...oar.from);c.lineTo(...oar.to);c.stroke();const [ox,oy]=oar.to;c.fillStyle='#d6b46f';c.beginPath();c.ellipse(ox,oy,10,5,Math.atan2(oy-oar.from[1],ox-oar.from[0]),0,7);c.fill();}c.restore();}

export const stoneShipAtSea=(s,tile)=>s?.mode==='world'&&tile==='water'&&s.flags?.stoneShipReady===true&&s.flags?.activeBoat==='stone';

export const stoneShipFootprint=size=>({
 width:size*3,height:size*1.62,
 hull:{cx:0,cy:10,rx:142,ry:67},deck:{cx:-5,cy:1,rx:74,ry:36},
 frontRim:[[-112,23],[-54,48],[20,55],[89,37],[128,9]],
 wake:[[-128,32,-170,50],[-119,49,-158,73],[-102,61,-132,90]],
 prow:[[118,-18],[151,-7],[143,8],[119,14]],
});

export const hammerheadShipyardFootprint=size=>({
 width:size*1.35,height:size*1.22,
 quay:[[-64,34],[-56,-13],[48,-31],[63,27]],
 hammerHead:[[-15,-42],[18,-49],[40,-37],[35,-23],[14,-29],[-10,-24],[-30,-31]],
});

export function stoneShipOceanRoute(s,x,y,width,height,direction={dx:0,dy:1}){
 if(!s?.flags?.stoneShipReady||s.flags.activeBoat!=='stone'||s.exploration?.area!=='wild-11')return null;
 if(direction.dx!==0||direction.dy<=0||y<=height-2||x<1||x>width-2)return null;
 return {region:3,area:null,x:14,y:68};
}

const deepWaterVessel=s=>s?.flags?.sailboatReady||s?.flags?.stoneShipReady&&s.flags.activeBoat==='stone';
const wildernessIndex=area=>{const match=/^wild-(\d+)$/.exec(area||'');return match?Number(match[1]):null;};
const polarPartner=index=>index%3===0?index+1:index%3===1?index-1:index;

export function oceanGlobeRoute(s,x,y,width,height,direction={dx:0,dy:0}){
 const index=wildernessIndex(s?.exploration?.area);
 if(index===null||!deepWaterVessel(s))return null;
 const west=direction.dx<0&&x<1,east=direction.dx>0&&x>width-2,north=direction.dy<0&&y<1,south=direction.dy>0&&y>height-2;
 if(!west&&!east&&!north&&!south)return null;
 if(south&&index===11)return {region:3,area:null,x:14,y:68,passage:'polar'};
 if(west||east)return {region:Math.floor(index/3),area:'wild-'+index,x:west?width-2:1,y:Math.max(1,Math.min(height-2,y)),passage:'longitude'};
 const destination=polarPartner(index),mirroredX=width-1-Math.max(1,Math.min(width-2,x));
 return {region:Math.floor(destination/3),area:'wild-'+destination,x:mirroredX,y:north?height-2:1,passage:'polar'};
}

export function drawStoneShip(c,x,y,size,layer='back'){
 const ship=stoneShipFootprint(size);c.save();c.translate(x,y);c.scale(size/100,size/100);c.lineJoin='round';c.lineCap='round';
 if(layer==='back'){
  for(const [x1,y1,x2,y2] of ship.wake){const g=c.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,'#dff8f399');g.addColorStop(1,'#dff8f300');c.strokeStyle=g;c.lineWidth=7;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
  c.fillStyle='#131a1d88';c.beginPath();c.ellipse(0,34,146,48,-.08,0,Math.PI*2);c.fill();
  const hull=c.createLinearGradient(0,-55,0,70);hull.addColorStop(0,'#a9adb0');hull.addColorStop(.42,'#686e72');hull.addColorStop(1,'#30363a');
  c.fillStyle=hull;c.strokeStyle='#d5d0bd';c.lineWidth=5;c.beginPath();c.moveTo(-145,10);c.quadraticCurveTo(-104,-65,35,-61);c.quadraticCurveTo(119,-55,151,-6);c.quadraticCurveTo(104,67,-30,73);c.quadraticCurveTo(-119,69,-145,10);c.closePath();c.fill();c.stroke();
  c.fillStyle='#252c2f';c.strokeStyle='#aeb3b0';c.lineWidth=4;c.beginPath();c.ellipse(ship.deck.cx,ship.deck.cy,ship.deck.rx,ship.deck.ry,-.08,0,Math.PI*2);c.fill();c.stroke();
  c.strokeStyle='#777f82';c.lineWidth=5;for(const offset of [-104,-77,72,101]){c.beginPath();c.moveTo(offset,-35);c.lineTo(offset+8,48);c.stroke();}
  c.strokeStyle='#d9c77f';c.lineWidth=3;c.beginPath();c.moveTo(-118,10);c.lineTo(-92,-16);c.lineTo(-66,12);c.lineTo(-40,-15);c.stroke();
  c.fillStyle='#6f7476';c.strokeStyle='#d1c79f';c.lineWidth=3;c.beginPath();c.moveTo(...ship.prow[0]);for(const point of ship.prow.slice(1))c.lineTo(...point);c.closePath();c.fill();c.stroke();
 }else{
  c.strokeStyle='#d2c7a4';c.lineWidth=11;c.beginPath();c.moveTo(...ship.frontRim[0]);for(const point of ship.frontRim.slice(1))c.lineTo(...point);c.stroke();
  c.strokeStyle='#535b5e';c.lineWidth=6;c.stroke();
  c.fillStyle='#b7ae91';c.beginPath();c.arc(126,5,7,0,Math.PI*2);c.fill();
 }
 c.restore();
}

export function drawHammerheadShipyardIcon(c,x,y,size){
 const icon=hammerheadShipyardFootprint(size);c.save();c.translate(x,y);c.scale(size/100,size/100);c.lineJoin='round';
 c.fillStyle='#30383b';c.strokeStyle='#c1b99d';c.lineWidth=4;c.beginPath();c.moveTo(...icon.quay[0]);for(const point of icon.quay.slice(1))c.lineTo(...point);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#6f7778';c.lineWidth=3;for(let i=-38;i<=34;i+=18){c.beginPath();c.moveTo(i,-14);c.lineTo(i+5,27);c.stroke();}
 c.fillStyle='#777e80';c.strokeStyle='#e0d49f';c.lineWidth=4;c.beginPath();c.moveTo(...icon.hammerHead[0]);for(const point of icon.hammerHead.slice(1))c.lineTo(...point);c.closePath();c.fill();c.stroke();
 c.fillStyle='#8e9696';c.fillRect(-2,-30,10,57);c.strokeStyle='#363d40';c.strokeRect(-2,-30,10,57);
 c.fillStyle='#252b2d';c.beginPath();c.ellipse(14,28,43,16,-.06,0,Math.PI*2);c.fill();c.strokeStyle='#c1b99d';c.stroke();c.restore();
}
