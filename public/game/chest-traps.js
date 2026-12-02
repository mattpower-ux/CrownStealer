export function dungeonChestExplosionDamage(state,roll=0){
 const region=Math.max(0,Math.floor(Number(state?.region)||0));
 const floor=Math.max(0,Math.floor(Number(state?.dungeon?.floor)||0));
 return 8+region*4+(floor+1)*6+Math.floor(floor*floor/2)+Math.floor(Math.max(0,Math.min(.999999,roll))*7);
}
