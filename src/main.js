import {Game} from './game.js';
import {load,save} from './save.js';
import {CARS,UPS,upCost} from './data.js';
const $=id=>document.getElementById(id);let S=load();const keys={};
const KM={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'hand',ShiftLeft:'nitro',ShiftRight:'nitro',KeyE:'ability'};
const hud={hp:$('hp'),dmg:$('dmg'),info:$('info'),spd:$('spd'),toast:$('toast')};
for(let i=0;i<9;i++)hud.dmg.appendChild(document.createElement('b')).style.background=[1,3,5,7].includes(i)?'#3a3':'transparent';
const game=new Game(document.createElement('canvas'),S.quality,keys);document.body.prepend(game.r.domElement);
function pause(on){if(!game.running||game.over)return;game.paused=on;$('pause').classList.toggle('hidden',!on)}
addEventListener('keydown',e=>{if(e.code==='Escape')return pause(!game.paused);const k=KM[e.code];if(k){keys[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
document.querySelectorAll('.pad button').forEach(b=>{const k=b.dataset.k;
if(k==='pause'){b.onpointerdown=()=>pause(true);return}
b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[k]=1};b.onpointerup=b.onpointercancel=()=>keys[k]=0;b.oncontextmenu=e=>e.preventDefault()});
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
function menu(){$('over').classList.add('hidden');$('hud').classList.add('hidden');$('menu').classList.remove('hidden');
$('coins').textContent=`Coins: ${S.coins} · Best score: ${S.best}`;const sh=$('shop');sh.innerHTML='';
CARS.forEach((c,i)=>{const b=document.createElement('button'),own=S.owned.includes(i);
b.textContent=own?(S.car===i?'✔ ':'')+c.name:`Buy ${c.name} (${c.cost})`;
b.onclick=()=>{if(own)S.car=i;else if(S.coins>=c.cost){S.coins-=c.cost;S.owned.push(i);S.car=i}save(S);menu()};sh.appendChild(b)});
for(const k in UPS){const l=S.up[k],b=document.createElement('button');b.textContent=l>=5?`${UPS[k]} MAX`:`${UPS[k]} Lv${l} → ${upCost(l)}`;
b.onclick=()=>{if(l<5&&S.coins>=upCost(l)){S.coins-=upCost(l);S.up[k]++;save(S);menu()}};sh.appendChild(b)}
$('bQual').textContent='Quality: '+['Low','Medium','High'][S.quality]+' (reloads)'}
$('bQual').onclick=()=>{S.quality=(S.quality+1)%3;save(S);location.reload()};
function play(m){$('menu').classList.add('hidden');$('hud').classList.remove('hidden');game.start(m,S,hud,r=>{
S.coins+=r.coins;S.best=Math.max(S.best,r.score);save(S);$('hud').classList.add('hidden');$('over').classList.remove('hidden');
$('otitle').textContent=r.win?'VICTORY':'WRECKED';$('otext').textContent=`+${r.coins} coins · score ${r.score}`})}
$('bClassic').onclick=()=>play('classic');$('bSurv').onclick=()=>play('survival');$('bBack').onclick=menu;
$('bRes').onclick=()=>pause(false);$('bQuit').onclick=()=>{game.running=false;pause(false);S.coins+=game.coins;save(S);menu()};
let last=performance.now();(function loop(t){requestAnimationFrame(loop);const dt=(t-last)/1000;last=t;game.update(dt)})(last);menu();
