const KEY='cda_save_v1';
const D={coins:0,car:0,owned:[0],up:{engine:0,armor:0,bumper:0},best:0,quality:2};
export function load(){try{const s=JSON.parse(localStorage.getItem(KEY));const n=x=>Number.isFinite(x)&&x>=0?x:0;
if(!s)return structuredClone(D);const u=s.up||{};
return{coins:n(s.coins),car:[0,1,2].includes(s.car)?s.car:0,owned:Array.isArray(s.owned)?[...new Set([0,...s.owned.filter(i=>[0,1,2].includes(i))])]:[0],
up:{engine:Math.min(5,n(u.engine)|0),armor:Math.min(5,n(u.armor)|0),bumper:Math.min(5,n(u.bumper)|0)},best:n(s.best),quality:[0,1,2].includes(s.quality)?s.quality:2}}catch{return structuredClone(D)}}
export function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}}
