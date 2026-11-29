import {HAUNTED_SHIPYARD_ID} from './haunted-shipyard.js';

const yards={
 'shipyard-0':['driftwood','Driftwood Shipyard','Old Hobb One-Eye'],
 'shipyard-1':['cinder','Cinder Cove Shipyard','Captain Nera Ashwake'],
 'shipyard-2':['saltwake','Saltwake Shipyard','Master Ren Saltbraid'],
 'shipyard-3':['lastlight','Last Light Shipyard','Granny Maud Frosthook'],
 'shipyard-wild-0':['briar','Briar Bay Shipyard','Red Finn Splinter'],
 'shipyard-wild-3':['copper','Coppercliff Shipyard','Captain Saira Keel'],
 [HAUNTED_SHIPYARD_ID]:['saltwild','Haunted Shipyard','Jessa Stormlash'],
 'shipyard-wild-9':['starfall','Starfall Anchorage','Old Bastian Moonwake'],
};
export const shipyardProfile=id=>{if(id==='minor-w11-18')return {image:'/assets/hammerhead-shipyard.webp',name:'Hammerhead Shipyard',harbormaster:'Master Stonekeel'};const entry=yards[id];return entry?{image:'/assets/shipyard-'+entry[0]+'.webp',name:entry[1],harbormaster:entry[2]}:null;};
export function shipyardMarkup(s,yard,button,esc){if(yard.id==='minor-w11-18'){const p=shipyardProfile(yard.id);return '<figure class="shipyard-scene"><img src="'+p.image+'" alt="Giant masons carving stone ships"><figcaption>Hammerhead Shipyard · Master Stonekeel</figcaption></figure><div class="shipyard-controls"><p>Giant masons carve indestructible stone ships. They move one sea square every two turns and never face hostile enemies at sea.</p><p>Your purse: <strong>'+s.gold.toLocaleString('en-US')+' gold</strong></p>'+(s.flags.stoneShipReady?'<p>Your stone ship is ready to sail.</p>':button('Buy stone ship · '+yard.price+' gold',{type:'buyStoneShip'},'primary',s.gold<yard.price))+'<button data-close-percival>Leave shipyard</button></div>';}const p=shipyardProfile(yard.id),haunted=yard.id===HAUNTED_SHIPYARD_ID,breathing=(s.buffExpiry?.waterBreathing||0)>(s.worldTimeMs||0);return '<figure class="shipyard-scene"><img src="'+p.image+'" alt="'+esc(p.harbormaster)+' watches you suspiciously at '+esc(p.name)+'"><figcaption>'+esc(p.name)+' · '+esc(p.harbormaster)+'</figcaption></figure><div class="shipyard-controls"><p>Your purse: <strong>'+s.gold.toLocaleString('en-US')+' gold</strong></p>'+(haunted?'<p>Flooded stairs descend beneath the rotting docks. Jessa keeps sealed Water Breathing Potions for those willing to enter. One draught lasts a full game day.</p>'+button('Descend the flooded stairs',{type:'enterHauntedShipyard'},breathing?'primary':'',!breathing)+button('Buy Water Breathing Potion · 180 gold',{type:'buyShipyardWaterBreathing'},breathing?'':'primary',s.gold<180):'')+(s.flags.rowboatReady?'<p>Your rowboat is ready to launch.</p>':button('Buy rowboat · '+yard.price+' gold',{type:'buyRowboat'},haunted?'':'primary',s.gold<yard.price))+'<button data-close-percival>Leave shipyard</button></div>';
}
