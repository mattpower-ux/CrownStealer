import {sewerWallInk} from './sewer-scenery.js';
import {seaweedInk} from './nautical.js';
export function ogreHandprintInk(u,v,kind){
 if(kind%3!==0)return null;
 const mirror=kind%2===0?1:-1;
 const x=(u-(kind%6===0?.48:.53))*mirror,y=v-.47;
 const palm=(x/.125)**2+((y-.015)/.125)**2<1&&y>-.105;
 const fingers=[[-.085,-.185],[-.028,-.225],[.032,-.215],[.09,-.165]].some(([fx,fy])=>((x-fx)/.027)**2+((y-fy)/.09)**2<1);
 const thumb=((x+.14)/.048)**2+((y+.005)/.075)**2<1;
 const drip=(Math.abs(x-.045)<.009&&y>.125&&y<.29)||(Math.abs(x+.075)<.006&&y>.11&&y<.205);
 return palm||fingers||thumb||drip?(kind%2===0?'#8d1718':'#681113'):null;
}
export function wallDetailKind(x,y,dungeon){return Math.abs(Math.imul(x+1,17)+Math.imul(y+1,31)+dungeon*13)%23;}
export function dungeonNicheInk(kind,u,v,dungeonIndex=0){
 if(kind>=4||u<.22||u>.78||v<.22||v>.78)return null;
 const dx=(u-.5)/.28,arch=.34-.12*Math.sqrt(Math.max(0,1-dx*dx));
 if(v<arch)return null;
 const depth=Math.min(u-.22,.78-u,v-arch,.78-v);
 const stone=dungeonIndex===3?['#7c6657','#40372f']:dungeonIndex===8?['#747b70','#303a34']:['#a49c86','#414239'];
 if(depth<.025)return depth<.009?stone[1]:stone[0];
 if(u<.265)return '#353831';
 if(u>.735)return '#101914';
 if(v>.725)return v>.748?'#4a493d':'#998d70';
 const recess=v<.36?'#1a201d':'#242721';
 const object=kind%3;
 if(object===0){
  // A worn stone bust with a shaded shoulder and recessed eye sockets.
  const head=((u-.5)/.073)**2+((v-.46)/.105)**2<1;
  const shoulders=((u-.5)/.18)**2+((v-.645)/.08)**2<1;
  if(head){if(v<.46&&Math.abs(u-.47)<.012||v<.46&&Math.abs(u-.53)<.012)return '#47483f';return u<.49?'#b5ad94':'#74796d';}
  if(shoulders)return u<.49?'#a59d87':'#60685c';
  if(v>.69&&u>.34&&u<.66)return '#605f52';
 }else if(object===1){
  // A corroded iron helmet sits on the stone shelf.
  const dome=((u-.5)/.13)**2+((v-.58)/.115)**2<1&&v<.62;
  if(dome)return Math.sin(u*151+v*95)> .75?'#8f6040':u<.49?'#66665a':'#353c36';
  if(v>.61&&v<.645&&u>.34&&u<.66)return '#55473b';
  if(v>.645&&v<.695&&(u>.37&&u<.4||u>.6&&u<.63))return '#68503e';
 }else{
  // An empty clay jug with a dark mouth and a small loop handle.
  const body=((u-.49)/.105)**2+((v-.61)/.095)**2<1;
  const neck=u>.455&&u<.525&&v>.48&&v<.55;
  const handle=((u-.6)/.065)**2+((v-.57)/.065)**2<1&&((u-.6)/.042)**2+((v-.57)/.042)**2>1;
  if(v>.475&&v<.495&&u>.445&&u<.535)return '#25251f';
  if(body||neck||handle)return u<.49?'#af8061':'#614539';
 }
 return recess;
}
export function wallDetail(kind,u,v,time,dungeonIndex){
 if(dungeonIndex===8)return sewerWallInk(kind,u,v,time);
 if(dungeonIndex===6&&kind>=4&&kind<=8)return clockworkWallDetail(kind,u,v,time);
 if(dungeonIndex===4)return seaweedInk(kind,u,v);
 const niche=dungeonNicheInk(kind,u,v,dungeonIndex);if(niche)return niche;
 if(kind>=4&&kind<7&&u<.48&&v<.38){const x=u-.025,y=(v-.025)*1.35;if(x>=0&&y>=0){const radius=Math.hypot(x,y);if(radius<.43&&(Math.abs((radius*11)%1)<.07||Math.abs(y-x)<.008||Math.abs(y-x*.4)<.007||Math.abs(y-x*2.4)<.008||x<.007||y<.007))return '#9aab9a99';}}
 if(kind>=7&&kind<9){if(Math.abs(u-.5)<.028&&v>.43&&v<.76)return '#49301c';if(Math.abs(u-.5)<.065&&v>.48&&v<.53)return '#151d1c';const flicker=1+Math.sin(time*.006+kind)*.12;if(((u-.5)/(.055*flicker))**2+((v-.36)/.115)**2<1)return Math.abs(u-.5)<.023?'#ffe49a':'#e88b32';}
 return null;
}

