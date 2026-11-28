// New inhabitants arrive in bands of relative dungeon depth; shallow species retire gradually.
export const CEMETERY_DUNGEONS=new Set([0,1,6]);
const names=[['lesser-demon','Lesser Demon','brute',0],['earth-elemental','Earth Elemental','armored',1],['fire-elemental','Fire Elemental','spectral',2],['frost-elemental','Frost Elemental','armored',3],['eye-tyrant','Beholder','spectral',4]];
const dead=[['skeleton-warrior','Skeleton Warrior','armored',5],['crypt-ghost','Crypt Ghost','spectral',6],['grave-ghoul','Grave Ghoul','brute',7],['barrow-wight','Barrow Wight','armored',8],['crypt-vampire','Crypt Vampire','swift',9],['elder-lich','Elder Lich','spectral',10],['necromancer','Necromancer','spectral',11]];
export const DEPTH_SPECIES=Array.from({length:8},(_,dungeon)=>(CEMETERY_DUNGEONS.has(dungeon)?dead:names).map(([key,name,kind,index],i)=>({id:'depth-'+dungeon+'-'+key,name:['Ledger','Belfry','Tribunal','Furnace','Tideglass','Bilge','Sepulchral','Ashen'][dungeon]+' '+name,dungeon,region:Math.floor(dungeon/2),level:[1,2,4,5,7,8,10,11][dungeon]+i,kind,undead:CEMETERY_DUNGEONS.has(dungeon)&&key!=='necromancer',depthBand:CEMETERY_DUNGEONS.has(dungeon)?(i===1?0:i*.15):.25+i*.15,art:key==='grave-ghoul'?{sheet:'monsters-hearth',index:9}:{sheet:'monsters-depth',index}}))).flat();
export function cemeteryMonsterArt(enemy){
 const id=enemy?.speciesId||'';
 if(/^depth-\d+-skeleton-warrior$/.test(id))return 'skeleton';
 if(/^depth-\d+-grave-ghoul$/.test(id))return 'ghoul';
 return null;
}
export const cemeterySkeletonProfile=(w,h)=>({height:h*.92,skull:{width:w*.27,height:h*.17},shoulders:{width:w*.5},ribs:6,legs:[{x:-w*.12},{x:w*.12}]});
export function dungeonDepth(s,total){return Math.max(0,Math.min(1,s.dungeon.floor/Math.max(1,total-1)));}
export function depthPool(s,pool,total){if(s.dungeon.royal)return pool.filter(m=>m.depthBand===undefined);const depth=dungeonDepth(s,total),cemetery=CEMETERY_DUNGEONS.has(s.dungeon.index);const themed=cemetery?pool.filter(m=>m.depthBand!==undefined):pool;return themed.filter(m=>{const band=m.depthBand??0;return band<=depth+.00001&&(depth-band<=(cemetery?.55:.8)||m.depthBand>=.75);});}
export function depthWeight(s,m,total){const age=dungeonDepth(s,total)-(m.depthBand??0);return Math.max(.12,1-age*1.5)*(/imp|mephit/.test(m.id)?.3:1);}
