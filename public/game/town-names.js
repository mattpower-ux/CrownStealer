export const INN_NAMES={mothbridge:'The Lantern Inn',bellwether:'The Crown & Candle','gallows-fair':'The Last Reprieve',redhaven:'The Ember Rest','iron-choir':'The Brass Bed','ash-market':'The Soot & Sparrow','salt-choir':'The Brined Bell','lantern-raft':'The Floating Lantern','pearl-defiance':'The Oyster Shell','last-dawn':'The Long Night','hinge-town':'The Crooked Hinge','noonless-quay':'The Sunken Sun','minor-w4-21':'The Steam & Spray','granite-keep':"Allfather's Inn",quarrytown:'The Split Boulder'};
export const innName=town=>INN_NAMES[town]||'The Wayfarer Inn';
export const casinoName=town=>town==='granite-keep'?"Jack's Folly":'The Gilded Goose Gambling House';
export const dealerName=town=>town==='granite-keep'?'Brunhildt':null;
export const palaceName=town=>town==='bellwether'?'The Royal Palace':town==='granite-keep'?"Chieftain's Palace":'Governor’s Palace';
export function townServiceName(town,id,fallback){if(id==='inn')return innName(town);if(id==='casino')return casinoName(town);if(id==='court')return palaceName(town);return fallback;}
