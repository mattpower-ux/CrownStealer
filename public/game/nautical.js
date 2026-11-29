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