// Pixel-sized wall ornaments stay on the ray-cast masonry and are naturally occluded by corners.
export function clockworkWallDetail(kind,u,v,time=0){
 const oval=(x,y,rx,ry)=>((u-x)/rx)**2+((v-y)/ry)**2<=1;
 const line=(x1,y1,x2,y2,width)=>{const dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((u-x1)*dx+(v-y1)*dy)/(dx*dx+dy*dy)));return Math.hypot(u-x1-t*dx,v-y1-t*dy)<width;};
 if(kind===7||kind===8){
  // Brass loop, arched walnut clock case, luminous dial, and a glazed pendulum lantern.
  if(oval(.5,.18,.035,.045)&&!oval(.5,.18,.018,.026))return '#b69b60';
  const caseShape=oval(.5,.32,.13,.13)||u>.37&&u<.63&&v>.31&&v<.77;
  if(!caseShape)return null;
  if(oval(.5,.34,.103,.105)){
   if(!oval(.5,.34,.087,.089))return '#b99853';
   if(line(.5,.34,.5,.278,.009)||line(.5,.34,.553,.362,.009))return '#3e3022';
   if(Math.abs(u-.5)<.008&&Math.abs(v-.34)>.064||Math.abs(v-.34)<.008&&Math.abs(u-.5)>.064)return '#5c472a';
   return '#f2dc9a';
  }
  if(u>.408&&u<.592&&v>.48&&v<.699){
   const swing=Math.sin(time*.0012+kind)*.025;
   if(line(.5,.49,.5+swing,.64,.007)||oval(.5+swing,.65,.032,.035))return '#c8a45d';
   return '#26342e';
  }
  if(v>.72||Math.abs(u-.5)>.11)return '#a88449';
  return u<.42?'#755332':'#4c3526';
 }
 if(kind>=4&&kind<=6){
  const deer=kind===5,boar=kind===6;
  if(deer){for(const sign of [-1,1]){if(line(.5+sign*.08,.3,.5+sign*.15,.13,.013)||line(.5+sign*.12,.21,.5+sign*.22,.17,.011)||line(.5+sign*.15,.14,.5+sign*.12,.08,.01))return '#c4b48a';}}
  const earLeft=oval(.5-(boar?.13:.12),.3,boar?.07:.055,.06),earRight=oval(.5+(boar?.13:.12),.3,boar?.07:.055,.06);
  if(earLeft||earRight)return boar?'#7e6950':'#aa8558';
  if(oval(.5,.39,boar?.14:.10,boar?.15:.19)){
   if(oval(.5-.052,.355,.016,.018)||oval(.5+.052,.355,.016,.018))return '#191c16';
   if(oval(.5,.47,boar?.085:.048,.047)){
    if(boar&&(oval(.473,.472,.012,.013)||oval(.527,.472,.012,.013)))return '#352b24';
    return boar?'#b69b7c':'#3b3025';
   }
   return u<.49?(boar?'#9b8161':'#c3a274'):(boar?'#766249':'#a17e50');
  }
  if(boar&&(line(.405,.49,.42,.43,.014)||line(.595,.49,.58,.43,.014)))return '#e1d3aa';
  if(oval(.5,.43,.21,.27))return oval(.5,.43,.19,.248)?'#523e2c':'#aa8755';
 }
 return null;
}
