export const TITANIUS_AREA='wild-11';

export const TITANIUS_ENEMIES=[
 {id:'titanius-hill-giant',name:'Hill Giant',level:36,kind:'brute',weakness:'quick strikes',giant:true},
 {id:'titanius-stone-giant',name:'Stone Giant',level:40,kind:'armored',weakness:'steady pressure',giant:true},
 {id:'titanius-ogre',name:'War Ogre',level:35,kind:'brute',weakness:'quick strikes',ogre:true},
 {id:'titanius-ogre-raider',name:'Ogre Raider',level:38,kind:'brute',weakness:'guard then counter',ogre:true},
];

export const TITANIUS_UNDEAD=[
 {id:'titanius-giant-skeleton',name:'Giant Skeleton',level:35,kind:'undead',undead:true,weakness:'blunt strikes'},
 {id:'titanius-giant-zombie',name:'Giant Zombie',level:37,kind:'undead',undead:true,weakness:'fire'},
 {id:'titanius-wrathtaker',name:'Giant Wrathtaker',level:41,kind:'spectral',undead:true,weakness:'holy magic'},
 {id:'titanius-soul-crusher',name:'Giant Soul Crusher',level:43,kind:'undead',undead:true,weakness:'steady pressure'},
 {id:'titanius-hammersmith',name:'Giant Hammersmith',level:45,kind:'armored',undead:true,weakness:'quick strikes'},
];

export const titaniusArea=s=>s.exploration?.area===TITANIUS_AREA;
export const titaniusCave=d=>d?.expedition?.startsWith(TITANIUS_AREA+'-cave-');
