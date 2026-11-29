export const TITANIUS_AREA='wild-11';

export const TITANIUS_ENEMIES=[
 {id:'titanius-hill-giant',name:'Hill Giant',level:36,kind:'brute',weakness:'quick strikes',giant:true},
 {id:'titanius-stone-giant',name:'Stone Giant',level:40,kind:'armored',weakness:'steady pressure',giant:true},
 {id:'titanius-ogre',name:'War Ogre',level:35,kind:'brute',weakness:'quick strikes',ogre:true},
 {id:'titanius-ogre-raider',name:'Ogre Raider',level:38,kind:'brute',weakness:'guard then counter',ogre:true},
];

export const titaniusArea=s=>s.exploration?.area===TITANIUS_AREA;
export const titaniusCave=d=>d?.expedition?.startsWith(TITANIUS_AREA+'-cave-');
