import * as THREE from 'three';
import {CARS,ENEMY} from './data.js';
const A=45,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
const GB=new THREE.BoxGeometry(1,1,1),GC=new THREE.CylinderGeometry(.4,.4,.3,10),GS=new THREE.SphereGeometry(.25,5,4),GBar=new THREE.CylinderGeometry(.6,.6,1.4,10);
export class Game{
constructor(canvas,q,keys){this.keys=keys;this.q=q;
this.r=new THREE.WebGLRenderer({canvas,antialias:q>0});this.r.setPixelRatio(Math.min(devicePixelRatio,[1,1.5,2][q]));
this.r.shadowMap.enabled=q>0;this.cam=new THREE.PerspectiveCamera(65,1,.5,300);this.running=false;this.paused=false;
addEventListener('resize',()=>this.resize());this.resize()}
resize(){const w=innerWidth,h=innerHeight;this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
start(mode,save,hud,onEnd){this.mode=mode;this.hud=hud;this.onEnd=onEnd;const s=this.s=new THREE.Scene();
s.background=new THREE.Color(0x1a1512);s.fog=new THREE.Fog(0x1a1512,60,140);
s.add(new THREE.HemisphereLight(0xffe0c0,0x202030,.9));const d=new THREE.DirectionalLight(0xffffff,1.1);d.position.set(30,50,20);
if(this.q>0){d.castShadow=true;d.shadow.mapSize.set(this.q>1?2048:1024,this.q>1?2048:1024);const c=d.shadow.camera;c.left=c.bottom=-60;c.right=c.top=60}
s.add(d);const g=new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2),new THREE.MeshStandardMaterial({color:0x6b5a48}));g.rotation.x=-PI/2;g.receiveShadow=true;s.add(g);
s.add(new THREE.GridHelper(A*2,20,0x3a3028,0x3a3028));
const wm=new THREE.MeshStandardMaterial({color:0xff5a1f});for(const[x,z,w,l]of[[0,A,A*2,1],[0,-A,A*2,1],[A,0,1,A*2],[-A,0,1,A*2]]){const m=new THREE.Mesh(GB,wm);m.scale.set(w,2,l);m.position.set(x,1,z);s.add(m)}
this.vs=[];this.obs=[];this.barrels=[];this.fx=[];this.score=0;this.coins=0;this.streak=0;this.wave=0;this.t=0;this.shake=0;this.cd=0;this.over=false;
const cm=new THREE.MeshStandardMaterial({color:0x4a5560});
for(const[x,z]of[[-22,-15],[24,18],[-20,24],[18,-26]]){const m=new THREE.Mesh(GB,cm);m.scale.set(6,3,6);m.position.set(x,1.5,z);m.castShadow=true;s.add(m);this.obs.push({x,z,r:3.6})}
this.spin=new THREE.Mesh(GB,new THREE.MeshStandardMaterial({color:0x2fb4ff}));this.spin.scale.set(24,1.2,1.2);this.spin.position.y=.8;s.add(this.spin);
this.sc=[4,8,11.5].map(r=>({r:1.6,rad:r,x:0,z:0,mv:1}));this.obs.push(...this.sc);this.ang=0;
const bm=new THREE.MeshStandardMaterial({color:0xcc2222,emissive:0x330000});
for(let i=0;i<8;i++){const m=new THREE.Mesh(GBar,bm);const x=(Math.random()-.5)*70,z=(Math.random()-.5)*70;m.position.set(x,.7,z);m.castShadow=true;s.add(m);this.barrels.push({x,z,m,alive:true})}
for(let i=0;i<[40,80,150][this.q];i++){const m=new THREE.Mesh(GS,new THREE.MeshBasicMaterial({transparent:true}));m.visible=false;s.add(m);this.fx.push({m,life:0,v:new THREE.Vector3()})}
const c=CARS[save.car],u=save.up;this.p=this.mk(0,-30,0,{c:c.color,sp:1,hp:1,body:c,isP:1,
spd:c.speed*(1+.06*u.engine),acc:c.acc*(1+.06*u.engine),max:c.hp*(1+.2*u.armor),dmg:c.dmg*(1+.15*u.bumper),mass:c.mass});
this.nitro=1;this.running=true;this.paused=false;this.nextWave()}
mk(x,z,a,o){const b=o.body||{size:[1.9,.8,3.8]},[w,h,l]=b.size,g=new THREE.Group();
const bm=new THREE.MeshStandardMaterial({color:o.c});const body=new THREE.Mesh(GB,bm);body.scale.set(w,h,l);body.position.y=.7+h/2;body.castShadow=true;g.add(body);
const cab=new THREE.Mesh(GB,new THREE.MeshStandardMaterial({color:0x111418}));cab.scale.set(w*.8,h*.7,l*.4);cab.position.set(0,.7+h*1.2,-l*.08);g.add(cab);
for(const[sx,sz]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const t=new THREE.Mesh(GC,new THREE.MeshStandardMaterial({color:0x111111}));t.rotation.z=PI/2;t.scale.set(1.6,w*.25,1.6);t.position.set(sx*w/2,.5,sz*l*.33);g.add(t)}
if(o.isP){const hl=new THREE.SpotLight(0xfff0c0,60,40,.5,.5);hl.position.set(0,1.2,l/2);hl.target.position.set(0,0,l*5);g.add(hl,hl.target)}
this.s.add(g);const mx=o.max||o.hp*(o.sp>.9?1:1);
const v={g,body,bm,x,z,a,vx:0,vz:0,hp:mx,max:mx,zn:[0,0,0,0],r:l*.45,alive:1,isP:o.isP,spd:o.spd||26*o.sp,acc:o.acc||20*o.sp,dmg:o.dmg||1,mass:o.mass||(o.hp>150?2:1),ai:o.ai,arm:1,shield:0,fs:0,stuck:0,hl:1};
v.h=h;this.vs.push(v);return v}
nextWave(){this.wave++;const n=this.mode==='survival'?2+this.wave:4,ts=Object.keys(ENEMY);
for(let i=0;i<n;i++){const k=ts[i%3],e=ENEMY[k],an=Math.random()*PI*2,d=28+Math.random()*8;
const sc=1+(this.wave-1)*.12;this.mk(Math.sin(an)*d,Math.cos(an)*d,an+PI,{c:e.c,sp:e.sp*Math.min(sc,1.4),hp:e.hp*sc,max:e.hp*sc,ai:e.ai,dmg:1,body:null})}
this.toast(this.mode==='survival'?'Wave '+this.wave:'Destroy them all!')}
toast(t){this.hud.toast.textContent=t;clearTimeout(this._t);this._t=setTimeout(()=>this.hud.toast.textContent='',1800)}
emit(x,y,z,col,n,sp,life=.6){for(const f of this.fx){if(n<=0)break;if(f.life>0)continue;n--;f.life=life*(.5+Math.random());f.m.visible=true;f.m.material.color.setHex(col);f.m.position.set(x,y,z);
f.v.set((Math.random()-.5)*sp,Math.random()*sp*.8,(Math.random()-.5)*sp)}}
update(dt){if(!this.running||this.paused)return;dt=Math.min(dt,.05);this.t+=dt;const k=this.keys,p=this.p;
this.ang+=dt*.8;this.spin.rotation.y=this.ang;this.sc.forEach(c=>{c.x=Math.sin(this.ang)*c.rad;c.z=Math.cos(this.ang)*c.rad});
for(const v of this.vs){if(!v.alive)continue;let inp;if(v.isP){inp={up:k.up,down:k.down,l:k.left,r:k.right,h:k.hand,n:k.nitro&&this.nitro>0};
if(inp.n)this.nitro=Math.max(0,this.nitro-dt*.35);else this.nitro=Math.min(1,this.nitro+dt*.08)}else inp=this.ai(v,dt);this.drive(v,inp,dt)}
this.cd=Math.max(0,this.cd-dt);if(k.ability&&this.cd<=0&&p.alive)this.wave_();
this.collide();this.barrelsUpd();
for(const v of this.vs){if(!v.alive)continue;v.g.position.set(v.x,0,v.z);v.g.rotation.y=v.a;const d=1-(v.max-v.hp)/v.max*.35;v.body.scale.y=v.h*d;
const r=v.hp/v.max;if(r<.5&&Math.random()<dt*20)this.emit(v.x,1.4,v.z,r<.25?0xff6a10:0x555555,1,2,.8)}
for(const f of this.fx){if(f.life<=0)continue;f.life-=dt;f.m.position.addScaledVector(f.v,dt);f.v.y-=6*dt;f.m.material.opacity=cl(f.life*2,0,1);if(f.life<=0)f.m.visible=false}
const f=Math.sin(p.a),z=Math.cos(p.a),sp=Math.hypot(p.vx,p.vz),tx=p.x-f*(11+sp*.12),tz=p.z-z*(11+sp*.12);
this.cam.position.x+=(tx-this.cam.position.x)*Math.min(1,dt*5);this.cam.position.z+=(tz-this.cam.position.z)*Math.min(1,dt*5);this.cam.position.y=7+sp*.06;
this.shake=Math.max(0,this.shake-dt*3);this.cam.position.x+=(Math.random()-.5)*this.shake;this.cam.position.y+=(Math.random()-.5)*this.shake;
this.cam.lookAt(p.x+f*6,1,p.z+z*6);this.cam.fov=65+sp*.5;this.cam.updateProjectionMatrix();
const en=this.vs.filter(v=>v.alive&&!v.isP).length;this.en=en;if(!this.over){if(!p.alive)this.end(false);else if(en===0){if(this.mode==='survival'){this.coins+=40;this.nextWave()}else{this.coins+=100;this.end(true)}}}
this.hudT=(this.hudT||0)+dt;if(this.hudT>.1){this.hudT=0;this.hudUpd()}
this.r.render(this.s,this.cam)}
drive(v,i,dt){const fx=Math.sin(v.a),fz=Math.cos(v.a),lx=Math.cos(v.a),lz=-Math.sin(v.a);let fs=v.vx*fx+v.vz*fz,ls=v.vx*lx+v.vz*lz;
const mx=v.spd*(i.n?1.5:1),ac=v.acc*(i.n?2:1);
if(i.up)fs+=ac*dt;else if(i.down)fs-=(fs>1?ac*1.5:ac*.6)*dt;else fs*=1-dt*.5;if(i.h)fs*=1-dt*.8;
fs=cl(fs,-mx*.5,mx);ls*=Math.exp(-dt*(i.h?1.2:6));v.fs=fs;
v.vx=fx*fs+lx*ls;v.vz=fz*fs+lz*ls;const st=(i.l?1:0)-(i.r?1:0);v.a+=st*2.3*cl(Math.abs(fs)/6,0,1)*Math.sign(fs||1)*(i.h?1.5:1)*dt;
v.x+=v.vx*dt;v.z+=v.vz*dt;
if(v.isP&&(i.h||i.n)&&Math.abs(ls)>3)this.emit(v.x,.3,v.z,0xcccccc,1,1.5,.5);
const L=A-1.5;if(Math.abs(v.x)>L){v.x=Math.sign(v.x)*L;v.vx*=-.4}if(Math.abs(v.z)>L){v.z=Math.sign(v.z)*L;v.vz*=-.4}}
ai(v,dt){const p=this.p;let t=p,bd=1e9;for(const o of this.vs){if(o===v||!o.alive)continue;const d=Math.hypot(o.x-v.x,o.z-v.z);if(o.isP||d<10)if(d<bd){bd=d;t=o}}
let tx=t.x,tz=t.z;const d=Math.hypot(tx-v.x,tz-v.z);
if(v.ai==='flank'&&d>10){tx+=Math.cos(t.a)*9;tz+=-Math.sin(t.a)*9}
if(Math.abs(v.x)>A-9||Math.abs(v.z)>A-9){tx=0;tz=0}
for(const o of this.obs){const od=Math.hypot(o.x-v.x,o.z-v.z);if(od<8){tx+=(v.x-o.x)*2;tz+=(v.z-o.z)*2}}
const diff=wrap(Math.atan2(tx-v.x,tz-v.z)-v.a);v.stuck=Math.abs(v.fs)<1.2?v.stuck+dt:0;
if(v.stuck>1.2){if(v.stuck>2.2)v.stuck=0;return{down:1,l:diff<0,r:diff>=0}}
return{up:Math.abs(diff)<1.8,l:diff>.08,r:diff<-.08,n:d>18&&Math.abs(diff)<.2&&v.ai==='chase'&&false}}
collide(){const vs=this.vs;for(let i=0;i<vs.length;i++){const a=vs[i];if(!a.alive)continue;
for(let j=i+1;j<vs.length;j++){const b=vs[j];if(b.alive)this.pair(a,b,a.r+b.r,1/a.mass,1/b.mass,b.x,b.z)}
for(const o of this.obs)this.pair(a,null,a.r*.7+o.r,1/a.mass,0,o.x,o.z,o.mv)}}
pair(a,b,R,ia,ib,bx,bz,mv){const dx=bx-a.x,dz=bz-a.z,d2=dx*dx+dz*dz;if(d2>=R*R||d2<1e-4)return;const d=Math.sqrt(d2),nx=dx/d,nz=dz/d,ov=R-d;
const bvx=b?b.vx:0,bvz=b?b.vz:0,rv=(bvx-a.vx)*nx+(bvz-a.vz)*nz;const s=ia+ib;
a.x-=nx*ov*ia/s;a.z-=nz*ov*ia/s;if(b){b.x+=nx*ov*ib/s;b.z+=nz*ov*ib/s}
if(rv>=0)return;const j=-(1+.5)*rv/s;a.vx-=j*ia*nx;a.vz-=j*ia*nz;if(b){b.vx+=j*ib*nx;b.vz+=j*ib*nz}
const sp=-rv;if(sp<3)return;
if(b){this.hit(a,b,nx,nz,sp);this.hit(b,a,-nx,-nz,sp)}else{this.hit(a,{dmg:.5,isP:0},nx,nz,sp*.6)}
this.emit((a.x+(b?b.x:bx))/2,1,(a.z+(b?b.z:bz))/2,0xffd040,Math.min(8,sp|0),9,.3);if(a.isP||(b&&b.isP))this.shake=Math.min(1,this.shake+sp*.04)}
hit(v,o,nx,nz,sp){const dot=nx*Math.sin(v.a)+nz*Math.cos(v.a),cr=nx*Math.cos(v.a)-nz*Math.sin(v.a);let z,m=1;
if(Math.abs(dot)>.7){z=dot>0?0:1;m=dot>0?.8:1.25}else{z=cr>0?2:3;m=1.4}
const dmg=sp*1.3*m*(o.dmg||1)/(v.isP?1+(v.max-100)/200:v.max>150?1.8:1)*(v.shield>0?.4:1)*(v.isP&&!o.isP?.8:1);
this.dmgTo(v,dmg,z,o.isP?'p':'e')}
dmgTo(v,dmg,z,by){if(!v.alive)return;v.hp-=dmg;if(z>=0)v.zn[z]=Math.min(1,v.zn[z]+dmg/v.max*3);
if(v.hp<=0)this.kill(v,by)}
kill(v,by){v.alive=0;v.g.visible=false;this.emit(v.x,1,v.z,0xff7a10,25,14,.9);this.emit(v.x,1,v.z,0x333333,15,8,1.2);this.shake=1;
if(v.isP){this.toast('Wrecked');return}
this.streak++;const c=30+Math.min(5,this.streak)*10;this.coins+=c;this.score+=100*this.streak;this.toast('Destroyed +'+c+' coins')}
wave_(){this.cd=8;const p=this.p;this.emit(p.x,.5,p.z,0x2fb4ff,30,18,.5);this.shake=.6;
for(const v of this.vs){if(v===p||!v.alive)continue;const dx=v.x-p.x,dz=v.z-p.z,d=Math.hypot(dx,dz);if(d<14&&d>.1){v.vx+=dx/d*22;v.vz+=dz/d*22;this.dmgTo(v,8,-1,'p')}}}
barrelsUpd(){for(const b of this.barrels){if(!b.alive)continue;for(const v of this.vs){if(!v.alive||Math.hypot(v.x-b.x,v.z-b.z)>2.6||Math.hypot(v.vx,v.vz)<4)continue;
b.alive=false;b.m.visible=false;this.emit(b.x,1,b.z,0xff7a10,20,14,.7);this.shake=Math.max(this.shake,.5);
for(const o of this.vs){if(!o.alive)continue;const dx=o.x-b.x,dz=o.z-b.z,d=Math.hypot(dx,dz);if(d<10){o.vx+=dx/(d||1)*14*(1-d/10);o.vz+=dz/(d||1)*14*(1-d/10);this.dmgTo(o,30*(1-d/10),-1,v.isP?'p':'e')}}break}}}
hudUpd(){const h=this.hud,p=this.p;h.hp.style.width=Math.max(0,p.hp/p.max*100)+'%';
h.dmg.children[1].style.background=col(p.zn[0]);h.dmg.children[7].style.background=col(p.zn[1]);h.dmg.children[3].style.background=col(p.zn[2]);h.dmg.children[5].style.background=col(p.zn[3]);
h.info.innerHTML=`Score ${this.score} · Coins ${this.coins}<br>Enemies ${this.en} · ${this.mode==='survival'?'Wave '+this.wave:'Classic'}<br>Nitro ${Math.round(this.nitro*100)}% · Wave ${this.cd>0?this.cd.toFixed(0)+'s':'ready'}`;
h.spd.textContent=Math.round(Math.hypot(p.vx,p.vz)*3.6)+' km/h'}
end(win){this.over=true;this.best=this.score;setTimeout(()=>{this.running=false;this.onEnd({win,coins:this.coins,score:this.score})},1400)}}
const col=z=>z<.3?'#3a3':z<.7?'#ea3':'#d22';
