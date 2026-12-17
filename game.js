
(async()=>{
const surface=document.getElementById('app');
const visualFiles={"a":"./mw-a.avif?v=d505c4e29f19","b":"./mw-b.avif?v=888b0e4b9444","c":"./mw-c.avif?v=a9e5f6f7ac7d","d":"./mw-d.avif?v=ebf8769d81a0","e":"./mw-e.avif?v=1db710f92d61","port0":"./mw-port0.avif?v=166839311ef5","port1":"./mw-port1.avif?v=490d06d81ddd","port2":"./mw-port2.avif?v=5c666fb0b128","port3":"./mw-port3.avif?v=b4c8a6717ed0","port4":"./mw-port4.avif?v=7d9c51d53353","win":"./mw-win.avif?v=4036e2317839","relight":"./mw-relight.avif?v=76efaf4b2a25","g":"./mw-g.avif?v=357713b864ac","h":"./mw-h.avif?v=4518dca1cb54","k":"./mw-k.avif?v=6906bcbe18ad","m":"./mw-m.avif?v=8a65e5b1613c","n":"./mw-n.avif?v=7d2746b402d1","z":"./mw-z.avif?v=14d1537a11f1","port5":"./mw-port5.avif?v=e07a9c9ddf29","port6":"./mw-port6.avif?v=22420d91fa52","port7":"./mw-port7.avif?v=bdd1813cf081","port8":"./mw-port8.avif?v=6f0c7c7d50d1","port9":"./mw-port9.avif?v=a1c71a6d4fab","port10":"./mw-port10.avif?v=b9a3001b949a"},visualCells={"a1":[4,4,107,192],"a2":[119,4,110,199],"a3":[237,4,110,205],"a4":[355,4,187,216],"a5":[550,4,199,224],"a6":[4,236,239,240],"a7":[251,236,300,129],"a8":[559,236,128,76],"a9":[4,484,354,86],"b1":[4,4,84,68],"b2":[96,4,68,84],"b3":[172,4,84,84],"b4":[264,4,74,67],"c1":[4,4,56,54],"c2":[68,4,78,80],"c3":[154,4,81,25],"c4":[243,4,136,128],"c5":[387,4,156,166],"c6":[4,178,56,44],"c7":[68,178,260,243],"c8":[336,178,95,64],"c9":[439,178,54,58],"d1":[4,4,120,95],"d2":[132,4,120,99],"d3":[260,4,120,96],"d4":[4,111,62,66],"d5":[74,111,65,66],"d6":[147,111,57,66],"d7":[212,111,66,52],"d8":[286,111,59,66],"d9":[4,185,66,62],"e1":[4,4,67,68],"e2":[79,4,68,58],"e3":[155,4,68,54],"e4":[231,4,68,59],"e5":[307,4,54,68],"e6":[4,80,68,62],"e7":[80,80,68,65],"e8":[156,80,68,50],"e9":[232,80,68,58],"e10":[308,80,52,68],"e11":[4,156,78,76],"e12":[90,156,78,70],"e13":[176,156,77,78],"e14":[261,156,78,75],"e15":[4,242,78,78],"g1":[4,4,121,108],"g2":[133,4,121,116],"g3":[262,4,121,81],"g4":[391,4,85,121],"g5":[520,4,108,121],"g6":[4,133,121,119],"g7":[133,133,121,121],"g8":[262,133,121,91],"g9":[391,133,88,121],"g10":[520,133,108,121],"g11":[4,262,104,121],"g12":[133,262,109,121],"g13":[262,262,121,107],"g14":[391,262,91,121],"g15":[520,262,110,121],"h1":[4,4,121,114],"h2":[133,4,121,110],"h3":[262,4,121,73],"h4":[391,4,121,107],"h5":[520,4,120,121],"h6":[4,133,115,121],"h7":[133,133,121,116],"h8":[262,133,121,86],"h9":[391,133,121,118],"h10":[520,133,121,113],"h11":[4,262,98,121],"h12":[133,262,112,121],"h13":[262,262,119,121],"h14":[391,262,106,121],"h15":[520,262,104,121],"k1":[4,4,104,96],"k2":[120,4,102,104],"k3":[236,4,104,102],"k4":[352,4,102,104],"k5":[468,4,108,99],"k6":[4,120,104,100],"k7":[120,120,104,101],"k8":[236,120,80,78],"k9":[352,120,76,80],"k10":[468,120,80,75],"k11":[4,236,100,104],"k12":[120,236,65,72],"k13":[236,236,84,75],"k14":[352,236,54,60],"k15":[468,236,74,51],"m1":[4,4,121,116],"m2":[133,4,121,121],"m3":[262,4,121,87],"m4":[391,4,87,121],"m5":[520,4,110,121],"m6":[4,133,105,121],"m7":[133,133,109,121],"m8":[262,133,121,112],"m9":[391,133,89,121],"m10":[520,133,115,121],"n1":[4,4,112,121],"n2":[133,4,120,121],"n3":[262,4,121,82],"n4":[391,4,121,112],"n5":[520,4,121,116],"n6":[4,133,103,121],"n7":[133,133,116,121],"n8":[262,133,121,115],"n9":[391,133,118,121],"n10":[520,133,106,121],"z1":[4,4,82,65],"z2":[108,4,63,76],"z3":[212,4,70,76],"z4":[316,4,42,58],"z5":[420,4,96,94],"z6":[4,108,44,64],"z7":[108,108,52,54],"z8":[212,108,53,54]},visualImages={};
await Promise.all(Object.entries(visualFiles).map(async([name,url])=>{
 try{
  const im=new Image(); im.src=url; await im.decode(); if(!im.naturalWidth)return;
  visualImages[name]=im;
  if(!['win','relight','c'].includes(name))surface.style.setProperty('--mw-'+name,'url("'+url+'")')
 }catch{}
}));
function artStamp(name,x,y,w,h=0,opacity=1,angle=0){
 const im=visualImages[name[0]],box=visualCells[name];if(!im||!box)return false;
 const [sx,sy,sw,sh]=box;if(!h)h=w*sh/sw;
 if(w<=0||h<=0||opacity<=0)return true;
 c.save();c.translate(x,y);if(angle)c.rotate(angle);c.globalAlpha*=Math.min(1,opacity);c.drawImage(im,sx,sy,sw,sh,-w/2,-h/2,w,h);c.restore();return true
}
function artEm(name){
 const im=visualImages[name[0]],box=visualCells[name];if(!im||!box)return '';
 const [u,v,w,h]=box;
 return '<span class="mwSprite" aria-hidden="true"><i style="width:'+100*w/Math.max(w,h)+'%;height:'+100*h/Math.max(w,h)+'%;background-image:var(--mw-'+name[0]+');background-size:'+im.naturalWidth*100/w+'% '+im.naturalHeight*100/h+'%;background-position:'+100*u/(im.naturalWidth-w)+'% '+100*v/(im.naturalHeight-h)+'%"></i></span>'
}
const towerNames=['나무 망루','목조 등대','석조 등대','쌍탑 등대','빛의 요새','천공 성채'];
const towerHeight=[67,78,89,94,101,110],towerLamp=[.444,.583,.655,.696,.728,.688];
const towerDX=[.06,.003,.005,.006,.002,0];
function lightOrigin(tier,z,ground=0){
 if(!visualImages.a)return [0,ground-64*z];
 const h=towerHeight[tier]*z;return [h*towerDX[tier]*.56,ground-h*towerLamp[tier]]
}
function gunPosition(){
 const tier=run?towerParts(run).tier:0;
 return lightOrigin(tier,46/64,12)
}
function evoIndex(form){return ['flare','tide','nova'].indexOf(form)}
function evoArt(form,n){return 'd'+(3+2*evoIndex(form)+n)}
function artTower(x,y,z,tier,form,skin,final){
 const name='a'+(tier+1),r=visualCells[name],h=towerHeight[tier],w=h*r[2]/r[3];
 local(x,y,z);
 const [lx,ly]=lightOrigin(tier,1);
 c.save();c.scale(1,.18);dot(0,0,.48*w,'#03112690');c.restore();
 const branch=evoIndex(form);
 if(branch>=0){
  const size=Math.max(w*1.28,h*.99);
  radiance(0,-h*.64,size*.69,forms[form][3],.32);
  artStamp('d'+(branch+1),0,-h*.57,size,size*.76,.94);
 }
 if(skin){
  const col=products[skin][3];radiance(0,-h*.55,h*.66,col,.44);
  if(skin==='aurora'){for(let i=-2;i<=2;i++)facet(12*i,-h*.9+Math.abs(i)*7,14,6,-Math.PI/2+i*.25,i%2?'#76ffe3':'#b67bff')}
  if(skin==='captain'){ring(0,-h*.58,h*.49,col,1.5);for(let j=0;j<8;j++)star(Math.cos(j*.785)*h*.49,-h*.58+Math.sin(j*.785)*h*.49,4,'#fff4a0')}
  if(skin==='sunset'){for(let j=0;j<9;j++){const a=j*.393;facet(Math.cos(a)*h*.42,-h*.52-Math.sin(a)*h*.45,12,5,-a,'#ffb23e')}}
 }
 artStamp(name,0,-h*.5,w,h);
 const glint=skin?products[skin][3]:branch>=0?forms[form][3]:tier>=3?'#64faff':'#ffb842';
 if(skin==='sunset'){
  const a=Math.min(18,w*.3); local(lx,ly-h*.086);path('M-'+a+' 0L0 -13L'+a+' 0Z',grad(-14,0,'#fffbb6','#ffaf29','#b63a0b'),'#713510',1.25);c.restore()
 }
 if(skin==='aurora')star(lx,ly-13,9,'#dcadff');
 if(skin==='captain')star(lx,ly-14,8,'#75ffdc');
 radiance(lx,ly,15,glint,.48);dot(lx,ly,2.5,'#fffde1');
 if(branch>=0&&final){const d=Math.max(16,Math.min(23,w*.38));dot(0,-h*.26,d*.53,'#0b1835f2');ring(0,-h*.26,d*.55,'#ffda6a',1.5);artStamp(evoArt(form,final),0,-h*.26,d,d)}
 c.restore()
}
let emblemLight=null;
function flashEmblem(event,main,flare){
 if(!run||reduceFX||!run.final||!visualImages.d)return;
 const k=run.form;
 if(!(k==='flare'&&event==='shot'&&main&&flare||k==='tide'&&(event==='guard'||event==='surge'||event==='wave'&&run.final===1)||k==='nova'&&event==='nova'))return;
 if(emblemLight?.owner===run&&clock-emblemLight.t<.34)return;
 emblemLight={owner:run,t:clock}
}
function showEmblem(v,t,tier){
 if(!emblemLight||emblemLight.owner!==v||!v.final||!v.form||reduceFX)return;
 const p=(t-emblemLight.t)/.32;if(p<0||p>=1)return;
 const y=12-towerHeight[tier]*(46/64)*.26,k=Math.sin(p*Math.PI);
 radiance(0,y,17,forms[v.form][3],k*.8);
 const size=14+6*k;
 artStamp(evoArt(v.form,v.final),0,y,size,size,k)
}
function artHarbor(){
 const idx=meta.stage,im=visualImages['port'+idx];if(!im||!visualImages.a)return false;
 const w=vw/scale,h=vh/scale,top=-harborY/scale;
 rect(-w/2,top,w,h,'#071329');
 const iw=Math.max(w,490),ih=iw*im.naturalHeight/im.naturalWidth;
 const yy=-ih*(idx>=5?.453:.61);c.drawImage(im,-iw*.5,yy,iw,ih);
 const shade=stops(c.createLinearGradient(0,16,0,Math.min(190,ih*.38)),['#04163000','#0619336e','#071329']);
 rect(-w/2,16,w,h,shade);
 const roof=stops(c.createLinearGradient(0,yy,0,yy+ih*(idx>=5?.13:.25)),['#071329','#07132900']);rect(-w/2,yy,w,ih*(idx>=5?.13:.25),roof);
 const model=towerParts(meta.save);
 local(-17,23);
 dot(0,7,87,'#06264152',14);artStamp('a7',0,4,278,103);
 buildHarbor(harborRank().i);
 tower(0,-9,1.94,model.total,meta.save?.form||'',activeSkin(),model.groups,true,meta.save?.final);
 c.restore();return true
}
function artStep(v,t){
 const old=previousSilhouette?.owner===v?previousSilhouette:null;
 if(!old||old.until<=t||v.enemies.some(e=>e.hp>0&&(e.roar>0||e.windup>0)))return;
 const lt=towerParts(v).tier;
 const u=unit((old.until-t)/1.42);const dy=reduceFX?0:-4*(1-u);
 local(0,48+dy);
 c.globalAlpha*=unit(u*5);
 c.fillStyle='#051731ee';c.beginPath();c.roundRect(-69,-10,138,25,10);c.fill();
 c.lineWidth=.95;c.strokeStyle='#eabc69';c.stroke();
 c.font='bold 12px system-ui,sans-serif';c.textAlign='center';c.fillStyle='#fff1b0';c.textBaseline='middle';
 c.fillText((old.tier+1)+' → '+(lt+1)+'   '+towerNames[lt],0,2,127);c.restore()
}
if(visualImages.a)surface.classList.add('hasArt');
// Moonwatch 6.1 • pictures and feedback only
function badgeSprite(i,n){
 if(!n)return 'k11';
 if(n===2||n===4)return (i<5?'m':'n')+(1+i%5+(n===4?5:0));
 return (i<5?'g':'h')+(1+i%5+(n>=5?10:n>=3?5:0))
}
function picture(key,x,y,L,alpha=1,turn=0){
 const cell=visualCells[key];if(!cell||!visualImages[key[0]])return false;
 const ratio=L/Math.max(cell[2],cell[3]);
 return artStamp(key,x,y,cell[2]*ratio,cell[3]*ratio,alpha,turn)
}
function renderBuddy(i,n,x,y,size,time){
 const key=badgeSprite(i,n);
 if(!visualImages[key[0]])return false;
 const col=guides[i][6],t=reduceFX?0:time,phase=t*2.35+i*.62;
 const span=[37,41,46,50,53,57][n];
 local(x,y,size,.036*Math.sin(phase));
 if(n>=2){
  const aura=n===2?23:n===3?25:n===4?29:31;
  radiance(0,0,aura*1.26,col,n<4?.28:.46);
  if(n>=4)for(let side of [-1,1]){
   const ang=.3*Math.sin(phase)+side*.15+(side<0?Math.PI:0);
   ring(0,0,aura,n===4?'#abeaff':'#ffe19f',1.45,ang-.84,ang+.84);
   const limb=4;
   for(let j=0;j<3;j++){
    const a=ang+(j-1)*.33;
    facet(Math.cos(a)*aura,Math.sin(a)*aura,j===1?limb+2:limb,2.7,a,j%2?'#ffe499':col)
   }
  }
  if(n>=4){
   for(let j=0;j<5;j++){
    const a=j*TAU/5+.52*t;
    star(Math.cos(a)*aura,Math.sin(a)*aura,j%2?2.3:3.7,j%2?'#fffadd':col,t*.6)
   }
  }
 }
 picture(key,0,0,span);
 if(!n){dot(0,0,4,col);star(0,0,3.8,'#fff4dc',.6*t)}
 c.restore();return true
}
function kingIcon(s,e){
 if(s===9||e?.dual)return (e?.dual||e?.aspect||1)===1?'k6':'k7';
 return ['e11','e12','e13','e15','e14','k1','k2','k3','k4',null,'k5'][s]
}
function renderKing(s,t,actor,broken,roar){
 const stamp=kingIcon(s,actor);
 if(!visualImages[stamp[0]])return false;
 t=reduceFX?0:t;
 const r=actor?.dual?45:s===10?55:49,angle=.047*Math.sin(3*t);
 const tone=s===9?(stamp==='k6'?'#ffb84c':'#87e8ff'):bossTone[s];
 if(s===10){
  const d=actor?.dark||1;
  ring(0,0,27,'#f7816a',1.5,t,4.8+t);
  for(let j=0;j<2*d;j++){
   const a=TAU*j/(d*2)+t*.26;star(27*Math.cos(a),27*Math.sin(a),3,'#ffbdcd',a)
  }
 }
 if(s===8)for(let side of [-1,1])facet(23*side,Math.sin(t*2)*4,9,3,Math.PI/2,'#a7f4ff');
 radiance(0,0,31,tone,roar?.7:.36);
 picture(stamp,0,-1,r,1,angle);
 if(broken){for(let k of [-1,1])facet(k*17,9,5,1.7,.9*k,'#ffad6c')}
 if(roar){ring(0,0,24,'#ff8367',1.2);radiance(0,4,11,'#ff4a32',.53)}
 return true
}
function tideBeam(f,p,q,color){
 const a=f.p.x-f.x,b=f.p.y-f.y,ang=Math.atan2(b,a);
 const w=unit(p*1.8),head=(1-w)**2,tail=(1-unit(p*1.46))**2;
 const D=Math.max(0,Math.hypot(a,b));
 local(0,0,1,ang);
 const branch=f.who===8;
 if(head<1&&tail>0)for(const s of branch?[-1,1]:[1]){
  const col=branch?s>0?'#ffb057':'#86ccff':color;
  const drift=branch?Math.sin(w*Math.PI)*6*s:0;
  line(head*D,drift,tail*D,drift,col+'55',5);
  line(head*D,drift,tail*D,drift,col,2.1);
  facet(head*D,drift,6,2.5,0,'#fff3d0')
 }
 if(w>.74){
  const size=14+12*(1-q);
  picture(f.who===2?'c6':f.who===4?'c4':f.who===3?'c9':'c1',0,0,size,q*1.5);
  if(!reduceFX)ring(0,0,6+12*p,color,1.25)
 }
 c.restore()
}
function seaGlimmer(s,dx,dy,home,j,tm,phase,ym){
 const y=home?52-249*phase:ym*(1-2*phase),x=dx+Math.sin(j+tm)*5;
 if(Math.abs(x)<48&&Math.abs(y)<90)return;
 if(s===5||s===10){
  const col=s===5?'#ffb15e':'#ff608a';
  if(j%3===1)radiance(x,y,6,col,.52);
  facet(x,y,2.1+j%3,1.1,-1.19,col)
 }else if(s===6){
  radiance(x,y,6+j%4,'#42f4b1',.4);dot(x,y,1.35,'#ceffeb')
 }else if(s===8){
  facet(x,dy,3.5,1.5,tm*.4+j,'#cce5fec8')
 }else{
  const light=s===9&&dx>0?'#90d8ff':'#ffde88';
  fxStar(x,dy,2+1.4*Math.sin(tm*2+j),light,tm*.48)
 }
}
let previousSilhouette=null;
const shotsToLand=new WeakMap();
function visualBeast(kind,hit,wave,t){
 const n=1+kind+(hit&&!reduceFX?5:0),key='e'+n;
 const [, , w,h]=visualCells[key],size=[29,34,34,31,26][kind];
 const wide=hit&&!reduceFX&&kind===1?.89:1;
 local(0,kind===1?1:0,1,(reduceFX||hit)?0:Math.sin(t*4.5)*[.063,.16,.035,.11,.14][kind]);
 artStamp(key,0,0,size*wide,size*h/w*wide);
 c.restore()
}
function visualBlast(f,p,q){
 const span=f.r*2.13*(.28+.72*easeOut(unit(p*3.2)));
 if(p<.66){
  radiance(0,0,span*.56,'#ff7326',q*.58);
  artStamp('c4',0,-p*f.r*.22,span,span,unit((.66-p)*3.6),f.seed*1.63);
 }
 if(!reduceFX){
  const n=fxDensity>.65?8:4;
  for(let i=0;i<n;i++){
   const a=TAU*i/n+f.seed,rr=f.r*(.76+.21*Math.cos(8*i))*easeOut(p*1.1);
   facet(Math.cos(a)*rr,Math.sin(a)*rr+f.r*(p*p*.34-.16*p),(.33+q)*5,2*q,a,i%2?'#ff8527':'#ffe592')
  }
 }
}
function visualIce(f,p,q){
 const r=23+199*easeOut(unit(p*1.55)),rot=f.seed%5;
 artStamp('c5',0,0,2*r,2*r,.66*unit(q*3),rot);
 if(!reduceFX){
  for(let j=0;j<6;j++){
   const k=j*TAU/6+rot+.53;
   const u=unit((p-.065*(j%3))*2.5),a=Math.sin(Math.PI*unit(u*.65+p*.35));
   const dx=Math.cos(k)*r*.72,dy=Math.sin(k)*r*.72;
   if(a>.08)artStamp('c6',dx,dy,35*a,30*a,.82*a,k+1.57)
  }
 }
}
function visualSurge(f,p,q){
 const u=easeOut(unit(p*1.34)),r=22+258*u;
 const amp=unit(p*9)*unit(q*3.25);
 const angle=f.seed*.77+(reduceFX?0:p*.31);
 const g=c.createRadialGradient(0,0,.53*r,0,0,r);
 stops(g,['#0cadab00','#2ad9cc4b','#92fffe55','#65c7ff00']);dot(0,0,r,g);
 artStamp('c7',0,0,2.17*r,2.17*r,amp*.96,angle);
 if(reduceFX)return;
 for(let i=0;i<(fxDensity>.63?8:5);i++){
  const a=i*TAU/(fxDensity>.63?8:5)+angle*.7;
  const m=r*(.79+.11*Math.sin(i*23+p*9));
  const w=Math.min(65,r*.42)*(.9+.24*Math.sin(i*3+p*19));
  artStamp('c8',Math.cos(a)*m,Math.sin(a)*m,w,w*.5,amp*.88,a+1.38)
 }
}
function afterWaves(f,p,q){
 if(!visualImages.c)return;
 const s=f.boss?1.8:1;
 if(f.count>1)artStamp('c8',0,-p*12,(40+16*easeOut(p))*s,25*s,.88*q,f.angle+1.57)
 else artStamp('c3',0,4,42*s*(.58+easeOut(p)),14*s,.92*q);
}
function splashMark(e,boss,delay){
 if(!boss&&effects.length>25){
  const area=Math.floor((Math.atan2(e.y,e.x)+Math.PI)*8/Math.PI);
  const a=effects.find(f=>f.type==='burst'&&f.area===area&&f.age<=0&&!f.boss);
  if(a){a.count++;a.x+=(e.x-a.x)/a.count;a.y+=(e.y-a.y)/a.count;return}
 }
 addFx('burst',e.x,e.y,boss?bossTone[run.stage]:['#ff83bf','#77d9ff','#ff8454','#d8ff65','#ba9bff','#a08aff'][e.kind],boss?.75:.46,{boss,age:-delay,area:Math.floor((Math.atan2(e.y,e.x)+Math.PI)*8/Math.PI),count:1,angle:Math.atan2(e.y,e.x)});
}
function visualHitFrame(f,delta){
 if(f.type!=='beam'||!f.victim||f.landed)return;
 const stamp=.205*f.dur;
 if(f.age+delta<stamp){
  if(f.victim.hp<=0&&f.victim.kind<5&&!f.victim.arm&&visualImages.e){
   c.save();c.globalAlpha*=.86;local(f.x,f.y);c.scale(f.x>0?-1:1,1);visualBeast(f.victim.kind,false,0,clock);c.restore();c.restore()
  }
  return
 }
 f.landed=true;
 const a=f.victim;
 fxHits.set(a,{t:clock,strong:f.crit||f.flare,dx:Math.cos(a.a),dy:Math.sin(a.a)});
 if(f.main&&(f.crit||f.flare)){sound('crit');if(!reduceFX)shake=Math.max(shake,f.flare?.104:.062)}
}
// Saved only on this browser, isolated from other GitHub Pages games.
const pageMemory={
 getItem(k){
  const raw=window.localStorage.getItem(k);
  if(!raw)return null;
  const d=JSON.parse(raw);
  if(!Number.isSafeInteger(d.pearl)||!Array.isArray(d.lab)||d.lab.length!==6||
     !Array.isArray(d.wins)||!Number.isInteger(d.stage)||d.stage<0||d.stage>10||
     /[<>]|__proto__|prototype|constructor/.test(JSON.stringify(d)))throw Error('Invalid voyage');
  return raw
 },
 setItem(k,value){
  const d=JSON.parse(value);
  delete d.rewardRequest;
  const next=JSON.stringify(d);
  if(window.localStorage.getItem(k)!==next)window.localStorage.setItem(k,next)
 }
};

(function(){// Upgrade IDs are also used by v1 saves. Never reorder entries 0..2.
const shops=[
['화력','power','#ffbd82',[0,1,3,4,5,6]],
['특수','bolt','#cda5ff',[7,8,9,10,11,12]],
['방어','heart','#79e7dd',[2,13,14,15,16,17]],
['자원','sun','#ffe083',[18,19,20,21,22,23]]
];
// Index 3 and the upgrade IDs are part of existing save data.
const seaPower=[1.075,1.99,2.14,3.95,2.55,3.35,3.47,4.02,4.12,4.60,5.85];
const bossPower=[1.21,2.13,2.23,1,2.82,4.04,4.25,5.14,5.44,5.66,8.01];
const seaDamage=[1.05,1.12,1.2,1,1.28,1.36,1.42,1.5,1.56,1.62,1.7];
const slope7=[1.46,2.39,2.60,0,3.06,4.61,4.65,5.72,6.10,6.35,8.08];
const pearlStep=[0,1,2,0,3,4,5,6,7,8,10];
// name, icon, base price, linear term, cap, explanation, quadratic term
const upgrades=[
['공격력','power',14,3,Infinity,'주 광선과 특수 공격의 기준 피해입니다. 집광 렌즈를 연구하면 전투 강화 한 단계의 효과도 커집니다.',.30],
['연사','rate',18,4,Infinity,'초당 발사 횟수입니다. 10단계까지는 단계당 0.025회, 이후 20·30·50·100단계를 지나면서 증가폭이 작아집니다.',.35],
['보강','heart',16,3,Infinity,'최대 내구도가 5 늘어나고 즉시 8 회복합니다.',.29],
['치명 확률','crit',17,3,80,'주 광선과 추가 광선에 적용됩니다. 샛별과 연구를 포함해 기본 확률은 최대 85%입니다.',.32],
['치명 배율','star',19,3.6,Infinity,'치명타가 적중할 때의 배율입니다. 치명 확률 5단계에서 기본 배율이 1.8배로 오릅니다.',.29],
['사거리','orb',15,4,30,'자동 공격 반경이 2씩 늘어납니다. 사거리 밖의 적도 직접 누르면 조준할 수 있습니다.',.32],
['거인 사냥','poison',20,4,100,'보스 피해가 단계당 4%p 증가합니다. 포효 차단 피해는 고정입니다.',.36],
['다중 광선','split',34,16,15,'다른 적에게 쏘는 추가 광선 수입니다. 단계마다 피해도 증가합니다. 주 대상 하나만 남아도 5단계부터 추가 광선을 모아 쏩니다.',1.55],
['전류','bolt',26,10,20,'주 광선 세 발마다 한 적에서 가장 가까운 다음 적으로 이동합니다. 같은 전류가 동일한 대상을 두 번 거치지 않습니다.',1.08],
['폭발','fire',24,8,100,'착탄 지점 주변의 다른 적에게 주는 피해입니다. 8단계부터 주 광선이 땅에 남긴 불꽃이 다시 터집니다.',.72],
['냉각','ice',28,8,40,'명중한 적의 이동과 공격을 1.8초간 늦춥니다. 단계마다 서리 고리 주기가 0.24초 줄어듭니다. 최소 주기는 3초입니다.',.81],
['화상','fire',20,7,Infinity,'한 겹당 초당 피해입니다. 주 광선은 3초, 추가 광선은 1.5초간 태웁니다. 다시 맞히면 지속 시간이 갱신됩니다.',.56],
['공전 칼날','orb',34,15,12,'등대 주변을 도는 칼날 수입니다. 매 단계 회전 속도와 접촉 피해가 올라갑니다.',1.45],
['장갑','lock',18,5,80,'보호막에 닿기 전에 받는 피해를 줄입니다. 피해 감소율은 최대 60%입니다.',.42],
['보호막','moon',20,4,Infinity,'즉시 보호막을 4 얻고 파도가 시작될 때마다 다시 충전합니다.',.40],
['자동 수리','heal',22,5,Infinity,'3초마다 내구도를 회복합니다. 재생의 샘 효과가 포함됩니다.',.6],
['반사','reload',19,4,100,'공격해 온 적에게 등대 공격력에 비례한 피해를 돌려줍니다.',.37],
['흡수','pearl',22,6,100,'적을 다섯 마리 처치할 때마다 표시된 만큼 내구도를 회복합니다.',.7],
['현상금','coin',24,6,100,'영구 처치 보너스까지 적용한 뒤 표시된 비율만큼 별빛을 더 얻습니다. 소수점은 다음 처치로 넘어갑니다.',.58],
['보급','ship',20,5,100,'파도마다 지급하는 별빛입니다. 보급 항로 연구가 포함되며 금빛 조류는 별도입니다.',.60],
['이자','chart',18,6,30,'파도 방어 후 보급을 더한 잔액에 이자가 붙습니다. 한도와 이율은 금고 연구로 늘어납니다.',.74],
['보물 상자 강화','sun',14,5,80,'보물 상자 하나당 받는 별빛이 4개 늘어납니다. 자동 수거는 연구실의 게임 편의에서 해금합니다.',.52],
['해일 충전','wave',20,6,50,'해일의 자연 충전 속도가 증가합니다. 달의 심장 효과도 추가됩니다.',.62],
['강화 비용 할인','lab',28,7,50,'다른 전투 강화의 별빛 비용을 줄입니다. 영구 할인은 남은 가격에 적용됩니다.',.71]
];

const combos=[
['유성우',7,2,9,2,'추가 광선도 폭발합니다.','split'],
['열충격',10,2,11,2,'냉각과 화상이 겹친 적이 피해를 15% 더 받습니다.','ice'],
['천둥 벼림',1,4,8,2,'전류가 두 발마다 발동하며 전이 피해가 공격력의 15%만큼 늘어납니다.','bolt'],
['일점 돌파',3,3,6,2,'보스에 대한 주 광선의 치명타 확률이 20%p 오릅니다.','crit'],
['가시 성벽',14,2,16,2,'보호막을 맞히면 반사 피해가 2배가 됩니다.','heart'],
['금빛 조류',19,2,20,2,'이자 한도가 두 배가 되고 매 파도에 별빛 6을 더 받습니다.','coin'],
['파도 칼날',12,2,22,2,'해일이 적의 탄을 지우고 5초 동안 칼날 피해를 2배로 높입니다. 칼날 12단계부터 3배입니다.','wave'],
['불굴',2,3,15,2,'내구도가 절반 미만이면 자동 수리량이 2배가 됩니다.','heal']
];
const steps=[1,3,5];
const rank=n=>n>=5?3:n>=3?2:n>=1?1:0;
const traits={
3:['crit','샛별',['확률 +1%p','확률 +2%p','확률 +3%p · 기본 배율 1.8배']],
7:['split','분광 렌즈',['추가 광선 1발','추가 광선 2발','남는 광선당 주 대상에 16% 추가 피해']],
8:['bolt','연쇄 번개',['가장 가까운 적에게 전이','최대 2명에게 전이','전이에 맞은 일반 적 0.35초 기절']],
9:['fire','불꽃 탄환',['폭발 반경 29','폭발 반경 36','반경 43 · 주 폭발로 일반 적 밀어내기']],
10:['ice','서리 고리',['1.5초간 25% 둔화','2초간 35% 둔화','1.5초간 빙결']],
11:['fire','잿불',['화상 부여 · 받는 피해 +2.5%','최대 2겹 · 받는 피해 +5%','처치 시 주변 2명에게 확산 · 받는 피해 +7.5%']],
12:['orb','궤도 위성',['칼날 1개','칼날 2개','칼날 3개 · 일반 적을 2초마다 밀어냄']],
15:['heal','재생의 샘',['수리량 +1','수리량 +2','수리량 +3']],
18:['coin','별빛 채집',['처치 보상 +3%p','처치 보상 +6%p','처치 보상 +9%p']],
22:['moon','만월',['해일 피해 1.1배','해일 피해 1.2배','해일 피해 1.3배']]
};
const talents={
7:[[8,'추가 광선이 뒤의 적 1명을 관통'],[12,'남는 광선당 집중 피해 26%'],[15,'추가 광선 6발']],
8:[[8,'마지막 적에서 주 대상으로 되돌아와 65% 피해'],[12,'전이 대상당 귀환 피해 +8%p'],[20,'한 번에 10명까지 연결']],
9:[[8,'0.3초 뒤 폭발 피해의 55%로 재폭발'],[12,'재폭발 반경 35% 증가']],
10:[[8,'얼어붙은 적에게 주 광선 명중 시 얼음 파편 폭발'],[12,'파편에 닿은 적도 1.8초간 둔화']],
11:[[8,'최대 3겹 · 세 겹에서 불꽃이 터져 75% 피해'],[12,'불씨가 주변 4명으로 확산']],
12:[[8,'칼날 4개 · 다시 타격하는 시간 0.38초'],[12,'칼날 6개 · 파도 칼날 조합 발동 중 접촉 피해 3배']]
};
const round2=x=>Math.round(x*100)/100;
function rapid(n){
 const b=(start,end)=>Math.max(0,Math.min(end,n)-start);
 return b(0,10)*.025+b(10,20)*.020+b(20,30)*.015+b(30,50)*.010+b(50,100)*.005+.25*Math.log1p(Math.max(0,n-100)/50)
}
const splitFactor=n=>.23+.023*n, arcFactor=n=>.32+.028*n;
const explosionRadius=n=>[0,29,36,43][rank(n)]+Math.min(15,Math.max(0,n-5));
function valueAt(v,i,n){
switch(i){
case 0:return Math.round((10+.70*n+(.62+.015*n)*v.tech[0])*1000)/1000;
case 1:return Math.round((1.35+rapid(n)+.022*v.tech[1])*1000)/1000;
case 2:return 100+8*v.tech[2]+5*n;
case 3:return Math.min(85,round2(5+v.tech[5]*.55+rank(n)+n*.75));
case 4:return round2((v.lv[3]>=5?1.8:1.6)+n*.065);
case 5:return 145+n*2;
case 6:return n*4;
case 7:return n?1+[3,6,9,12,15].filter(t=>n>=t).length:0;
case 8:return Math.ceil(n/2);
case 12:return n?1+[3,5,8,10,12].filter(t=>n>=t).length:0;
case 18:return n*5+rank(n)*3;
case 9:return n?round2(6+5*n):0;
case 10:return n?round2(5+n*1.4):0;
case 11:return n?round2(4+n*3.5):0;
case 13:return round2(60*n/(n+23)*103/80);
case 14:return n*4;
case 15:return n+rank(n);
case 16:return n*11;
case 17:return n;
case 19:return n*4+2*(v.econ?.[1]||0);
case 20:return round2(n*(1+.04*(v.econ?.[2]||0)));
case 21:return 9+n*4+(v.benefits?.navigator?5:0);
case 22:return n*5;
case 23:return round2(n*.6)
}
}
const units=['','/초','','%','배','','%','발','명','%','%','%','개','%','','','%','','%','','%','','%','%'];

function quote(v,i,bulk=1){
let start=v.lv[i],limit=upgrades[i][4],count=0,cost=0;
for(let n=start;n<limit&&count<bulk;n++){
let price=v.cost(i,n);
if(count&&cost+price>v.gold)break;
cost+=price;count++;
if(cost>v.gold)break
}
return {cost,count,can:count>0&&cost<=v.gold,now:valueAt(v,i,start),after:valueAt(v,i,start+count)}
}
const Workshop={slope7,seaPower,bossPower,seaDamage,pearlStep,splitFactor,arcFactor,explosionRadius,talents,steps,rank,traits,shops,upgrades,combos,round2,valueAt,units,quote};
if(typeof module!=='undefined')module.exports=Workshop;
;window.Workshop=Workshop})();;
'use strict';
const {slope7,seaPower,bossPower,seaDamage,pearlStep,splitFactor,arcFactor,explosionRadius,talents,steps,rank,traits,upgrades,combos,valueAt,quote}=typeof module!=='undefined'?require('./workshop'):window.Workshop;
const TAU=Math.PI*2, clamp=(x,l,h)=>Math.max(l,Math.min(x,h)),pick=(arr,r=Math.random())=>arr[Math.floor(r*arr.length)];
const seas=[
['별가루 만','고요한 바다를 지키는 첫 번째 밤','달그림자 크라켄'],
['산호 해협','산호탑을 눌러 보호막을 깨세요','산호 군주'],
['빙하의 끝','해일로 유빙을 깨세요','설원의 포식자'],
['끝없는 밤','4파도마다 보스와 두 위협이 등장','심연의 왕'],
['폭풍 해구','전령을 조준하고 해일로 낙뢰를 막으세요','폭풍의 군주'],
['화산 군도','분화구 안에 적을 붙잡으세요','용암의 군주'],
['망자의 바다','영혼이 되살아나기 전에 정화하세요','망령 선장'],
['황금 항로','보물선을 쫓고 별빛을 되찾으세요','해적왕 모르칸'],
['거울 해역','금빛 별이 붙은 본체를 조준하세요','거울의 여왕'],
['쌍월 해협','태양과 달의 수호자가 함께 공격합니다','쌍둥이 수호자'],
['월식의 심연','봉인을 견디고 월식을 끝내세요','달을 삼킨 자']
];
const labs=[
['집광 렌즈','기본 공격력','0.62',12,120,'power'],
['태엽 장치','초당 공격 횟수','0.022',13,70,'rate'],
['석조 기초','기본 내구도','8',10,100,'heart'],
['별빛 저금통','시작 별빛','10',5,20,'sun'],
['달의 심장','해일 충전 속도','2.5%',12,36,'moon'],
['광학 조준경','기본 치명 확률','0.55%p',13,50,'star']
];
// IDs 6–16 belong to timed convenience jobs. Keep them and the six-slot lab save intact.
const market=[
 ['별빛 채집','처치 별빛','6%',15,60,'coin'],
 ['보급 항로','파도마다 별빛','2',12,50,'ship'],
 ['금고 확장','이자 단계당 한도·이율','',13,25,'chart'],
 ['강화 기술','전투 강화 비용','0.5%',16,40,'lab'],
 ['군집 사냥','빅웨이브 처치 별빛','12%',14,40,'split'],
 ['보스 현상금','보스 처치 별빛','14%',13,40,'poison'],
 ['심해 채굴','보스 파도 진주','10%',16,30,'pearl']
];
function marketRanks(m){return market.map((d,k)=>clamp(Math.trunc(m.econ7?.[k])||0,0,d[4]))}
function raiseStudy(m,i){
 if(i<6)m.lab[i]++;
 else if(i>=17){m.econ7=marketRanks(m);m.econ7[i-17]++}
}

const forms={
flare:['태양 등대','네 번째 발사마다 주 광선이 2.2배, 추가 광선이 1.7배 피해를 줍니다.','한 번에 큰 피해를 주는 집중 공격','#ff9765','fire'],
tide:['해류 등대','매 네 번째 피격을 무효화하고 해일을 4% 충전합니다.','장기전과 생존에 유리','#74f1d1','heart'],
nova:['성운 등대','2.6초마다 적이 가장 많이 모인 곳에 별을 떨어뜨립니다.','주변까지 공격력의 85% 피해','#c8aaff','star']
};
function hazard(w,stage){
if(w<3||stage===3&&w%4===0||stage!==3&&(w===6||w===12))return '';
return ['rush','shell','spit'][(w+stage)%3]
}
const warnings={rush:'가오리 돌진 · 냉각으로 제동',shell:'장갑 게 · 화상 또는 치명타로 돌파',spit:'독침 포격 · 보호막과 반사 추천'};
const creatures=[
['물방울 해파리',16,13,4,4],['날개가오리',11,24,3,4],['바위 게',50,9,9,7],
['독침 복어',27,14,4,6],['유령 해마',34,17,7,6],['크라켄',440,6,15,32]
];
function fresh(){return {pearl:0,lab:labs.map(()=>0),wins:[0,0,0,0],sound:true,music:true,shake:true,speed:1,stage:0,save:null}}
const labCost=(i,n)=>Math.round(labs[i][3]*(1+.4*n+.064*n*n));
const conveniences=[
['게임 속도','최고 배속','rate',[12,21,34,50,72,98]],
['연구비 할인','전투·자원 및 저금통','coin',[15,24,35,50,70,90]],
['진주 보너스','파도 방어 보상','pearl',[15,30,55,90]],
['방치 보상 상한','최대 누적 시간','moon',[10,17,26,39]],
['방치 효율','시간당 진주','star',[15,34,64]],
['자동 강화','별빛으로 강화','reload',[35]],
['룬 장착칸','동시 장착','star',[75,150,250]],
['룬 조각 보너스','뽑기당 추가','bag',[30,55,95]],
['룬 공명','대기시간 단축','moon',[35,60,100]],
['연구시설 확장','동시 연구','lab',[40,100,200,400]],
['보물 상자 자동 수거','놓친 상자','bag',[35]]
];
const plans=['꺼짐','균형','화력','생존','맞춤'];
const planIds=[
[],
[0,1,7,2,0,10,9,15,1,8,12,14,6,3,11,13,22,17,4],
[0,1,7,0,9,1,8,3,0,6,4,10,7,11,12,22,5,15],
[2,14,0,7,15,10,1,12,16,0,13,11,14,9,7,15,2,17,22]
];
function utility(m,k){return clamp(Math.trunc(m?.utility?.[k])||0,0,conveniences[k][3].length)}
function autoPlan(m){if(m.plan===4&&!customMode(m))return 0;return utility(m,5)&&Number.isInteger(m.plan)&&plans[m.plan]?m.plan:0}
function paceLevel(m){const cap=utility(m,0);return clamp(Number.isInteger(m?.pace)?m.pace:cap,0,cap)}
function playRate(v){return 1+paceLevel(v?.meta)/3}
const speedText=n=>String(+n.toFixed(2));
const speedName=n=>speedText(1+n/3)+'배';
const rankOf=(m,i)=>i>=17?marketRanks(m)[i-17]:i<6?m.lab[i]:utility(m,i-6);
const maxOf=i=>i>=17?market[i-17][4]:i<6?labs[i][4]:conveniences[i-6][3].length;
function researchPrice(m,i,n=rankOf(m,i)){
if(n>=maxOf(i))return Infinity;
const factor=Math.min(10,5+n);
if(i>=6&&i<17)return factor*conveniences[i-6][3][n];
const raw=i>=17?Math.round(market[i-17][3]*(1+.42*n+.074*n*n)):labCost(i,n)*(i===3?factor:1);
return Math.max(1,Math.floor(raw*(100-utility(m,1)*2)/100))
}
const studyTabs=[[0,1,5,2,4,17,18,19,20,21,22,23],[15,6,3,7,8,9,10,11,16,12,13,14]];

function canResearch(m,tab){
if(tab===undefined)return canResearch(m,0)||canResearch(m,1);
if(tab===1&&jobs(m).length>=facilities(m))return false;
return studyTabs[tab].some(i=>!jobs(m).some(j=>j[0]===i)&&researchPrice(m,i)<=m.pearl)
}
function utilityText(k,n){
return [speedName(n),n?'−'+2*n+'%':'0%',n?'+'+5*n+'%':'0%',(4+n)+'시간',(1+n)+'개',n?'해금':'잠김',(2+n)+'칸','+'+n+'개',3*n+'%',(1+n)+'칸',n?'자동 수거':'소멸'][k]
}
const hour=3600000;
function pearlsAt(m,now=Date.now()){
const p=m.pond;
const since=Number.isSafeInteger(p?.at)&&p.at>0?p.at:now;
const limit=(4+utility(m,3))*hour;
const elapsed=clamp(Number(p?.time)||0,0,limit);
const dt=clamp(now-since,0,limit-elapsed);
const value=clamp(Math.trunc(p?.value)||0,0,32*hour)+dt*(1+utility(m,4));
return {at:Math.max(since,now),time:elapsed+dt,value,ready:Math.floor(value/hour),full:elapsed+dt>=limit}
}
function bankIdle(m,claim=false,now=Date.now()){
const p=pearlsAt(m,now);
m.pond={at:p.at,time:claim?0:p.time,value:claim?p.value%hour:p.value};
if(claim)m.pearl+=p.ready;
return p.ready
}
const wavePearls=(stage,w,boss)=>[3,5,8,10,11][Math.min(4,stage)]+(w>=4?1:0)+(w>=8?1:0)+(boss?6+stage*2:0);
function foldBlessings(v){
for(const [i,[key]] of Object.entries(traits)){
const oldRank=clamp(Math.trunc(Number(v.r?.[key]))||0,0,3);
v.lv[i]=Math.max(v.lv[i],steps[oldRank-1]||0)
}
v.nextFrost=v.nextFrost??v.next?.ice??v.t+.5;
if(v.r)for(let e of v.enemies){
if(e.poison>0)e.burn=Math.max(e.burn||0,e.poison);
if(e.slow>0&&v.r.ice)e.frost=e.slow;
delete e.poison
}
delete v.r;delete v.choices;delete v.reroll;delete v.next;
if(v.phase==='draft')v.newWave()
}
const deviceInfo=[
['공명 렌즈','star','#ffc172',1],
['해일 축전기','wave','#64f2df',1],
['수호 위성','orb','#bbacff',2]
];
function deviceLimit(m){return m.wins[2]?6:m.wins[1]?4:m.wins[0]?2:0}
function deviceOpen(m,k){return !!deviceInfo[k]&&!!m.wins[deviceInfo[k][3]-1]}
function deviceRank(m,k){return clamp(Math.trunc(m.tuning?.[k])||0,0,deviceLimit(m))}
function loadout(m){
if(!deviceLimit(m))return -1;
return Number.isInteger(m.device)&&deviceOpen(m,m.device)?m.device:0
}
const devicePrice=n=>[18,30,46,65,88,116][n];
const deviceValue=(k,n)=>k===0?90+n*12:k===1?10+n*4:9-.5*n;
const seaBrief=[
'첫 해역을 지키면 보조 장치 2종이 열립니다.',
'산호탑을 누르면 집중 공격합니다. 연결된 적은 피해를 절반만 받습니다. 탑을 부수면 연결된 적이 기절합니다. 4.5초 안에 파괴하면 별빛 4개와 해일 7%를 추가로 얻습니다.',
'유빙이 등대에 닿기 전에 해일로 깨세요. 불타는 적을 처치하거나 공전 칼날로 유빙을 깎을 수 있습니다. 충돌 2.5초 이내에 깨면 해일이 5% 더 충전됩니다.',
'산호탑과 유빙이 번갈아 나타납니다. 4파도마다 보스와 두 위협이 함께 옵니다.',
'전령 해마를 조준하면 피해 감소가 풀립니다. 제한 시간 안에 처치하거나 해일로 낙뢰를 끊으세요. 보스는 체력이 절반이 되면 직접 폭풍을 부릅니다.'
];
seaBrief.push(
 '붉은 원이 차면 폭발합니다. 냉각과 해일로 적을 범위 안에 붙잡으세요. 용암에 닿은 가오리는 잠시 강해집니다. 보스가 약해질수록 분화가 빨라집니다.',
 '청록색 불꽃은 4초 뒤 한 번만 부활합니다. 주변에 폭발·전류를 일으키거나 해일로 정화하세요. 망령 선장이 흡수한 영혼은 보호막과 유령 군단이 됩니다.',
 '금색·청색 돛은 각각 별빛과 진주를 싣고 옵니다. 원이 닫히기 전에 처치하세요. 붉은 돛은 별빛을 훔치며 수송선과 해적왕의 호위를 잡으면 되찾습니다. 황금 고래는 희귀 보물입니다.',
 '분신은 본체가 쓰러지면 사라집니다. 별이 붙은 본체를 조준하세요. 보라색 반사막은 주 광선을 반사합니다. 치명타·해일로 깨거나 사라질 때까지 다른 적을 노리세요.',
 '태양은 돌진하고 주변 적을 강화합니다. 달은 후방에서 회복시키며 포격합니다. 달부터 없애면 태양이 폭주하고, 태양부터 쓰러뜨리면 달이 5초 후 한 번 되살립니다.',
 '5파도마다 위협이 바뀝니다. 산호·돌진 → 유빙·화산 → 영혼·낙뢰 → 분신·약탈 → 쌍둥이. 26~28파도는 룬이 봉인되고 29파도에 풀립니다. 최후의 월식은 해일 또는 보스 3회 터치로 차단하세요.'
);
const runePrice=20;
const tiers=[['일반','#c6d7ed',40],['고급','#87e9be',27],['희귀','#82cbff',18],['전설','#ffcf69',10],['신화','#ff99b9',5]];
const marksNeeded=[1,6,12,24,48];
const runeTypes=[
['화염','fire',4,10],['냉기','ice',4,13],['번개','bolt',4,9],['바람','reload',4,11],['대지','lock',4,14],['달빛','moon',4,12],
['섬광','sun',0,11],['망원','orb',0,12],['수선','heal',0,15],['물결','wave',0,14],
['쌍성','split',1,11],['서리','ice',1,12],['장벽','heart',1,14],['추격','rate',1,10],
['광맥','bolt',2,10],['유성','star',2,12],['속박','lock',2,11],['흡수','poison',2,14],['반발','reload',2,13],
['혜성','crit',3,10],['심판','power',3,12],['장막','moon',3,16],['폭풍','orb',3,13],['샘물','heal',3,14]
];
const tier=i=>tiers[runeTypes[i][2]],runeSlots=m=>2+utility(m,6);
const runeIds=runeTypes.map((_,i)=>i);
function shards(m,i){
if(m.shards)return Math.max(0,Math.trunc(m.shards[i])||0);
if(i>=6)return 0;
return marksNeeded.reduce((a,_,j)=>a+3*(1<<j)*clamp(Math.trunc(m.runes?.[i*5+j])||0,0,16),0)
}
const runeLevel=(m,i)=>marksNeeded.filter(k=>shards(m,i)>=k).length;
const ownedRunes=m=>runeIds.filter(i=>shards(m,i)>0).sort((a,b)=>runeTypes[b][2]-runeTypes[a][2]||shards(m,b)-shards(m,a)||a-b);
function rack(m){
 const seen=new Set();
 return Array.from({length:runeSlots(m)},(_,k)=>{
  const i=m.mount?.[k];
  if(!Number.isInteger(i)||!runeTypes[i]||seen.has(i)||!runeLevel(m,i))return null;
  seen.add(i);return i
 })
}
const equipped=m=>rack(m).filter(i=>i!==null);
function keepRack(m,a){
 while(a.length&&a[a.length-1]===null)a.pop();
 m.mount=a;return true
}
function putRune(m,k,i){
 const a=rack(m);
 if(!Number.isInteger(k)||k<0||k>=a.length||a[k]===i)return false;
 if(i!==null){
  if(!Number.isInteger(i)||!runeTypes[i]||!runeLevel(m,i))return false;
  const from=a.indexOf(i);
  if(from>=0)a[from]=a[k]
 }
 a[k]=i;return keepRack(m,a)
}
function mountRune(m,i){
 const a=rack(m),k=a.indexOf(i);
 return k>=0?putRune(m,k,null):putRune(m,a.indexOf(null),i)
}
const canDraw=m=>runeIds.some(i=>runeLevel(m,i)<5);
const drawSize=(m,paid)=>(paid?5:3)+utility(m,7);
function pools(m){
const pool=tiers.map((t,k)=>[k,t[2],runeIds.filter(i=>runeTypes[i][2]===k&&runeLevel(m,i)<5)]).filter(a=>a[2].length);
return [pool,pool.reduce((n,a)=>n+a[1],0)]
}
function rollShard(m){
const [pool,total]=pools(m);
if(!total)return -1;
const [r,s]=crypto.getRandomValues(new Uint32Array(2));
let p=r/4294967296*total;
const a=pool.find(t=>(p-=t[1])<0)[2];
return chooseRune(m,a,s/4294967296)
}
function grantShard(m,i,qty){
if(!Number.isInteger(i)||!runeTypes[i]||runeLevel(m,i)>=5||!Number.isSafeInteger(qty)||qty<1)return false;
const before=runeLevel(m,i),set=rack(m);
m.shards=runeIds.map(k=>shards(m,k));m.shards[i]+=qty;
if(!before&&set.includes(null))set[set.indexOf(null)]=i;
keepRack(m,set);
if(m.wish===i&&runeLevel(m,i)>=5)m.wish=-1;
return [i,qty,before,runeLevel(m,i)]
}
const gradeBonus=i=>runeTypes[i][2]*3;
const runeCycle=(i,n,boost)=>Math.round((runeTypes[i][3]-.5*(n-1))*(100-gradeBonus(i))*(100-3*boost)/100)/100;
function loadRunes(m){return equipped(m).map((i,j)=>[i,runeLevel(m,i),3+1.8*j,0])}
const potency=(i,n)=>[50+10*n,90+20*n,58+12*n,52+11*n,5+2*n,5+2*n,
34+6*n,40+7*n,1+n,1+n,28+6*n,100+30*n,3+n,56+9*n,
80+10*n,36+8*n,100+25*n,50+10*n,10+4*n,
70+10*n,120+20*n,45+15*n,40+8*n,3+n][i];
function runeInfo(i,n,short=false){
const x=potency(i,n),s=x/100+'초',p=x+'%',burn=12+3.5*n,bolts=3+Math.ceil(n/2);
const hit='등대 공격력의 '+p+'만큼 피해를 줍니다.';
const near=k=>'가까운 적 최대 '+k+'명에게 각각 '+hit;
const slow='이동·공격 속도를 45% 낮춥니다.';
const dmg='공격력의 '+p+' 피해',repair='내구도 +'+x,charge='해일 충전 +'+p,shield='보호막 +'+x;
if(short)return [
dmg+' · 화상 초당 '+burn+'% · 재폭발 '+(2*burn)+'%', '기절·감속 '+s,
'최대 '+bolts+'명 · '+dmg,dmg+' · 밀어내기 '+(15+4*n),shield+' · 피해 '+(40+10*n)+'%',
charge+' · 다음 해일 피해 +'+(9+3*n)+'%',dmg,dmg,repair,charge,
dmg,'감속 '+s,shield,dmg,dmg,dmg,'기절·감속 '+s,dmg+' · 내구도 +'+(n+1),'밀어내기 '+x,
dmg,dmg+' · 보스 피해 '+2*x+'%','무적 '+s+' · 보호막 +'+(n+3),dmg,repair+' · '+charge
][i];
switch(i){
case 0:return '가장 가까운 적과 주변 적에게 공격력의 '+p+' 피해를 줍니다. 첫 대상은 3초간 매초 '+burn+'%의 화상 피해를 받습니다. 생존 시 '+(2*burn)+'% 피해로 재폭발합니다.';
case 1:return '사거리 안의 일반 적을 모두 '+s+'간 기절시킵니다. 보스의 이동·공격 속도는 같은 시간 동안 45% 감소합니다.';
case 2:return '산호탑을 우선해 가까운 적 최대 '+bolts+'명에게 각각 공격력의 '+p+'만큼 피해를 줍니다. 산호탑에는 2배의 피해를 줍니다.';
case 3:return '가장 가까운 적을 향해 부채꼴 범위에 공격력의 '+p+'만큼 피해를 주고, 일반 적을 '+(15+4*n)+'만큼 밀어냅니다.';
case 4:return '등대 주변의 적에게 각각 공격력의 '+(40+10*n)+'%만큼 피해를 주고 보호막을 최대 '+x+'만큼 보충합니다.';
case 5:return '달빛 해일을 '+p+' 충전하고 다음 해일의 피해를 '+(9+3*n)+'% 높입니다. 피해 증가 효과는 중첩되지 않습니다.';
case 6:return '등대에 가장 가까운 적 1명에게 '+hit;
case 7:return '사거리 안에서 등대와 가장 먼 적 1명에게 '+hit;
case 8:return '등대 내구도를 '+x+'만큼 회복합니다. 내구도가 가득 차 있으면 발동하지 않습니다.';
case 9:return '달빛 해일을 '+p+' 충전합니다. 이미 완전히 충전된 상태에서는 발동하지 않습니다.';
case 10:return near(2);
case 11:return '산호탑을 제외하고 가장 가까운 적 최대 2명의 이동·공격 속도를 '+s+'간 45% 낮춥니다.';
case 12:return '등대의 보호막을 최대 '+x+'만큼 보충합니다. 보호막이 먼저 피해를 흡수해 내구도를 지킵니다.';
case 13:return '사거리 안에서 기본 이동 속도가 가장 빠른 적 1명에게 '+hit;
case 14:return '사거리 안에 산호탑이 있으면 탑에 공격력의 '+(2*x)+'%만큼, 없으면 가장 가까운 적 1명에게 공격력의 '+p+'만큼 피해를 줍니다.';
case 15:return near(3);
case 16:return '산호탑을 제외한 가장 가까운 적 1명을 '+s+'간 기절시킵니다. 보스는 기절 대신 같은 시간 동안 이동·공격 속도가 45% 감소합니다.';
case 17:return '가장 가까운 적 1명에게 공격력의 '+p+'만큼 피해를 주고 등대 내구도를 '+(n+1)+'만큼 회복합니다.';
case 18:return '등대 주변의 일반 적을 모두 '+x+'만큼 밀어냅니다. 보스와 산호탑에는 효과가 없습니다.';
case 19:return '현재 체력이 가장 높은 적 1명과 그 주변의 적에게 각각 '+hit;
case 20:return '최대 체력이 가장 높은 적 1명에게 공격력의 '+p+'만큼 피해를 줍니다. 대상이 보스면 '+(2*x)+'%만큼 피해를 줍니다.';
case 21:return '등대가 '+s+'간 모든 피해를 무시하고 보호막을 최대 '+(n+3)+'만큼 보충합니다.';
case 22:return '가까운 적 최대 4명에게 각각 공격력의 '+p+'만큼 피해를 주고 1초간 '+slow;
case 23:return '등대 내구도를 '+x+'만큼 회복하고 달빛 해일을 '+p+' 충전합니다.'
}
}
const secondForms={
flare:[['태양 폭풍','네 번째 발사마다 주 대상 주변에 공격력 85%의 추가 피해를 줍니다.'],['일식','보스와 산호탑에 주는 피해가 20% 증가합니다.']],
tide:[['달의 방벽','매 파도 시작 시 최대 내구도의 12%만큼 보호막을 추가합니다.'],['밀물','해일을 사용할 때마다 내구도를 6% 회복하고 해일을 12% 충전합니다.']],
nova:[['유성 군집','별이 떨어지는 간격이 2.6초에서 1.9초로 줄어듭니다.'],['중력장','별에 맞은 일반 적을 0.75초 동안 기절시키고 보스에게 추가 피해를 줍니다.']]
};
const routes=[0,1,2,4,5,6,7,8,9,10,3];
const voyages=routes.slice(0,-1);
const nextSea=s=>routes[(routes.indexOf(s)+1)%routes.length];
const requiredSea=s=>s===3||s===4?2:s-1;
const seaLocked=(m,s)=>s!==0&&!m.wins[requiredSea(s)];
const stepSea=(s,delta)=>routes[(routes.indexOf(s)+routes.length+delta)%routes.length];
const logGoals=[
['파도 5개 방어',5,6],['적 60마리 처치',60,5],['전투 강화 12회',12,4]
];
const feats=[
['첫 항해 성공',12,m=>m.wins[0]],['두 가지 등대 진화',15,m=>countBits(m.formsSeen)>=2],
['산호탑 10개 파괴',18,m=>m.record?.[0]>=10],['유빙 20개 파괴',20,m=>m.record?.[1]>=20],
['룬 2단계 달성',6,m=>m.merges||runeIds.some(i=>runeLevel(m,i)>=2)],['룬 6종 수집',18,m=>ownedRunes(m).length>=6],
['폭풍 해구 방어',30,m=>m.wins[4]],['끝없는 밤 12파도 방어',30,m=>m.record?.[2]>=12],
['최종 진화 6종 수집',40,m=>countBits(m.finalsSeen)>=6]
];
const countBits=n=>(n||0).toString(2).split('1').length-1;
function journal(m,day){
if(!m.orders||day>m.orders.day)return {day,values:[0,0,0],claimed:0};
return m.orders
}
const packs=[[60,'₩1,100'],[200,'₩3,300'],[500,'₩6,600']];
const gem=m=>Number.isSafeInteger(m.gems)&&m.gems>0?m.gems:0;
function addGems(m,n,trial=false){
if(!Number.isSafeInteger(n)||n<1||!Number.isSafeInteger(gem(m)+n))return false;
m.gems=gem(m)+n;
if(trial)m.demoG=(m.demoG||0)+n;
return true
}
function spendGems(m,n){
if(!Number.isSafeInteger(n)||n<1||gem(m)<n)return false;
m.gems-=n;m.demoG=Math.min(m.demoG||0,m.gems);return true
}
const weekOf=d=>Math.floor((d+3)/7);
const attendance=[3,3,4,4,5,5,10],dailyG=[1,2,2];
const weekGoals=[['파도 30개 방어',30,5],['적 500마리 처치',500,8],['나흘 출석',4,12]];
function weekly(m,d){
const w=weekOf(d);
return !m.week||w>m.week.k?{k:w,v:[0,0,0],got:0}:m.week
}
function weekAdd(m,d,i,n){
const w=m.week=weekly(m,d);
w.v[i]=Math.min(weekGoals[i][1],w.v[i]+Math.max(0,n))
}
function weekPay(m,d,i){
const w=weekly(m,d);
if(!weekGoals[i]||w.v[i]<weekGoals[i][1]||w.got&(1<<i))return 0;
w.got|=1<<i;m.week=w;const n=weekGoals[i][2];addGems(m,n);return n
}
const canCheck=(m,d)=>!m.sign||m.sign[0]<d;
function signIn(m,d){
if(!canCheck(m,d))return 0;
const i=m.sign?.[1]||0;
m.sign=[d,(i+1)%7];weekAdd(m,d,2,1);addGems(m,attendance[i]);return attendance[i]
}
function gemLeft(m,d){
return !m.gAd||d>m.gAd[0]?3:Math.max(0,3-m.gAd[1])
}
function gemReward(m,d){
const left=gemLeft(m,d);if(!left)return false;
m.gAd=[Math.max(d,m.gAd?.[0]||0),4-left];return addGems(m,2)
}
function weeklyDue(m,d){
const w=weekly(m,d);
return weekGoals.some((a,i)=>w.v[i]>=a[1]&&!(w.got&(1<<i)))
}
const facilities=m=>1+utility(m,9);
function jobs(m){
 const list=[],used=new Set();
 for(const a of Array.isArray(m.jobs)?m.jobs:[]){
  if(!Array.isArray(a))continue;
  const [i,n,t,k]=a;
  if(!studyTabs[1].includes(i)||rankOf(m,i)!==n||n>=maxOf(i)||!Number.isSafeInteger(t)||list.some(j=>j[0]===i))continue;
  let s=Number.isInteger(k)&&k>=0&&k<facilities(m)&&!used.has(k)?k:0;
  while(used.has(s))s++;
  used.add(s);list.push([i,n,t,s])
 }
 return list
}
const duration=(m,i)=>durationAt(i,rankOf(m,i));
const durationAt=(i,n)=>n?[0,120,360,720,1440,2880,4320,5760,7200,8640][n]:[11,12,15,16].includes(i)?30:5;
const spanText=n=>n>=1440?n/1440+'일':n>=60?n/60+'시간':n+'분';
const slotFree=(m,list=jobs(m))=>Array.from({length:facilities(m)},(_,k)=>k).find(k=>!list.some(j=>j[3]===k));
function startJob(m,i,now,k=slotFree(m)){
 const list=jobs(m);
 if(isReserved(m,i)||!Number.isInteger(k)||k<0||k>=facilities(m)||list.length>=facilities(m)||!studyTabs[1].includes(i)||list.some(j=>j[0]===i||j[3]===k)||!spend(m,researchPrice(m,i)))return false;
 m.jobs=list.concat([[i,rankOf(m,i),now+duration(m,i)*60000,k]]);return true
}
const portConfig={
 seas:[0,1,2,4],steps:[5,15,30],gems:[10,20,30],minutes:30,
 dayCount:28,initial:64,daily:12,batch:10,perTen:5
};
const permits={path:['항해 성장 패스','1~4해역에서 5·15·30파도를 막으면 추가 보상 개방'],
club:['28일 보급권','다이아를 매일 적립하고 놓친 날도 한꺼번에 수령'],
queue:['연구 예약','사용 중인 연구칸마다 다음 연구 한 건 예약'],
tactic:['맞춤 자동 강화','전투 상황별 강화 순서와 남길 별빛 설정'],
book:['룬 조합 저장','장착 순서와 빈칸을 세 가지 조합으로 보관'],
bundle:['등대지기 프리미엄','연구 예약 · 맞춤 자동 강화 · 룬 조합 저장']};
function portRight(m,id){return !!m.harbor?.[id]&&!isPlay}
function markVoyage(m,stage,n,legacy=false){
 if(!portConfig.seas.includes(stage)||!Number.isInteger(n)||n<1)return;
 if(legacy){const old=m.legacyPass||(m.legacyPass=[0,0,0,0,0]);old[stage]=Math.max(old[stage]||0,n>=12?3:n>=8?2:n>=4?1:0);return}
 const h=m.seaHigh||(m.seaHigh=[0,0,0,0,0]);h[stage]=Math.max(h[stage]||0,Math.min(30,n))
}
function pastMilestones(m){
 if(!m.campaign30){
  for(const i of portConfig.seas)markVoyage(m,i,m.wins[i]?12:m.seaHigh?.[i]||0,true);
  for(const row of [...ownRuns(m),m.weekBest])if(row)markVoyage(m,row[2],row[3],true);
  m.legacyScores=ownRuns(m);m.history=[];delete m.weekBest;m.seaHigh=[0,0,0,0,0];m.campaign30=1
 }
 const s=m.save;if(s)markVoyage(m,s.stage,s.phase==='won'?s.mode:s.wave-(s.phase==='evolve'?0:1),s.mode!==30)
}
function pathState(m){
 const rows=[];let ready=0,received=0,opened=0,amount=0,tickets=0,future=0;
 portConfig.seas.forEach((stage,a)=>{
  const wave=m.seaHigh?.[stage]||0;
  const cells=portConfig.steps.map((w,b)=>{
   const bit=1<<(3*a+b),got=!!(m.passPaid&bit),done=wave>=w||got||b<(m.legacyPass?.[stage]||0),g=portConfig.gems[b];
   if(done)opened++;
   if(got)received++;
   else if(done){ready|=bit;amount+=g;if(b===1)tickets++}
   else future+=g;
   return {w,got,done,g}
  });
  rows.push({stage,wave,cells})
 });
 return {rows,ready,received,opened,amount,tickets,future}
}
function payPath(m){
 const p=pathState(m);
 if(!portRight(m,'path')||!p.ready||!addGems(m,p.amount,true))return false;
 m.passPaid=(m.passPaid||0)|p.ready;m.coupons=(m.coupons||0)+p.tickets;
 return true
}
function supplyState(m,d){
 const c=m.supply28;
 if(!c||!Number.isSafeInteger(c[0]))return {canStart:true,days:0,left:0,qty:0};
 const due=clamp(d-c[0]+1,0,portConfig.dayCount),days=Math.max(0,due-c[1]);
 return {days,left:portConfig.dayCount-due,qty:days*portConfig.daily,canStart:due===portConfig.dayCount&&!days&&d>=c[0]+portConfig.dayCount}
}
function takeSupply(m,d){
 const s=supplyState(m,d);
 if(isPlay||!s.days||!addGems(m,s.qty,true))return false;
 m.supply28[1]+=s.days;return true
}
const bundleParts=m=>['queue','tactic','book'].filter(k=>!portRight(m,k));
function permit(m,id,d){
 if(isPlay||!Object.hasOwn(permits,id))return false;
 if(id==='bundle'){
  const missing=bundleParts(m);if(!missing.length)return false;
  for(const k of missing)permit(m,k,d);return true
 }
 if(id==='club'){
  if(!supplyState(m,d).canStart||!addGems(m,portConfig.initial,true))return false;
  m.supply28=[d,0];return true
 }
 if(portRight(m,id))return false;
 m.harbor={...m.harbor,[id]:1};return true
}
function wishId(m){
 const k=m.wish;
 return Number.isInteger(k)&&runeTypes[k]&&runeLevel(m,k)>0&&runeLevel(m,k)<5?k:-1
}
function chooseRune(m,ids,u){
 const pick=wishId(m);
 if(ids.length<=2||!ids.includes(pick))return ids[Math.floor(u*ids.length)];
 if(u<.5)return pick;
 return ids.filter(k=>k!==pick)[Math.floor((u-.5)*2*(ids.length-1))]
}
function drawMany(m,n){
 if(run||n!==portConfig.batch||gem(m)<n*runePrice||!canDraw(m))return false;
 const drops=[];
 while(drops.length<n&&canDraw(m)){
  const item=paidRune(m);if(!item)return false;
  drops.push(item)
 }
 return drops
}
function saveLoadout(m,i,apply){
 if(!portRight(m,'book')||!Number.isInteger(i)||i<0||i>2)return false;
 const sets=m.rackSets||(m.rackSets=[null,null,null]);
 if(!apply){if(!equipped(m).length)return false;sets[i]=rack(m);return true}
 const s=sets[i];
 if(!Array.isArray(s)||s.length>runeSlots(m)||!s.some(k=>k!==null)||s.some((k,j)=>k!==null&&(!runeTypes[k]||!runeLevel(m,k)||s.indexOf(k)!==j)))return false;
 return keepRack(m,s.slice())
}
const waiting=(m,slot)=>(m.waiting||[]).find(r=>r[0]===slot);
const isReserved=(m,id)=>(m.waiting||[]).some(r=>r[1]===id);
function nextQuote(m,job,id){
 if(!job||!studyTabs[1].includes(id)||waiting(m,job[3])||isReserved(m,id)||jobs(m).some(j=>j[0]===id&&j[3]!==job[3]))return null;
 const stage=rankOf(m,id)+(id===job[0]?1:0);
 if(stage>=maxOf(id))return null;
 return [job[3],id,stage,researchPrice(m,id,stage)]
}
function bookNext(m,job,id,amount,now){
 const live=jobs(m).find(j=>j[0]===job[0]&&j[1]===job[1]&&j[2]===job[2]&&j[3]===job[3]&&j[2]>now);
 const q=nextQuote(m,live,id);
 if(!portRight(m,'queue')||!q||q[3]!==amount)return false;
 const before=credit(m);if(!spend(m,amount))return false;
 m.waiting=[...(m.waiting||[]),q.concat(before-credit(m))];return true
}
function unbook(m,slot,refund=true){
 const r=waiting(m,slot);if(!r)return false;
 if(refund){m.pearl+=r[3];m.demoPearl=(m.demoPearl||0)+r[4]}
 m.waiting=m.waiting.filter(x=>x[0]!==slot);return true
}
function finishJobs(m,now,fast=-1){
 const ids=[];
 for(let step=0;step<24;step++){
  const ready=jobs(m).filter(j=>j[2]<=now||j[0]===fast).sort((a,b)=>Math.min(a[2],now)-Math.min(b[2],now))[0];
  if(!ready)break;
  const [i,n,end,k]=ready,at=Math.min(end,now);
  if(i===fast)fast=-1;
  if(i===9||i===10)bankIdle(m,false,at);
  m.jobs=jobs(m).filter(j=>j[0]!==i);
  if(i===3)m.lab[i]=n+1;
  else{
   m.utility=conveniences.map((_,j)=>i===j+6?n+1:utility(m,j));
   if(i===6)m.pace=n+1;
   if(i===11)m.plan=0
  }
  ids.push(i);
  const q=waiting(m,k);
  if(q){
   const id=q[1],ok=portRight(m,'queue')&&studyTabs[1].includes(id)&&rankOf(m,id)===q[2]&&q[2]<maxOf(id)&&!m.jobs.some(j=>j[0]===id);
   unbook(m,k,!ok);
   if(ok)m.jobs.push([id,q[2],at+duration(m,id)*60000,k])
  }
 }
 return ids
}
function shorten(m,job,min,coupon,now){
 const j=jobs(m).find(v=>v[0]===job[0]&&v[1]===job[1]&&v[2]===job[2]&&v[3]===job[3]);
 if(!j||j[2]<=now||![30,60,180,360].includes(min))return false;
 if(coupon){
  if(min!==portConfig.minutes||!(m.coupons>0))return false;
  m.coupons--
 }else if(j[2]-now<=min*60000||!spendGems(m,min/10*portConfig.perTen))return false;
 j[2]=Math.max(now,j[2]-min*60000);
 m.jobs=jobs(m).map(r=>r[0]===j[0]?j:r);
 finishJobs(m,now);return true
}
function blueprint(m){
 const plan=m.strats?.[m.activeStrat||0];
 return plan&&Array.isArray(plan[0])&&plan[0].length?plan:[[0,1,7,2],20,40]
}
function customMode(m){return portRight(m,'tactic')&&m.plan===4&&utility(m,5)}
function priorities(v){
 const [p,,hp]=blueprint(v.meta);
 const first=v.hp*100<=v.maxHp*hp?[2,14,15,13,...p]:p;
 return first.some(i=>Number.isFinite(v.cost(i)))?first:planIds[1]
}
function clearPort(m){
 for(const [slot] of [...(m.waiting||[])])unbook(m,slot);
 if(m.plan===4)m.plan=0;
 for(const k of ['harbor','passPaid','coupons','supply28','waiting','strats','activeStrat','rackSets'])delete m[k]
}
const gemFee=(job,now)=>job?portConfig.perTen*Math.ceil(Math.max(0,job[2]-now)/600000):0;
function boostJob(m,id,now,limit,deadline){
 const job=jobs(m).find(j=>j[0]===id),fee=gemFee(job,now);
 if(!job||job[2]!==deadline||!fee||!Number.isSafeInteger(limit)||fee>limit||!spendGems(m,fee))return false;
 return finishJobs(m,now,id).includes(id)
}
const titleOf=i=>i===3?labs[3][0]:conveniences[i-6][0];
const timer=ms=>{
 const n=Math.max(0,Math.ceil(ms/1000));
 return (n>=86400?Math.floor(n/86400)+'일 ':'')+[Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60].map(n=>('0'+n).slice(-2)).join(':')
};
const score=r=>Math.round((100*r[3]+r[4])*[1,1.3,1.6,2.2,1.9,2.2,2.5,2.8,3.1,3.4,3.7][r[2]]);
const compare=(a,b)=>score(b)-score(a)||a[5]-b[5]||a[1]-b[1];
const ranking=window.MoonRanks;
const ownRuns=m=>(Array.isArray(m.history)?m.history:[]).filter(r=>Array.isArray(r)&&r.length===6&&(!m.sailor||m.sailor===r[0])&&r.every(Number.isSafeInteger)&&seas[r[2]]&&r[3]>0&&r[4]>0).sort(compare).slice(0,10);
function topRun(m,d){
 const prev=m.boards?.[1]?.find?.(r=>m.sailor&&r?.[0]===m.sailor);
 return ownRuns({sailor:m.sailor,history:[m.weekBest,prev,...ownRuns(m)].filter(r=>r&&weekOf(r[1])===weekOf(d))})[0]
}
function logScore(m,v,win,d){
 const w=win?v.end:v.wave-1;
 if(w<1||v.kills<1)return '';
 const r=[m.sailor||0,d,v.stage,w,v.kills,Math.max(1,Math.floor(v.t))];
 if(v.stage!==3&&!v.campaign){m.legacyScores=[r,...(m.legacyScores||[])].sort(compare).slice(0,10);return ''}
 const rows=ownRuns(m),week=topRun(m,d);
 const best=!rows.length||compare(r,rows[0])<0;
 m.weekBest=!week||compare(r,week)<0?r:week;
 m.history=[r,...rows].sort(compare).slice(0,10);
 return '<small class="'+(best?'personalTop':'')+'">'+icon(best?'star':'chart')+(best?'최고 기록 ':'')+score(r).toLocaleString()+'점</small>'
}
function oldScores(){
return meta.legacyScores?.length?'<details class="afterLog"><summary>이전 항해 기록</summary>'+meta.legacyScores.map(r=>'<p>'+seas[r[2]][0]+' · '+r[3]+'파도 · '+r[4]+'처치 · '+score(r)+'점</p>').join('')+'</details>':''
}
function rankPanel(){
 shownDay=localDay();
 const rows=ownRuns(meta),top=(label,r)=>'<div class="rgLog"><small>'+label+'</small><strong class="gold">'+(r?score(r).toLocaleString()+'점':'—')+'</strong></div>';
 const list=rows.map((r,i)=>'<div class="rgTask"><b>'+(i+1)+'</b><div class="space">'+seas[r[2]][0]+'<small>'+r[3]+'파도 · '+r[4]+'처치 · '+r[5]+'초</small></div><b class="gold">'+score(r).toLocaleString()+'점</b></div>').join('');
 const google=ranking?'<h3>Google Play 게임즈</h3><div class="rgGet">'+btn('board-0','주간 순위')+btn('board-1','역대 순위')+'</div>':'';
 sheet('ranks','항해 랭킹',google+oldScores()+'<h3>내 항해 기록</h3><div class="rgGet">'+top('이번 주 최고',topRun(meta,shownDay))+top('역대 최고',rows[0])+'</div>'+
 (list?'<p class="rgNote">내 기록 상위 10회 · 주간 집계는 월요일 0시부터입니다. 파도당 100점과 처치당 1점에 해역별 배율을 적용합니다.</p>'+list:'<p>한 파도 이상 막고 항해를 마치면 이곳에 기록됩니다.</p>')+
 '<p class="rgNote">'+(ranking?'게임즈 로그인 후 새로 마친 항해의 점수를 제출합니다. 순위표의 집계 기간은 Google 기준입니다.':'현재는 내 기록만 표시됩니다. Google Play 게임즈 순위표는 준비 중입니다.')+'</p>'+btn('close','항구로','wide subtle'))
}
function trackProgress(m,v,day){
if(!v||v.practice)return;
const count=[v.phase==='won'||v.phase==='evolve'?v.wave:v.wave-1,v.kills,v.lv.reduce((n,k)=>n+k,0),v.reefsBroken,v.iceBroken];
markVoyage(m,v.stage,count[0],!v.campaign);
const prev=v.checkpoint||count;
const j=journal(m,day);
for(let i=0;i<3;i++)j.values[i]=Math.min(logGoals[i][1],j.values[i]+Math.max(0,count[i]-prev[i]));
for(let i=0;i<2;i++)weekAdd(m,day,i,count[i]-prev[i]);
m.orders=j;
const rec=m.record||(m.record=[0,0,0]);
for(let i=0;i<2;i++)rec[i]+=Math.max(0,count[3+i]-prev[3+i]);
if(v.stage===3)rec[2]=Math.max(rec[2],count[0]);
const f=Object.keys(forms).indexOf(v.form);
if(f>=0){m.formsSeen=(m.formsSeen||0)|(1<<f);if(v.final)m.finalsSeen=(m.finalsSeen||0)|(1<<(f*2+v.final-1))}
v.checkpoint=count
}
function due(m,day){
const j=journal(m,day);
return weeklyDue(m,day)||logGoals.some((g,i)=>j.values[i]>=g[1]&&!(j.claimed&(1<<i)))||feats.some((a,i)=>a[2](m)&&!((m.badges||0)&(1<<i)))
}
function redeem(m,i,day){
if(!Number.isInteger(i)||i<0)return 0;
let n=0;
if(i<3){
const j=journal(m,day);
if(j.values[i]<logGoals[i][1]||j.claimed&(1<<i))return 0;
j.claimed|=1<<i;m.orders=j;n=logGoals[i][2];addGems(m,dailyG[i])
}else{
i-=3;
if(!feats[i]||!feats[i][2](m)||(m.badges||0)&(1<<i))return 0;
m.badges=(m.badges||0)|(1<<i);n=feats[i][1]
}
m.pearl+=n;return n
}
const voyageTable=[[12,48,12,3],[13,52,12,3],[36,108,16,3],[13,52,12,3],[7,80,23,6],[15,60,12,3],[16,64,13,3],[60,140,18,3],[17,68,13,3],[9,108,26,7],[18,76,13,4],[20,80,14,4],[84,172,20,4],[20,84,14,4],[11,128,29,8],[22,88,14,4],[24,96,15,4],[108,210,21,4],[24,100,15,4],[13,146,32,9],[25,104,15,5],[27,108,16,5],[144,252,23,5],[28,112,16,5],[15,164,35,10],[30,120,16,5],[32,128,17,5],[180,296,25,5],[32,136,17,5],[17,180,44,12]];
const swells=[12,20,21,27,24,30];
const waveTitles=['잔물결','가오리 정찰','해파리 떼','껍질 시험','정찰 대장','보급 항로','쌍방 돌진','두 갈래 조류','독침 사수','갑각 수문장','잔잔한 물길','호위 대열','군집의 밤','파도 틈새','호위대장','진화 시험','미끼 무리','소용돌이','방파제','해역 수문장','재정비','방향 전환','겹파도','단단한 전열','심해 추격자','마지막 정비','해일 예고','대해일','결전 준비','해역 지배자'];
const eventText=['','붉은 달 · 4초 뒤 적 가속','역류 · 6초 뒤 적을 밀어냄','거대종 · 금빛 표적 집중','심해의 안개 · 조준으로 사거리 보완'];
const counterplay=['','해일로 돌진 차단','껍질이 열릴 때 집중 공격','호위를 제거하거나 틈을 조준','해역 위협 후 강타','호위와 연속 돌진 주의','체력 절반에 호위대 합류'];
function stepDepth(w){const a=[1,3,5,7,9,11,12],i=Math.max(0,Math.ceil(w/5)-1);return a[i]+(a[i+1]-a[i])*(w-Math.max(1,5*i))/(i?5:4)}
function pairMask(ids){return typeof runePairs==='undefined'?0:runePairs.reduce((k,[i,j],n)=>ids.includes(i)&&ids.includes(j)?k|1<<n:k,0)}
const runePairs=[
 [0,1,'온도 역전','화염이 터질 때 얼음 파편이 주변에 공격력 65% 피해를 주고 2초간 감속합니다.'],
 [2,3,'폭풍 전선','바람으로 밀어낸 방향에 전류가 연결되어 최대 4명에게 공격력 75% 피해를 줍니다.'],
 [4,5,'월광 수호','달빛 발동 시 보호막을 8 보충하고 1초간 무적이 됩니다.'],
 [8,12,'방어 복구','수선의 초과 회복량이 최대 12의 추가 보호막이 됩니다. 내구도가 가득 차도 발동합니다.'],
 [7,13,'정밀 추적','망원이 발동하면 전령·복어·보스 순으로 한 명을 추가 타격합니다. 피해는 공격력의 130%입니다.'],
 [9,11,'빙결 해류','해일에 맞은 일반 적을 1.5초간 얼리고 보스를 3초간 감속합니다.'],
 [6,10,'빛의 교차','쌍성이 발동하면 가장 가까운 적 주변에 공격력 60%의 추가 폭발이 일어납니다.'],
 [14,15,'별의 광맥','광맥이 발동하면 산호탑 또는 가까운 적에 별이 떨어져 공격력 80%의 범위 피해를 줍니다.'],
 [16,17,'생명의 덫','속박으로 적의 발을 묶으면 내구도 5를 회복하고 해일을 4% 충전합니다.'],
 [18,19,'혜성의 꼬리','반발이 발동하면 등대 주변 120 이내의 적에게 공격력 90% 피해를 줍니다.'],
 [20,21,'심판의 장막','장막 발동 시 체력이 가장 높은 적을 공격력 160%로 타격합니다. 보스에게는 2배입니다.'],
 [22,23,'비구름','폭풍이 발동하면 내구도 6을 회복하고 해일을 8% 충전합니다.']
];
const mastery=[
 ['유성 폭풍','주 광선 4회마다 유성이 떨어져 주변에 공격력 95% 피해'],
 ['열폭주','화상과 냉각이 겹친 적을 주 광선으로 맞히면 주변으로 두 효과 전파 · 2초 간격'],
 ['뇌우','전류가 2번 발동할 때마다 마지막 대상 주변에 낙뢰'],
 ['약점 간파','같은 적을 주 광선으로 3번 연속 조준하면 공격력 120% 추가 피해'],
 ['절대 방벽','피격으로 보호막이 깨질 때 주변 적을 밀어내고 1초간 무적'],
 ['황금 항로','이자를 받으면 이자 2개당 보호막 1을 다음 파도에 추가 · 최대 12'],
 ['소용돌이','해일 후 5초 동안 칼날이 등대 밖까지 왕복하며 주변을 두 번 더 벱니다.'],
 ['최후의 등불','피격 후 내구도가 25% 이하라면 15% 회복과 2초간 무적 · 파도당 1회']
];
const schoolBonus={
 flare:'심화 발동 지점 주변에 3초간 화상',
 tide:'심화 발동 시 주변 적을 밀어내고 해일 4% 충전',
 nova:'심화 발동 지점으로 일반 적을 끌어당기고 1초간 감속'
};
const harmNames=['해파리','가오리 돌진','바위 게','독침 포격','해마','보스 공격','유빙 충돌','낙뢰','강타','기타'];
const rescueTips=['폭발이나 다중 광선으로 무리를 줄이세요.','냉각이나 공전 칼날로 접근을 늦추세요.','화상을 입히거나 껍질이 열릴 때 조준하세요.','복어를 먼저 누르거나 보호막·반사를 올려 보세요.','해마가 근접하기 전에 먼저 조준하세요.','포효 중 보스를 3번 누르세요. 거인 사냥도 유효합니다.','해일을 아끼거나 칼날과 화상으로 유빙을 부수세요.','전령을 조준하거나 낙뢰 전에 해일을 쓰세요.','강타 예고가 뜰 때 해일로 끊거나 보호막을 보충하세요.','보강으로 내구도를 높이세요.'];
function bossCurve(s,w){return 1+slope7[s]*.92*(w/30)**2*(w===25&&s>=9?.84:w===25?.93:1)}
function enemyPower(s,depth){
 return seaPower[s]*(s===3?1:1+slope7[s]*(depth/11)**1.9)*(1+.125*depth+.023*depth*depth+.092*Math.max(0,depth-4)**2)*(s===3?Math.pow(1.09,Math.max(0,depth-8)):1)
}
const guides=[
 ['새끼 크라켄','소용돌이',0,'주변 적을 표적 쪽으로 끌어당깁니다.','불꽃 소용돌이','끌어모은 자리에 폭발이 일어납니다.','#df95ff'],
 ['산호 거북','산호 방벽',8,'등대에 보호막 6을 더합니다.','재생 갑각','보호막이 깨질 때 내구도 5를 회복합니다.','#68f2bc'],
 ['빙하 가오리','빙하 횡단',2,'표적과 주변을 얼립니다. 보스는 느려집니다.','서리 전류','빙결 지점에서 번개가 이어집니다.','#88e8ff'],
 ['폭풍 해마','연쇄 낙뢰',3,'적 세 마리에게 전류를 흘립니다.','폭풍 회랑','낙뢰에 맞은 적을 밀어내고 감속합니다.','#fadc72'],
 ['용암 해룡','용암 숨결',1,'표적 주변에 지속 화상을 입힙니다.','증기 폭발','용암이 냉기와 만나 폭발하며 적을 멈춥니다.','#ff9055'],
 ['유령 해파리','영혼 분열',17,'잔상이 갈라지며 여러 적을 타격하고 영혼을 정화합니다.','영혼 조수','분열 타격으로 내구도 4를 회복합니다.','#7bfada'],
 ['황금 문어','보물 인양',14,'별빛 3개를 건져 올립니다.','심해 보물','세 번째 인양마다 보물 상자 하나를 즉시 엽니다.','#ffd85b'],
 ['수정 나비가오리','수정 파편',7,'가장 멀리 있는 적을 수정 파편으로 조준합니다.','거울 조준','표적의 반사막을 깨고 추가 치명타를 냅니다.','#dfafff'],
 ['쌍둥이 해룡','일월 협공',10,'강한 적 둘을 태양과 달의 광선으로 공격합니다.','쌍성 공명','두 광선이 교차하며 한 번 더 타격합니다.','#ffaa84'],
 ['월광룡','월광 강림',5,'전장에 달빛을 내려 적을 공격하고 해일을 6% 충전합니다.','만월의 축복','해일을 8% 더 충전하고 등대를 1초간 지킵니다.','#b7a6ff']
];
const ages=['알','유년기','성장기','성체','각성','초월'],growCost=[0,6,12,22,36];
const tasks=['최고 20연속 처치','모든 산호탑을 4.5초 안에 파괴','유빙 충돌 없이 방어','낙뢰를 한 번도 맞지 않기','분화로 보스 3회 타격','영혼 부활·소환 10마리 이하','보물 표적을 모두 기한 내 처치','반사탄 발사 5회 이하','최종 보스 둘을 5초 안에 처치','최후의 월식 차단'];
const companionId=s=>voyages.indexOf(s);
const coastStars=m=>voyages.reduce((x,s)=>x+countBits(m.stars6?.[s]||0),0);
function prepHarbor(m){
 m.wins=Array.from({length:11},(_,s)=>Math.max(0,m.wins[s]|0));
 m.stars6=Array.from({length:11},(_,s)=>(m.stars6?.[s]&7)|(s!==3&&m.wins[s]?1:0));
 m.ages6=voyages.map((s,i)=>Math.max(m.wins[s]?1:0,clamp(m.ages6?.[i]|0,0,5)));
 m.scales6=Math.max(0,m.scales6|0);m.eggs6=(m.eggs6||0)&1023;
 if(!Number.isInteger(m.guide6))m.guide6=m.ages6.findIndex(x=>x>0);
 if(!m.ages6[m.guide6])m.guide6=-1
}
function growGuardian(m,i){
 const age=m.ages6[i],cost=growCost[age];
 if(!Number.isInteger(i)||!age||!cost||cost>m.scales6)return false;
 m.scales6-=cost;m.ages6[i]++;return true
}
function goalMet(v){
 const z=v.z;
 return [v.highChain>=20,v.reefsBroken>0&&v.fastReefs===v.reefsBroken,!v.iceHits,!v.strikes,z.volcano>=3,z.returns<=10,z.treasure>0&&z.caught===z.treasure,z.bounces<=5,!!z.together,!!z.eclipse][companionId(v.stage)]
}
function giveGuardian(m,v,win){
 if(!v.campaign||v.practice||v.claimed6)return;
 v.claimed6=1;const i=companionId(v.stage),k=1<<i;
 if(i<0)return;
 v.foundEgg=!!(v.egg6&&!(m.eggs6&k)&&!m.ages6[i]);
 if(v.egg6)m.eggs6|=k;
 if(win){
  const old=m.stars6[v.stage]||0;
  m.stars6[v.stage]=old|1|(v.rescued?0:2)|(goalMet(v)&&!v.inherited6?4:0);
  v.starsWon=m.stars6[v.stage]&~old;
  if(!m.ages6[i]){
   m.ages6[i]=1;v.hatched6=1;
   if(m.guide6<0&&!m.ages6.some((x,j)=>x&&j!==i))m.guide6=i
  }
 }
 m.scales6+=v.scales6
}
function petPoint(v){
 const a=v.t*.72+1.4;
 return {x:Math.sin(a)*83,y:54-40*Math.sin(a)**2+6*Math.cos(a)}
}
class Voyage{
constructor(meta,stage,seed=Date.now(),save=null,perks=[]){
this.meta=meta;this.tech=meta.lab.slice();this.econ=marketRanks(meta);this.repeats=[];this.spec7=[0,0,0,0,0,0];this.fx=()=>{};
this.shield=0;this.volley=0;this.nextRepair=3;this.storm=0;this.tab=0;
this.lastPay=0;this.invested=0;this.ledger=[0,0,0,0];this.stats={dealt:0,blocked:0,income:0};
this.rescued=false;this.guardUntil=0;this.deliveries=0;this.nextDrop=1;
this.mode=stage===3?12:30;this.benefits={starter:false,navigator:false};this.bountyParts=0;
this.device=loadout(meta);this.tune=deviceRank(meta,this.device);this.orbitReady=0;this.intercepts=0;
this.reefsBroken=0;this.iceBroken=0;this.iceHits=0;this.reefId=0;this.floes=[];this.reefCount=0;this.iceCount=0;this.raised=0;this.iceSent=0;
this.autoIn=1.5;this.autoStep=0;this.early7=0;this.autoBought=0;this.autoLast=-1;this.bonusParts=0;this.pearlBonus=0;this.bonusRate=5*utility(meta,2);
this.sigils=save?[]:loadRunes(meta);this.runic=save?0:utility(meta,8);this.moonBonus=0;this.lastRune=-1;this.runeTime=-10;
this.final=0;this.stopped=0;this.strikes=0;this.fastReefs=0;this.perfectIce=0;this.checkpoint=save?null:[0,0,0,0,0];
this.bonds=0;this.triggers=Array(12).fill(0);this.master=Array(8).fill(0);this.harm=Array(10).fill(0);this.highChain=0;this.maxCoins=0;this.bossKills=0;this.goal=-1;this.emergency=0;this.events=0;this.awards=0;
this.z={volcano:0,returns:0,clean:0,stolen:0,treasure:0,caught:0,bounces:0,together:0,eclipse:0};this.land=null;
this.guide=null;this.egg6=0;this.scales6=0;
this.inherited6=+(!!save&&!save.z);
if(save){Object.assign(this,JSON.parse(JSON.stringify(save)));
if(!save.econ)this.econ=marketRanks({});
if(!Number.isInteger(save.bonusRate))this.bonusRate=0;
if(!save.mode){this.mode=8;this.nextRepair=this.t+3}
this.lv=upgrades.map((u,i)=>clamp(Math.trunc(this.lv[i])||0,0,u[4]));foldBlessings(this);
this.hp=Math.min(this.hp,this.maxHp);this.shield=clamp(this.shield||0,0,valueAt(this,14,this.lv[14])+15+Math.ceil(this.maxHp*.12));
if(!Number.isInteger(save.device)||!deviceOpen(meta,this.device)){this.device=-1;this.tune=0}
this.tune=clamp(Math.trunc(this.tune)||0,0,deviceLimit(meta));
if(!Array.isArray(this.floes))this.floes=[];
this.charge=clamp(this.charge,0,this.battery);return}
this.seed=seed>>>0||1;this.stage=stage;this.form='';this.hits=0;this.incoming=0;this.novaAt=0;this.lv=upgrades.map(()=>0);this.wave=0;this.gold=36+10*meta.lab[3];
this.benefits.starter=perks.includes('starter');
this.benefits.navigator=perks.includes('navigator');
if(this.benefits.starter)this.gold+=30;
this.hp=this.maxHp;this.charge=this.benefits.starter?100:stage===4?85:stage===2?70:55;this.earned=0;this.kills=0;this.total=0;
this.t=0;this.serial=0;this.enemies=[];this.bullets=[];this.focus=0;this.cd=0;this.nextFrost=0;
this.bonds=pairMask(this.sigils.map(r=>r[0]));this.tides=Math.floor(this.rand()*4);
this.chooseGuide(meta.guide6,meta.ages6?.[meta.guide6]);
this.newWave()
}
ascend(n){
if(this.phase!=='evolve'||this.wave!==this.evo2||this.final||!secondForms[this.form]?.[n-1])return false;
this.final=n;this.newWave();return true
}
get stormCaller(){return this.chargedSky?this.enemies.find(e=>e.hp>0&&e.call>0):null}
stopStorm(e){
if(!e||!(e.call>0))return;
e.call=0;this.stopped++;this.gainCharge(8);this.fx('break',e)
}
stormTick(dt){
if(!this.chargedSky)return;
for(const active of this.enemies){
if(!active.call||active.hp<=0||active.call<=0)continue;
if(this.campaign&&this.enemies.some(o=>o.kind===5&&o.roar>0))continue;
active.call-=dt;
if(active.call<=0){active.call=0;
this.strikes++;this.hurt(this.boss?30:17,null,7);
if(this.hp)for(const foe of this.enemies)if(foe.hp>0&&foe.kind!==5)foe.gust=2.8
}
}
}
deep(j){
 const [,a,x,b,y]=combos[j];
 return this.lv[a]>=x+1&&this.lv[b]>=y+1
}
pushFrom(o,x,y,amt){
 if(o.kind>=5||o.hp<=0)return;
 const d=Math.hypot(o.x-x,o.y-y)||1;
 let X=o.x+(o.x-x)/d*amt,Y=o.y+(o.y-y)/d*amt;
 o.a=Math.atan2(Y,X);o.d=clamp(Math.hypot(X,Y),33,188);
 o.x=Math.cos(o.a)*o.d;o.y=Math.sin(o.a)*o.d
}
blastAt(e,r,f,type='fire'){
 this.fx('boom',e,r,false);
 for(const o of this.enemies)if(o.hp>0&&(o.x-e.x)**2+(o.y-e.y)**2<=r*r)this.damage(o,this.power*f,type)
}
proc(j,e){
 this.master[j]++;this.lastProc=j;this.procTime=this.t;
 const center=e||{x:0,y:0},r=e?72:128;
 if(this.form==='tide')this.gainCharge(4);
 if(this.form)for(const o of this.enemies){
  if(o.hp<=0||o.kind===6||Math.hypot(o.x-center.x,o.y-center.y)>r)continue;
  if(this.form==='flare')o.solar=Math.max(o.solar||0,3);
  if(this.form==='tide')this.pushFrom(o,0,0,24);
  if(this.form==='nova'){this.pushFrom(o,center.x,center.y,-Math.min(25,Math.hypot(o.x-center.x,o.y-center.y)));o.slow=Math.max(o.slow,1)}
 }
 this.fx('master',center,j)
}
deepShot(e){
 if(this.deep(0)&&this.volley%4===0){this.proc(0,e);this.fx('nova',e);this.blastAt(e,65,.95)}
 if(this.deep(1)&&e.chill>0&&e.burn>0&&this.t>=(this.heatAt||0)){
  const others=this.enemies.filter(o=>o!==e&&o.hp>0&&o.kind!==6&&Math.hypot(e.x-o.x,e.y-o.y)<86);
  if(others.length){
   this.heatAt=this.t+2;this.proc(1,e);this.fx('boom',e,86,false);
   for(const o of others){o.burn=Math.max(o.burn||0,2.5);o.chill=1.8}
  }
 }
 if(this.deep(3)){
  this.streak=this.locked===e.id?this.streak+1:1;this.locked=e.id;
  if(this.streak>=3&&e.hp>0){this.streak=0;this.proc(3,e);this.damage(e,1.2*this.power,'crit')}
 }
}
synergy(n){
 this.triggers[n]++;this.lastPair=n;this.pairTime=this.t;this.fx('bond',n)
}
guardExtra(n,max=12){
 this.shield=Math.max(this.shield,Math.min(valueAt(this,14,this.lv[14])+max,this.shield+n))
}
combineRune(i,foes,anchor,overflow){
 if(!this.bonds)return;
 const n=[0,-1,-1,1,-1,2,-1,4,3,-1,6,-1,-1,-1,7,-1,8,-1,9,-1,-1,10,11,-1][i];
 if(n<0||!(this.bonds&(1<<n)))return;
 let a=foes.filter(o=>o.hp>0);const e=anchor;
 if(n===3&&!overflow)return;
 if(n===4&&!a.some(o=>o.call>0||o.kind===3||o.kind===5))return;
 if(n===10&&!a.length)return;
 this.synergy(n);
 switch(n){
 case 0:this.fx('frost');for(const o of a)if(Math.hypot(o.x-e.x,o.y-e.y)<80){o.slow=Math.max(o.slow,2);this.damage(o,this.power*.65,'ice')}break;
 case 1:{
  let list=a.filter(o=>Math.cos(o.a-e.a)>.76&&o.kind<5).slice(0,4);
  this.fx('bolt',list);for(const o of list)this.damage(o,this.power*.75,'bolt');break
 }
 case 2:this.guardExtra(8);this.guardUntil=Math.max(this.guardUntil,this.t+1);this.fx('guard');break;
 case 3:this.guardExtra(overflow);this.fx('guard');break;
 case 4:{const o=a.find(o=>o.call>0)||a.find(o=>o.kind===3)||a.find(o=>o.kind===5);this.fx('bolt',[o]);this.damage(o,this.power*1.3,'crit');break}
 case 6:this.blastAt(e,55,.6);break;
 case 7:this.fx('nova',e);this.blastAt(e,65,.8,'bolt');break;
 case 8:this.heal(5);this.gainCharge(4);break;
 case 9:this.blastAt({x:0,y:0},120,.9);break;
 case 10:{const o=a.reduce((x,y)=>x.hp>y.hp?x:y);this.fx('bolt',[o]);this.damage(o,this.power*(o.kind===5?3.2:1.6),'crit');break}
 case 11:this.heal(6);this.gainCharge(8);break
 }
}
castRunes(){
for(const slot of this.sigils){
const [i,n,at]=slot;
if(this.t<at)continue;
const a=this.enemies.filter(e=>e.hp>0&&e.d<=this.range).sort((a,b)=>a.d-b.d);
if(!a.length)continue;
const e=a[0],x=potency(i,n),p=this.power*x/100;
const hit=(u,d=p,k='normal')=>this.damage(u,d,k);
const push=(u,r)=>{
if(u.kind>=5)return;
u.d=Math.min(188,u.d+r);u.x=u.d*Math.cos(u.a);u.y=u.d*Math.sin(u.a)
};
const guard=b=>{
this.shield=Math.max(this.shield,Math.min(this.shield+b,valueAt(this,14,this.lv[14])+b));this.fx('guard')
};
const blast=(u,r)=>{
this.fx('boom',u,r,false);
for(const v of a)if(Math.hypot(u.x-v.x,u.y-v.y)<r)hit(v,p,'fire')
};
const chill=u=>{
if(u.kind===5)u.slow=Math.max(u.slow,x/100);
else if(u.kind!==6)u.stun=Math.max(u.stun||0,x/100)
};
if(i===8&&this.hp>=this.maxHp&&(!(this.bonds&8)||this.shield>=valueAt(this,14,this.lv[14])+12)||i===9&&this.charge>=this.battery)continue;
if(i===18&&!a.some(v=>v.kind<5&&v.d<=95))continue;
if((i===11||i===16)&&!a.some(v=>v.kind!==6))continue;
const anchor=i===14?(a.find(o=>o.kind===6)||e):e,overflow=i===8?Math.max(0,x+this.hp-this.maxHp):0;
slot[2]=this.t+runeCycle(i,n,this.runic);slot[3]++;this.lastRune=i;this.runeTime=this.t;
switch(i){
case 0:e.ember=3;e.flame=n;blast(e,44);break;
case 1:a.forEach(chill);this.fx('frost');break;
case 2:case 14:{
const list=a.sort((u,v)=>(v.kind===6)-(u.kind===6)).slice(0,i===14?1:3+Math.ceil(n/2));
this.fx('bolt',list);for(const u of list)hit(u,p,'bolt');break
}
case 3:this.fx('pulse',e);for(const v of a)if(Math.cos(v.a-e.a)>.76){push(v,15+4*n);hit(v)}break;
case 4:guard(x);for(const v of a)if(v.d<=86)hit(v,this.power*(.4+.1*n),'pulse');break;
case 5:this.gainCharge(x);this.moonBonus=9+3*n;break;
case 6:hit(e);break;
case 7:hit(a.at(-1));break;
case 8:this.heal(x);break;
case 9:this.gainCharge(x);break;
case 10:case 15:case 22:{
const list=a.slice(0,i===10?2:i===15?3:4);
this.fx('bolt',list);
for(const u of list){hit(u);if(i===22)u.slow=Math.max(u.slow,1)}break
}
case 11:for(const u of a.filter(v=>v.kind!==6).slice(0,2))u.slow=Math.max(u.slow,x/100);break;
case 12:guard(x);break;
case 13:hit(a.reduce((b,v)=>(v.speed||0)>(b.speed||0)?v:b));break;
case 16:chill(a.find(v=>v.kind!==6));break;
case 17:hit(e);this.heal(n+1);break;
case 18:for(const u of a)if(u.d<=95)push(u,x);this.fx('pulse',e);break;
case 19:blast(a.reduce((b,v)=>v.hp>b.hp?v:b),58);break;
case 20:{const u=a.reduce((b,v)=>v.max>b.max?v:b);hit(u,p*(u.kind===5?2:1));break}
case 21:this.guardUntil=Math.max(this.guardUntil,this.t+x/100);guard(n+3);break;
case 23:this.heal(x);this.gainCharge(x);break
}
this.combineRune(i,a,anchor,overflow)
}
}
tickEmber(e,dt){
const before=e.ember;
e.ember=Math.max(0,before-dt);
const dmg=this.power*(.12+.035*e.flame);
this.damage(e,dmg*Math.min(before,dt),'dot');
if(e.hp>0&&e.ember===0){
this.fx('boom',e,50,false);
for(const u of this.enemies)if(u.hp>0&&Math.hypot(u.x-e.x,u.y-e.y)<50)this.damage(u,dmg*2,'fire')
}
}
snapshot(){let {meta,fx,...data}=this;return JSON.parse(JSON.stringify(data))}
rand(){let x=this.seed;x^=x<<13;x^=x>>>17;x^=x<<5;this.seed=x>>>0;return this.seed/4294967296}
get maxHp(){return valueAt(this,2,this.lv[2])}
get power(){return valueAt(this,0,this.lv[0])}
get rate(){return valueAt(this,1,this.lv[1])}
get critical(){return valueAt(this,3,this.lv[3])/100}
get range(){return valueAt(this,5,this.lv[5])-(this.event===4&&this.elapsed>3&&this.elapsed<9?38:0)}
get orbitRadius(){return this.storm>this.t&&this.deep(6)?76+60*Math.sin((this.storm-this.t)*TAU/5)**2:76}
get blades(){return valueAt(this,12,this.lv[12])}
get bladeRate(){return 2.25+.105*this.lv[12]}
chooseGuide(i,n){
 const g=guides[i];
 this.guide=g&&n?{id:i,age:n,match:+this.sigils.some(r=>r[0]===g[2]),at:this.t+2,casts:0,linked:0,ult:0,last:-10}:null
}
waveScales(){
 if(!this.campaign)return;
 if(this.wave===3)this.egg6=1;
 if(this.wave===5&&!this.guide&&this.egg6&&!this.meta.wins[this.stage]){
  this.chooseGuide(companionId(this.stage),1);this.guide.guest=1
 }
 const q=({8:1,10:1,15:2,20:2,25:3,28:3,30:4})[this.wave]||0;
 this.scales6+=q
}
petTick(){
 const p=this.guide;
 if(!p||p.at>this.t)return;
 const a=this.enemies.filter(o=>o.hp>0&&o.kind!==6);
 if(!a.length)return;
 a.sort((x,y)=>x.d-y.d);
 const id=p.id,n=p.age,u=n>=4&&(p.casts+1)%4===0;
 const tie=!!p.match&&!this.sealed;
 const e=id===7?a.at(-1):id===8?a.reduce((q,o)=>o.hp>q.hp?o:q):a.find(o=>o.id===this.focus)||a[0];
 const near=a.filter(o=>o===e||Math.hypot(o.x-e.x,o.y-e.y)<(n>=3?88:60));
 const hits=(base)=>a.slice(0,base+(n>=3?2:0));
 const strike=(o,f,k='pet')=>this.damage(o,this.power*f,k);
 const bolt=(list,f)=>{this.fx('bolt',list,petPoint(this));for(const o of list)strike(o,f,'bolt')};
 const freeze=o=>{if(o.kind===5)o.slow=Math.max(2,o.slow);else o.stun=Math.max(o.stun||0,1.25)};
 p.at=this.t+(n===1?5:4);p.casts++;p.last=this.t;p.big=+u;
 this.fx('companion',e,p);
 strike(e,.62+.1*n);
 if(n>=2){
  switch(id){
   case 0:for(const o of near)if(o!==e)this.pushFrom(o,e.x,e.y,-Math.min(40,Math.hypot(o.x-e.x,o.y-e.y)*.75));break;
   case 1:this.guardExtra(6);this.fx('guard');break;
   case 2:near.forEach(freeze);this.fx('chip',e);break;
   case 3:bolt(hits(3),.68);break;
   case 4:for(const o of near)o.solar=Math.max(4,o.solar||0);this.fx('boom',e,66,false);break;
   case 5:bolt(hits(3),.58);this.purge(e.x,e.y,105);break;
   case 6:this.gold+=3;this.stats.income+=3;this.fx('salvage',3);break;
   case 7:strike(e,1.55,'crit');break;
   case 8:bolt(a.slice().sort((x,y)=>y.hp-x.hp).slice(0,2),1.1);break;
   case 9:bolt(a,.48);this.gainCharge(6);break
  }
  if(n>=3)for(const o of a.filter(o=>o!==e).slice(0,2))strike(o,.5)
 }
 if(tie&&id!==1&&(id!==6||p.casts%3===0)){
  p.linked++;p.linkTime=this.t;
  switch(id){
   case 0:this.blastAt(e,74,.85);break;
   case 2:bolt(hits(4),.76);break;
   case 3:for(const o of hits(3)){this.pushFrom(o,0,0,26);o.slow=Math.max(o.slow,2)}break;
   case 4:this.blastAt(e,72,.7);near.forEach(freeze);break;
   case 5:this.heal(4);break;
   case 6:{const q=valueAt(this,21,this.lv[21]);this.gold+=q;this.stats.income+=q;this.gainCharge(12);this.fx('salvage',q);break}
   case 7:e.reflect=0;strike(e,1.3,'crit');break;
   case 8:bolt(a.slice().sort((x,y)=>y.hp-x.hp).slice(0,2),.9);break;
   case 9:this.gainCharge(8);this.guardUntil=Math.max(this.guardUntil,this.t+1);break
  }
 }
 if(u){
  p.ult++;this.fx('summon',e,p);
  const epic=n===5;
  const group=epic?a:near;
  for(const o of group){
   if(id===0)this.pushFrom(o,e.x,e.y,-Math.min(53,Math.hypot(o.x-e.x,o.y-e.y)*.7));
   if(id===2)freeze(o);
   if(id===4)o.solar=5;
   strike(o,epic?1.65:1.2,'bolt')
  }
  if(id===1)this.guardExtra(12);
  if(id===5)this.purge();
  if(id===9)this.gainCharge(16)
 }
}
get sector(){
 if(this.stage!==10)return this.stage;
 return [1,5,6,8,9,10][Math.min(5,Math.floor((this.wave-1)/5))]
}
get chargedSky(){return this.stage===4||this.stage===10&&this.sector===6}
get pirates(){return this.stage===7||this.stage===10&&this.sector===8}
get eclipse(){return this.campaign&&this.stage===10&&this.wave===30}
get sealed(){return this.stage===10&&this.wave>=26&&this.wave<=28}
get dual(){return this.sector===9&&this.boss&&this.wave>=15}
get shades(){return this.land?.souls?.length||0}
startField(){
 this.land={souls:[],hot:null,vent:1.7,crew:0,shield:0,last:-1,ghosts:0,raid:0,phase:0,fallen:null};
 if(this.stage===10&&this.sector===1&&!this.mass)this.rule='rush'
}
tagFoe(e,i){
 const f=this.land,s=this.sector,w=this.wave;
 if(this.dual&&i<2){
  const a=i?this.swellAngle+Math.PI:this.swellAngle,d=i?152:128;
  const pool=Math.round([0,0,760,1250,2000,3400][w/5-1]*bossPower[this.stage]*bossCurve(this.stage,w));
  Object.assign(e,{kind:5,dual:i+1,escort:0,roar:0,taps:0,roarAt:i?11:6,burstAt:i?6.5:3,windup:0,exposed:0,atk:1,healAt:5,a,d,x:d*Math.cos(a),y:d*Math.sin(a),speed:i?5:9,hp:Math.round(pool*(i?.46:.54)),max:Math.round(pool*(i?.46:.54))})
 }else if(s===9&&e.kind===5)Object.assign(e,{aspect:w===10?2:1,healAt:5});
 if(s===6&&e.kind!==5&&e.kind!==6&&!this.mass&&(i%4===1||this.boss&&i%3===0))e.haunt=1;
 if(this.pirates&&!this.mass&&e.kind<5){
  if(i===1){e.ship=this.rand()<.07?5:w%3===0?2:1;e.sail=8;this.z.treasure++}
  else if(i===3||this.boss&&i===6){e.ship=3;e.sail=4}
  else if(i===5||this.boss&&i%4===0)e.ship=4;
  if(e.ship){e.call=0;e.haunt=0}
 }
 if(s===8&&!this.mass&&e.kind<5&&!e.ship&&i%6===2){e.reflect=3.6;this.copyFoe(e,1)}
 if(s===8&&e.kind===5){e.reflect=3;this.copyFoe(e,2)}
 if(this.eclipse&&e.kind===5){e.dark=1;f.phase=1;e.roarAt=9;e.burstAt=5}
}
copyFoe(e,n){
 if(e.hp<=0||this.mass)return;
 const a=e.a;
 e.original=1;
 for(let i=0;i<n;i++){
  const angle=a+(i%2?1:-1)*(.55+.22*i);
  const hp=Math.round(creatures[0][1]*enemyPower(this.stage,this.depth-1));
  this.enemies.push({kind:e.kind===5?4:e.kind,id:++this.serial,copy:e.id,free:1,coins:0,born:this.t,d:e.d,a:angle,x:e.d*Math.cos(angle),y:e.d*Math.sin(angle),hp,max:hp,atk:1,speed:e.speed,slow:0,orb:0,frost:0,flash:0})
 }
}
spawnSpirit(q){
 const [x,y,,k,h]=q,d=clamp(Math.hypot(x,y),55,164),a=Math.atan2(y,x);
 this.enemies.push({kind:k,id:++this.serial,x:d*Math.cos(a),y:d*Math.sin(a),d,a,hp:h,max:h,shade:1,free:1,coins:0,born:this.t,atk:1,slow:0,orb:0,frost:0,flash:0,speed:creatures[k][2]});
 this.z.returns++
}
purge(x=0,y=0,r=500){
 if(!this.shades)return;
 this.land.souls=this.land.souls.filter(q=>{
  if(Math.hypot(q[0]-x,q[1]-y)>r)return true;
  this.z.clean++;this.fx('chip',{x:q[0],y:q[1]});return false
 })
}
zoneDeath(e){
 const f=this.land;
 if(e.original)for(const o of this.enemies)if(o.copy===e.id)o.hp=0;
 if(e.haunt)f.souls.push([e.x,e.y,4,e.kind,e.max]);
 if(e.ship===4&&this.z.stolen>0){
  const q=this.z.stolen;this.gold+=q;this.z.stolen=0;this.fx('signal','약탈 회수 · 별빛 +'+q)
 }
 if(e.ship>0&&e.sail>0&&e.ship!==3){
  const a=e.ship===5?36:e.ship===1?16:0,p=e.ship===5?5:e.ship===2?2:0;
  this.gold+=a;this.stats.income+=a;if(!this.practice)this.earned+=p;this.z.caught++;
  this.fx('signal',(e.ship===5?'황금 고래 · ':'')+(a?'별빛 +'+a+' ':'')+(p?'진주 +'+p:''))
 }
 if(e.dual){
  const other=this.enemies.find(o=>o.kind===5&&o.dual&&o.id!==e.id&&o.hp>0);
  if(f.last>=0&&this.wave===30)this.z.together=+(this.t-f.last<=5&&!f.reborn);
  f.last=this.t;
  if(other&&e.dual===1&&!f.reborn){f.fallen=[5,e.a,e.max];this.fx('signal','5초 안에 달을 쓰러뜨리세요')}
  if(e.dual===2){
   f.fallen=null;
   if(other){other.rage=1;other.burstAt=1.8;this.fx('signal','태양의 수호자 폭주')}
  }
 }
 if(e.dark){f.phase=5;this.fx('signal','월식이 끝났습니다')}
}
zoneHit(e,n,type){
 const f=this.land;
 if(this.shades&&(type==='bolt'||type==='fire'))this.purge(e.x,e.y,65);
 if(e.reflect>0&&(type==='crit'||type==='break')){e.reflect=0;this.fx('break',e)}
 if(e.reflect>0&&type==='normal'&&this.t>=(e.echoAt||0)){
  this.bullets.push({x:e.x,y:e.y,a:e.a,d:e.d,p:4,from:e.id,boss:false,mirror:1});
  e.echoAt=this.t+1.35;this.z.bounces++;n*=.6
 }
 if(e.kind===5&&f.shield>0){const q=Math.min(f.shield,n);f.shield-=q;n-=q}
 if(e.dark&&e.dark<4){
  const next=e.max*[1,.76,.48,.22][e.dark];
  if(e.hp-n<=next){
   n=Math.max(0,e.hp-next);e.dark++;f.phase=e.dark;
   if(e.dark===2){
    f.shield=Math.ceil(e.max*.08);this.spawnGuard(e,2);this.fx('signal','2단계 · 보호막과 호위')
   }else if(e.dark===3){
    this.copyFoe(e,3);this.fx('signal','3단계 · 별 표식 본체를 조준')
   }else{
    e.roar=0;e.windup=0;e.endCast=5;e.taps=0;this.fx('signal','월식 · 보스 3회 터치 또는 해일')
   }
  }
 }else if(e.endCast>0)n=Math.min(n,Math.max(0,e.hp-1));
 if(this.sector===8&&e.kind===5&&this.wave===30&&e.hp>n&&e.hp-n<e.max*(e.split?.32:.67)&&(!e.split||e.split===1)){
  e.split=(e.split||0)+1;e.reflect=3;this.copyFoe(e,2)
 }
 return n
}
spawnGuard(e,num){
 for(let i=0;i<num;i++){
  const a=e.a+TAU*(i+.5)/num,d=145,h=Math.round(creatures[1][1]*enemyPower(this.stage,this.depth-1));
  this.enemies.push({kind:1,id:++this.serial,hp:h,max:h,a,d,x:d*Math.cos(a),y:d*Math.sin(a),escort:1,free:1,ship:this.pirates?4:0,shade:this.sector===6?1:0,coins:0,atk:1,speed:24,born:this.t,slow:0,orb:0,frost:0,flash:0})
 }
}
endEclipse(e,stop){
 e.endCast=0;e.taps=0;e.roarAt=9;e.burstAt=7;e.exposed=stop?6:2;
 if(stop){this.z.eclipse=1;this.fx('break',e);this.fx('signal','월식 차단 · 약점 노출')}
 else{this.fx('pulse',e);this.hurt(65,e,8)}
}
regionTick(dt){
 const f=this.land,s=this.sector,w=this.wave;
 const boss=this.enemies.find(e=>e.kind===5&&e.hp>0);
 if(s===5){
  if(!f.hot&&(f.vent-=dt)<=0){
   const p=boss||this.enemies.find(e=>e.hp>0&&e.kind<5);
   if(p){const d=clamp(p.d-(boss?12:32),54,145);f.hot=[Math.cos(p.a)*d,Math.sin(p.a)*d,2.4]}
  }else if(f.hot){
   const h=f.hot;h[2]-=dt;
   if(h[2]<=0){
    f.hot=null;f.vent=boss?1.25+3.3*boss.hp/boss.max:3.2;
    const [x,y]=h;this.fx('boom',{x,y},55,false);
    for(const o of this.enemies)if(o.hp>0&&o.kind<6&&Math.hypot(o.x-x,o.y-y)<=55){
     if(o.kind===5)this.z.volcano++;
     if(o.kind===1)o.ash=4;
     this.damage(o,o.max*(o.kind===5?.09:.63),'break')
    }
   }
  }
 }
 if(this.shades){
  const keep=[];
  for(const q of f.souls){
   q[2]-=dt;
   if(q[2]>0)keep.push(q);
   else if(boss&&w===30&&s===6){
    f.shield+=Math.ceil(boss.max*.025);
    if(++f.ghosts%2===0){this.spawnGuard(boss,2);this.z.returns+=2;this.fx('signal','망령 선장 · 유령 소환')}
   }else this.spawnSpirit(q)
  }
  f.souls=keep
 }
 if(f.fallen&&boss&&boss.dual===2&&(f.fallen[0]-=dt)<=0){
  const [,a,h]=f.fallen,d=135;
  this.enemies.push({kind:5,dual:1,free:1,id:++this.serial,hp:Math.ceil(h*.35),max:h,coins:0,x:d*Math.cos(a),y:d*Math.sin(a),a,d,atk:1,speed:9,born:this.t,slow:0,orb:0,frost:0,flash:0,roar:0,taps:0,roarAt:8,exposed:0,windup:0,burstAt:4});
  f.fallen=null;f.reborn=1;this.fx('signal','태양의 수호자 부활')
 }
 f.sun=0;
 for(const e of this.enemies){
  if(e.hp<=0)continue;
  if(e.reflect>0)e.reflect-=dt;
  if(e.ash>0)e.ash-=dt;
  if(e.sail>0&&(e.sail-=dt)<=0){
   if(e.ship===3){
    const n=Math.min(12,this.gold);this.gold-=n;this.z.stolen+=n;
    if(n)this.fx('signal','약탈 -'+n+' · 수송선 조준')
   }else this.fx('signal','보물 회수 기회 종료');
   e.ship=0
  }
  if(e.kind!==5)continue;
  if(e.endCast>0&&(e.endCast-=dt)<=0)this.endEclipse(e,false);
  if(this.stage===7&&w===30&&!f.raid&&this.t-e.born>=3){
   f.raid=1;let q=Math.min(20,this.gold);this.gold-=q;this.z.stolen+=q;this.spawnGuard(e,2);this.fx('signal','해적왕 · 호위를 잡아 별빛 회수')
  }
  if(e.dual===1||e.aspect===1)f.sun=1;
  if((e.dual===2||e.aspect===2)&&(e.healAt-=dt)<=0){
   e.healAt=6;
   for(const o of this.enemies)if(o!==e&&o.hp>0&&o.kind!==6)o.hp=Math.min(o.max,o.hp+Math.ceil(o.max*.035));
   this.fx('chip',e)
  }
 }
}
get campaign(){return this.mode===30&&this.stage!==3}
get mass(){return this.campaign&&this.wave%5===3}
get depth(){return this.campaign?stepDepth(this.wave):this.wave}
get evo1(){return this.campaign?5:4}
get evo2(){return this.campaign?15:8}
get basicPearl(){return this.campaign?voyageTable[this.wave-1][3]+pearlStep[this.stage]+(this.boss?Math.min(12,this.stage)*2:0):wavePearls(this.stage,this.wave,this.boss)}
get bossName(){return this.campaign&&this.wave!==30?waveTitles[this.wave-1]:seas[this.stage][2]}
waveEvent(w){
 if(!this.campaign||this.stage===10&&w===26||![7,11,16,22,26].includes(w))return 0;
 return 1+((this.tides+[7,11,16,22,26].indexOf(w))%4)
}
setupWave(){
const w=this.wave;this.count=voyageTable[w-1][0];this.coinPool=voyageTable[w-1][1];
 this.recentChain=this.bestWave||0;this.recentGold=this.bestEarnings||0;
 this.bestWave=this.bestEarnings=0;
this.chain=0;this.chainEnd=0;this.chainGold=0;this.swellAngle=this.rand()*TAU;
 this.event=this.waveEvent(w);if(this.event)this.events++;
 this.swept=0;this.rule=([4,19,24].includes(w)?'shell':[2,7,17,27].includes(w)?'rush':[9,14,22,29].includes(w)?'spit':'')
 this.startField();
}
sendWave(){
 const w=this.wave,s=this.stage,i=this.sent,j=Math.floor((w-1)/5),b=this.boss&&i===0;
 const lord=this.enemies.find(e=>e.kind===5&&e.hp>0);
 if(w===30&&i>=9&&lord&&!lord.frenzy&&!this.dual)return;
 this.sent++;
 const group=swells[j],z=Math.floor(i/group),k=i%group,slot=k/(group-1)-.5;
 let ang=this.rand()*TAU,kind=0,small=false;
 if(this.mass){
  small=i%5!==4;kind=small?(i%6===5?1:0):(j<2?1:j===2?2:i%2?4:2);
  const offset=this.swellAngle+z*(j===0?.4:Math.PI);
  ang=offset+slot*.98;
  if(j===2)ang=this.swellAngle+z*1.58+slot*.57;
  if(j===3||(j===5&&z%2))ang=offset+k*TAU/group;
  if(j===4)ang=this.swellAngle+(z%2?Math.PI*.52:0)+Math.floor(z/2)*Math.PI+slot*.8;
  const gap=[4.2,4.8,4.1,4.6,3.15,3.32][j];
  this.spawnTime=Math.max(this.elapsed+.001,.55+Math.floor((i+1)/group)*gap+((i+1)%group)*.042)
 }else{
  const bag=w<3?[0,0,0,1]:w<6?[0,0,1,0,1]:[0,1,0,2,1,4,0,3];
  kind=b?5:pick(bag,this.rand());
  if(w===1)kind=0;
  if(w===4)kind=(i===3||i===9)?2:0;
  else if(this.rule&&i%3===1)kind={rush:1,shell:2,spit:3}[this.rule];
  if(w===12||w===24)kind=i%4===0?2:0;
  if(w===15||w===25||w===30)if(!b)kind=i%4===0?2:1;
  if(w===2||w===7||w===12||w===22||w===26)ang=this.swellAngle+(i%2)*Math.PI+(this.rand()-.5)*.62;
  if(this.reef&&!b&&i%3!==0)ang=this.reef.a+(this.rand()-.5)*1.25;
  const budget=voyageTable[w-1][2];
  const endAt=this.boss?budget*.68:Math.max(7.5,budget-5);
  const beat=(i%3===2?1.98:.51);
  this.spawnTime=this.elapsed+endAt/this.count*beat
 }
 const herald=this.chargedSky&&!this.mass&&!b&&(i===2||w>=16&&i===Math.floor(this.count*.62));
 if(herald)kind=4;
 const big=this.event===3&&i===Math.floor(this.count/2);
 const r=creatures[kind],d=b?132:175+this.rand()*12,L=this.depth-1;
 const power=enemyPower(s,L);
 let hp=Math.round(r[1]*power*(big?2.4:herald?.8:1));
 if(b)hp=Math.round([180,390,760,1250,2000,3400][j]*bossPower[s]*bossCurve(s,w));
 const jackpot=this.boss?Math.floor(this.coinPool*.54):this.event===3?Math.floor(this.coinPool*.15):0;
 const base=this.coinPool-jackpot;
 const coins=Math.floor((i+1)*base/this.count)-Math.floor(i*base/this.count)+(b||big?jackpot:0);
 const e={kind,id:++this.serial,hp,max:hp,d,a:ang,x:d*Math.cos(ang),y:d*Math.sin(ang),speed:r[2]*(1+Math.min(4,s)*.047)*(big?.75:1),atk:.5,slow:0,orb:0,frost:0,flash:0,born:this.t,coins};
 if(s===0&&(w===20||w===30)&&[1,4,7].includes(i))e.arm=1;if(big)e.giant=1;
 if(b)Object.assign(e,{roar:0,taps:0,roarAt:w===20?11:5.6,windup:0,exposed:0,burstAt:w===20?8:3.1});
 if(herald){e.call=w<8?9:7;this.fx('stormCall',e)}
 if(this.boss&&!b&&(w===15||w===25||w===30))e.escort=1;
 this.enemies.push(e);
 if(s>=5)this.tagFoe(e,i)
}
waveTick(dt){
 if(this.stage>=5)this.regionTick(dt);
 if(this.event===2&&!this.swept&&this.elapsed>=6){
  this.swept=1;
  for(let u of this.enemies)if(u.kind<5){u.d=Math.min(188,u.d+48);u.slow=1.6}
  this.fx('surge')
 }
 
}
defendBoss(e,n,type){
 if(e.kind!==5)return n;
 if(e.exposed>0)n*=1.35;
 if(this.wave===10&&e.exposed<=0&&!(e.burn>0||e.ember>0||e.solar>0)&&type!=='crit')n*=.46;
 if((this.wave===15||this.wave===25||e.frenzy)&&this.escorted(e))n*=.55;
 return n
}
escorted(e){return this.t-e.born>=0&&(this.t-e.born)%7<4&&this.enemies.some(o=>o.escort&&o.hp>0)}
bossTick(e,dt){
 e.exposed=Math.max(0,e.exposed-dt);
 if(e.roar>0||e.endCast>0||this.stormCaller)return;
 if(e.windup>0){
  e.windup-=dt;
  if(e.windup<=0){
   e.windup=0;e.exposed=this.wave===25&&e.hp<e.max*.5?4:3;
   if(this.wave!==10&&e.dual!==2)e.d=52;
   this.fx('pulse',e);this.hurt([10,14,17,23,28,31][this.wave/5-1],e,8)
  }
 }else if((e.burstAt-=dt)<=0){
  e.windup=this.wave===25?1.75:2.5;
  e.burstAt=this.wave===25?5:8;
  this.fx('signal',this.wave===10?'강타 후 3초간 껍질 개방':'해일로 강타를 끊으세요')
 }
}
get boss(){return this.campaign?this.wave%5===0:this.stage===3?this.wave%4===0:this.wave===this.mode||this.mode===12&&this.wave===6}
get end(){return this.stage===3?Infinity:this.mode}
get battery(){return this.device===1?200:100}
get reef(){return this.reefId?this.enemies.find(e=>e.id===this.reefId&&e.hp>0):null}
get threats(){return this.floes.some(o=>o.hp>0)}
gainCharge(n){
const factor=this.device===1?1+deviceValue(1,this.tune)/100:1;
this.charge=Math.min(this.battery,this.charge+n*factor)
}
prepareSea(){
const w=this.wave,s=this.stage;
this.reefId=0;this.floes=[];this.raised=0;this.iceSent=0;
this.reefCount=s===1?(this.boss?2:([3,5,8,11].includes(w)?0:1)):s===3&&(w%2===1||this.boss)?1:0;
this.iceCount=s===2?(this.boss?3:w>=4?2:1):s===3&&w%2===0?(this.boss?2:1):0
if(this.campaign){
 this.reefCount=this.sector===1&&!this.mass&&(this.boss||w%5!==1)?(this.boss&&w>=20?2:1):0;
 this.iceCount=(s===2||s===10&&this.sector===5)&&!this.mass?(this.boss&&w>=20?3:w>12?2:1):0
}
}
protectedBy(e,reef){
return !!reef&&e!==reef&&e.hp>0&&(e.kind===5||(e.x-reef.x)**2+(e.y-reef.y)**2<=98*98)
}
growReef(){
const group=this.enemies.filter(e=>e.hp>0&&e.kind!==6);
const anchor=group.find(e=>e.kind===5)||group[0];
const a=anchor?anchor.a+(this.raised?-.31:.23):this.rand()*TAU,d=121;
const hp=Math.round((68+this.depth*11)*(this.boss?1.28:1)*(this.stage===3?1.7:this.stage===10?2.4:1));
const x=d*Math.cos(a),y=d*Math.sin(a);
this.reefId=++this.serial;this.raised++;
this.enemies.push({kind:6,id:this.reefId,x,y,d,a,hp,max:hp,flash:0,roar:0,slow:0,frost:0,orb:0,born:this.t});
this.fx('reefUp',{x,y})
}
shatterReef(e){
this.reefId=0;
if(this.focus===e.id)this.focus=0;
this.reefsBroken++;this.gainCharge(10);if(this.t-e.born<=4.5){this.fastReefs++;this.gainCharge(7);this.gold+=4;this.stats.income+=4}this.fx('reefDown',e);
for(const other of this.enemies)if(this.protectedBy(other,e)){
other.stun=1.6;this.damage(other,1.25*this.power+other.max*.1,'reef')
}
}
pulse(e){
const target=this.reef||e;
this.fx('pulse',target);
const n=this.power*deviceValue(0,this.tune)/100;
for(const other of this.enemies)if(other.hp>0&&(other.x-target.x)**2+(other.y-target.y)**2<=67*67)this.damage(other,n,'pulse')
}
intercept(x,y){
if(this.device!==2||this.t<this.orbitReady)return false;
this.orbitReady=this.t+deviceValue(2,this.tune);this.intercepts++;
this.fx('intercept',{x,y});
for(const other of this.enemies)if(other.hp>0&&other.d<=this.range)this.damage(other,this.maxHp*.22,'pulse');
return true
}
drift(){
const time=this.boss?6.4:7.2;
const a=(this.rand()*.68-.34)+(this.iceSent%2===0?0:Math.PI)+(this.wave%2===0?Math.PI:0);
const hp=100;
this.floes.push({a,d:181,x:Math.cos(a)*181,y:Math.sin(a)*181,hp,max:hp,left:time,life:time,cut:0});
this.iceSent++
}
chip(o,n){
if(o.hp<=0)return;
o.hp=Math.max(0,o.hp-n);
if(o.hp===0){this.iceBroken++;this.fx('iceBreak',o);if(o.left>0&&o.left<=2.5){this.perfectIce++;this.gainCharge(5)}}
else this.fx('chip',o)
}
seaTick(dt){
if(this.raised<this.reefCount&&this.elapsed>=2.65+this.raised*8.7&&!this.reef)this.growReef();
if(this.iceSent<this.iceCount&&(!this.campaign||!this.boss||!this.enemies.some(e=>e.kind===5&&(e.windup>0||e.burstAt<1.5)))&&this.elapsed>=(this.boss?1.7+this.iceSent*4.9:2.7+this.iceSent*6.5))this.drift();
for(const o of this.floes){
if(o.hp<=0)continue;
o.left=Math.max(0,o.left-dt);o.cut-=dt;
o.d=28+153*o.left/o.life;
o.x=Math.cos(o.a)*o.d;o.y=Math.sin(o.a)*o.d;
if(o.d<=96&&o.d>=56&&o.cut<=0){
for(let i=0;i<this.blades;i++){
const a=this.t*this.bladeRate+TAU*i/this.blades;
if((o.x-this.orbitRadius*Math.cos(a))**2+(o.y-this.orbitRadius*Math.sin(a))**2<32*32){
this.chip(o,this.t<this.storm?100:50);o.cut=.32;break
}
}
}
if(o.hp<=0)continue;
if(o.d<=49&&this.device===2&&this.t>=this.orbitReady){
this.chip(o,100);this.intercept(o.x,o.y);continue
}
if(o.left<=0){
const hit=Math.ceil((20+this.depth*2)*(o.hp/o.max));
o.hp=0;this.iceHits++;this.fx('iceHit',o);this.hurt(hit,null,6);
if(!this.hp)break
}
}
if(this.floes.length)this.floes=this.floes.filter(o=>o.hp>0)
}
combo(i){const [,a,n,b,m]=combos[i];return this.lv[a]>=n&&this.lv[b]>=m}
cost(i,n=this.lv[i]){
const [, ,base,linear,max,,curve]=upgrades[i];
if(n>=max)return Infinity;
const reduction=i===23?1:1-valueAt(this,23,this.lv[23])/100;
return Math.max(1,Math.round((base+linear*n+curve*n*n)*reduction*(1-this.econ[3]*.005)))
}
upgrade(i,bulk=1){
if(!['live','evolve'].includes(this.phase)||!upgrades[i])return false;
let q=quote(this,i,bulk);
if(!q.can)return false;
let old=combos.map((_,j)=>this.combo(j));
const was=combos.map((_,j)=>this.deep(j));
this.gold-=q.cost;this.lv[i]+=q.count;this.invested+=q.cost;
this.ledger[i===2?2:i<7?0:i<13?1:i<18?2:3]+=q.cost;
if(i===2)this.heal(8*q.count);
if(i===14)this.shield+=q.count*4;
if(i===10&&rank(this.lv[10])!==rank(this.lv[10]-q.count))this.nextFrost=this.t+.5;
this.fx('upgrade',i,q.count);combos.forEach((combo,j)=>{if(!old[j]&&this.combo(j))this.fx('combo',combo)});
combos.forEach((_,j)=>{if(!was[j]&&this.deep(j)){if(this.goal===j)this.goal=-1;this.fx('signal','심화 완성 · '+mastery[j][0])}});
return true
}
get payPercent(){return this.bonusRate+(this.boss?this.econ[6]*10:0)}
get waveReward(){
const base=this.basicPearl;
return base+Math.floor((this.bonusParts+base*this.payPercent)/100)
}
assist(dt){
const mode=autoPlan(this.meta);if(!mode)return;
this.autoIn-=dt;if(this.autoIn>0)return;
this.autoIn=1.5;
const seedBuys=[7,9,11,0,7,9,10,18,11,19,1,18,12,22,20,12,19,22,20,11,21,10,7,23,9,0,2,15,18,2,15,3,21];
const opening=mode===1&&this.wave<=13&&this.early7<seedBuys.length;
const priority=opening?[seedBuys[this.early7]]:mode===4?priorities(this):planIds[mode],reserve=mode===4?blueprint(this.meta)[1]:20;
for(let j=0;j<priority.length;j++){
const i=priority[(this.autoStep+j)%priority.length];
const cost=this.cost(i);
if(!Number.isFinite(cost)){if(opening)this.early7++;continue}
if(this.gold<cost+(opening?0:reserve))return;
if(this.upgrade(i)){
if(opening)this.early7++;else this.autoStep=(this.autoStep+j+1)%priority.length;
this.autoBought++;this.autoLast=i
}
return
}
}
heal(n){let old=this.hp;this.hp=Math.min(this.hp+n,this.maxHp);if(this.hp>old)this.fx('heal',this.hp-old)}
newWave(){
this.repeats=[];this.phase='live';this.wave++;this.shield=valueAt(this,14,this.lv[14]);this.supply=null;
if(this.form==='tide'&&this.final===1)this.shield+=Math.ceil(this.maxHp*.12);
this.elapsed=0;this.count=10+this.wave*2+Math.min(3,this.stage)*2;
this.rule=this.mode===12?hazard(this.wave,this.stage):'';this.sent=0;this.spawnTime=.55;this.focus=0;
if(this.campaign)this.setupWave();
this.prepareSea();this.fx('wave',this.wave)
if(this.bankShield){this.shield+=this.bankShield;this.bankShield=0;this.proc(5);this.fx('guard')}
}
evolve(k){
if(this.phase!=='evolve'||this.wave!==this.evo1||!forms[k])return;
this.form=k;this.novaAt=this.t+1.3;this.newWave()
}
spawn(){
if(this.campaign)return this.sendWave();
let w=this.wave,s=this.stage,i=this.sent++,b=this.boss&&i===0;
let pool=[0,0,0];if(w>1||s)pool.push(1,1);if(w>=3||s)pool.push(2);if(s===1)pool.push(2);
if(w>=4||s>=2)pool.push(3);if(w>=5||s===2)pool.push(4);
if(this.rule)pool.push(...Array(5).fill({rush:1,shell:2,spit:3}[this.rule]));
let kind=b?5:pick(pool,this.rand()),stats=creatures[kind],a=this.rand()*TAU;
const herald=s===4&&(i===2||w>=7&&i===Math.floor(this.count*.6));
const runner=s===4&&!herald&&i%7===5;
if(herald||runner){kind=herald?4:1;stats=creatures[kind]}
const root=this.reef;if(root&&!b&&i%3!==0)a=root.a+(this.rand()-.5)*1.25;
let d=b?135:174+this.rand()*14;
const depth=w-1;
const mult=enemyPower(s,depth);
let hp=Math.round(stats[1]*mult*(b?(this.mode===12&&w===6?.68:1.08):1));
this.enemies.push({kind,id:++this.serial,hp,max:hp,d,a,x:d*Math.cos(a),y:d*Math.sin(a),speed:stats[2]*(1+s*.047),atk:.5,slow:0,orb:0,frost:0,flash:0,born:this.t,roar:0,taps:0,roarAt:3.5});
if(herald||runner){const enemy=this.enemies[this.enemies.length-1];if(herald){enemy.call=w<5?9:w<9?7:6;enemy.hp=enemy.max=Math.round(hp*.80);this.fx('stormCall',enemy)}else{enemy.runner=1;enemy.speed*=1.12}}
this.spawnTime+=(this.boss?18:14)/this.count*((i%3===2?2.15:.42)*(.8+this.rand()*.4))
}
damage(e,n,type='normal'){
if(e.hp<=0)return;
if(e.kind===6){
if(type==='bolt')n*=2;if(this.form==='flare'&&this.final===2)n*=1.2;
this.stats.dealt+=Math.min(e.hp,n);e.hp-=n;e.flash=.12;this.fx('hit',e,n,type);
if(e.hp<=0)this.shatterReef(e);
return
}
if(e.kind===4&&e.call>0&&this.focus!==e.id)n*=.32;
if(this.reefId&&type!=='break'&&this.protectedBy(e,this.reef))n*=.5;
if(type!=='break'){
if(this.campaign)n=this.defendBoss(e,n,type);
if(e.kind===2&&this.rule==='shell'&&!(e.burn>0||e.solar>0)&&type!=='crit'&&(!this.campaign||this.t<(e.born+3)||((this.t-e.born)%5)<3))n*=.56;
if(e.burn>0)n*=1+rank(this.lv[11])*.025;
if(e.kind===5)n*=(1+valueAt(this,6,this.lv[6])/100)*(this.form==='flare'&&this.final===2?1.2:1);
if(e.burn>0&&e.chill>0&&this.combo(1))n*=1.15
}
if(this.campaign&&this.stage>=5)n=this.zoneHit(e,n,type);
this.stats.dealt+=Math.min(n,e.hp);
e.hp-=n;e.flash=.10;
if(this.campaign&&this.wave===30&&e.kind===5&&!e.dual&&e.hp>0&&e.hp<=e.max/2&&!e.frenzy){e.frenzy=1;this.spawnTime=this.elapsed;e.roarAt=3;if(!this.eclipse)this.fx('signal','2단계 · 호위대 합류')}
if(this.stage===4&&e.kind===5&&e.hp>0&&e.hp<=e.max/2&&!e.called){e.called=1;e.call=8;this.fx('stormCall',e)}
if(e.hp<=0&&e.call>0)this.stopStorm(e);
this.fx('hit',e,n,type);
if(e.hp>0)return;
if(e.burn>0&&this.lv[11]>=5)this.scatter(e);
if(this.campaign&&this.stage>=5)this.zoneDeath(e);
if(e.free){this.fx('drift',e);return}
const base=this.campaign?e.coins:creatures[e.kind][4];
if(e.kind===5)this.bossKills++;
if(e.arm){const boss=this.enemies.find(o=>o.kind===5&&o.hp>0);if(boss&&boss.roar<=0){boss.roarAt+=2;this.fx('signal','촉수 제거 · 포효 2초 지연')}}
const bonus=this.econ[0]*6+(this.mass?this.econ[4]*12:0)+(e.kind===5?this.econ[5]*14:0);
this.bountyParts=Math.round(this.bountyParts*100+base*((100+valueAt(this,18,this.lv[18]))*(100+bonus)-10000))/100;
const value=base+Math.floor(this.bountyParts/100);this.bountyParts=Math.round(this.bountyParts*100)%10000/100;
this.gold+=value;this.total+=value;this.kills++;
this.stats.income+=value-base;
if(this.mass){
 if(this.t>this.chainEnd){this.chain=0;this.chainGold=0}
 this.chain++;this.chainGold+=value;this.chainEnd=this.t+1.5;
 if(this.chain>this.bestWave){this.bestWave=this.chain;this.bestEarnings=this.chainGold}
if(this.chain>this.highChain){this.highChain=this.chain;this.maxCoins=this.chainGold}
}
if(this.kills%5===0&&this.lv[17])this.heal(valueAt(this,17,this.lv[17]));
if(e.burn>0||e.solar>0)for(const floe of this.floes)this.chip(floe,Math.min(100,20+this.lv[11]*4));
this.gainCharge(1.25);this.fx('dead',e,value)
}
expireChest(){
if(this.supply&&utility(this.meta,10))this.collect();
this.supply=null
}
collect(){
if(!this.supply)return;
const reward=valueAt(this,21,this.lv[21]);this.gold+=reward;this.stats.income+=reward-9;this.gainCharge(12);
this.fx('supply',this.supply);this.supply=null
}
aim(id){
const charging=this.enemies.find(o=>o.id===id&&o.endCast>0);
if(charging){if(++charging.taps>=3)this.endEclipse(charging,true);else this.fx('tap',charging);this.focus=id;return}
let boss=this.enemies.find(e=>e.kind===5&&e.id===id&&e.roar>0&&e.hp>0);
if(boss&&id===boss.id){
if(++boss.taps>=3){
boss.roar=0;boss.roarAt=10;boss.taps=0;boss.slow=2;
this.damage(boss,boss.max*.08,'break');this.fx('break',boss)
}else this.fx('tap',boss)
}
this.focus=id
}
surge(){
if(this.phase!=='live'||this.charge<100||(!this.shades&&!this.threats&&!this.enemies.some(e=>e.hp>0)))return false;
this.charge-=100;
if(this.deep(6)){this.proc(6);this.sweep=2}
if(!this.sealed&&this.bonds&32){this.synergy(5);this.fx('frost');for(const o of this.enemies)if(o.kind===5)o.slow=Math.max(o.slow,3);else if(o.kind<5)o.stun=Math.max(o.stun||0,1.5)}
const mult=1+(this.sealed?0:this.moonBonus)/100;this.moonBonus=0;
if(this.form==='tide'&&this.final===2){this.heal(Math.ceil(this.maxHp*.06));this.gainCharge(12)}
if(this.chargedSky)for(const e of this.enemies)this.stopStorm(e);
this.purge();
for(const e of this.enemies)if(e.endCast>0)this.endEclipse(e,true);
if(this.campaign)for(const e of this.enemies)if(e.kind===5&&e.windup>0){e.windup=0;e.exposed=3;this.fx('break',e)}
for(const o of this.floes)this.chip(o,100);this.floes=[];this.fx('surge');if(this.combo(6)){this.bullets=[];this.storm=this.t+5}
for(let e of this.enemies){
this.damage(e,((this.power*2.5+e.max*.07)*mult)*[1,1.1,1.2,1.3][rank(this.lv[22])],'crit');
if(e.kind!==6){if(!e.roar)e.d=Math.min(188,e.d+(e.kind===5?9:42));e.slow=Math.max(1.3,e.slow)}
}
return true
}
ignite(e,ttl,hit){
 const n=this.lv[11],limit=n>=8?3:n>=3?2:1;
 const before=e.burn>0?(e.heat||1):0;
 e.heat=Math.min(limit,hit?before+1:Math.max(1,before));
 e.burn=Math.max(e.burn||0,ttl);
 if(hit&&n>=8&&e.heat===3&&e.hp>0&&this.t>=(e.flared||0)){
  e.flared=this.t+1.6;this.spec7[4]++;this.blastAt(e,41,.75)
 }
}
scatter(e){
 const near=this.enemies.filter(o=>o.hp>0&&o!==e&&o.kind!==6&&Math.hypot(o.x-e.x,o.y-e.y)<=65)
 .sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)).slice(0,this.lv[11]>=12?4:2);
 if(near.length){this.spec7[4]++;this.fx('spread7',e,near);for(const o of near)this.ignite(o,2,false)}
}
arc7(e,n){
 const list=[],limit=valueAt(this,8,n);
 let src=e;
 for(let k=0;k<limit;k++){
  let best=null,min=Infinity;
  for(const o of this.enemies){
   if(o===e||o.hp<=0||list.includes(o))continue;
   const d=(o.x-src.x)**2+(o.y-src.y)**2;
   if(d<min){min=d;best=o}
  }
  if(!best)break;
  list.push(best);src=best
 }
 if(list.length)this.fx('bolt',list,e);
 const factor=arcFactor(n)+(this.combo(2)?.15:0);
 if(e.kind===6&&e.hp>0){this.fx('bolt',[e]);this.damage(e,this.power*factor,'bolt')}
 for(const o of list){
  this.damage(o,this.power*factor,'bolt');
  if(n>=5&&o.kind<5&&o.hp>0)o.stun=Math.max(o.stun||0,.35)
 }
 if(n>=8&&list.length&&e.hp>0){
  this.spec7[1]++;this.fx('bolt',[e],src,list.length);this.damage(e,this.power*(.65+(n>=12?.08*list.length:0)),'bolt')
 }
 if(this.deep(2)&&this.volley%4===0){
  const target=list.at(-1)||e;this.proc(2,target);this.fx('bolt',[target]);this.blastAt(target,50,.9,'bolt')
 }
}
fire(e,main){
if(main)this.volley++;
const l=this.lv,crit=this.rand()<Math.min(1,this.critical+(main&&e.kind===5&&this.combo(3)?.20:0));
const flare=this.form==='flare'&&(main?++this.hits:this.hits)%4===0;
this.fx('shot',e,main,crit,flare);
const strength=main?1:splitFactor(l[7]);
if(l[11])this.ignite(e,main?3:1.5,true);
this.damage(e,this.power*(flare?(main?2.2:1.7):1)*(crit?valueAt(this,4,l[4]):1)*strength,crit||flare?'crit':'normal');
if(l[10])e.chill=1.8;
if(main&&l[10]>=8&&e.frost>0&&this.t>=(e.shardAt||0)){
 e.shardAt=this.t+1.6;this.spec7[3]++;this.fx('ice7',e);
 for(const o of this.enemies)if(o.hp>0&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<=59){
  if(l[10]>=12)o.chill=1.8;
  this.damage(o,this.power*.65,'ice')
 }
}
if(!main&&l[7]>=8){
 let back=null;
 for(const o of this.enemies)if(o.hp>0&&o.d>e.d&&(!back||o.d<back.d)&&Math.abs(o.x*e.y-o.y*e.x)<18*e.d&&o.x*e.x+o.y*e.y>0)back=o;
 if(back){this.spec7[0]++;this.fx('pierce7',e,back);this.damage(back,this.power*strength*.7,'pulse')}
}
if(main&&flare&&this.final===1){this.fx('boom',e,64,false);for(const u of this.enemies)if(u!==e&&u.hp>0&&Math.hypot(u.x-e.x,u.y-e.y)<64)this.damage(u,this.power*.85,'fire')}
if((main||this.combo(0))&&l[9]){
 const radius=explosionRadius(l[9]);this.fx('boom',e,radius,!main);
 const factor=valueAt(this,9,l[9])/100*(main?1:.65);
 for(const o of this.enemies)if(o!==e&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<radius){
  this.damage(o,this.power*factor,'fire');
  if(main&&l[9]>=5)this.pushFrom(o,e.x,e.y,7)
 }
 if(main&&l[9]>=8)this.repeats.push({at:this.t+.3,x:e.x,y:e.y,r:radius*(l[9]>=12?1.35:1),power:factor*.55})
}
if(main&&l[8]&&this.volley%(this.combo(2)?2:3)===0)this.arc7(e,l[8]);
if(main)this.deepShot(e);
if(main&&this.device===0&&this.volley%5===0)this.pulse(e)
}

get canDrop(){return this.phase==='live'&&this.deliveries<3&&this.wave>=this.nextDrop}
supplyDrop(){
if(!this.canDrop)return false;
this.gold+=40;this.stats.income+=40;this.deliveries++;this.nextDrop=this.wave+4;
return true
}
revive(){
if(this.phase!=='lost'||this.rescued)return false;
this.rescued=true;this.hp=Math.ceil(this.maxHp*.5);this.charge=Math.max(this.charge,100);this.floes=[];
this.bullets=[];this.phase='live';this.guardUntil=this.t+3;
for(let e of this.enemies){
if(e.kind===6)continue;   e.d=Math.max(e.d,92);e.x=e.d*Math.cos(e.a);e.y=e.d*Math.sin(e.a);e.atk=1.3;
if(e.roar>0){e.roar=0;e.taps=0;e.roarAt=5}
}
return true
}
hurt(n,source,kind=source?.kind??9){
if(this.t<this.guardUntil){this.stats.blocked+=n;this.fx('guard');return}
if(this.lv[16]&&source&&source.hp>0){
this.fx('reflect',source);this.damage(source,this.power*valueAt(this,16,this.lv[16])/100*(this.shield>0&&this.combo(4)?2:1),'orb')
}
if(this.form==='tide'&&++this.incoming%4===0){
this.stats.blocked+=n;this.gainCharge(4);this.fx('guard');return
}
if(this.campaign)n=Math.round(n*seaDamage[this.stage]);
let raw=n;n=Math.max(1,Math.round(n*(1-valueAt(this,13,this.lv[13])/100)));
const hadShield=this.shield>0;
let absorbed=Math.min(n,this.shield);this.shield-=absorbed;n-=absorbed;
this.stats.blocked+=raw-n;
if(hadShield&&!this.shield&&this.guide?.id===1&&this.guide.match&&!this.sealed){
 this.guide.linked++;this.guide.linkTime=this.t;this.heal(5)
}
if(hadShield&&!this.shield&&this.deep(4)){
 this.proc(4);this.guardUntil=Math.max(this.guardUntil,this.t+1);this.fx('guard');
 for(const o of this.enemies)this.pushFrom(o,0,0,40)
}
if(!n){this.fx('guard');return}
this.harm[kind]+=Math.min(this.hp,n);this.hp=Math.max(0,this.hp-n);this.fx('hurt',n);
if(this.hp>0&&this.hp<=this.maxHp*.25&&this.deep(7)&&this.emergency!==this.wave){
 this.emergency=this.wave;this.proc(7);this.guardUntil=Math.max(this.guardUntil,this.t+2);this.heal(Math.ceil(this.maxHp*.15))
}
if(!this.hp)this.phase='lost'
}
finishWave(){
if(this.practice){this.phase='tested';return}
this.waveScales();
const gift=this.combo(5)?6:0, supply=valueAt(this,19,this.lv[19])+gift;
const interest=Math.min(Math.floor((this.gold+supply)*valueAt(this,20,this.lv[20])/100),this.lv[20]*(6+this.econ[2])*(gift?2:1));
this.lastPay=supply+interest;
if(this.deep(5)&&this.wave!==this.end)this.bankShield=Math.min(12,Math.floor(interest/2));
this.gold+=this.lastPay;this.stats.income+=this.lastPay;
const reward=this.basicPearl,bonus=this.waveReward-reward;
this.bonusParts=(this.bonusParts+reward*this.payPercent)%100;
this.pearlBonus+=bonus;this.earned+=reward+bonus;
if(this.wave===this.end){
this.earned+=this.meta.wins[this.stage]?8:20;this.meta.wins[this.stage]=(this.meta.wins[this.stage]||0)+1;this.phase='won'
}else if(this.wave===this.evo1||(this.wave===this.evo2&&this.form&&!this.final)){this.phase='evolve'}else this.newWave();
this.fx('clear')
}
tick(dt){
if(this.phase!=='live')return;
this.t+=dt;
while(this.repeats.length&&this.repeats[0].at<=this.t){
 const q=this.repeats.shift();this.spec7[2]++;this.blastAt(q,q.r,q.power,'fire')
}
let prior=this.elapsed;this.elapsed+=dt;
if(this.meta.plan)this.assist(dt);
if(this.guide)this.petTick();
if(!this.sealed&&this.sigils.length)this.castRunes();
if(this.chargedSky){this.stormTick(dt);if(!this.hp)return}
this.gainCharge(dt*2.55*(1+valueAt(this,22,this.lv[22])/100+this.tech[4]*.025));
if(this.stage>0){this.seaTick(dt);if(this.phase==='lost')return}
if(this.elapsed>=6&&prior<6&&!this.boss){
let a=this.rand()*TAU;this.supply={x:Math.cos(a)*86,y:Math.sin(a)*86};if(this.benefits.navigator)this.collect()
}
if(this.elapsed>14&&this.supply)this.expireChest();
if(this.sweep>0&&this.t>=this.storm-(this.sweep===2?3.75:1.25)){
 this.sweep--;this.fx('wheel');
 for(const o of this.enemies)if(o.hp>0&&o.d<=147)this.damage(o,this.power*.75,'orb')
}
if(this.t>=this.nextRepair){
if(this.lv[15])this.heal(valueAt(this,15,this.lv[15])*(this.combo(7)&&this.hp<this.maxHp/2?2:1));
this.nextRepair=this.t+3
}
if(this.campaign){this.waveTick(dt);if(!this.hp)return}
if(this.sent<this.count&&this.elapsed>=this.spawnTime&&(!this.mass||this.enemies.length<48))this.spawn();
for(let e of this.enemies){
if(e.hp<=0)continue;
e.slow-=dt;e.flash-=dt;e.orb-=dt;
if(e.chill>0)e.chill-=dt;
if(e.frost>0)e.frost-=dt;
if(e.solar>0){this.damage(e,Math.min(e.solar,dt)*this.power*.13,'dot');e.solar-=dt;if(e.hp<=0)continue}
if(e.ember>0){this.tickEmber(e,dt);if(e.hp<=0)continue}
if(e.burn>0){this.damage(e,Math.min(dt,e.burn)*this.power*valueAt(this,11,this.lv[11])*(e.heat||1)/100,'dot');e.burn-=dt;if(e.hp<=0)continue}
if(e.kind===6)continue;
if(e.stun>0){e.stun-=dt;continue}
if(e.kind===5){
if(this.campaign){this.bossTick(e,dt);if(!this.hp)return;if(e.windup>0||e.endCast>0||e.hp<=0)continue}
if(e.roar>0){
e.roar-=dt;
if(e.roar<=0){e.roarAt=10;e.taps=0;this.hurt(32+Math.min(4,this.stage)*4,e,5);if(!this.hp)return}
}else if((!this.campaign||this.wave>=15&&!this.stormCaller)&& (e.roarAt-=dt)<=0){e.roar=6;e.taps=0;this.fx('roar',e)}
}
let speed=e.slow>0?.55:1;
if(this.event===1&&this.elapsed>4&&this.elapsed<8)speed*=1.3;
if(e.frenzy||e.rage)speed*=e.rage?1.55:1.25;
if((e.dual===1||e.aspect===1)&&e.d>80&&(this.t-e.born)%6>4.6)speed*=2.8;
if(e.gust>0){e.gust-=dt;speed*=1.4}
if(e.runner&&e.d<105&&!(e.slow>0||e.chill>0||e.frost>0))speed*=1.6;
if(e.frost>0)speed=Math.min(speed,[1,.75,.65,0][rank(this.lv[10])]);
if(e.chill>0)speed=Math.min(speed,1-valueAt(this,10,this.lv[10])/100);
if(this.rule==='rush'&&e.kind===1&&speed===1)speed*=1.6;
let stop=e.dual===2||e.aspect===2?122:[32,32,36,115,32,53][e.kind];
if(e.roar>0)continue;
if(e.d>stop){
e.d=Math.max(stop,e.d-dt*e.speed*speed);
e.a+=dt*speed*(e.kind===4?.65:Math.sin(this.t*2+e.id)*.12)
}else if((e.atk-=dt*speed)<=0){
if(e.kind===3||e.kind===5){
this.bullets.push({x:e.x,y:e.y,a:e.a,d:e.d,p:creatures[e.kind][3]+(this.land?.sun&&e.kind<5?2:0),from:e.id,boss:e.kind===5});this.fx('spit',e);
if(e.kind===5&&this.stage>=2)for(let s of [-1,1])this.bullets.push({x:e.x,y:e.y,a:e.a+s*.52,d:e.d+20,p:5,from:e.id,boss:true})
}else this.hurt(creatures[e.kind][3]+(e.ash>0?4:0)+(this.land?.sun?2:0),e);
e.atk=e.kind===3?(this.rule==='spit'?1.7:2.5):1.45
}
if(this.phase==='lost')return;
e.x=Math.cos(e.a)*e.d;e.y=Math.sin(e.a)*e.d;
if(e.orb<=0&&this.blades)for(let j=0;j<this.blades;j++){
let a=this.t*this.bladeRate+TAU*j/this.blades;
if(Math.hypot(e.x-this.orbitRadius*Math.cos(a),e.y-this.orbitRadius*Math.sin(a))<(e.kind===5?38:24)){this.damage(e,this.power*(.39+.042*this.lv[12])*(this.t<this.storm?(this.lv[12]>=12?3:2):1),'orb');e.orb=this.lv[12]>=8?.38:.6;if(this.lv[12]>=5&&e.hp>0&&e.kind<5&&(e.cutAt||0)<=this.t){this.spec7[5]++;e.cutAt=this.t+2;this.pushFrom(e,0,0,12);this.fx("chip",e)}break}
}
}
for(let b of this.bullets){
b.d-=dt*92;b.x=b.d*Math.cos(b.a);b.y=b.d*Math.sin(b.a);
if(b.d<48&&this.intercept(b.x,b.y)){b.d=0;continue}
if(b.d<24){this.hurt(b.p,this.enemies.find(e=>e.id===b.from),b.boss?5:3);if(!this.hp)return}
}
this.bullets=this.bullets.filter(b=>b.d>=24);
const priority=e=>e.id===this.focus?-1000:e.kind===6?220:e.d;
let alive=this.enemies.filter(e=>e.hp>0&&(e.d<=this.range||e.id===this.focus)).sort((a,b)=>priority(a)-priority(b));
this.cd-=dt;
if(alive.length){
if(this.form==='nova'&&this.t>=this.novaAt){
let best=[];
for(let e of alive){
let near=alive.filter(o=>Math.hypot(o.x-e.x,o.y-e.y)<56);
if(near.length>best.length)best=[e,...near.filter(o=>o!==e)]
}
this.fx('nova',best[0]);for(let e of best){this.damage(e,(this.final===2&&e.kind===5?1.5:.85)*this.power,'bolt');if(this.final===2&&e.kind<5)e.stun=Math.max(.75,e.stun||0)}
this.novaAt=this.t+(this.final===1?1.9:2.6)
}
const ice=rank(this.lv[10]);
if(ice&&this.t>=this.nextFrost){
for(let e of alive){e.frost=ice===2?2:1.5;this.damage(e,this.power*(.06+.03*this.lv[10]),'ice')}
this.nextFrost=this.t+Math.max(3,7.4-.24*this.lv[10]);this.fx('frost')
}
if(this.cd<=0){
let n=0;
const slots=valueAt(this,7,this.lv[7]),first=alive.find(o=>o.hp>0);
for(const e of alive)if(e.hp>0&&n<1+slots){this.fire(e,n===0);n++}
if(first?.hp>0&&this.lv[7]>=5&&slots+1>n){
 const spare=slots+1-n;this.spec7[0]++;this.fx('focus7',first,spare);
 this.damage(first,this.power*spare*(this.lv[7]>=12?.26:.16),'pulse')
}
if(n)this.cd=1/this.rate+(this.cd> -dt?this.cd:0)
}
}
this.enemies=this.enemies.filter(e=>e.hp>0);
if(this.sent>=this.count&&!this.enemies.length&&!this.bullets.length&&!this.threats&&!this.shades){this.expireChest();this.finishWave()}
}
}
if(typeof module!=='undefined')module.exports={Voyage,fresh,traits,labCost,labs};
;
'use strict';
const el=id=>document.getElementById(id),canvas=el('sea'),ctx=canvas.getContext('2d',{alpha:false});
let c=ctx,back=document.createElement('canvas'),vw,vh,scale,pixel,clock=0,paintKey='',effects=[],shake=0,blink=0;
let harborY=0,harborScale=1;
const palettes=[
['#09182f','#185283','#59d5cb','#103f62','#082643','#54fbe1','#ffdc85'],
['#241739','#994466','#ff996d','#53385b','#191f42','#ff9388','#ffe0a2'],
['#0b213e','#3364a5','#99e6ff','#1b5586','#0e2856','#8bdaff','#edfaff'],
['#170e35','#522e87','#e782de','#3f2865','#120f35','#ca8aff','#ffeea1']
];
palettes.push(null,
 ['#311636','#82323c','#ff9964','#863344','#251932','#ff774b','#ffdf95'],
 ['#081e34','#0b666b','#8de4c7','#11535b','#08192d','#62ffcf','#b6ffdd'],
 ['#2d284b','#bd7650','#ffda86','#216679','#112945','#ffe381','#fff7c0'],
 ['#1c1a51','#7556ba','#ffbfe9','#465597','#1c1c50','#c8adff','#f9f3ff'],
 ['#141d48','#585498','#ffa982','#4c4382','#0b2045','#ffac85','#fff8cc'],
 ['#110f32','#3d205e','#cd68b0','#451f62','#100e28','#fd8eca','#fedaa4']);
let pal=palettes[0];
function resize(){
let b=canvas.getBoundingClientRect();vw=b.width;vh=b.height;pixel=Math.min(2.5,window.devicePixelRatio||1);
canvas.width=Math.round(vw*pixel);canvas.height=Math.round(vh*pixel);
back.width=canvas.width;back.height=canvas.height;paintKey='';
if(!run){
const top=el('home').querySelector('.logo').getBoundingClientRect().bottom-b.top+9;
const bottom=el('home').querySelector('.stage').getBoundingClientRect().top-b.top-7;
harborScale=Math.min(vw/420,vh/610,Math.max(.1,(bottom-top)/290));
harborY=clamp(vh*.53,top+220*harborScale,bottom-70*harborScale)
}
}
function path(d,fill,stroke,w=1){
let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function dot(x,y,r,color,h=r){
c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);c.fillStyle=color;c.fill()
}
function line(x,y,X,Y,col,w=1){
c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function ring(x,y,r,col,w=1,start=0,end=TAU){
c.beginPath();c.arc(x,y,r,start,end);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function stops(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
const grad=(y,h,...a)=>stops(c.createLinearGradient(0,y,0,h),a);
function glow(x,y,r,col){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)
}
function local(x,y,z=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(z,z)}
function star(x,y,r,col,a=0){
local(x,y,r,a);path('M0 -1 Q.1 -.08 .67 0 Q.1 .08 0 1 Q-.1 .08 -.67 0 Q-.1 -.08 0 -1',col);c.restore()
}
function randSeq(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function rock(x,y,z,flip=1,col='#132e48'){
local(x,y,z);c.scale(flip,1);
path('M-30 4L-26 -5 -19 -7 -9 -23 3 -26 15 -20 18 -11 25 -9 31 3Z',col);
path('M-29 2L-20 -6 -8 -22 3 -26 -8 -12 -10 -4Z','#537594');
path('M-8 -12L3 -26 14 -20 4 -19 -1 -7 -9 1Z','#324f6c');
path('M12 -1L18 -11 25 -9 15 -7Z','#45647a');
path('M-26 -5L-20 -8 -9 -23 3 -26 -7 -20 -18 -6Z',pal[5]+'aa');c.restore()
}
function pine(x,y,z,col){
local(x,y,z);rect(-.7,-6,1.4,7,col);
path('M0 -25L-4 -15 -2 -16 -6 -10 -3 -11 -8 -3 0 -5 8 -3 3 -11 6 -10 2 -16 4 -15Z',col);c.restore()
}
function isle(z,home=false){
if(visualImages.a){
local(0,0,z);artStamp(home?'a7':'a8',0,0,120,home?48:43);c.restore();return
}
local(0,0,z);c.lineJoin='round';c.lineCap='round';
const glint=pal[5],r=randSeq(661);
const shelf=home?'#173753':'#13334c';
dot(0,6,51,'#04162c83',12);
radiance(0,6,67,glint,.56,.26);
path('M-49 5Q-44 0 -29 2L-9 -5 27 -3 46 3 51 8 40 10 36 13 16 15 9 17 -21 14 -41 11Z','#14526a');
path('M-49 5Q-39 0 -21 2L33 0 47 4 49 7 40 9 36 12 22 12 11 15 -19 13 -40 10Z',glint+'b0');
for(const [x,y,h] of [[-39,0,.56],[-32,-1,.86],[-24,-4,1.04],[-17,-6,.55],[21,-4,.64],[29,-1,.94],[36,-1,.57]]){
pine(x,y,h*(home?1:.72),'#0b273a');
pine(x-2,y+2,h*.6,'#13465a')
}
path('M-48 6L-41 -2 -33 -5 -30 -9 -20 -9 -14 -13 11 -13 19 -10 30 -9 41 -3 47 6 36 10 25 10 17 13 -8 12 -16 13 -30 10 -40 9Z',shelf);
path('M-48 6L-40 -2 -30 -4 -23 -9 -28 1 -34 4 -37 9Z M14 -8L26 -9 37 -5 33 -2 26 -1 21 4 14 6Z','#345a73');
path('M-39 9L-29 -1 -20 -4 -11 -2 -19 2 -25 10Z M20 12L27 0 33 -3 42 5 34 8Z','#0c233d');
path('M-43 4L-40 -2 -30 -5 -36 -1Z M-36 7L-30 0 -20 -5 -28 1Z M27 0L34 -3 39 -1 43 5 35 2Z',glint+'93');
path('M-28 -5L-17 -11 3 -13 25 -9 30 -5 25 -3 18 -3 11 1 -5 0 -15 1Z','#315867');
path('M-27 -5L-19 -10 -8 -11 -17 -6 -13 -2 -22 -4Z M17 -8L25 -9 32 -6 23 -6 19 -4Z','#478d81');
path('M-47 7Q-38 10 -33 9L-22 12 -8 13 -21 13 -34 11Z M3 14L13 14 25 11 36 11 28 12 16 15Z M41 8L48 6 47 8Z','#c4fff1');
for(let i=0;i<(home?37:12);i++){
let x=(r()-.5)*102,y=14-Math.abs(x)*.115+r()*4;
line(x,y,x+1+4*r(),y-.22,r()>.6?'#b5fff2bc':glint+'6a',.35+r()*.58)
}
if(home){
for(let i=0;i<18;i++){
const x=3+Math.sin(i*8.6)*i*.66,y=15+i*.68;
line(x,y,x+1+r()*5,y,'#ffd28560',.55)
}
}
c.restore()
}
function doorstep(big,defense,supply){
dot(0,3,25,'#07172cc9',5);
path('M-20 -1Q0 4 20 -1L22 4Q0 11 -22 4Z','#0a2139');
path('M-19 -3Q0 2 19 -3L20 2Q0 8 -20 2Z','#44617a','#162842',.95);
path('M-20 2Q-2 8 20 2L18 4Q0 10 -20 3Z','#233e56');
path('M-19 -3Q0 2 19 -3L19 -1Q0 4 -19 -1Z',defense?'#64f1dd':'#adc2bd');
for(const i of [-16,-10,10,16])line(i,1-Math.abs(i)*.1,i,4-Math.abs(i)*.12,'#102a40',.8);
for(let i=0;i<5;i++){
const x=i*i*.32,y=.4+i*2.25,w=5.3+i*.53;
path('M'+(x-w)+' '+y+'h'+2*w+'l1.5 2.6h-'+(2*w+1.8)+'Z','#102844');
line(x-w,y,x+w,y,i<2?'#cba573':'#668497',1.3);
line(x-w*.55,y,x+w*.27,y,i<3?'#ffda90':'#a5b8aa',1.05)
}
radiance(0,2,14,'#ffc05e',.67,.67);
path('M-3 -1H3L9 9 4 11 -5 7Z','#ffbf542b');
for(let s of [-1,1]){
local(0,0);c.scale(s,1);
path('M9 7L14 3 20 2 23 -1 30 1 35 6 25 10 15 9Z','#102940');
path('M12 6L17 2 21 3 27 0 32 4 28 3 20 7Z','#456780');
path('M17 3L22 3 26 0 32 2 28 2 24 4 21 4Z','#72a097');
path('M17 2L14 -2 18 0 19 -4 21 0 25 -3 23 2Z','#228178');
if(big){
path('M24 2L24 -1 26 0 28 -2 29 1Z','#58b19a');
for(let k=0;k<5;k++)dot(14+2.7*k,2+Math.sin(4*k+s)*1.4,.56,k%2?'#f69c73':'#ffdc83')
}
if(supply||big){
const h=supply?9:6;
line(12,4,12,4-h,'#102239',1.8);
dot(12,4-h,2.5,'#162a3a',3);dot(12,4-h,1.55,'#ffcd71',1.9);
radiance(12,4-h,9,'#ffaf3d',.83);dot(12,4-h,1,'#fffac1');
if(supply>2){dot(28,1,2,'#ffe280');radiance(28,1,7,'#ffb749')}
}
c.restore()
}
}
const lightSteps=[0,1,5,15,35,66];
const lightRank=n=>lightSteps.reduce((r,at,i)=>n>=at?i:r,0);
function towerParts(v){
const lv=v?.lv||[];
const groups=shops.map(s=>s[3].reduce((sum,i)=>sum+(Number(lv[i])||0),0));
const total=groups.reduce((a,b)=>a+b,0);
return {total,tier:lightRank(total),groups}
}
function twin(fn){
for(const side of [-1,1]){local(0,0);c.scale(side,1);fn(side);c.restore()}
}
function wings(form,tier,tone,trim){
const edge='#0a1b36',gem=forms[form]?.[3]||tone;
if(tier>=4){
const n=tier===5?34:27;
radiance(0,-51,n*1.8,tone,.54);
ring(0,-51,n,'#09223f',4);ring(0,-51,n,trim,1.8);
if(tier===5){
ring(0,-51,n+4,'#ffefacb8',1);
for(let j=0;j<16;j++){
const a=j*TAU/16;
facet(Math.cos(a)*n,Math.sin(a)*n-51,j%2?4:8,j%2?1.7:3,a,'#ffe691')
}
}
}
twin(()=>{
if(tier===5){
path('M12 -10L20 -39 47 -57 39 -35 44 -36 32 -20 18 -13Z','#c27136',edge,2.4);
path('M18 -24L22 -38 46 -56 37 -38 31 -34 37 -35 28 -25Z','#fff1b0');
path('M22 -27L26 -37 42 -51 33 -37Z',tone)
}
if(form==='flare'){
path('M9 -28Q32 -50 34 -83L42 -62 36 -52 45 -55 29 -35 24 -20Z','#e25732',edge,2.4);
path('M17 -29Q34 -56 35 -78L38 -62 31 -47 38 -49 24 -33Z','#ffbd3e');
path('M18 -29L33 -56 30 -43 22 -31Z','#fffac1')
}else if(form==='tide'){
path('M13 -21Q38 -34 29 -71Q45 -63 39 -39L45 -44Q40 -23 21 -17Z','#0b8b9a',edge,2);
path('M24 -30Q39 -49 31 -68Q42 -58 35 -35L41 -39Q36 -27 24 -26Z',gem);
star(35,-49,8,'#e4ffff')
}else if(form==='nova'){
path('M16 -20Q58 -57 20 -77Q48 -48 12 -26Z',gem,edge,1.2);
star(34,-63,16,edge);star(34,-63,14,gem);star(34,-63,8,'#fff6fa');
dot(40,-43,2,trim)
}
})
}
function outpost(tier,tone,trim,ward){
const edge='#0b2039',h=tier>=4?43:32;
twin(()=>{
if(tier>=2){
path('M9 -17L19 -23 28 -14 29 -3 12 0Z','#416080',edge,1.7);
path('M11 -17L19 -23 28 -14 23 -13 17 -17 12 -13Z',trim);
path('M14 -10L22 -13 24 -4 14 -3Z',tone)
}
if(tier>=3){
local(23,0);
path('M-8 -1L-5 -29 5 -29 8 -1Z',grad(-27,0,'#fff9db','#7297ae'),edge,1.9);
path('M-7 -12L6 -19 7 -12 -7 -6Z',tone);
rect(2,-h+5,4,h-7,'#18224e64');
rect(-6,-h,12,h-23,edge);
rect(-4,-h+2,8,h-27,grad(-h+2,-25,'#fff4aa',tone));
path('M-8 -25H8L6 -21H-6Z',trim,edge,1);
path('M-8 '+(-h)+'l8 -'+(tier>=4?13:8)+' 8 '+(tier>=4?13:8)+'Z',tone,edge,1.6);
line(-7,-h,7,-h,trim,1.8);
dot(0,-h-(tier>=4?13:8),2.2,trim);
radiance(0,-h+4,10,'#ffd46b',.78);dot(0,-h+4,2,'#fffcd2');
if(tier>=4)star(0,-h-13,5,'#fffeec');
c.restore()
}
if(ward){
const reach=18+Math.min(9,ward);
local(reach-6,0);
path('M-3 -21L4 -24 9 -15 9 -3 -2 0Z','#134966',edge,2);
path('M-2 -19L4 -22 7 -15 7 -6 -1 -3Z','#55e6c2');
path('M2 -20L6 -15 6 -7 2 -5Z','#24899d');
if(ward>=3)line(-2,-13,7,-16,'#dafff1',2.6);
c.restore()
}
})
}
function tower(x,y,z,level=0,form='',skin=activeSkin(),groups=[],detail=false,final=0){
if(visualImages.a)return artTower(x,y,z,lightRank(level),form,skin,final);
local(x,y,z);
if(!detail)c.scale(1.13,1);
c.lineJoin='round';c.lineCap='round';
const tier=lightRank(level),[fire=0,magic=0,ward=0,trade=0]=groups;
const ink='#0b213c',trim=tier>=4?'#ffe07b':'#ffd086';
const tone=products[skin]?.[3]||forms[form]?.[3]||['#e95340','#fc862e','#249fa7','#478dff','#a48bff','#ffc453'][tier];
const rim=skin==='sunset'?'#ffc34f':tone;
const hue=fire?'#ffab38':magic?'#bd91ff':tier>=2?'#73f9ff':'#ffdc79';
const body=stops(c.createLinearGradient(-16,0,16,0),['#7194ab','#c4d9d9','#fff6d5','#ffedc8','#c4ccd5','#68859f']);
if(tier>1||form)wings(form,tier,tone,trim);
formCrest(form);ascendant(form,final);
if(tier===1)twin(()=>{
path('M9 -48L23 -55 21 -35 15 -28 11 -31Z','#9d421f',ink,1.7);
path('M11 -47L21 -52 19 -39 16 -34 13 -36Z',tone);
path('M11 -45L21 -51 20 -46 14 -42Z',trim);
dot(22,-54,2.35,'#fff1ad')
});
outpost(tier,tone,trim,ward);
path('M-16 0L-9.7 -53Q0 -56 9.7 -53L16 0Q0 5 -16 0Z',body,ink,1.65);
path('M-12.6 -28Q-3 -29 11 -41L12.1 -31Q-1 -20 -14 -17Z M-15 -8Q-5 -10 13.1 -23L14.4 -12Q0 -1 -8 1L-16 0Z',tone);
path('M-10 -51L-5 -51 -9 -1 -15 0Z','#2b416533');
path('M2 -51L9 -52 15.6 .4 6 1Z','#101e4b3b');
path('M-8 -47L-5 -47 -9 -3 -12 -4Z','#ffffd83d');
path('M-10 -50Q0 -47 10 -50L11 -42Q-2 -39 -10 -45Z','#10203c52');
if(detail)for(let i=0;i<5;i++){
const y=-43+i*8;
path('M-10 '+y+'q9 3 20 0',null,'#25486822',.6);
line(i%2?7:-6,y+1,i%2?7:-6,y+4,'#16334f25',.8)
}
for(const [u,v] of [[-2,-39],[2,-26]]){
local(u,v);
path('M-2.75 4V-1A2.75 2.75 0 0 1 2.75 -1V4Z',ink,'#ffefd1',.58);
rect(-1.45,-1.7,2.9,4.4,'#ffc262');rect(-1.2,-1.35,1.2,2.2,'#fff4b2');
if(detail)line(-3.2,4,3.2,4,'#30415b',1);
c.restore()
}
if(tier>=1){
path('M-15 -16Q0 -10 15 -16V-11Q0 -5 -15 -11Z','#153659',ink,1);
path('M-15 -16Q0 -10 15 -16',null,trim,2.35);
if(tier>=2){
twin(()=>{path('M7 -49L11 -46 16 -16 11 -15Z','#153451',ink,1.2);line(9,-45,14,-18,trim,1.55)});
path('M0 -36L8 -26 0 -16 -8 -26Z',ink,trim,1.7);
path('M0 -33L5 -26 0 -19 -5 -26Z',tone);
star(0,-26,4.7,'#fffddb')
}
}
path('M-5 -1V-6A5 5 0 0 1 5 -6V-1Z',ink,trim,.8);
path('M-3 0V-6A3 3 0 0 1 3 -6V0Z',grad(-8,0,'#ef7629','#fff9ab'));
if(detail){line(0,-8,0,0,'#884928',.85);line(-3,-5,3,-5,'#884928',.85)}
doorstep(detail,ward,trade);
local(0,-64);c.scale(1+Math.min(tier,3)*.09+Math.min(10,fire)*.009,1);
path('M-15 8Q0 12 15 8L10 16Q0 20 -10 16Z','#243960',ink,1.7);
path('M-15 8Q0 11 15 8L12 12Q0 15 -12 12Z',tier?trim:'#bb7e4a');
path('M-11 7V-8Q0 -11 11 -8V7Z',grad(-8,7,'#c35b20',hue,'#fffbc7','#ffb13c'),ink,2.1);
for(let s of [-1,1])line(s*6,-8,s*6,7,'#644635',1.18);
path('M-16 6Q0 10 16 6L16 9Q0 13 -16 9Z',trim,ink,1.15);
for(let i=-15;i<=15;i+=5)line(i,1.5-Math.abs(i)*.1,i,8-Math.abs(i)*.12,ink,1.07);
path('M-16 0Q0 4 16 0',null,ink,1.1);
if(tier){
twin(()=>{
path('M10 9L19 3 15 13 10 14Z',trim,ink,1.1);
dot(16,2,2.1,trim);dot(16,2,1.1,'#fffdeb')
});
path('M-7 10L0 7 7 10 0 16Z',tone,ink,1.3);star(0,11,3.4,'#ffffcc')
}
if(tier<3&&skin!=='aurora'&&skin!=='captain'){
line(0,-19,0,-32,ink,1.35);
path('M0 -31C6 -35 10 -28 16 -31L12 -27 15 -24Q11 -22 7 -24T0 -23Z',tone,ink,.6);
path('M1 -30Q6 -33 10 -29L5 -30 1 -28Z','#ffe8ab94')
}
const cap=skin==='sunset'?'#ffc34a':tier>=4?'#183558':rim;
path('M-15 -8Q-6 -12 0 -23Q6 -12 15 -8Q0 -5 -15 -8Z',cap,ink,1.55);
path('M0 -21Q3 -12 12 -8L5 -8Z','#491d4a6e');
path('M-1 -20L-3 -9 -9 -9Z','#ffdda47a');
path('M-15 -8Q0 -5 15 -8',null,trim,1.58);
dot(0,-22,1.9,trim);
if(tier>=3||skin==='aurora'){
path('M-13 -9L-16 -23 -7 -16 0 -31 7 -16 16 -23 13 -9Q0 -6 -13 -9Z',trim,ink,1.3);
path('M-11 -10L-13 -19 -5 -13 0 -27 5 -13 13 -19 11 -10Z',tone);
star(0,-18,tier<5?6:8,'#ffffdb');
if(tier===5){star(0,-33,10,ink);star(0,-33,8,trim);star(0,-33,5,'white')}
}else if(tier>0)path('M-11 -10L0 -18 11 -10 0 -13Z',trim);
if(skin==='captain'){ring(0,-1,20,'#78ffdc',1.4);star(0,-24,8,'#ffee9f')}
if(skin==='sunset'){path('M-12 -10Q-2 -19 0 -23Q4 -15 12 -10Z','#ffe680');star(0,-14,5,'#fffdea')}
radiance(0,0,22,hue,.83);
dot(0,0,fire?5.2:4.2,'#fffbb1');star(0,0,7,'#ffffff');
c.restore();
if(magic)twin(()=>{
local((tier>=3?37:23),-33-Math.min(6,magic),1+Math.min(magic,10)*.028);
path('M0 -10L5 0 0 9 -5 0Z','#8754db','#241550',2);
path('M0 -9L4 0 0 6 -4 0Z','#bf92ff','#ffdeac',1.25);star(0,-1,5,'#fffffa');c.restore()
});
c.restore()
}
const watchLayer=document.createElement('canvas');
let watchKey='',lightUp=null;
function drawWatch(v,t){
const model=towerParts(v),{total,tier,groups}=model;
const skin=activeSkin(),ratio=Math.ceil(scale*pixel*1.25)+1;
const id=[ratio,v.form,v.final,skin,...groups].join('/');
if(watchKey!==id){
const target=c;
watchLayer.width=112*ratio;watchLayer.height=112*ratio;
c=watchLayer.getContext('2d');c.setTransform(ratio,0,0,ratio,56*ratio,76*ratio);
try{tower(0,12,46/64,total,v.form,skin,groups,false,v.final)}
finally{c=target}
watchKey=id
}
litTower(v,t);
showEmblem(v,t,tier);
if(tier>=3){
const y=tier>=4?-16:-8;
for(let s of [-1,1])radiance(s*18.7,y,10,'#ffd47c',reduceFX?.55:.56+.23*Math.sin(t*3+s))
}
if(lightUp&&lightUp.owner===v){
const p=unit((t-lightUp.time)/lightUp.duration);
if(p>=1)lightUp=null;
else{
const {color,step,group}=lightUp,k=Math.sin(p*Math.PI);
const x=[0,tier>=3?30:19,17,10][group],y=[gunPosition()[1],-15,5,9][group];
for(const s of x?[-1,1]:[1]){
radiance(s*x,y,18,color,.9*k);
if(!reduceFX)fxStar(s*x,y,10*k,'#fffee4',p*.78)
}
if(step&&!reduceFX){
const h=21-easeOut(p)*85;
radiance(0,h,36,color,k*.87,.21);
for(let j=0;j<10;j++){
const x=(13+16*Math.sin(j*7)**2)*(j%2?1:-1),y=h+Math.cos(44*j)*16;
fxStar(x,y,(3+j%4)*Math.sin(p*Math.PI),j%3?color:'#fffde5',j+p*.44)
}
}
}
}
return model
}
function glintUpgrade(i,amount){
const {total,tier}=towerParts(run);
const group=shops.findIndex(s=>s[3].includes(i)),color=shops[group][2];
const step=lightRank(total-amount)!==tier;
if(step){
 if(!refitting&&!modal&&watchKey)beginReveal(run);
 previousSilhouette={owner:run,tier:lightRank(total-amount),until:clock+1.42}
}
lightUp={owner:run,group,time:clock,duration:step?.88:.45,color,step};
if(!reduceFX)addFx('wave',0,0,step?'#ffdd80':color,step?.56:.34,{r:step?60:38});
sound('buy')
}
function watchLog(v){
const {tier,total}=towerParts(v),next=lightSteps[tier+1];
return '<div class="watchLog"><strong>'+towerNames[tier]+'　<em>'+(tier+1)+' / 6</em></strong><small>누적 강화 '+total+'단계'+(next?' · '+(next-total)+'단계 후 외형 변경':' · 최종 외형')+'</small></div><div id="watchList">'+lightSteps.map((n,i)=>'<div class="'+(i===tier?'lit':i<tier?'past':'')+'"><canvas width="112" height="124" aria-hidden="true"></canvas><b>'+n+'</b></div>').join('')+'</div>'
}
function showWatchLog(v){
const target=c;
try{
el('watchList').querySelectorAll('canvas').forEach((cv,i)=>{
c=cv.getContext('2d');c.setTransform(1,0,0,1,56,111);
tower(0,0,v.form?.765:.90,lightSteps[i],v.form,activeSkin(),[],true,v.final)
})
}finally{c=target}
}
function landscape(){
if(artHarbor())return;
let r=randSeq(179),h=vh/scale,y0=harborY/scale;
rect(-vw/scale/2-1,-y0,vw/scale+2,y0+1,grad(-y0,0,pal[0],pal[1],pal[2]));
for(let i=0;i<210;i++){let x=(r()-.5)*vw/scale,y=-r()*y0;dot(x,y,r()*.95,'#d7f9ffad');if(i%14===0)star(x,y,r()*4+2,'#ffefcc')}
let x=86,y=-123;
glow(x,y,155,pal[2]+'a3');ring(x,y,65,'#fff4c741');ring(x,y,70,'#fff4c72a');dot(x,y,53,pal[6]);dot(x,y-3,50,grad(y-54,y+50,'#ffffea',pal[6]));
for(let i=0;i<18;i++){
let u=r()*420-210,v=-r()*156-3;
local(u,v,r()*1.1+.4);path('M-70 0L-33 -3Q-28 -11 -14 -7Q0 -21 18 -7Q28 -9 39 -3L80 0Z','#defffe39');c.restore()
}
coastSky(meta.stage);
for(let j=0;j<3;j++)for(let dir of [-1,1]){
local(0,0,1);c.scale(dir,1);let col=[pal[1]+'85',pal[3],pal[4]][j];
for(let i=0;i<7;i++){
let u=48+j*51+i*18+r()*8,v=-10-r()*u*.39;
path('M'+(u-45)+' 0 L'+(u-7)+' '+(v+7)+' '+u+' '+v+' '+(u+29)+' 0Z',col);
if(j>0)for(let k=0;k<6;k++)pine(u-k*2,v+k*2,r()*.85,col)
}
c.restore()
}
rect(-vw/scale/2-1,0,vw/scale+2,h,grad(0,Math.max(195,h*.29),pal[2],pal[3],pal[0]));
for(let i=0;i<670;i++){
let u=(r()-.5)*vw/scale,v=r()*200;
rect(u,v,r()*24+2,r()*2+.4,Math.abs(u-80)<r()*(v*.32+19)?'#fff2bf85':r()<.6?'#7fe5ea4a':'#15245045')
}
for(let i=0;i<5;i++)rock((i%2?1:-1)*(130+r()*80),10+r()*44,.3+r()*.7,i%2?-1:1,pal[4]);
const moored=towerParts(meta.save);
local(-17,28);isle(2.32,true);buildHarbor(harborRank().i);
tower(0,-24,2.03,moored.total,meta.save?.form||'',activeSkin(),moored.groups,true,meta.save?.final);c.restore();
for(let i=0;i<8;i++){let u=-65+r()*58,v=-165+r()*55;local(u,v,r()*.65+.45,r()-.5);path('M-10 -4Q-3 -4 0 0Q5 -7 11 -5Q3 -3 0 3Q-6 -3 -10 -4',pal[4]);c.restore()}
for(let dir of [-1,1]){
local(0,0);c.scale(dir,1);rock(196,125,1.87);rock(146,130,1);
if(meta.stage===3){
path('M127 125Q211 74 181 6Q229 82 155 129Z','#210f3a');
path('M146 125Q225 94 213 36Q253 105 140 148Z','#331950')
}else if(meta.stage===1){
for(let i=0;i<7;i++)fanCoral(155+13*i,111+Math.sin(i*3)*17,1.1+r()*1.55)
}else if(meta.stage===2||meta.stage===3){
for(let i=0;i<7;i++)iceCrystal(155+13*i,117+Math.sin(i*3)*15,1.6+r()*1.7,r()-.5)
}else for(let i=0;i<12;i++)pine(147+r()*70,132-r()*28,r()*4+1,'#09192d');
c.restore()
}
rect(-vw/scale/2-1,48,vw/scale+2,h,grad(48,155,'#08172b00','#08172bb0','#08172b'))
}
function ocean(){
let r=randSeq(770+pal[5].charCodeAt(1)),h=vh/scale,w=vw/scale;
rect(-w/2,-h/2,w,h,grad(-h/2,h/2,pal[4],pal[3],pal[4]));
glow(0,0,226,pal[2]+'4e');
for(let i=0;i<950;i++){
let x=r()*w-w/2,y=r()*h-h/2;
local(x,y,.25+r(),r()*.24-.12);path('M-10 0Q-4 -3 1 -1L13 0 5 0Q1 -1 -10 0',i%3?'#a1ffff18':'#051b382b');c.restore()
}
seaDepth(run.stage,w,h);
for(let i=0;i<16;i++){
let a=i*TAU/16+.12,d=217+r()*42,x=d*Math.cos(a),y=d*Math.sin(a);
if(Math.abs(x)<w/2+44&&Math.abs(y)<h/2+44){
dot(x,y,36,'#6ee4e058',15);rock(x,y,1.2,i%2?-1:1);rock(x-22,y+6,.45);
if(run.stage===1)fanCoral(x,y-13,.75+r()*.6);
else if(run.stage===2){iceCrystal(x+9,y-7,.86,.3);iceCrystal(x-4,y-12,1.1,-.19)}
else if(run.stage===3){star(x,y-6,9,'#dfaeff');dot(x,y-6,3,'#2c1045')}
else if(run.stage===4){path('M'+x+' '+y+'l-7 -24 6 3 5 -24 6 34Z','#1f2843','#86b6c3',1.3)}
else if(run.stage>=5){
 local(x,y-14,.8,.09*Math.sin(i));
 if(i%3===0&&run.stage!==10){
  const coast=['z5','k9','k13','z6',i%2?'z7':'z8'][run.stage-5];
  picture(coast,0,2,run.stage===8?25:30,.49)
 }else if(run.stage===10){
  ring(0,1,9,'#f177a18c',1.3);dot(0,1,8,'#230d38');ring(0,1,10,'#ff999b9d',2,.7,2.6)
 }else if(i%2)star(0,0,4,pal[5]+'99');
 c.restore()
}
else for(let n=0;n<5;n++)pine(x+r()*25-15,y-18,r()*1.6+.45,pal[4])
}
}
ring(0,0,179,'#adeefa36',1);ring(0,0,174,'#adeefa16');
for(let i=0;i<36;i++){local(0,0,1,i*TAU/36);line(0,178,0,i%3?175:170,'#bfecff4f',1.3);if(i%9===0)star(0,179,6,'#ffe69b');c.restore()}
for(let rad of [62]){c.setLineDash([2,6]);ring(0,0,rad,'#adfaff2a');c.setLineDash([])}
local(0,17);isle(1);c.restore()
}
const bossTone=['#bd92ff','#ff8356','#5ad8ff','#e093ff','#ffd35e','#ff7b3e','#70ffce','#ffcd5c','#ca9eff','#ff9770','#eb73cf'];
function finEye(x,y,r,iris,furrow=false){
const ink='#0b1436';
dot(x,y,r+1,ink,r*1.21+1);dot(x,y,r,iris,r*1.21);
dot(x-.3,y+.35,r*.56,ink,r*.83);dot(x-.55*r,y-r*.59,r*.36,'#ffffff');
if(furrow)line(x*.46,y-r*.22,x*1.55,y-r*1.25,ink,1.65)
}
function guardianArt(i,n,x,y,size,time,king=false){
 if(!king&&renderBuddy(i,n,x,y,size,time))return;
 const col=guides[i][6],edge='#101837',ink=king?'#401a42':'#202950',sun='#ffe696',ivory='#f7ffff';
 const wave=reduceFX?0:Math.sin(time*3.7);
 local(x,y,size*(king?1:.8+.053*n),wave*.04);c.lineJoin='round';c.lineCap='round';
 const body=grad(-19,17,ivory,col,['#7741b9','#197177','#3776bf','#d7752d','#b4203b','#1f918b','#de6636','#7b46d5','#b7596d','#5742c1'][i]);
 const gem=(x,y,r)=>{star(x,y,r,edge);star(x,y,r*.75,sun);dot(x,y,r*.12,ivory)};
 const face=(l=6,h=0)=>{
  twin(()=>{dot(l,h,2.8,edge,3.65);dot(l-.6,h-1.2,1.15,ivory);dot(l+.55,h+1.5,.68,col);if(king)line(l-3,h-1,l+4,h-4,edge,2.2);else dot(l+2.6,h+4,2.5,'#ff97a6',1.1)});
  if(!king)path('M-2 3Q0 6 2 3',null,ink,1.15)
 };
 dot(0,14,22,'#070e274a',5);
 if(n===0){
  path('M0 -21C-15 -21 -25 17 0 17C25 17 15 -21 0 -21Z',body,edge,2);
  path('M-13 4Q-9 12 0 8T13 4Q10 17 0 16T-13 4','#81397882');gem(0,-3,8);c.restore();return
 }
 if(n>=4){
  glow(0,0,37,col+'70');
  for(let j=0;j<6;j++){const a=j*TAU/6+(reduceFX?0:time*.48);star(28*Math.cos(a),25*Math.sin(a),j%2?3:5,j%2?ivory:sun,a)}
 }
 if(n>=5&&!king){
  ring(0,0,28,col,1.15);ring(0,0,26,sun,.7);
  twin(()=>{path('M9 1Q30 1 32 -19L23 -13 28 -7 19 -8 23 0 10 8Z',body,edge,1.2);line(12,3,27,-10,ivory,1.2)})
 }
 if(i===0||i===5||i===6){
  for(let j=-3;j<=3;j++){
   local(j*3.7,4,1,(-j*.18)+Math.sin(time*4+j)*.15);
   const d=i===5?'M0 0Q-4 6 1 10Q4 13 0 17':'M0 0Q-4 16 4 12Q6 11 5 9';
   path(d,null,edge,i===5?3.6:6);path(d,null,j%2?col:body,i===5?2:4);dot(0,6,.9,ivory);c.restore()
  }
  path(i===5?'M-19 4C-17 -24 17 -24 19 4Q15 10 10 5Q7 11 2 6Q-2 12 -7 6Q-14 11 -19 4Z':'M-14 7C-24 -25 23 -25 14 7Q0 15 -14 7Z',body,edge,2);
  if(i===0)twin(()=>path('M10 -11L20 -15 16 -4 12 -4Z',body,edge,1.4));
  if(i===5){path('M-13 -5Q-8 -13 -2 -11',null,ivory,2.2);dot(10,-6,1.6,ivory)}
  if(i===6){dot(0,-11,5,sun);ring(0,-11,4,'#a95425',1.2);gem(0,-11,3)}
  face()
 }else if(i===1){
  twin(()=>{
   local(10,1,1,.2*wave);path('M-7 0Q5 -11 14 -1Q9 9 -1 8L8 16Q-7 21 -9 5Z',body,edge,1.7);c.restore();
   path('M6 -9L9 -18 14 -16 15 -22 19 -20 16 -12 20 -13 19 -9 9 -4Z','#ff878a',edge,1.3)
  });
  dot(0,-2,16,edge,13);dot(0,-2,14,'#298689',11);path('M-9 -5L0 -12 9 -5 6 1H-6Z',body,sun,1.4);
  local(0,6);dot(0,0,11,edge,9);dot(0,0,9.7,body,8);face(4);c.restore()
 }else if(i===2||i===7){
  path('M0 4Q-5 16 9 22Q-1 14 4 4',body,ink,1.5);
  twin(()=>{local(0,0,1,wave*.13);
   path(i===2?'M3 -6Q18 -6 27 -15Q25 6 6 10Z':'M0 1L25 -19 21 -3 14 0 22 7 12 14 4 8Z',body,edge,2);
   path('M6 1L21 -8 11 3Z',i===2?'#4276c9':'#8955c7');gem(14,-2,3.4);c.restore()});
  path('M-11 2L-10 -14 -4 -9Q0 -12 4 -9L10 -14 11 2Q0 19 -11 2Z',body,edge,1.8);face(5);gem(0,-7,5)
 }else if(i===3){
  const d='M0 2C-13 4 -11 20 1 19C10 18 11 12 5 12';
  path(d,null,edge,10);path(d,null,body,7);
  path('M-8 -5L-21 -14 -16 -5 -21 1 -10 8Z','#6ec4ff',edge,1.7);
  path('M-10 -3L-8 -20 -2 -15 7 -21 8 -12Q16 -11 13 -4L20 -1 18 5 7 4Q-10 12 -10 -3Z',body,edge,2);
  finEye(5,-5,3.1,'#feffd9',king);path('M-5 -11L-9 -3 -5 -3 -7 4 0 -5 -4 -5Z',ivory)
 }else{
  const heads=i===8?[-1,1]:[0];
  twin(()=>{local(0,1,1,wave*.11);
   path('M7 -2L24 -16 18 -3 26 -1 12 12 5 12Z',body,edge,1.8);
   path('M10 2L20 -10 16 0 21 0 12 7Z',i===9?'#fff3b0':'#cd4859');c.restore()});
  path('M-9 3Q-17 20 8 18L5 23Q26 12 4 4',body,edge,1.7);
  for(const side of heads){
   local(side*9,side*2,side?.75:1,side*.18);
   const flesh=side===1?grad(-15,14,ivory,'#8ddaff','#3d67aa'):body;
   twin(()=>{path('M5 -9Q13 -13 12 -23L6 -18 3 -10',sun,edge,1.7);path('M8 -8L19 -13 14 -3 19 1 10 6Z',flesh,edge,1.4)});
   path('M-12 0Q-13 -16 0 -15Q14 -15 12 0L6 9H-6Z',flesh,edge,1.8);face(5,-1);
   if(i===9){dot(0,-9,4,sun);dot(1,-10,3,'#7953c2')}else gem(0,-9,5);
   c.restore()
  }
 }
 if(n>=2&&!king){ring(0,12,3,edge,1.8);dot(0,12,2.5,sun);dot(.5,11,1.2,ivory)}
 if(n>=3||king){
  local(0,-15-(i>=8?4:0),n>=4?1:.78);
  path('M-8 0L-10 -8 -4 -5 0 -12 4 -5 10 -8 8 0Z',king?'#ff7087':sun,ink,1.5);
  line(-6,-2,6,-2,ivory,1);dot(0,-5,2,king?'#551940':'#1f86b8');c.restore()
 }
 c.restore()
}
function guardianThumb(cv,i,n){
 miniScene(cv,()=>{
  const w=cv.width,h=cv.height;
  glow(w/2,h/2,h*.48,guides[i][6]+'49');
  guardianArt(i,n,w/2,h*.5,Math.min(w,h)/(n>=4?72:59),.62)
 })
}
function sailShip(x,y,z,t,k){
 if(k>0&&k<=5&&picture(['','k8','z2','k10','z3','z1'][k],x,y-1,35*z,1,reduceFX?0:Math.sin(t*2)*.07))return;
 const col=['','#ffce5c','#7edaff','#ff6c70','#7cfbdc','#ffdc64'][k],edge='#101936';
 local(x,y,z,Math.sin(t*2)*.07);
 if(k===5){
  path('M-16 0Q-12 -15 1 -7Q13 -5 12 1L19 -6 18 3 22 7 13 8Q-17 15 -16 0Z','#fdb543',edge,2);
  dot(-8,0,1.8,edge);gemWhale();
 }else{
  path('M-16 3L17 3 9 12 -10 12Z','#854638',edge,2);line(-11,6,11,6,col,2);
  line(-2,3,-2,-18,edge,2.3);path('M0 0V-17L14 -3Z',col,edge,1.5);path('M-4 -14L-14 0 -4 -1Z','#fdf5d1',edge,1.3);
  if(k===4)rect(3,-1,7,5,'#e99542')
 }
 c.restore()
}
function gemWhale(){star(1,-7,6,'#fffbbf')}
function zoneScenes(v,t){
 const f=v.land;if(!f)return;
 if(v.sealed||v.eclipse&&f.phase>=3&&f.phase<5){
  dot(0,0,365,'#09031d47');ring(0,0,166,'#f065b586',2);
  for(let j=0;j<6;j++){const a=t*.22+j*TAU/6;star(Math.cos(a)*166,Math.sin(a)*166,7,'#ffc1f7',a)}
 }
 for(const [x,y,r] of f.souls){
  local(x,y+Math.sin(4*t)*2);glow(0,0,17,'#43ffcff0');
  if(!picture('z4',0,-1,19))path('M0 7Q-12 5 0 -12Q0 -4 6 -6Q10 6 0 7Z','#9effe2','#187b83',1.2);
  ring(0,0,13,'#9affcc',1.6,-Math.PI/2,TAU*r/4-Math.PI/2);c.restore()
 }
 if(f.hot){
  const [x,y,n]=f.hot;local(x,y);
  picture('z5',0,0,108,n<.65?.88:.65);dot(0,0,55,'#ff481948');ring(0,0,55,'#ffa24d',1.2);ring(0,0,52,'#ffdd67',3,-Math.PI/2,TAU*(1-n/2.4)-Math.PI/2);
  if(!visualImages.z)for(let j=0;j<6;j++){local(0,0,1,j*TAU/6);path('M4 5L18 -7 26 -4 44 -11 28 1 20 -2Z',n<.65?'#ffdd80':'#ff6647');c.restore()}c.restore()
 }
}
function regionMarks(v,e,x,y,t){
 if(e.reflect>0){picture('z6',x+18,y-8,16);ring(x,y,22,'#e993ff',2);ring(x,y,25,'#ca80ff',1.5,t,t+4.5)}
 if(e.original&&!e.endCast)star(x,y-(e.kind===5?37:25),9,'#ffe963',t*.3);
 if(e.shade||e.haunt)ring(x,y,18,'#89ffd6',1.3);
 if(e.sail>0)ring(x,y,20,e.ship===3?'#ff6f72':'#ffe778',2,-Math.PI/2,TAU*e.sail/(e.ship===3?4:8)-Math.PI/2);
 if(e.endCast>0)ring(x,y,45,'#ffce7c',4,-Math.PI/2,TAU*e.endCast/5-Math.PI/2);
 if(e.dual){const a=e.dual===1;ring(x,y,35,a?'#ff9c60':'#92d0ff',1.6);dot(x,y-36,6,a?'#ffbe5a':'#c9f7ff');if(!a)dot(x+2,y-38,5,'#3d3984');picture(a?'z7':'z8',x,y-36,19)}
}
function deepKing(s,t,actor){
 const id=s-1;
 if(s===7){
  twin(()=>{path('M4 3L23 -9 20 1 26 0 18 9 6 12Z','#713546','#ffb255',1.5);dot(19,5,2,'#fb8946')});
  sailShip(0,0,1.35,t,3);path('M-13 -11L-7 -22H6L13 -11Z','#322039','#ffa542',1.3);dot(0,-13,4,'#ffe8a4');dot(-1,-13,1,'#142436');dot(1,-13,1,'#142436');return}
 if(s===9||actor?.dual){
  const sun=(actor?.dual||actor?.aspect||1)===1;
  if(!sun){c.save();c.rotate(.28)}
  guardianArt(sun?4:9,3,0,0,.82,t,true);if(!sun)c.restore();
  return
 }
 if(s===10){const d=actor?.dark||1;
  const r=21+d*1.5;
  twin(()=>{
   local(0,0,1,Math.sin(t*3)*.09);
   path('M3 3Q13 -16 28 -22L23 -11 31 -13 23 0 30 -3 19 12Z',grad(-24,12,'#fff6c7','#e174ed','#330e54'),'#190e39',1.6);
   path('M9 6L22 -10 16 2 21 1 15 10Z','#7435aa');c.restore()
  });
  ring(0,0,r,'#ffb27c',1.4,t,t+4.1);ring(0,0,r+2,'#f889b4',1.1,t+4.5,t+5.9);
  glow(0,0,34,'#dd4c9eac');dot(0,0,20,'#ffe99a');dot(0,-2,19,'#160e32');
  for(let j=0;j<d*2;j++){const a=TAU*j/(d*2)+t*.26;star(24*Math.cos(a),24*Math.sin(a),4,'#ff90cb',a)}
  twin(()=>{
   path('M3 -10Q15 -13 15 -24Q19 -9 11 -5L20 -8 13 1 20 6 7 9Z','#34204b','#ffdb8e',1.3);
   path('M0 7L8 5 16 12 10 10 4 18Z','#86467e','#ffb37b',1.3);
   path('M1 2L12 -5Q10 7 1 2Z','#ffe791','#ff649f',1);dot(6,1,1.4,'#511643')
  });
  star(0,-8,5,'#ff95c5',t);
  path('M-5 7L-2 8 0 7 2 8 5 7 0 12Z','#ffc4d9');
  return
 }
 if(s===5){
  glow(0,1,38,'#ff6d1cba');twin(()=>{path('M0 10L24 -15 20 -3 28 -7 22 3 27 1 17 16 2 20Z','#8f272a','#ffb431',1.4);path('M10 13L23 -3 15 12Z','#fff29a')})
 }
 guardianArt(id,3,0,0,.86,t,true);
 if(s===8){twin(()=>{local(21,Math.sin(t*2)*4,.92);path('M0 -11L5 0 0 11 -5 0Z','#975fed','#f6dafa',1.1);line(0,-10,1,6,'#cffffd',1.1);c.restore()})}
 if(s===6){path('M-19 -9L-13 -22 -4 -17Q0 -25 8 -19L17 -21 20 -8Z','#38264d','#6dffc9',1.6);star(0,-15,5,'#f2ffda')}
}
function seaLord(s,t,broken,roar,actor=null){
if(s>=5||actor?.dual){if(renderKing(s,t,actor,broken,roar))return;return deepKing(s,t,actor)}
const ink='#0b1739',gem=bossTone[s],a=Math.sin(t*2.4),b=Math.cos(t*3.4),gold='#ffe486';
c.lineCap='round';c.lineJoin='round';
if(s===0){
twin(k=>{
local(9,3,1,.16*a*k);
path('M-3 -3Q9 14 14 6C20 -4 7 -6 12 -14Q15 -19 21 -14Q13 -16 18 -8C30 11 12 21 1 11L-5 5Z',grad(-13,15,'#efb3fc','#9957d0','#45359f'),ink,1.5);
for(let i=0;i<4;i++)dot(14+Math.sin(i)*3,i*4-4,1.1,'#ffd0df');
c.restore();
local(6,6,1,k*.24*b);
path('M-6 0Q-10 16 5 17C16 17 10 8 6 11Q11 13 6 14Q1 14 3 1Z','#ad7fec',ink,1.2);c.restore()
});
path('M-16 4C-19 -3 -10 -20 -2 -21Q10 -24 16 -2L16 5Q8 11 0 10Q-11 11 -16 4Z',grad(-20,10,'#e3b5ff','#9258d9','#49348f'),ink,1.8);
path('M-14 -6Q0 -11 14 -6L11 3Q5 10 0 6Q-10 11 -14 -6Z','#332465');
path('M-9 -10L-15 -21 -6 -17 0 -27 6 -17 15 -21 9 -10Z',gold,ink,1.3);
path('M0 -22L4 -16 0 -11 -4 -16Z','#b353cb');star(0,-16,3,'white');
twin(()=>{path('M3 5Q13 9 11 19L7 14 0 10Z','#c284eb',ink,1);finEye(6,0,3,'#ffe686',true)})
}else if(s===1){
twin(k=>{
for(let j=0;j<3;j++){
local(7+j*1.4,9-j*3,1,.19*Math.sin(t*5+j+k));
path('M-3 -2L7 -4 12 7 6 2 0 5Z','#ee684d',ink,1.3);c.restore()
}
local(5,-9,1,.07*a);
const branch='M1 1L5 -12M3 -5L12 -9L13 -15M4 -8L0 -14';
path(branch,null,ink,5.6);path(branch,null,'#ff646e',3.5);
dot(13,-15,1.8,'#ffce80');dot(5,-12,1.8,'#ffcf99');c.restore()
});
path('M-17 3L-18 -9 -13 -8 -7 -15 0 -12 7 -15 13 -8 18 -9 17 3Q0 21 -17 3Z',grad(-15,12,'#ffdf84','#fa623b','#a52e50'),ink,1.9);
path('M-11 0L0 -5 11 0 7 8 0 11 -7 8Z','#842449');
twin(k=>{
finEye(5,1,2.7,'#acfff5',true);
local(18,3+a*k*2,1,b*.2);
path('M-3 8Q-10 2 -4 -11L0 -4 3 -16Q17 -10 12 3Q8 13 -3 8Z',grad(-16,9,'#ffe173','#ff6540','#ba3340'),ink,1.8);
path('M3 -12Q11 -8 11 0L7 -4Z','#ffdb9a');line(-2,6,7,4,'#ffbb77',1.3);c.restore()
});
star(0,-9,5.5,'#fff0a9');star(0,-9,2.6,'#61fef5')
}else if(s===2){
twin(k=>{
local(8,0,1,k*.11*a);
path('M-3 1L22 -14 16 -2 23 2 11 7 4 14Z','#428aca',ink,1.7);
path('M7 -2L20 -12 14 -2Z M8 1L18 2 9 5Z','#abf7ff');c.restore()
});
path('M-10 -9L-6 -21 -1 -16 5 -28 10 -10 17 -13 14 6 6 16 0 19 -8 15 -15 5 -18 -14Z',grad(-18,18,'#b8ffff','#3883ce','#192e7a'),ink,1.9);
path('M0 -2L4 -24 7 -9Z M-11 -2L-16 -11 -8 -6Z M11 -2L15 -10 7 -5Z','#cbffff');
path('M-12 3Q0 10 12 3L8 14Q0 22 -8 14Z','#cefeff',ink,1.2);
path('M-10 5Q0 10 10 5Q0 24 -10 5Z',ink);
twin(()=>{finEye(6,0,2.7,'#ffce80',true);path('M2 8L4 13 6 7Z M6 7L8 10 9 6Z','#ffffff')})
}else if(s===4){
twin(k=>{
local(8,0,1,k*.14*b);
path('M-5 9L-2 -12 24 -22 16 -6 23 -7 12 11 11 4 4 13Z',grad(-22,12,'#84f6fa','#3888ae','#383079'),ink,1.65);
path('M-1 -3L21 -18 10 -2 17 -3 6 8 9 0Z','#ffda51');c.restore()
});
path('M-16 -15L-8 -11 -1 -22 7 -12 17 -14 14 5 0 21 -14 5Z',grad(-20,20,'#89eaf5','#2a6e99','#18134c'),ink,1.9);
path('M-14 -3L0 0 14 -3 8 7 0 11 -8 7Z',ink);
twin(()=>{finEye(6,3,2.85,'#ffdd52',true);path('M7 -9L18 -25 16 -12 21 -15 11 -4Z','#97ffff',ink,1.25)});
path('M-1 -22L-7 -8 -2 -9 -1 0 6 -15 2 -14 4 -24Z','#ffed77',ink,1);
star(0,-11,4,'#ffffdd')
}else{
ring(0,-2,21,'#391956',3);ring(0,-2,21,'#ffb1fa',1);
for(let j=0;j<8;j++){
let u=j*TAU/8+t*.25;
facet(22*Math.cos(u),22*Math.sin(u)-2,7,2.7,u,'#e591ff')
}
twin(k=>{
local(7,4,1,k*a*.14);
path('M-3 4Q4 18 21 16Q10 12 14 7L24 -10 10 -6 18 -23 0 -13Z','#432573',ink,1.5);
path('M7 2L21 -8 12 4 17 -3Z M2 -5L14 -17 8 -3Z','#ac71e8');
finEye(9,-2,1.8,'#ff82ce');finEye(5,6,1.7,'#78e1ff');c.restore()
});
path('M0 -25L11 -10 13 0 0 22 -13 0 -11 -10Z',grad(-20,21,'#bf5adb','#221c59','#9943c0'),ink,2);
path('M-10 -2Q0 -16 10 -2Q0 12 -10 -2Z','#fb9bff',ink,1);
finEye(0,-2,4.9,'#ffe88b');star(0,-16,5,'#ffdeff');star(0,12,4,'#a9fbff')
}
if(broken)path('M-11 -8L-9 -5 -11 -2 -9 2 M9 5L6 7 7 10',null,'#fff1b5',1.05);
if(roar){radiance(0,6,10,'#ff533d',.85);dot(0,6,3.7,ink,3+b*.7);dot(0,7,2.3,'#ff835e',1.2)}
}
function monster(kind,x,y,size,t,flash=0,flip=1,unitData){
const s=run?.stage||0,ink='#0b1d40',boss=kind===5;
if(reduceFX)t=.6;
const age=unitData?Math.max(0,run.t-unitData.born):5;
const rise=boss&&!reduceFX?unit(age/.72):1;
const broken=unitData&&unitData.hp<unitData.max*.42;
const wave=Math.sin(t*4),tint=['#ffcd83','#ff8265','#93f6ff','#d996ff'][s];
local(x,y,size);c.lineCap='round';c.lineJoin='round';
dot(0,10,boss?25:14,'#020e2c87',boss?8:4);
if(fxDensity>.52||boss){
local(0,10,boss?1.8:1);c.scale(1,.29);
ring(0,0,15+wave,'#abf9ff85',1.2,.31,2.56);
ring(0,0,18-wave,'#71e8ff66',1.05,2.5,4.3);
if(rise<1)ring(0,0,rise*26,'#c6ffff',1.8);
c.restore()
}
local(0,wave*1.2+8*(1-rise),.8+.2*rise);c.scale(flip,1);
if(boss){
 seaLord(s,t,broken,unitData?.roar>0,unitData);
 if(run.campaign&&unitData&&!(unitData.roar>0)){
  if(run.wave===10&&unitData.exposed<=0&&!(unitData.burn>0||unitData.ember>0||unitData.solar>0)){
   path('M-21 -2L-16 -16 -7 -13 0 -21 8 -13 17 -16 21 -2 10 -6 0 -2 -10 -6Z',grad(-20,-1,'#c3fdff','#6395d4','#26406a'),ink,1.6);
   path('M-5 -11L0 -16 5 -11 0 -6Z','#ffcd73',ink,1)
  }else if((run.wave===15||run.wave===25||unitData.frenzy)&&run.escorted(unitData)){
   for(let k=0;k<3;k++){const a=t*.86+k*TAU/3;ring(0,0,23,'#9dedff',1.75,a,a+1.2)}
  }else if(run.wave===5||run.wave===25){
   twin(()=>path('M13 -4L25 -14 20 -2 26 1 16 6Z',run.wave===5?'#affff4':'#ff845e',ink,1.3))
  }
 }
}
else if(unitData?.arm){
 local(0,0,1,wave*.15);
 path('M-10 12Q-14 0 -4 -8C2 -14 9 -11 5 -19C18 -13 8 -4 4 -1Q0 7 10 12Z',grad(-17,12,'#ffc2ee','#df6ea9','#693190'),ink,2);
 for(let j=0;j<4;j++)dot([4,0,-3,-4][j],-10+j*6,1.4+j*.3,'#ffe1df');
 ring(0,12,10,'#a1efff',1.3,0,Math.PI);c.restore()
}
else{
if(visualImages.e&&kind>=0&&kind<5)visualBeast(kind,flash,wave,t);
else{
const body=['#e866b4','#49b7ef','#ff7750','#a7d939','#9877ed'][kind],hi=['#ffd6fa','#b9ffff','#ffd073','#f6ff97','#e2baff'][kind];
const shell=grad(-12,10,hi,body,['#a13885','#2065ac','#b1334b','#518140','#64469f'][kind]);
if(kind===0){
for(let i=-2;i<=2;i++){
local(i*3.6,2,1,.27*Math.sin(t*4+i));
const d='M0 0C-5 5 4 9 0 13';path(d,null,ink,4.1);path(d,null,i%2?hi:body,2.2);c.restore()
}
c.scale(1-wave*.045,1+wave*.05);
path('M-13 3C-14 -19 14 -19 13 3Q10 7 6 4Q2 8 -2 5Q-8 8 -13 3Z',shell,ink,1.8);
path('M-10 -4Q-6 -14 5 -10Q-3 -10 -10 -4Z',hi);dot(7,-6,1.5,hi)
}else if(kind===1){
path('M-4 0Q-14 7 -23 2',null,ink,3.1);path('M-4 0Q-14 7 -23 2',null,hi,1.4);
for(let k of [-1,1]){
local(-1,0,1,k*wave*.16);c.scale(1,k);
path('M-7 2L-14 -17Q5 -14 10 1Z',shell,ink,1.6);path('M-11 -14L1 -8 -5 -8Z',hi);c.restore()
}
dot(1,1,10,body,6);dot(2,4,6,hi,2)
}else if(kind===2){
twin(k=>{
for(let i=0;i<3;i++)line(6,2,9+i*3,12-i*2+Math.sin(t*8+i+k)*2,ink,2.6);
local(12,-1+wave*k*2,1,.27*k*wave);
path('M-2 3Q-6 -3 -2 -10L1 -5 5 -11Q13 -1 3 4Z',shell,ink,1.6);c.restore()
});
path('M-12 0L-9 -9 -2 -11 3 -9 9 -11 12 1Q12 11 0 10Q-12 11 -12 0Z',shell,ink,1.7);
path('M-8 4Q0 8 8 4Q0 13 -8 4',hi)
}else if(kind===3){
for(let i=0;i<10;i++){local(0,0,1,i*TAU/10+t*.2);path('M-4 -7L0 -17 4 -7Z',i%2?hi:tint,ink,1.35);c.restore()}
dot(0,0,12,ink);dot(0,0,10.6,shell);dot(0,5,8,hi,4);dot(0,4,2,ink,1.6);
for(let k of [-1,1])dot(k*6,-6,1.45,'#5c9627')
}else{
local(-5,2,1,wave*.17);
const d='M0 0C-4 14 14 14 9 7Q6 4 5 7';path(d,null,ink,7);path(d,null,body,4);c.restore();
path('M-6 6L-17 3 -12 -2 -16 -10 -10 -10 -9 -16 -4 -12Q9 -14 10 -3L16 -2 15 3 5 3Q0 8 -6 6Z',shell,ink,1.8);
path('M-12 -8L-6 -5 -7 2Z',hi);dot(2,-8,5,hi,1.6)
}
for(let k of [-1,1])finEye(4*k,0,1.8,'#f5fcff',kind===2);
}
if(s===1)path('M-4 -9L-7 -16 -2 -13 0 -17 2 -12 5 -14 3 -8Z','#ff946f',ink,1.15);
if(s===2)path('M-5 -8L-1 -17 5 -8 0 -5Z','#75eaff',ink,1.2);
if(s===4)path('M-1 -17L-6 -10 -1 -10 -3 -4 5 -13 0 -12 4 -17Z','#ffdb58',ink,1);
if(s===3){star(0,-9,6,'#3d2059');star(0,-9,4,'#ffcaff');dot(0,-9,1,'#ffffff')}
if(broken)path('M-8 -8L-6 -5 -8 -2 -7 1',null,ink,1.5)
}
if(unitData?.call>0){
const rr=boss?26:20;
ring(0,0,rr,'#080d34',3);ring(0,0,rr,'#ffde56',1.8,-Math.PI/2,TAU*unit(unitData.call/(boss?8:run.wave<5?9:run.wave<9?7:6))-Math.PI/2);
path('M0 -34L-6 -24 -1 -24 -3 -17 6 -28 1 -27 5 -34Z','#ffe359',ink,1.35);
}
if(flash){radiance(0,0,boss?27:17,'#fff2df',.47);fxStar(-8,-7,boss?18:6,'#ffffff',.4)}
c.restore();
if(rise<1)for(let j=0;j<9;j++)dot((j-4)*6*rise,10-Math.sin(rise*Math.PI)*(8+8*Math.sin(j*4)),1.8*(1-rise),'#d4faff');
c.restore()
}
function wakeBurst(f,p,q){
const {boss,color}=f,r=boss?45:23;
local(0,5);c.scale(1,.38);
for(let j=0;j<3;j++){
const h=easeOut(unit(p*1.2-j*.1));
ring(0,0,r*(.4+h),j?'#71d8fa99':'#e0fffb',q*2.7,j*.8,j*.8+4.2)
}
c.restore();
if(reduceFX)return;
for(let j=0;j<(boss?15:fxDensity>.7?7:3);j++){
const k=j*2.4+f.seed,y=6-Math.sin(p*Math.PI)*r*(.46+.73*Math.abs(Math.sin(k)))+p*6;
const x=Math.cos(k)*r*easeOut(p)*1.36;
if(j%3===0)facet(x,y,7*q,3*q,k+p*3,color);
else{dot(x,y,2.2*q,'#87eafd',3*q);dot(x-.5,y-1,q,'#f3ffff')}
}
}
function interruptMark(e){
const keep=unit(e.roar/6),x=e.x,y=e.y;
local(x,y);
ring(0,0,47,'#49162bc7',5);
ring(0,0,47,keep>.36?'#ffb26b':'#ff5c60',3.5,-Math.PI*.5,TAU*keep-Math.PI*.5);
for(let j=0;j<3;j++){
const u=13*(j-1),v=y>vh/(2*scale)-61?-47:47;
dot(u,v,6,'#151d39');ring(u,v,4.8,j<e.taps?'#72ffe1':'#ffc07b',1.25);
if(j<e.taps){line(u-2,v,u,v+2,'#a2ffdf',1.55);line(u,v+2,u+2.4,v-2,'#a2ffdf',1.55)}
else dot(u,v,2.8,'#ff8255')
}
c.restore()
}
function spellTrail(form,tail,len,p,light){
if(!form||reduceFX||fxDensity<.65)return;
const width=Math.sin(p*Math.PI)*6+2;
for(let j=0;j<6;j++){
const u=(j/6+p*.85)%1,h=Math.sin(u*Math.PI),x=tail+u*len,y=Math.cos(j*3.4+p*12)*width*h;
if(form==='flare'){facet(x,y,8*h,2.5*h,.1,'#ff822d');facet(x,y,5*h,1.1*h,0,'#fff1a4')}
if(form==='tide'){dot(x,y,2.5*h,'#46fcdd');dot(x-.45,y-.5,1.2*h,'white')}
if(form==='nova')fxStar(x,y,(4+j%3)*light,'#ffddff',u*2)
}
}
function formCrest(form){
if(!form)return;
const tone=forms[form]?.[3]||'#ffe28f';
twin(()=>{
if(form==='flare'){
path('M16 -46L22 -72 31 -88 32 -69 42 -79 40 -59 30 -51 36 -65 26 -57 27 -71Z','#ff6233','#4b2442',1.6);
path('M22 -62L29 -81 29 -66 38 -73 32 -62 32 -68Z','#ffe578')
}else if(form==='tide'){
path('M20 -47Q48 -72 25 -79Q39 -90 45 -72Q50 -56 26 -42L37 -56Z','#109abe','#0a2749',1.6);
path('M26 -79Q44 -83 42 -64Q45 -74 36 -73Q36 -78 26 -79Z','#c3ffff');
dot(21,-81,3,tone);dot(18,-75,1.6,'white')
}else if(form==='nova'){
line(21,-86,42,-72,'#ffc4ff',1);line(42,-72,37,-53,tone);
star(21,-86,7,tone);star(42,-72,10,'#5f40be');star(42,-72,7,'#ffdfff');star(42,-72,3,'#ffffff')
}
})
}
function miniScene(cv,fn){
if(!cv)return;
const original=c;
try{c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);fn()}finally{c=original}
}
function showChoices(v){
const {total,groups}=towerParts(v);
for(let k of Object.keys(forms)){
miniScene(el('overlay').querySelector('[data-view="'+k+'"]'),()=>{
const col=forms[k][3];
local(88,158,1.29);artStamp('d'+(evoIndex(k)+1),0,-54,116,98,.32);
radiance(0,-48,72,col,.54);ring(0,-50,46,col+'66',1.3);
for(let j=0;j<12;j++)fxStar(49*Math.cos(j*3.37),-50+48*Math.sin(j*3.37),j%3+1.6,col);
isle(1);tower(0,-8,.95,total,k,activeSkin(),groups);c.restore()
})
}
}
let revealStart=null;
function beginReveal(v){
if(reduceFX)return;
const before=document.createElement('canvas');before.width=watchLayer.width;before.height=watchLayer.height;
before.getContext('2d').drawImage(watchLayer,0,0);
revealStart={before,owner:v,t:clock}
}
function litTower(v,t){
const r=revealStart,icon=watchLayer;
if(r&&r.owner===v&&t-r.t<.88){
const p=unit((t-r.t)/.88),y=24-95*easeOut(p),col=forms[v.form]?.[3]||"#ffdf7e",light=Math.sin(p*Math.PI);
for(const [pic,top,bottom] of [[r.before,-76,y],[icon,y,36]]){
c.save();c.beginPath();c.rect(-56,top,112,bottom-top);c.clip();c.drawImage(pic,-56,-76,112,112);c.restore()
}
radiance(0,y,69,col,light,.48);radiance(0,y,46,'#fffdeb',light,.14);
for(let j=0;j<16;j++){
const dx=36*Math.sin(j*11),dy=y+16*Math.cos(j*11);
fxStar(dx,dy,light*(j%5+4),j%2?'white':col,p*4)
}
}else{
revealStart=null;c.drawImage(icon,-56,-76,112,112)
}
if(!v.form||reduceFX||fxDensity<.64)return;
for(let i=0;i<5;i++){
const k=(i*.2+t*.38)%1,s=i%2?-1:1,x=s*(29+Math.sin(t*2+i)*6),y=-22-38*k,u=Math.sin(k*Math.PI);
if(v.form==='flare')facet(x,y,5*u,1.7*u,-1.3,'#ffb644');
if(v.form==='tide')ring(x,y,.4+2.3*u,'#a4fffa',1);
if(v.form==='nova')fxStar(x,y,4*u,'#ffdcff',k*3)
}
}
function ascendant(form,n){
if(!n||!form)return;
const gold='#ffe782',edge='#111b42',tone=forms[form][3];
if(form==='flare'&&n===1){
for(let j=0;j<15;j++){local(0,-62,1,j*TAU/15);path('M-7 -28L0 -45 6 -26Z','#ff6a2d',edge,1.3);facet(0,-31,10,3,-1.57,gold);c.restore()}
}else if(form==='flare'){
dot(0,-67,39,edge);ring(0,-67,40,'#ff9e36',3);ring(0,-67,37,gold,1.4);
twin(()=>{path('M18 -29L38 -48 48 -78 46 -42 29 -22Z','#9b3b56',gold,1.6)})
}else if(form==='tide'&&n===1){
twin(()=>{path('M9 -8L37 -20 48 -68 31 -80 24 -52Z','#178b9c',gold,2);path('M29 -29L43 -64 34 -71 32 -52Z','#87fff3')});
path('M-13 -84L0 -109 13 -84Z',tone,edge,2)
}else if(form==='tide'){
twin(()=>{path('M10 -10Q66 -25 42 -55Q55 -36 33 -40Q44 -36 14 -26Z','#2ebfc7','#caffff',2);star(44,-46,5,'white')})
}else if(form==='nova'&&n===1){
twin(()=>{for(let j=0;j<3;j++){local(24+j*9,-94+19*j);star(0,0,13,'#55309d');star(0,0,9,'#ffe4ff');star(0,0,5,'#ffffff');c.restore()}})
}else{
local(0,-47,1,-.48);c.scale(1,.47);ring(0,0,54,edge,12);ring(0,0,54,'#d984ff',6);ring(0,0,54,'#ffebff',1.5);c.restore();
dot(0,-81,28,'#4a1a7a');ring(0,-81,28,'#f6baff',2)
}
}
function finalViews(v){
const model=towerParts(v),col=forms[v.form][3];
for(let i=1;i<=2;i++){
const cv=el('overlay').querySelector('[data-final="'+i+'"]');if(!cv)continue;
const button=cv.closest('button');button.style.setProperty('--accent',col);button.style.setProperty('--shade',col+'25');
miniScene(cv,()=>{
local(88,159,1.28);radiance(0,-53,70,col,.56);isle(1);
tower(0,-9,.96,model.total,v.form,activeSkin(),model.groups,false,i);c.restore();artStamp(evoArt(v.form,i),142,153,53,53)
})
}
}
function showBoss(v,boss){
const bar=el('boss'),cv=el('lordFace');
cv.hidden=!boss;
if(!boss)return;
const portrait=[v.stage,boss.dual||boss.aspect||0,boss.dark||0].join('.');
if(cv.dataset.stage!==portrait){
cv.dataset.stage=portrait;
miniScene(cv,()=>{if(!picture(kingIcon(v.stage,boss),40,40,76)){local(40,41,1.21);seaLord(v.stage,0,false,false,boss);c.restore()}})
}
bar.classList.toggle('urgent',boss.roar>0||boss.endCast>0);
bar.style.setProperty('--left',100*unit(boss.endCast>0?boss.endCast/5:boss.roar/6)+'%')
}
function needCounts(v,a,x,b,y){return Math.max(0,x-v.lv[a])+Math.max(0,y-v.lv[b])}
function waveName(v,w){
 if(w>30)return '최종전';
 const a=v.waveEvent(w);
 return w%5===3?'빅웨이브 · '+voyageTable[w-1][0]+'마리':w%5===0?'보스 · '+(w===30?seas[v.stage][2]:waveTitles[w-1]):a?eventText[a].split(' · ')[0]:waveTitles[w-1]
}
function alertText(v){
 const w=v.wave;
 if(v.stage===10){
  if(w===26)return '룬 봉인 · 29파도에 해제';
  if(w===29)return '룬 봉인 해제 · 월식에 대비하세요';
  if(w===30)return '월식 예고 · 해일 또는 보스 3회 터치';
  if(w%5===1)return ['산호탑과 돌진','유빙과 분화구','영혼과 낙뢰','분신과 약탈선','쌍둥이 수호자'][Math.floor((w-1)/5)]
 }
 if(v.dual)return '태양과 달 · 5초 안에 함께 격파';
 if(v.stage>=5&&w===1)return seas[v.stage][1];
 if(v.stage>=5&&w===30)return seas[v.stage][2]+' 등장';
 if(v.stage>=5&&w===20)return ['분화구로 보스를 유인하세요','영혼을 정화하세요','보물선 우선 조준','별이 붙은 본체를 노리세요','두 보스를 함께 노리세요','분신과 약탈선'][v.stage-5];
 if(v.boss&&w===20&&v.stage<=4)return ['촉수 제거로 포효 지연','산호탑 파괴로 호위 기절','유빙 뒤 강타 주의','','전령과 낙뢰 차단'][v.stage];
 if(v.boss)return w+'파도 · '+counterplay[w/5];
 if(v.event)return eventText[v.event];
 if(v.mass)return '빅웨이브 · '+waveTitles[w-1]+' '+v.count+'마리';
 return w+'파도 · '+(v.rule?warnings[v.rule]:waveTitles[w-1])
}
function bossLabel(v,e){
 if(e.endCast>0)return '월식 '+e.endCast.toFixed(1)+'초 · '+(3-e.taps)+'번 더 터치';
 if(!e.windup&&v.land?.shield>0)return '보호막 '+Math.ceil(v.land.shield)+' · 체력 '+Math.ceil(e.hp);
 if(!e.windup&&e.dual)return (e.dual===1?'태양':'달')+(e.rage?' 폭주':'')+' · '+Math.ceil(e.hp);
 if(!e.windup&&e.dark)return '월식 '+e.dark+'단계 · '+Math.ceil(e.hp);
 let title=v.bossName;
 if(e.windup>0)title='강타 '+e.windup.toFixed(1)+'초 · 해일로 차단';
 else if(e.exposed>0)title='약점 노출 '+Math.ceil(e.exposed)+'초';
 else if((v.wave===15||v.wave===25||e.frenzy)&&v.escorted(e))title='호위 방어 중';
 else if(v.campaign&&v.wave===10)title='갑각 수문장 · 닫힘';
 else if(e.frenzy)title='지배자 · 2단계';
 return title+' · '+Math.ceil(e.hp)
}
function isTarget(v,i){
 if(v.goal<0||!combos[v.goal])return false;
 const [,a,x,b,y]=combos[v.goal],plus=+v.combo(v.goal);
 return (i===a&&v.lv[a]<x+plus)||(i===b&&v.lv[b]<y+plus)
}
function runeChart(){
 const mask=pairMask(equipped(meta)),rows=runePairs.map(([a,b,name,desc],j)=>{
  const on=!!(mask&(1<<j)),n=+!!runeLevel(meta,a)+ +!!runeLevel(meta,b);
  return [on?3:n,'<div class="bondRow'+(on?' lit':'')+'"><b>'+name+'</b><em>'+(on?'장착 중':n===2?'조합 가능':n+'/2 보유')+'</em><small>'+runeTypes[a][0]+' ＋ '+runeTypes[b][0]+'</small><p>'+desc+'</p>'+btn('trialTest-'+j,'훈련장에서 체험','tryPair')+'</div>']
 }).sort((a,b)=>b[0]-a[0]);
 const active=runePairs.filter((_,j)=>mask&(1<<j)).map(r=>r[2]);
 return runeBuddy()+'<details class="bondList"><summary>룬 시너지 <em>'+(active.join(' · ')||'12종 보기')+'</em></summary><p>두 룬을 함께 장착하고 새로 출항하면 기존 효과에 시너지가 더해집니다. 한 룬은 한 쌍에만 속합니다.</p>'+rows.map(r=>r[1]).join('')+'</details>'
}
function harmReport(v,hint=false){
 const data=v.harm.map((n,i)=>[n,i]).filter(([n])=>n>0).sort((a,b)=>b[0]-a[0]);
 if(!data.length)return '';
 const [n,i]=data[0];
 if(hint)return '<p class="rescue"><em>누적 피해 1위 · '+harmNames[i]+' '+n+'</em><br>'+rescueTips[i]+'</p>';
 return '<p>내구도 손실 상위 원인<br><em>'+data.slice(0,3).map(([n,i])=>harmNames[i]+' '+n).join('　')+'</em></p>'
}
function runReport(v){
 const deep=mastery.flatMap(([name],j)=>v.deep(j)?[name+' '+v.master[j]+'회']:[]);
 const active=runePairs.flatMap(([a,b,name],j)=>v.bonds&(1<<j)?[name+' '+v.triggers[j]+'회']:[]);
 return crewLog(v)+'<div class="tideReport"><b>보스 '+v.bossKills+' 처치'+(v.highChain?'　최고 '+v.highChain+'연속 · 별빛 +'+v.maxCoins:'')+'</b>'+
 (v.form?'<small>'+schoolBonus[v.form]+'</small>':'')+
 (deep.length?'<p>조합 심화<br><em>'+deep.join(' · ')+'</em></p>':'')+
 (active.length?'<p>룬 시너지<br><em>'+active.join(' · ')+'</em></p>':'')+harmReport(v)+'</div>'
}
function comboHints(v){
const left=combos.filter(([,a,x,b,y])=>needCounts(v,a,x,b,y)===1);
const button=el('links');button.classList.toggle('almost',!!left.length);
button.title=left.length?left.map(r=>r[0]).join(' · ')+' 활성화까지 1단계':'강화 조합';
button.setAttribute('aria-label','강화 조합 '+button.textContent+' '+button.title)
}
const stormSky=['#0b1734','#376082','#8eafac','#244668','#101c3d','#8ce8eb','#ffd777'];
function coastSky(s){
if(s===1){
local(-148,3);
path('M-85 0V-47L-50 -67 -43 -109 -13 -132 17 -125 40 -99 55 -21 69 1H27L24 -54Q-2 -101 -24 -58L-33 0Z','#67324c');
path('M-46 -90L-42 -110 -14 -132 17 -125 37 -98 10 -106 -18 -119Z','#ffb376');
path('M-31 -36L-25 -66Q1 -108 25 -64L31 -31 20 -62Q-5 -88 -23 -51Z','#ce5e5a');
fanCoral(-4,-125,.94);fanCoral(14,-116,.66);c.restore()
}
if(s===2){
const sky=grad(-238,-81,'#41ffe400','#52fed378','#9dfff308');
for(let i=0;i<2;i++){
local(0,-i*24);path('M-240 -260C-116 -211 -167 -91 -43 -160S119 -238 245 -178V-145Q170 -237 -20 -138T-240 -171Z',sky);c.restore()
}
for(let j=0;j<6;j++){
local(j<3?-187+j*39:148+(j-3)*34,0,1.1-.15*(j%3));
path('M-38 0L-19 -66 -9 -53 13 -111 32 -45 45 0Z','#5fafd9');
path('M-9 -53L13 -111 9 -60 19 -38 1 -55 -16 -17Z M-39 0L-19 -66 -14 -49Z','#cefaff');
path('M13 -105L29 -50 19 -38 11 -64Z','#3776ad');c.restore()
}
}
if(s===3){
local(86,-123);ring(0,0,58,'#ffefc3',1);dot(2,-3,51,grad(-50,55,'#211440','#351650','#702f72'));
for(let i=0;i<9;i++){local(0,0,1,i*.69);facet(0,-61,i%3?5:17,2,-1.57,'#ffcce8');c.restore()}
c.restore()
}
if(s===4){
for(let side of [-1,1]){
local(0,0);c.scale(side,1);
for(let i=0;i<5;i++){
local(92+i*25,-167+Math.sin(i*66)*16,1+i*.08);
dot(0,0,40,grad(-36,19,'#142c52','#345479','#5b8095'),25);
c.restore()
}
path('M126 -164L99 -95 119 -106 84 -30 136 -119 115 -111Z','#effff8aa');c.restore()
}
}
}
function seaDepth(s,w,h){
const r=randSeq(3741+s);
for(let j=0;j<22;j++){
const k=TAU*j/22,d=142+r()*100,x=Math.cos(k)*d,y=Math.sin(k)*d;
local(x,y,.62+r(),k);
if(s===0){
path('M-8 0Q17 -16 29 1Q12 -7 -8 0 M-6 8Q7 -3 23 7Q5 3 -6 8','#71d7de29');
dot(0,5,1+r(),'#f6efd295')
}else if(s===1){
c.globalAlpha=.38;fanCoral(0,0,.86,j%3===0);fanCoral(20,4,.46);dot(4,0,26,'#311f4f76',12)
}else if(s===2){
path('M-14 2L3 -17 26 -11 24 12 6 17 -15 11Z','#78d5ff36');
path('M-14 2L1 -16 25 -11 6 -10Z M-2 7L8 -3 14 2 18 -5 14 6 8 0Z','#d6fbff6b')
}else if(s===3){
path('M-17 0Q31 -77 17 -141Q43 -84 -17 0Z','#dc81ff23')
}else{
path('M-16 -17Q9 -40 37 -31Q10 -24 24 -9L11 -14Q-3 -3 -16 -17Z','#91bcde26')
}
c.restore()
}
}
function livingSea(s,t,home){
const tm=reduceFX?0:t,xm=vw/(2*scale),ym=vh/(2*scale);
if(s===3&&!home){
for(let j=0;j<5;j++){
local(0,0,1,tm*.08+j*1.257);
path('M36 51C210 -28 125 -188 52 -240Q221 -63 36 51Z','#dda0ff1a');
c.restore()
}
}
for(let j=0;j<(home?26:14);j++){
const dx=Math.sin(j*37+8)*xm,dy=home?-201+j*9:-ym+(j*47%(2*ym));
const phase=(j*13.42+tm*.16)%1;
if(s>=5){seaGlimmer(s,dx,dy,home,j,tm,phase,ym)}else if(s===0){
const u=dx+Math.sin(j+tm)*5,v=dy+Math.cos(tm*.85+j)*8;
if(home&&Math.abs(u)<50)continue;
radiance(u,v,8,'#ffef97',.33);fxStar(u,v,1.5+Math.sin(j+tm*2),'#ffffbc')
}else if(s===1){
const u=dx+Math.cos(tm+j)*4,v=home?82-82*phase:ym*(1-2*phase);
if(home&&Math.abs(u)<105)continue;
ring(u,v,1+j%4,'#ffecc08a',.78);dot(u-.6,v-1,.7,'#ffeeb4bf');
if(j%4===2){
local(u,v+5,.63,Math.sin(tm+j)*.32);if(j%3)c.scale(-1,1);
path('M-6 0Q0 -7 8 0Q0 6 -6 0L-12 5V-5Z',home?'#5b3450':'#20163872');c.restore()
}
}else if(s===2||s===4){
const y=home?-247+phase*323:ym*(phase*2-1);
const x=dx+Math.sin(phase*5+j)*9;
if(s===2)dot(x,y,.65+j%4*.36,'#f6ffffb5');
else line(x,y,x-3,y+9,'#bccfff66',.9)
}else{
const x=dx+Math.sin(j+tm*.14)*12;
fxStar(x,dy,2+1.7*Math.sin(tm*2+j),'#ffd3ffae',tm*.35);
if(home&&j%8===1)line(x,dy,x-21,dy+11,'#ffbbf578')
}
}
if(!reduceFX&&s===4){
const f=(tm+3)%7;
if(f<.51){local(-xm*.72,home?-161:-ym*.9);c.globalAlpha=.54*(1-f/.51);path('M0 0L-18 47 1 40 -21 93 14 30 -7 37Z','#c1ebff');c.restore()}
}
}
function drawVoyage(v,win){
const {total,groups}=towerParts(v);
miniScene(el('arrival'),()=>{
const sky=v.stage===4?stormSky:palettes[v.stage];
local(0,0,2);rect(0,0,336,88,grad(0,88,sky[0],sky[1],sky[2]));
dot(250,34,23,sky[6]);radiance(250,34,47,sky[6],.58);
for(let i=0;i<62;i++)dot(i*161%330,i*93%53,i%5*.22,'#efffffab');
rect(0,61,336,27,grad(61,88,sky[2],sky[3],sky[4]));
for(let i=0;i<44;i++)line(247+18*Math.sin(i),63+i%22,253+16*Math.sin(i),63+i%22,'#fff7bda3',.82);
for(const x of [8,29,294,326])rock(x,65,.56,1,sky[3]);
for(const [x,h] of [[18,25],[31,19],[290,23],[313,16]])pine(x,57,h/15,sky[4]);
for(let j=0;j<5;j++)rock(87+45*j,67,.72,j%2?-1:1,sky[3]);
local(168,68);isle(.9,true);tower(0,-7,.55,total,v.form,activeSkin(),groups,true,v.final);c.restore();
if(v.stage===10&&win){glow(250,34,47,'#ffdf9ba9');dot(250,34,23,'#fff2be');star(250,34,16,'#fffaf4')}
if(win)for(let i=0;i<36;i++)fxStar(i*81%320,7+i*43%52,i%5,'#ffdb82',i);
c.restore()
})
}
function studyPath(n,max){
return '<span class="studyTrack" aria-hidden="true"><i style="width:'+100*n/max+'%"></i></span>'
}
function harborPic(kind,i,extra='',label=''){
const rows=kind==='stone'?6:4,att=label?'role="img" aria-label="'+label+'"':'aria-hidden="true"';
return '<span '+att+' class="painted '+kind+' '+extra+'" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/(rows-1))+'%"></span>'
}
const prizePic=(i,extra='')=>harborPic('goods',i,extra),studyPic=(i,extra='')=>i===16?prizePic(7,extra):harborPic('study',i,extra);
const dockGem=harborPic('goods',0,'money blueJewel','다이아'),dockPearl=harborPic('goods',1,'money roundPearl','진주');
function shelfPic(k,large=false){
 const n={starter:9,navigator:8,pearl60:5,pearl200:6,pearl500:7,skipads:10}[k];
 if(n===undefined)return '<canvas class="skin'+(large?' hero':'')+'" data-skin="'+k+'" width="164" height="194"></canvas>';
 return '<span class="displayCase'+(large?' showcase':'')+'">'+prizePic(n)+'</span>'
}
function questPic(mode,i){
 if(mode===1)return [prizePic(11),studyPic(5),studyPic(2),crystalGlyph(11),studyPic(14),studyPic(13),crystalGlyph(22),studyPic(4),prizePic(11)][i];
 return [prizePic(12),prizePic(13),mode===3?prizePic(14):studyPic(11)][i]
}
function prizeIcon(slot,symbol){
return slot==='gem'?prizePic(2):slot==='rune'?studyPic(13):symbol==='pearl'?prizePic(5):sym(symbol,'#ffe288')
}
function kitArt(i){return artEm('b'+(i+1))||(i===0?studyPic(0):i===1?prizePic(12):crystalGlyph(12))}
function crystalGlyph(i){return harborPic('stone',i)}
function logTowers(){
el('overlay').querySelectorAll('.rgLog canvas').forEach((cv,i)=>{
const form=Object.keys(forms)[Math.floor(i/2)];
miniScene(cv,()=>{
local(76,142,1.22);radiance(0,-46,60,forms[form][3],.5);isle(.93);
tower(0,-8,.96,16,form,activeSkin(),[],false,i%2+1);c.restore()
})
})
}
const portLevels=[0,3,8,15,25],portNames=['작은 등대','등불 부두','등대지기 숙소','천문대','별빛 항구'];
function harborRank(){
const n=studyTabs.flat().reduce((v,k)=>v+(Number(rankOf(meta,k))||0),0);
return {n,i:portLevels.filter(x=>x<=n).length-1}
}
function portNote(){
const {n,i}=harborRank(),next=portLevels[i+1];
return '<div class="harborNote">'+icon('ship')+'<b>'+portNames[i]+'</b><span>'+(next?'연구 '+(next-n)+'회 후 '+portNames[i+1]:'항구 확장 완료')+'</span></div>'
}
function buildHarbor(i){
if(!i)return;
const edge='#112840';
local(0,0);
path("M52 15L64 8 77 11 70 16 55 18Z","#325368",edge,1.5);
for(let j=0;j<12;j++){
const x=60+j*5,y=16+j*1.07;
if(j%3===2)rect(x-1,y-4,3,13,edge);
path('M'+x+' '+y+'l5 1 6 -6 -5 -1Z',j%2?'#ad7855':'#c69160',edge,.85)
}
for(let x of [70,100,115]){
const y=(x-60)*.218+18;
line(x,y-5,x,y-15,edge,2);dot(x,y-15,4,edge);dot(x,y-15,2.5,'#ffcf6e');
radiance(x,y-15,14,'#ffb74f',.78);dot(x,y-15,1.3,'white')
}
if(i>=2){
local(-74,-7);path('M-25 -3L16 -5 28 2 18 10 -21 7 -28 3Z','#21435d');
path('M-27 4L-19 -16 19 -14 25 4Z',edge);rect(-20,-21,38,21,'#d8b581');rect(-16,-31,6,14,edge);
path('M-26 -16L-8 -34 9 -34 24 -16 3 -16 -9 -27 -19 -16Z','#e56e43',edge,2);
path('M-25 -16L-9 -32 6 -16Z','#6c3641',edge,1.3);
rect(-13,-12,8,12,edge);rect(-11,-10,4,8,'#ffe3a5');
for(let u of [5,11]){rect(u,-12,5,7,'#8c5941');rect(u+1,-11,3,5,'#ffe087');radiance(u+2,-9,8,'#ffae3e',.66)}
c.restore()
}
if(i>=3){
local(81,-3);path("M-23 0L19 -3 23 6 -10 11Z","#0e223b");
path('M-17 -18H16L18 2H-19Z','#afccb9',edge,1.6);
path('M-20 -18A20 20 0 0 1 20 -18Z','#25687c',edge,2);
path('M-17 -24Q-12 -35 -1 -36Q-8 -32 -10 -24Z','#56c6c2');
path('M-1 -36L3 -38 10 -19H4Z',edge);
local(4,-26,1,-.58);rect(0,-4,26,8,edge);rect(5,-2,18,3,'#dfb770');rect(24,-6,4,12,'#fed082');c.restore();
line(-20,-18,20,-18,'#ffd592',2.5);
for(let j=-1;j<=1;j++){rect(9*j-2,-13,5,9,edge);rect(9*j-1,-12,3,7,'#ffdc77')}
c.restore()
}
if(i>=4){
for(let d of [-1,1]){
local(100*d,-8);
line(0,6,0,-54,edge,2.5);dot(0,-55,3,'#ffe586');
path('M0 -50L10 -46 10 -21 5 -28 0 -23Z','#a8433e',edge,1.3);star(5,-39,4,'#fff199');
c.restore()
}
for(let s of [-1,1]){
line(45*s,-18,45*s,-70,edge,2.8);dot(45*s,-70,3,'#ffe287');
path('M'+s*100+' -60q'+(-25*s)+' 13 '+(-55*s)+' -9',null,edge,1.5);
for(let j=0;j<7;j++){
const u=j/7,x=s*(100-u*55),y=-60+26*u-35*u*u;
dot(x,y,1.9,'#ffea9d');radiance(x,y,6,'#ffb656',.85)
}
}
}
c.restore()
}
const fxLights=new Map(),fxHits=new WeakMap();
let fxSeed=71,fxDensity=1;
const easeOut=x=>1-(1-x)*(1-x),unit=x=>Math.max(0,Math.min(1,x));
const moonInk='#59edff',sunInk='#ffad38',arcInk='#c484ff',waveInk='#55ffdc';
const reduceFX=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function radiance(x,y,r,color,alpha=1,aspect=1){
if(r<.3||alpha<=.005)return;
let light=fxLights.get(color);
if(!light){
light=document.createElement('canvas');light.width=light.height=96;
const a=light.getContext('2d'),g=a.createRadialGradient(48,48,0,48,48,48);
for(const [pos,opacity] of [[0,'ff'],[.13,'d0'],[.35,'80'],[.64,'2c'],[1,'00']])g.addColorStop(pos,color+opacity);
a.fillStyle=g;a.fillRect(0,0,96,96);fxLights.set(color,light)
}
const old=c.globalAlpha;c.globalAlpha=old*unit(alpha);
c.drawImage(light,x-r,y-r*aspect,r*2,r*2*aspect);c.globalAlpha=old
}
function fxStar(x,y,r,col,a=0,wide=1){
if(r<.35)return;
local(x,y,r,a);c.scale(wide,1);
c.beginPath();c.moveTo(0,-1);c.lineTo(.085,-.11);c.lineTo(1,0);c.lineTo(.085,.11);c.lineTo(0,1);c.lineTo(-.085,.11);c.lineTo(-1,0);c.lineTo(-.085,-.11);c.closePath();c.fillStyle=col;c.fill();c.restore()
}
function facet(x,y,len,w,angle,col){
let sx=Math.cos(angle),sy=Math.sin(angle);
c.fillStyle=col;c.beginPath();c.moveTo(x+sx*len,y+sy*len);
c.lineTo(x+sy*w,y-sx*w);c.lineTo(x-sx*len*.55,y-sy*len*.55);c.lineTo(x-sy*w,y+sx*w);c.closePath();c.fill()
}
function addFx(type,x,y,color,dur,more={}){
const priority=type==='summon'||type==='tide'||type==='frost'||type==='nova'||type==='beam'&&more.main;
if(effects.length>=(priority?100:82)){
if(!priority)return;
let i=effects.findIndex(o=>o.type==='loot'||o.type==='num'||o.type==='burst');if(i<0)i=0;effects.splice(i,1)
}
const f={type,x,y,color,dur,age:0,seed:++fxSeed,...more};
effects.push(f);return f
}
function buildFork(x,y,u,v,seed){
const rng=randSeq(seed),dx=x-u,dy=y-v,l=Math.max(1,Math.hypot(dx,dy)),nx=-dy/l,ny=dx/l,
count=clamp(Math.ceil(l/10),4,18),path=new Path2D(),branch=new Path2D();
path.moveTo(u,v);
for(let k=1;k<count;k++){
const h=k/count,off=(rng()-.5)*Math.min(22,l*.25)*Math.sin(h*Math.PI);
const a=u+dx*h+nx*off,b=v+dy*h+ny*off;
path.lineTo(a,b);
if(k%4===2){
const q=(rng()>.5?1:-1)*Math.min(17,l*.22);
branch.moveTo(a,b);branch.lineTo(a+q*nx*.48+dx*.06,b+q*ny*.48+dy*.06);
branch.lineTo(a+q*nx*.63,b+q*ny*.63);branch.lineTo(a+nx*q+dx*.11,b+ny*q+dy*.11)
}
}
path.lineTo(x,y);return [path,branch]
}
function trace7(f,p,q){
 const {u,v,x,y,color,ember}=f,t=Math.min(1,p*(ember?1.2:2.3)),h=ember?24:5;
 const pos=a=>[u+(x-u)*a,v+(y-v)*a-h*Math.sin(Math.PI*a)];
 c.lineCap='round';
 for(let j=0;j<2;j++){
  c.beginPath();
  for(let i=0;i<=8;i++){
   const [a,b]=pos(Math.max(0,t-(8-i)*(ember?.055:.13)));
   if(i)c.lineTo(a,b);else c.moveTo(a,b)
  }
  c.strokeStyle=j?'#fffbd9':color;c.globalAlpha=j?q:q*.55;c.lineWidth=j?1.2:4.7;c.stroke()
 }
 const [a,b]=pos(t);c.globalAlpha=Math.min(1,q*3);
 radiance(a,b,13,color,.9);fxStar(a,b,3.5,color,p*3)
}

function impact(event,a,b,d,flared=false){
flashEmblem(event,b,flared);
switch(event){
case 'focus7':{const [u,v]=gunPosition();for(let k=0;k<Math.min(3,b);k++)addFx('trace7',a.x,a.y,'#ffe796',.29,{u:u+(k%2?1:-1)*(11+k*3),v:v-4,age:-k*.024});break}
case 'pierce7':addFx('trace7',b.x,b.y,'#87f4ff',.24,{u:a.x,v:a.y,age:-.05});break;
case 'spread7':for(const o of b)addFx('trace7',o.x,o.y,'#ff9132',.35,{u:a.x,v:a.y,ember:true});break;
case 'ice7':addFx('wave',a.x,a.y,'#a0faff',.34,{r:59});addFx('burst',a.x,a.y,'#93eaff',.42);break;
case 'stormCall':banner(a.kind===5?'폭풍 소환 · 해일로 차단':'전령 해마 출현 · 조준 또는 해일');break;
case 'reefUp':addFx('wave',a.x,a.y,'#ffa784',.6,{r:98});break;
case 'reefDown':addFx('blast',a.x,a.y,'#ff9260',.47,{r:75});addFx('burst',a.x,a.y,'#ff7898',.58);sound('boom');break;
case 'pulse':addFx('beam',a.x,a.y,'#ffca56',.25,{main:true});addFx('wave',a.x,a.y,'#ffdc89',.49,{r:67});sound('crit');break;
case 'intercept':addFx('beam',a.x,a.y,'#cdacff',.32,{main:true});addFx('wave',0,0,'#c7a0ff',.49,{r:run.range});sound('bolt');break;
case 'chip':addFx('burst',a.x,a.y,'#b8faff',.25);break;
case 'iceHit':case 'iceBreak':addFx('burst',a.x,a.y,'#95f6ff',.55,{boss:true});addFx('wave',a.x,a.y,'#9fe8ff',.38,{r:39});sound('ice');break;
case 'nova':addFx('nova',a.x,a.y,arcInk,.63);sound('bolt');break;
case 'guard':addFx('wave',0,0,'#6dfae6',.45,{r:62});addFx('num',0,-36,'#c1ffff',.65,{label:'방어!',big:true});sound('ice');break;
case 'master':addFx('wave',a.x,a.y,({flare:'#ffa159',tide:'#66fdea',nova:'#de9dff'})[run.form]||'#ffdf90',.52,{r:a.x||a.y?72:128});break;
case 'signal':banner(a);break;
case 'bond':addFx('wave',0,0,'#83fff7',.4,{r:56});break;
case 'wheel':addFx('wave',0,0,'#8aeaff',.38,{r:147});break;
case 'combo':banner('✦ '+a[0]+' 발동');sound('clear');break;
case 'reflect':addFx('beam',a.x,a.y,'#68ffb8',.26,{reflect:true});break;
case 'supply':addFx('num',a.x,a.y-9,'#ffdc7b',.9,{label:'★ +'+valueAt(run,21,run.lv[21]),big:true});addFx('wave',a.x,a.y,'#ffda7e',.5,{r:55});sound('buy');break;
case 'roar':sound('hurt');break;
case 'tap':addFx('wave',a.x,a.y,'#ff9569',.3,{r:42});sound('shot');break;
case 'break':addFx('num',a.x,a.y+20,'#9cffee',.9,{label:'차단 성공!',big:true});sound('surge');break;
case 'shot':{
const col=flared?'#ff7029':d?sunInk:shopColor()||({flare:'#ffa447',tide:'#44ffdc',nova:'#be92ff'})[run.form]||moonInk;
const power=Math.min(1,(run.lv[0]+run.lv[1]*.45)/15);
const beam=addFx('beam',a.x,a.y,col,b ? .34 : .285,{main:b,crit:d,flare:flared,power,victim:a});
if(beam)shotsToLand.set(a,beam);
if(b)sound('shot');
break
}
case 'hit':{
if(d==='dot')break;
const crit=d==='crit';
const pending=shotsToLand.get(a);
shotsToLand.delete(a);
if(!pending)fxHits.set(a,{t:clock,strong:crit,dx:Math.cos(a.a),dy:Math.sin(a.a)});
if(d==='orb')addFx('slice',a.x,a.y,run.storm>run.t?waveInk:'#ffe16d',.31,{angle:a.a});
if(effects.length<(crit?70:42)&&!a.roar){
const last=effects.find(f=>f.type==='num'&&f.target===a.id&&f.age<.17&&f.big===crit);
if(last){last.sum+=b;last.label=Math.ceil(last.sum)+(crit?'!':'');break}
addFx('num',a.x,a.y-(a.kind===5?29:16),crit?'#ffe077':'#f2fbff',crit?.67:.54,{target:a.id,label:Math.ceil(b)+(crit?'!':''),big:crit,sum:b,age:pending?-.205*pending.dur:-.018})
}
break
}
case 'companion':addFx('boltPet',a.x,a.y,guides[b.id][6],.32,{p:petPoint(run),who:b.id});break;
case 'summon':addFx('summon',0,0,guides[b.id][6],.96,{who:b.id,tier:b.age});sound('surge');break;
case 'salvage':addFx('num',0,-43,'#ffde78',.8,{label:'★ +'+a,big:true});break;
case 'drift':addFx('burst',a.x,a.y,'#8eeded',.48);break;
case 'dead':{
const boss=a.kind===5;
const lastBeam=effects.find(f=>f.victim===a&&!f.landed);
splashMark(a,boss,lastBeam?.dur*.205||.035);
if(effects.length<55)addFx('loot',a.x,a.y,'#ffdc76',.62,{age:-.08});
sound('loot');break
}
case 'boom':
{
const old=effects.find(f=>f.type==='blast'&&f.age<0&&f.x===a.x&&f.y===a.y);
if(old){old.r=Math.max(old.r,b);old.side=old.side&&d;break}
addFx('blast',a.x,a.y,'#ff7823',.57,{r:b,side:d,age:-.052})
}
sound('boom');break;
case 'frost':addFx('frost',0,0,'#8cefff',.91);sound('ice');break;
case 'bolt':{
let [u,v]=b?[b.x,b.y]:gunPosition(),i=0;
for(let e of a){
const f=addFx('arc',e.x,e.y,arcInk,.295,{age:-(b?.05:0)-((d||0)+i)*.032,returning:!!d});
if(f)f.forks=[buildFork(e.x,e.y,u,v,f.seed*317),buildFork(e.x,e.y,u,v,f.seed*733)];
u=e.x;v=e.y;i++
}
sound('bolt');break
}
case 'surge':addFx('tide',0,0,waveInk,1.13);sound('surge');if(!reduceFX)shake=.2;break;
case 'upgrade':glintUpgrade(a,b);break;
case 'hurt':blink=.42;shake=.16;addFx('num',0,-40,'#ff7878',.75,{label:'−'+a,big:true});sound('hurt');break;
case 'heal':addFx('num',-18,-38,'#82ffbe',.85,{label:'+'+a,big:true});break;
case 'clear':if(run?.campaign&&!run.practice){if(run.wave===4&&run.egg6&&!meta.ages6[companionId(run.stage)]&&!(meta.eggs6&(1<<companionId(run.stage))))toast('수호수 알 발견 · 30파도를 막아 부화시키세요');else if(run.wave===5&&run.guide?.guest)toast(guides[run.guide.id][0]+' 합류!')}sound('clear');break
}
}
function sparks(f,p,n,reach,color,gravity=0,focus=null){
const rng=randSeq(f.seed*11113),h=easeOut(p),q=1-p;
n=Math.ceil(n*fxDensity);
for(let i=0;i<n;i++){
const a=focus===null?TAU*(i+rng()*.8)/n:focus+(rng()-.5)*2.58;
const speed=.45+.6*rng(),r=reach*speed*h;
const x=r*Math.cos(a),y=r*Math.sin(a)+gravity*p*p,al=q*(.6+rng()*.4);
const l=Math.min(10,reach*.21)*q*(.32+speed*.88);
if(i%4===0)fxStar(x,y,4.8*al,'#fff8d7',p+a);
else facet(x,y,l,1.65*al,a,i%3===0?'#fff9cc':color)
}
}
function lensCharge(v,t,{total:level,groups:[fire]}){
const prep=unit(1-v.cd/Math.min(.28,.7/v.rate));
const ready=v.enemies.some(e=>e.hp>0&&(e.d<=v.range||e.id===v.focus));
const power=ready?prep:0,col=shopColor()||({flare:'#ffad54',tide:waveInk,nova:'#d2a1ff'})[v.form]||moonInk;
const [sx,sy]=gunPosition();local(sx,sy,visualImages.a?.60+.08*lightRank(level):1);
radiance(0,0,14+Math.min(8,fire)+power*12,col,.29+power*.36);
if(fire||level>=5||ready){
const r=12+Math.min(5,level*.14)+power*2;
for(let k=0;k<3;k++){
const a=(reduceFX?0:t)*1.12+TAU*k/3;ring(0,0,r,fire?'#ffdb7ecd':col+'ab',fire?1.65:1,a,a+1.05);
facet(Math.cos(a)*r,Math.sin(a)*r,3.5,1.85,a,'#fff4b1')
}
if(power>0&&fxDensity>.6)for(let j=0;j<7;j++){
const a=j*2.4-t*1.2,d=6+(((1-power)+j/7)%1)*25;
facet(d*Math.cos(a),d*Math.sin(a),2.8,1,a,col)
}
}
fxStar(0,0,7+Math.sin(t*4)*1.3+5*power,'#fffde3',t*.3);c.restore()
}
function beamFx(f,p,q){
const {x,y,color,main,crit,flare,power=0}=f,[sx,sy]=gunPosition(),dy=y-sy,dx=x-sx;
const angle=Math.atan2(dy,dx),dist=Math.max(1,Math.hypot(dx,dy));
const wide=(main?1.16+power*.54:.64)*(crit?1.36:1)*(flare?1.76:1);
const front=unit(p/.205),head=dist*easeOut(front),tail=dist*unit((p-.19)/.6);
const light=unit((.83-p)*1.8),u=unit((p-.205)/.795);
local(sx,sy,1,angle);c.lineCap='round';
if(light>0&&head>tail){
const mid=(head+tail)*.5,len=head-tail,w=(2.6+1.1*Math.sin(Math.PI*front))*wide*light;
line(tail,0,head,0,color+'27',w*5.2);line(tail,0,head,0,color+'7a',w*2.45);
c.beginPath();c.moveTo(tail,0);c.quadraticCurveTo(mid,-w*1.7,head,-w*.36);
c.lineTo(head,w*.36);c.quadraticCurveTo(mid,w*1.7,tail,0);c.fillStyle=color;c.fill();
line(tail,0,head,0,'#fffef4',Math.max(.55,w*.81));
if(main&&len>20)spellTrail(run.form,tail,len,p,light);
if(main&&len>20&&fxDensity>.56){
for(let s of [-1,1]){
c.beginPath();c.moveTo(tail,0);
for(let k=1;k<=20;k++){
const h=k/20,z=Math.sin(h*Math.PI)*(4+wide*1.75)*s*light;
c.lineTo(tail+len*h,z*Math.sin(h*TAU*(1.15+power*.6)-p*5))
}
c.strokeStyle=color+'db';c.lineWidth=1.3*light;c.stroke();
const k=(s===1?.47:.19)+p*.5;facet(tail+len*k,6*s*light,6*light,1.5,0,'#ffffff')
}
}
if(front<1){radiance(head,0,w*6,color);facet(head,0,w*3.2,w,0,'#ffffff')}
}
if(main&&p<.64){
const h=1-p/.64;
radiance(0,0,32*h+6,color,.88);fxStar(0,0,19*h,'#fffbd5',.18,1.22);
c.save();c.scale(.4,1);ring(10,0,9+12*p,color,h*2.4);c.restore();
if(fxDensity>.65)for(let j=0;j<5;j++)facet((5+j*4)*p*2,(j%2?1:-1)*(5+j*2)*p*1.6,6*h,1.2*h,0,color)
}
if(p>=.205){
c.translate(dist,0);
const k=(crit?1.28:1)*(main?1:.69)*(flare?1.27:1),h=1-u;
artStamp(crit||flare?'c2':'c1',0,0,(24+25*h)*k,0,h*h,-angle);
radiance(0,0,(21+15*h)*k,color,.95*h);
c.save();c.scale(.77,1);
ring(0,0,Math.max(1,(3+easeOut(u)*21)*k),color,2.5*h,.12,TAU-.12);
if(crit)ring(0,0,(10+20*easeOut(u))*k,'#fff2ac',1.6*h,.7,5.1);
c.restore();
if(u<.67){
const r=17*k*(1-u/.67);
fxStar(0,0,r*1.25,color,-angle+.35+u*.35,1.25);
fxStar(0,0,r,'#fffce9',-angle-.18-u*.2,crit?1.65:1.2);
dot(0,0,5*k*h,'#fffbe2')
}
if(crit||flare||main)sparks(f,u,crit?11:7,37*k,color,6,0);
if(crit||flare){
for(let s of [-1,1])facet(0,0,39*h*k,1.7*h,-angle+s*.76,s===1?'#ffffd5':'#ffbb46')
}
}
c.restore()
}
function arcFx(f,p,q){
artStamp('c9',f.x,f.y,42*q+8,0,q,f.seed);
const [linework,branches]=f.forks[p<.29||p>.65?0:1];
c.lineJoin='round';
c.lineWidth=11*q;c.strokeStyle='#8737ff4a';c.stroke(linework);
c.lineWidth=5.4*q;c.strokeStyle=f.returning?'#62fce4':'#bc6cff';c.stroke(linework);
c.lineWidth=2*q;c.strokeStyle='#f8f2ff';c.stroke(linework);
c.lineWidth=1.3*q;c.strokeStyle='#debaff';c.stroke(branches);
radiance(f.x,f.y,25,f.color,q);fxStar(f.x,f.y,13*q,'#e5d8ff',p+.37);
ring(f.x,f.y,5+12*p,'#deabff',1.5*q,TAU*p,TAU*p+3.8)
}
function breaker(r,p,col,ice=false,seed=1){
const q=1-p,n=reduceFX?8:16,h=unit(p*9)*unit(q*2.8),rnd=randSeq(seed*194);
if(!h)return;
const old=c.globalAlpha;c.globalAlpha*=h;
const d0=Math.min(r*.26,ice?9:15);
ring(0,0,r-d0*.52,col+'24',d0);
for(let j=0;j<n;j++){
 const a=TAU*j/n,amp=.66+.5*rnd(),b=Math.max(1,r+Math.sin(j*4+p*5)*amp*2.7),span=TAU/n*(.48+.46*rnd());
 local(0,0,1,a+.08*p);
 const d=Math.min(b*.22,ice?8:14)*amp;
 c.beginPath();c.arc(0,0,b,0,span);c.quadraticCurveTo(b-d,b*span*.33,b,0);c.fillStyle=col+'72';c.fill();
 ring(0,0,b,col,1.7,0,span);
 ring(0,0,b+1,'#f1ffed',1.05,.01,span*.64);
 if(d>2)ring(0,0,b-d*1.62,col+'92',1,.1,span+.1);
 if(!reduceFX){
 const m=(p*2+rnd())%1,y=b*span*.4,x=b+Math.sin(m*Math.PI)*(5+12*amp);
 if(ice)facet(x,y,6*q,2.6*q,j*.36+p,'#c4f8ff');
 else{dot(x,y,1.6*(1-m),'#dcfffa');dot(x-3,y+4,1,'#91f5ec')}
 if(j%4===0)fxStar(b,0,5*amp*q,'#fff9d6',.18)
 }
 c.restore()
}
c.globalAlpha=old
}
function blastFx(f,p,q){
if(visualImages.c)return visualBlast(f,p,q);
const r=f.r,h=unit(1-2.5*p),u=easeOut(unit(p*2.25)),rnd=randSeq(f.seed*33);
radiance(0,0,r*1.32,'#ff812f',q*.73);
if(p<.48){
const l=r*unit(1-p*2.08)*(.14+u*.54);
for(let j=0;j<(reduceFX?4:7);j++){
const a=j*2.4+f.seed,y=-r*p*p*.54,s=.85+.27*Math.sin(j*4),b=r*u*.52*s;
local(0,y,1,a);
dot(b,0,l*s,'#db4e25');
dot(b-.13*l,0,l*s*.87,'#ff9a30');
dot(b-.28*l,0,l*s*.59,'#ffe388');
c.restore()
}
dot(0,0,l*1.1,'#fff7c6')
}
if(h>0)fxStar(0,0,r*1.05*h,'#ffface',.26,1.3);
for(let j=0;j<(f.side?6:10);j++){
 const a=j*2.4+f.seed,s=.66+.35*rnd(),d=r*s*u,l=r*.22*q*s;
 local(0,-r*p*p*.22,1,a);
 if(p<.48)ring(0,0,d, '#ffd778',2*q,0,.35);
 facet(d,0,2.1*l,l,.1,'#c9492b');
 facet(d+1,0,1.85*l,l*.65,0,'#ff9031');
 facet(d-1,0,1.12*l,l*.44,0,'#fff1a6');
 if(!reduceFX)facet(r*easeOut(p)*1.32,0,4*q,1.5*q,.15,'#ffce6b');
 c.restore()
}
}
function frostFx(f,p,q){
if(visualImages.c)return visualIce(f,p,q);
const r=20+202*easeOut(p);
breaker(r,p,'#94deff',true,f.seed);
if(reduceFX)return;
for(let j=0;j<12;j++){
 const t=unit((p-.18*(j%3))*1.8),a=j*2.4+f.seed,x=(60+j*10)*Math.cos(a),y=(60+j*10)*Math.sin(a);
 local(x,y-t*13);
 const h=Math.sin(t*Math.PI);
 radiance(0,0,23,'#86d7ff',h*.52);
 for(let k=0;k<3;k++)facet(0,0,7*h,1.2*h,k*1.047+t,'#c8faff');
 c.restore()
}
}
function shard(x,y,h,a){
local(x,y,h/20,a);
path('M-4 0L-5 -12L0 -20L5 -11L3 0Z','#5199d3','#cefbff',1.2);
path('M0 -20L-5 -12L0 -8L4 -11Z','#e4ffff');
path('M0 -8L4 -11L3 0L0 0Z','#8cefff');
c.restore()
}
function frozenRim(e,x,y,z,t){
const ice=e.frost>0;
if(!ice&&!(e.chill>0))return;
const hard=ice&&rank(run.lv[10])===3,h=hard?28:ice?22:15;
local(x,y,z);c.globalAlpha*=unit(4*Math.max(e.chill||0,e.frost||0));
dot(0,12,16,'#9cf5ff60',4);
for(let i of [-1,1]){
shard(i*10,12,h,i*.35);
shard(i*12,13,h*.62,i*.78);
if(!reduceFX)fxStar(i*17,4-h*.46,2.7+1.4*Math.sin(t*5+i+e.id),'#e3ffff',0)
}
c.restore()
}
function frostCap(e,x,y,z){
if(!(e.frost>0||e.chill>0))return;
local(x,y,z);
c.globalAlpha*=unit(4*Math.max(e.chill||0,e.frost||0));
if(e.frost>0&&rank(run.lv[10])===3)path('M-16 3L-12 -11L2 -16L15 -10L17 6L11 15H-11Z','#a1e9ff40','#cefbff',1);
if(!artStamp('c6',0,12,24,13,.89)){shard(-5,14,10,-.42);shard(5,14,7,.37)}c.restore()
}
function tideFx(f,p,q){
if(visualImages.c)return visualSurge(f,p,q);
const r=20+238*easeOut(p*.95),h=unit(p*7)*unit(q*2.6),a=f.seed;
const g=c.createRadialGradient(0,0,Math.max(0,r-40),0,0,r);
stops(g,['#069ba600','#1389a77d','#41dac4bb','#a0fff5ac']);
dot(0,0,r,g);
breaker(r,p,'#6ae8da',false,a);
if(!reduceFX)for(let i=0;i<9;i++){
 const k=i*TAU/9+.16*p+a,y=Math.min(r*.42,57),z=(.72+.26*Math.sin(i*4+5*p))*h;
 local(Math.cos(k)*(r-6),Math.sin(k)*(r-6),1,k+1.57);
 c.scale(y/46,z*y/46);
 path('M-24 5 Q-4 0 0 -7 Q11 -20 24 -9 Q15 -12 12 -5 Q10 5 -20 10Z','#47cfc1');
 path('M-24 5 Q-7 -1 -3 -7 Q2 -14 8 -13 Q15 -19 22 -11 L26 -7 Q18 -12 17 -6 Q10 -10 6 -5 Q-8 3 -24 5Z','#d8fff7');
 line(-17,7,-5,4,'#94f6ed',1.5);c.restore()
}
}
function novaFx(f,p,q){
const a=unit((p-.14)/.86),r=3+51*easeOut(a);
if(p<.32){const y=(1-p/.32)*94;line(y*.43,-y,0,0,'#ecd5ff',3*q);fxStar(y*.43,-y,10,'#fffadc',.3)}
radiance(0,0,53*q,'#ad83ec',.85);breaker(r,a,'#d5acff',true,f.seed);
fxStar(0,0,26*q*q,'#fffce8',.15);
}
function bladeTrail(v){
const n=v.blades,hot=v.storm>v.t,col=hot?waveInk:'#ffd260';
ring(0,0,v.orbitRadius,col+'46',1);
for(let i=0;i<n;i++){
const a=v.t*v.bladeRate+TAU*i/n;
local(0,0,1,a);
const length=Math.min(.81,TAU/n*.86);
for(let j=0;j<6;j++)ring(0,0,v.orbitRadius,col+['c9','a7','85','63','41','20'][j],(hot?5:3.6)*(1-j/6),-length*(j+1)/6,-length*j/6);
if(hot)ring(0,0,v.orbitRadius+4,'#acfffba8',1,-length*.68,0);
radiance(v.orbitRadius,0,20,col,.8);
c.translate(v.orbitRadius,0);
path('M-4 -14 Q9 -8 6 5 L-2 15 0 4 -4 0 1 -4Z',col,'#6d533e',.75);
path('M-4 -14 Q8 -6 6 5L-2 15Q6 1 -4 -14','#ffffeb');
fxStar(2,-1,6,'#ffffff',a);c.restore()
}
}
function enemyAura(e,x,y,z,t){
frozenRim(e,x,y,z,t);
if(e.burn>0&&run.lv[11]){
const n=e.heat||1;
ring(x,y,14*z,n===3?'#ff6944':'#ffae57',1.25);
for(let j=0;j<n;j++){const xx=x+5*z*(j-(n-1)*.5);dot(xx,y+13*z,2.4*z,'#752019');dot(xx,y+13*z,1.6*z,'#fff597')}
}
if(e.burn>0){
local(x-6*z,y-7*z,z);
radiance(0,0,19,'#ff7623',.78);
for(let i=0;i<3;i++){
local(i*5-5,0,.62+.37*(1+Math.sin(t*9+i*2)),-.14+.23*Math.sin(t*7+i));
path('M0 4Q-8 2 -3 -6L-2 -3Q1 -7 0 -13Q9 -2 4 2Z','#ff672c');
path('M0 3Q-4 2 1 -6Q5 2 0 3Z','#ffe971');c.restore()
}
c.restore()
}
}
function fieldMagic(dt){
const step=dt*Math.min(1.52,1+(playRate(run)-1)*.22);
for(const f of effects)visualHitFrame(f,step);
for(const f of effects)if(f.type==='tide'||f.type==='frost'||f.type==='wave'||f.type==='nova'){
const p=(f.age+step)/f.dur;
if(p>=0&&p<1){
c.save();c.globalAlpha=unit((1-p)*2.65)*(reduceFX?.54:1);
c.translate(f.x,f.y);if(f.type==='wave')breaker(3+(f.r-3)*easeOut(p),p,f.color,false,f.seed);else (f.type==='tide'?tideFx:f.type==='nova'?novaFx:frostFx)(f,p,1-p);c.restore()
}
}
}
function drawFx(dt){
const elapsed=dt*Math.min(1.52,1+(playRate(run)-1)*.22);
fxDensity=reduceFX?.4:effects.length>42?.48:effects.length>22?.73:1;
const captions=[];
for(const f of effects){
f.age+=elapsed;
if(f.age<0||f.age>=f.dur||f.type==='tide'||f.type==='frost'||f.type==='wave'||f.type==='nova')continue;
if(f.type==='num'){captions.push(f);continue}
const p=f.age/f.dur,q=1-p,{x,y,color}=f;
c.save();c.globalAlpha=unit(q*2);
if(f.type==='blast'&&f.side)c.globalAlpha*=fxDensity<.8 ? .49 : .71;
if(f.type==='beam'&&!f.main&&!f.crit)c.globalAlpha*=.57;
if(f.type==='beam')beamFx(f,p,q);
else if(f.type==='trace7')trace7(f,p,q);
else if(f.type==='arc')arcFx(f,p,q);
else if(f.type==='loot'){
const u=x+(-vw/scale*.39-x)*p*p,v=y+(vh/scale/2-y)*p*p-36*Math.sin(p*Math.PI);
radiance(u,v,11,color,.75);fxStar(u,v,6,color,p*2.6);dot(u,v,1.7,'#fffedb')
}else{
c.translate(x,y);
switch(f.type){
case 'blast':blastFx(f,p,q);break;
case 'burst':{
afterWaves(f,p,q);
const s=f.boss?1.8:1;
wakeBurst(f,p,q);
c.scale(s,s);radiance(0,0,21*q,color,.74);
if(!reduceFX)sparks(f,p,f.boss?14:5,27,color,10);
break
}
case 'boltPet':tideBeam(f,p,q,color);break;
case 'summon':{
 const r=reduceFX?1:Math.sin(p*Math.PI);c.globalAlpha*=.8*r;
 ring(0,0,60+p*105,color,3*q);guardianArt(f.who,f.tier,0,-102,1.25*r,clock);break
}
case 'slice':c.rotate(f.angle);ring(-10,0,22,color,6*q,-1.1+p,1.1+p);ring(-10,0,23,'#fffce3',2*q,-1.1+p,1.1+p);sparks(f,p,6,22,color,3);break;
}
}
c.restore()
}
effects=effects.filter(f=>f.age<f.dur);
for(const e of run.enemies)if(e.hp>0&&e.kind<5){const {x,y}=e;if(e.hp<e.max&&e.kind!==5){rect(x-11,y-20,22,3,'#0e182e');rect(x-11,y-20,22*e.hp/e.max,3,'#ff9f7c')}
}
const labels=[];
c.save();c.textAlign='center';c.lineJoin='round';c.textBaseline='middle';
for(let i=captions.length-1;i>=0&&labels.length<(fxDensity>.7?8:5);i--){
const f=captions[i],p=f.age/f.dur,q=1-p;
let x=clamp(f.x,-vw/scale/2+18,vw/scale/2-18),y=Math.max(-vh/scale/2+10,f.y-5-20*easeOut(p));
if(f.target&&Math.hypot(x,y+17)<45)continue;
const w=f.label.length*(f.big?6:4)+3;
x=clamp(x,w-vw/scale/2,vw/scale/2-w);
const overlap=()=>labels.some(b=>Math.abs(x-b.x)<w+b.w&&Math.abs(y-b.y)<20);
if(overlap()){y-=21;if(y<13-vh/scale/2||overlap())continue}
labels.push({x,y,w});c.globalAlpha=unit(q*2.9);
const size=(f.big?18:13)+Math.sin(Math.min(1,p*4)*Math.PI)*(f.big?5:2);
c.font='900 '+Math.round(size)+'px Arial';c.lineWidth=f.big?4:3;c.strokeStyle='#091732';c.strokeText(f.label,x,y);
c.fillStyle=f.color;c.fillText(f.label,x,y)
}
c.restore()
}
function fanCoral(x,y,z,lit=false){
local(x,y,z);c.lineJoin='round';c.lineCap='round';
const stem='M0 4Q-4 -6 0 -17L-2 -27M-1 -13L-10 -17 -12 -25M-10 -17L-17 -16 -21 -21M-2 -4L-15 -7 -20 -11M0 -9L12 -14 16 -24M11 -14L19 -15 22 -20M1 -18L8 -22 8 -29';
path(stem,null,lit?'#551636':'#401b3d',6.8);
path(stem,null,lit?'#fe4e66':'#a94866',4.7);
path(stem,null,lit?'#ffa16a':'#df766f',1.65);
for(const [u,v] of [[-2,-27],[-12,-25],[-21,-21],[-20,-11],[16,-24],[22,-20],[8,-29]]){
dot(u,v,2.3,lit?'#ffcb86':'#ff9e84');
if(lit)dot(u-.5,v-.5,1.3,'#ffffdd')
}
c.restore()
}
function iceCrystal(x,y,z,tilt){
local(x,y,z,tilt);
path('M-9 3L-11 -13 -4 -29 6 -20 10 -5 6 3Z','#3360b4','#91d8ee',1.35);
path('M-11 -13L-4 -29 0 -10 -6 0Z','#70e4ff');
path('M-4 -29L6 -20 0 -10Z','#e2ffff');
path('M0 -10L6 -20 10 -5 6 3Z','#4099d9');
path('M-11 -13L-4 -29 6 -20M-4 -29L0 -10 -4 0',null,'#caffff',1.4);c.restore()
}
function drawReefField(v,e,t){
c.save();
const r=98,p=reduceFX?0:Math.sin(t*3);
dot(e.x,e.y,r,'#ff678c18');ring(e.x,e.y,r,'#ff9a8c72',1.5);
c.setLineDash([4,6]);c.lineDashOffset=reduceFX?0:-t*12;
ring(e.x,e.y,r-4,'#ffc39878',1.4);c.setLineDash([]);
for(const m of v.enemies){
if(!v.protectedBy(m,e))continue;
line(e.x,e.y,m.x,m.y,'#ff60766b',4);
line(e.x,e.y,m.x,m.y,'#ffc48cb0',1.1);
const u=reduceFX?.5:(t*1.3+m.id*.37)%1;
dot(e.x+(m.x-e.x)*u,e.y+(m.y-e.y)*u,2.3,'#fff4b3');
const rad=m.kind===5?32:17;
dot(m.x,m.y,rad,'#ff755b38');ring(m.x,m.y,rad,'#ff9a86',2);
ring(m.x,m.y,rad+1.5,'#ffebaf',2,3.85+p*.1,4.9+p*.1)
}
c.restore()
}
function drawReef(v,e,t){
local(e.x,e.y);const aimed=e.id===v.focus,h=reduceFX?0:Math.sin(t*3)*2;
dot(0,9,27,'#290e356c',9);
ring(0,1,27,aimed?'#ffe085':'#ff6981',aimed?2.5:1.3);
if(aimed)for(let i=0;i<4;i++){
const a=TAU*i/4+(reduceFX?0:t*.7);ring(0,1,31,'#fff1ac',2.5,a,a+.84)
}
path('M-23 8L-12 -3 11 -5 22 7 14 16 -13 16Z','#8b345d','#321535',2);
path('M-21 7L-11 2 11 -2 19 7 7 11 -9 11Z','#fe825d');
fanCoral(0,6,1.01,true);
local(0,-6+h);
radiance(0,0,33,'#ff432b',.9);
path('M0 -17 L11 -2 0 15 -11 -2Z',e.flash>0?'#ffffff':'#ff3957','#fff2af',1.7);
path('M0 -17L-1 -4 -11 -2Z','#fff4ba');path('M0 -17L11 -2 -1 -4Z','#ffa666');
path('M-1 -4L0 15 11 -2Z','#b71e55');fxStar(-2,-4,6,'#fffde2',.4);c.restore();
rect(-20,20,40,5,'#401029');rect(-19,21,38*unit(e.hp/e.max),3,'#ff9780');
c.restore()
}
function drawIce(o,t){
const hot=o.left<2.5,col=hot?'#ff9870':'#8eeaff',r=.68+.32*o.hp/o.max;
local(0,0,1,o.a);
c.setLineDash([6,5]);c.lineDashOffset=reduceFX?0:t*17;
line(24,0,o.d,0,col+'af',2);c.setLineDash([]);
for(let x=50;x<o.d-26;x+=28)path('M'+(x+5)+' -4L'+x+' 0 '+(x+5)+' 4',null,col,2);
c.restore();
local(o.x,o.y);
radiance(0,0,37,hot?'#fc684d':'#45cdff',.8);
ring(0,0,25,'#14304e',3.6);ring(0,0,25,col,3.1,-Math.PI/2,TAU*o.left/o.life-Math.PI/2);
local(0,4,r,reduceFX?0:Math.sin(t*2.5)*.10);
path('M-19 1L-9 -10 4 -14 19 -4 17 9 4 15 -11 12Z','#257fcd','#b7faff',1.8);
path('M-19 1L-9 -10 4 -14 19 -4 5 6 -10 7Z','#b9faff');
iceCrystal(6,-1,.59,.57);iceCrystal(-8,2,.48,-.53);iceCrystal(0,-1,.76,-.08);
if(o.hp<100)path('M4 -17L-4 -6 4 -4 -4 3 2 8 -1 13',null,'#163878',2);
c.restore();
dot(0,18,16,'#061834e6',9);c.font='bold 13px Arial';c.fillStyle=hot?'#ffb899':'#f5ffff';c.textAlign='center';c.fillText(Math.ceil(o.left)+'s',0,22);
c.restore()
}
function drawEquipment(v,t){
if(v.device<0)return;
const col=deviceInfo[v.device][2],ready=v.t>=v.orbitReady;
const a=reduceFX?-.35:t*.89;
if(v.device===2){
ring(0,0,48,'#b293ff4d',1.2);
if(!ready)ring(0,0,47,col,2,-Math.PI/2,-Math.PI/2+TAU*(1-(v.orbitReady-v.t)/deviceValue(2,v.tune)));
local(48*Math.cos(a),48*Math.sin(a));if(!ready)c.globalAlpha=.35;
radiance(0,0,19,col,.85);path('M0 -10L9 -6 7 4 0 11 -7 4 -9 -6Z','#5934ae','#dbc7ff',1.6);fxStar(0,0,8,'#ffeeff');c.restore()
}else if(v.device===0){
for(let k=0;k<5;k++){const th=k*.47-.94;facet(Math.sin(th)*33,Math.cos(th)*12+17,3.7,2.15,th,k<v.volley%5?col:'#745773')}
}else{
for(let k=0;k<2;k++){
const u=unit((v.charge-100*k)/100),x=k?37:-37;
dot(x,0,6,'#102638');if(u>0)dot(x,0,4.6*u,'#63fff7');ring(x,0,6,col,1.4)
}
}
}
function paint(dt){
let battle=!!run,t=clock,idx=battle?run.stage:meta.stage;
pal=idx===4?stormSky:palettes[idx];scale=battle?Math.min(vw/410,vh/406):harborScale;
let key=[battle,idx,vw,vh].join('-');
if(paintKey!==key){
c=back.getContext('2d');c.setTransform(pixel*scale,0,0,pixel*scale,back.width/2,back.height*(battle?.5:harborY/vh));
if(battle)ocean();else landscape();paintKey=key
}
c=ctx;c.setTransform(1,0,0,1,0,0);c.drawImage(back,0,0);c.setTransform(scale*pixel,0,0,scale*pixel,canvas.width/2,canvas.height*(battle?.5:harborY/vh));
c.lineCap='round';
if(!battle){
livingSea(idx,t,true);
if(meta.guide6>=0){const large=towerParts(meta.save).tier>=4;guardianArt(meta.guide6,meta.ages6[meta.guide6],large?99:79,large?34:19+(reduceFX?0:Math.sin(2*t)*4),large?1.02:1.20,t)}
const moored=towerParts(meta.save),hpnt=lightOrigin(moored.tier,1.94,14);
const [lx,ly]=visualImages.a&&visualImages['port'+idx]?[-17+hpnt[0],hpnt[1]]:[-17,-126];
local(lx,ly,1,Math.sin(t*.7)*.15);
for(let i of [-1,1]){
let g=stops(c.createLinearGradient(0,0,i*230,0),['#fff5a985','#fffac209']);
path('M0 0L'+(i*245)+' -28V28Z',g)
}
c.restore();glow(lx,ly,31+moored.tier*3+4*Math.sin(t*3),'#ffda778c');star(lx,ly,8+moored.tier*.9,'#fffdd8',t*.22);
if(!reduceFX)for(let j=0;j<5;j++){
const u=(t*.38+j*.2)%1;
local(-17,39+u*18);c.scale(1,.105);c.globalAlpha=.44*Math.sin(u*Math.PI);
ring(0,0,97+u*25,pal[5],1.8,.08+j*.43,.36+j*.43);c.restore()
}
for(let i=0;i<36;i++){
let x=87+Math.sin(441*i+t*.4)*(12+i),y=2+(i*7%115);
line(x,y,x+Math.sin(i+t)*10,y,'#fffcd799',1.5)
}
for(let i=0;i<30;i++)star(191*Math.sin(357*i),-16-i*11,Math.max(0,Math.sin(t*2+i)*3),'#ffffd3');
return
}
let v=run;shake=Math.max(0,shake-dt);blink=Math.max(0,blink-dt);
if(shake&&meta.shake&&!reduceFX)c.translate((Math.random()-.5)*shake*26,(Math.random()-.5)*shake*26);
livingSea(idx,t,false);fieldMagic(dt);
zoneScenes(v,t);
for(let i=0;i<53;i++){
let x=Math.sin(i*56)*227+Math.cos(t+i)*4,y=Math.cos(i*342)*270;
line(x,y,x+3+Math.sin(t+i)*3,y,'#a7ffff62',1.35)
}
for(let i=0;i<4;i++)ring(0,0,86+Math.sin(t)*3,pal[5]+'29',1,t*.21+i*1.57,t*.21+i*1.57+.9);
const reef=v.reef;if(reef)drawReefField(v,reef,t);
lensCharge(v,t,drawWatch(v,t));
c.setLineDash([3,6]);ring(0,0,v.range,'#adfaff55');c.setLineDash([]);
if(v.shield>0){ring(0,0,49,'#6effdd',2.2,-Math.PI/2,TAU*v.shield/Math.max(1,valueAt(v,14,v.lv[14]))-Math.PI/2);dot(0,0,48,'#6effdd12')}
if(v.blades)bladeTrail(v);
drawEquipment(v,t);
if(v.guide){
 const g=v.guide,p=petPoint(v);const u=1-unit((v.t-g.last)*3);
 if(coastStars(meta)===30){ring(p.x,p.y,21,'#ffd86a',1.3);star(p.x,p.y-21,5,'#fff69d',t)}
 if(v.t-g.linkTime<.76&&!v.sealed){const d=unit((v.t-g.linkTime)/.76);radiance(p.x,p.y,25,guides[g.id][6],.5*(1-d));if(!reduceFX)ring(p.x,p.y,16+10*d,guides[g.id][6],1.7*(1-d))}
 guardianArt(g.id,g.age,p.x,p.y,.66+.09*u,t)
}
const firstBoss=v.enemies.find(e=>e.kind===5&&e.hp>0);
const drawOrder=firstBoss&&firstBoss!==v.enemies[v.enemies.length-1]?v.enemies.filter(e=>e!==firstBoss).concat(firstBoss):v.enemies;
for(let e of drawOrder){
if(e.hp<=0||e.kind===6)continue;
let z=[1,.95,1.05,1,1.05,1.55][e.kind],x=e.x,y=e.y;
if(v.mass)z*=.85;
if(e.giant){z*=1.44;ring(x,y,29,'#ffcb54',2)}
if(e.escort)ring(x,y,18,'#a3ccff',1.5);
if(e.arm){ring(x,y,20,'#fd8bea',1.5);star(x,y-22,5,'#ff9bea')}
if(e.solar>0)ring(x,y,17*z,'#ff9e4a',1.5);
if(e.kind===5&&v.campaign){
 if(e.windup>0){ring(x,y,41,'#73172aaf',6);ring(x,y,41,'#ff7357',4,-Math.PI/2,TAU*(1-e.windup/(v.wave===25?1.75:2.5))-Math.PI/2)}
 else if(e.exposed>0)ring(x,y,37,'#ffdc86',2.5);
 else if(e.frenzy)ring(x,y,36,'#ff9481',2)
}
const hit=fxHits.get(e),since=hit?t-hit.t:1;
if(hit&&since<.15&&!reduceFX&&e.kind!==5){
const kick=(hit.strong?4:2.5)*Math.sin(Math.PI*since/.15);
x+=kick*hit.dx;y+=kick*hit.dy
}
enemyAura(e,x,y,z,t);
if(e.id===v.focus){ring(x,y,20*z,'#ffd765',1.8);star(x,y-27*z,6,'#ffdd65')}
c.save();
if(e.copy||e.shade)c.globalAlpha=.62;
if(e.ship)sailShip(x,y,z,t,e.ship);
else monster(e.kind,x,y,z,t+e.id,since<.108?1:0,x>0?-1:1,e);
c.restore();
if(v.stage>=5)regionMarks(v,e,x,y,t);
frostCap(e,x,y,z);
if(e.stun>0)for(let j=0;j<3;j++)fxStar(x+Math.sin(t*4+j*2.09)*12,y-24+Math.cos(t*4+j*2.09)*3,4,'#ffdd82');
}
if(reef)drawReef(v,reef,t);
for(const o of v.floes)if(o.hp>0)drawIce(o,t);
if(v.supply){
let {x,y}=v.supply;
local(x,y+Math.sin(t*4)*2);
glow(0,0,34,'#ffb328c7');ring(0,0,20+Math.sin(5*t)*2,'#ffed9cbc',1.7);
path('M-13 9L-13 -4Q-13 -11 -7 -11H7Q13 -11 13 -4V9Z','#aa5025','#ffe496',2);
rect(-13,-4,26,4,'#ffd267');rect(-10,-10,3,19,'#ffc049');rect(7,-10,3,19,'#ffc049');rect(-4,-5,8,8,'#ffe597');dot(0,-1,1.7,'#703715');
star(12,-12,7,'#fff7bf',t*.35);c.restore()
}
const calling=v.enemies.find(e=>e.roar>0&&e.hp>0);
if(calling){
c.save();c.beginPath();c.rect(-vw/scale,-vh/scale,2*vw/scale,2*vh/scale);
c.moveTo(calling.x+33,calling.y);c.arc(calling.x,calling.y,33,0,TAU);c.clip('evenodd')
}
drawFx(dt);
if(calling){c.restore();interruptMark(calling)}
if(!calling&&!v.enemies.some(e=>e.kind===5&&e.hp>0))artStep(v,t);
for(let b of v.bullets){
local(b.x,b.y,1,b.a);radiance(0,0,15,'#ff3789',.84);
facet(5,0,11,3,0,'#ff67abc9');dot(0,0,5.3,'#8a1a58');dot(0,0,4.3,'#ff458c');dot(-.75,0,2.45,'#fff7bc');c.restore()
}
if(blink>0){c.globalAlpha=blink;rect(-350,-460,700,920,'#ff43597a');c.globalAlpha=1}
}
;
'use strict';
const {shops,units}=window.Workshop;
let refitting=false,bulk=1,press=null,suppressUntil=0;
let folded=false;
function setFold(value){
folded=!!value;
el('workbench').hidden=folded;
el('fold').setAttribute('aria-label',folded?'강화창 펼치기':'강화창 접기');
el('fold').setAttribute('aria-expanded',String(!folded));
el('fold').closest('footer').classList.toggle('folded',folded);
layout()
}
function drawMenu(v){
const paused=refitting,live=v.phase==='live';
el('pause').setAttribute('aria-expanded',String(paused));
el('pause').setAttribute('aria-label',!paused?'일시정지 및 정비 메뉴':live?'전투 재개':'진화 선택으로 돌아가기');
setHTML('pause',!paused?icon('pause')+'정비':icon('play')+(live?'재개':'진화'));
el('fieldMenu').hidden=!paused;
if(!paused)return;
if(v.practice){
 setHTML('fieldMenu','<h2>훈련 정비 · '+v.wave+'파도</h2><div class="menuGrid">'+btn('stats','전투 정보')+btn('trialLeave','훈련 종료')+'</div><p>아래에서 강화한 후 재개를 누르세요. 보상은 지급되지 않습니다.</p>');return
}
const gift=v.canDrop?videoBtn('supply','별빛 +40','supply'):'';
const menu=btn('stats',icon('chart')+'전투 정보')+btn('settings',icon('gear')+'설정')+btn('guide',icon('help')+'게임 방법')+gift+btn('dock',icon('ship')+'저장 후 항구',gift?'':'return')+btn('quit',icon('x')+'항해 종료');
const auto=utility(meta,5)?btn('plan',icon('reload')+'자동 강화 <em>'+plans[autoPlan(meta)]+'</em>'+icon('right'),'plan'):'';
const hint=customMode(meta)?'설정 '+(1+(meta.activeStrat||0))+' · 별빛 '+blueprint(meta)[1]+'개 보존 · 항구 연구실에서 편집':autoPlan(meta)?'1.5초마다 별빛으로 1단계씩 강화하고 20개를 남깁니다.':'전투가 멈췄습니다. 아래에서 강화할 수 있습니다.';
setHTML('fieldMenu','<h2>정비 중<small>'+speedText(playRate(v))+'배속</small></h2><div class="menuGrid">'+menu+'</div>'+auto+'<p>'+hint+'</p>')
}
function drawSurge(v){
const dial=el('surge'),charge=clamp(v.charge,0,v.battery);
const stock=Math.floor(charge/100),ready=stock>0,reserve=stock===1&&v.battery===200;
const filled=reserve?charge-100:Math.min(charge,100);
dial.style.setProperty('--fill',(filled/100).toFixed(5)+'turn');
dial.className=(ready?'ready':'')+(reserve?' reserve':'');
dial.disabled=refitting||v.phase!=='live';
const title=ready?(v.threats?'쇄빙':'해일'):Math.floor(charge)+'%';
setHTML('surgeFace',(artEm('b4')||icon('wave'))+'<b>'+title+'</b>');
el('surgeStock').hidden=!(ready&&v.battery===200);
setHTML('surgeStock','×'+stock);
const label='달빛 해일 · '+(ready?stock+'회 사용 가능'+(v.threats?' · 유빙 파괴':''):Math.floor(charge)+'% 충전');
dial.setAttribute('aria-label',label);dial.title=label
}
function updateHealth(v){
const hp=clamp(v.hp/v.maxHp,0,1);
const bar=el('hull');
bar.parentElement.className='health'+(hp<=.3?' danger':hp<=.6?' warning':'');
bar.setAttribute('aria-valuemax',v.maxHp);bar.setAttribute('aria-valuenow',v.hp);
el('hp').style.width=hp*100+'%';
setHTML('hpText',icon('heart')+'<b>'+v.hp+'</b><small>/ '+v.maxHp+'</small>');
setHTML('defense',(v.shield?'<b>◆ 보호막 '+v.shield+'</b>':'')+(v.t<v.guardUntil?'<b>무적 '+Math.ceil(v.guardUntil-v.t)+'초</b>':''))
}
function refit(){
if(!run||!['live','evolve'].includes(run.phase))return;
refitting=!refitting;hide();
el('app').classList.toggle('refitting',refitting);el('banner').hidden=true;
if(refitting){setFold(false);save();}
else if(run.phase==='evolve')evolvePanel();
hud();layout()
}
function nextQuantity(){bulk=bulk===1?5:bulk===5?Infinity:1;hud()}
function skillSteps(i){
 if(!traits[i])return [];
 return steps.map((n,j)=>[n,traits[i][2][j]]).concat(talents[i]||[])
}
function skillRead(i,n){
 if(!n)return '미습득';
 const pct=x=>Math.round(x*1000)/10+'%';
 switch(i){
  case 7:return '추가 광선 '+valueAt(run,7,n)+'발 · 발당 '+pct(splitFactor(n));
  case 8:return '전이 '+valueAt(run,8,n)+'명 · '+pct(arcFactor(n)+(run.combo(2)?.15:0));
  case 9:return '반경 '+explosionRadius(n)+' · 피해 '+valueAt(run,9,n)+'%';
  case 10:return '고리 '+Math.round(100*Math.max(3,7.4-.24*n))/100+'초 · 둔화 '+valueAt(run,10,n)+'%';
  case 11:return '초당 '+valueAt(run,11,n)+'% · 최대 '+(n>=8?3:n>=3?2:1)+'겹';
  case 12:return '칼날 '+valueAt(run,12,n)+'개 · 접촉 '+pct(.39+.042*n)
 }
 return ''
}
function cardValue(i,q,n,limit){
 let x=q.now,y=q.after,suffix=units[i];
 if(!limit&&x===y&&[7,8,12].includes(i)){
  const pct=r=>Math.round(1000*(i===7?splitFactor(r):i===8?arcFactor(r)+(run.combo(2)?.15:0):(.39+.042*r)))/10;
  x=pct(n);y=pct(n+q.count);suffix='%'
 }
 const arrow=' <i>→</i> ';
 if(!limit&&i===1)suffix='';
 return x+(limit?'':arrow+'<strong>'+y+'</strong>')+suffix
}
function skillInfo(i,n,q){
 if(!talents[i])return '';
 const after=q.count?n+q.count:n;
 return '<div class="read7"><small>현재　'+skillRead(i,n)+'</small>'+(after===n?'':'<small>강화 후　'+skillRead(i,after)+'</small>')+'</div>'
}
function rankMarks(i,n,q){
 if(!traits[i])return '';
 const next=q.can?n+q.count:n,rows=skillSteps(i);
 return '<span class="ranks'+(n>=rows.at(-1)[0]?' maxed':'')+'" aria-hidden="true">'+rows.map(([s])=>'<i class="'+(n>=s?'lit':next>=s?'next':'')+'"></i>').join('')+'</span>'
}
function traitDetail(i,n,q){
 if(!traits[i])return '';
 const marks=skillSteps(i),coming=marks.find(([x])=>x>n);
 return '<div class="trait trait7"><strong>'+traits[i][1]+'　·　'+(coming?'다음 변화 '+coming[0]+'단계':'모든 특성 발동')+'</strong>'+marks.map(([step,detail])=>{
 const active=n>=step?'달성':q.can&&step<=n+q.count?'강화 시':'';
 return '<div class="'+(n>=step?'on':step===coming?.[0]?'due':'')+'"><b>'+step+'단계</b><span>'+detail+'</span>'+(active?'<span class="now">'+active+'</span>':'')+'</div>'
 }).join('')+'</div>'
}
function traitList(v){
 const active=Object.keys(traits).map(Number).filter(i=>v.lv[i]);
 if(!active.length)return '<p>강화 버튼을 길게 누르면 단계별 효과를 확인할 수 있습니다.</p>';
 return '<div class="stack trait-list">'+active.map(i=>{
 const n=v.lv[i],all=skillSteps(i),next=all.find(([x])=>x>n);
 return '<div class="block"><div><strong>'+upgrades[i][0]+' · '+n+'단계</strong><small>'+(talents[i]?skillRead(i,n)+' · ':'')+all.filter(([x])=>x<=n).at(-1)[1]+'</small>'+(next?'<small>다음 '+next[0]+'단계 · '+next[1]+'</small>':'')+'</div></div>'
 }).join('')+'</div>'
}

function workshopPanel(v){
el('upgrades').classList.toggle('skills7',v.tab===1);let group=shops[v.tab],live=combos.filter((a,i)=>v.combo(i)).length;
setHTML('starBank',icon('sun')+v.gold+(!v.practice&&autoPlan(meta)?'<i>자동</i>':''));setHTML('pearlBank',icon('pearl')+'+'+v.earned);
const qty=bulk===Infinity?'최대':bulk+'개';
setHTML('bulk',icon('reload')+qty);el('bulk').setAttribute('aria-label','강화 구매 수량 '+qty+' · 변경');
drawMenu(v);
setHTML('tabs',shops.map(([name,k,color,ids],i)=>btn('tab-'+i,'<em style="color:'+color+'">'+icon(k)+'</em>'+name+(v.tab!==i&&ids.some(j=>v.cost(j)<=v.gold)?'<i></i>':''),(v.tab===i?'chosen':'')+(ids.some(j=>isTarget(v,j))?' goalTab':''))).join(''));
el('upgrades').style.setProperty('--tone',group[2]);
setHTML('upgrades',group[3].map(i=>{
let [name,k,,,max]=upgrades[i],q=quote(v,i,bulk),limit=v.lv[i]>=max;
let level=v.lv[i],extra=q.count>1?' +'+q.count:'';
let linked=combos.some((r,j)=>v.combo(j)&&(r[1]===i||r[3]===i));
return btn('up'+i,`${rankMarks(i,level,q)}<span class="uname"><em>${icon(k)}</em>${name}<small>${level}</small></span>
<span class="diff">${cardValue(i,q,level,limit)}</span>
<b>${limit?'MAX':icon('sun')+q.cost}${extra?'<small>'+extra+'</small>':''}</b>${linked?'<i class="linkmark">✦</i>':''}`,'up'+(isTarget(v,i)?' goalUp':'')+(q.can?' can':'')+(limit?' max':''),name+' '+level+'단계'+(traits[i]?' · '+traits[i][1]+' '+skillSteps(i).filter(([n])=>n<=level).length+'/'+skillSteps(i).length:'')+(limit?' · 최대':' · 별빛 '+q.cost+'개'))
}).join(''));
setHTML('links',icon('split')+'조합 <strong>'+live+'/'+combos.length+'</strong>');comboHints(v);
}
function linkRow(j){
 const [name,a,x,b,y,desc,k]=combos[j],active=run.combo(j),deep=run.deep(j),p=+active,goal=run.goal===j;
 const need=needCounts(run,a,x+p,b,y+p),[title,effect]=mastery[j];
 return '<div class="block linkPath '+(active?'active-link':'')+'">'+sym(k,active?'#ffda7f':'#a9cbe5')+'<div class="space"><strong>'+name+'</strong>'+(active?' <em>발동 중</em>':'')+'<small>'+desc+'</small><strong class="skillTitle">'+(deep?'✦ ':'◇ ')+title+'</strong><small>'+effect+'</small>'+
 '<div class="comboTrack"><i style="width:'+100*(1-need/(x+y+2*p))+'%"></i></div><div class="row needs">'+[[a,x+p],[b,y+p]].map(([i,n])=>btn('jump-'+i,upgrades[i][0]+' '+run.lv[i]+'/'+n,run.lv[i]>=n?'met':'')).join('')+'</div>'+
 (deep?'<small>심화 완료 · '+run.master[j]+'회 발동</small>':btn('goal-'+j,(goal?'목표 해제':(active?'심화':'조합')+' 목표로 지정')+' · '+need+'단계 남음','pinSkill'+(goal?' lit':'')))+'</div></div>'
}
function linksPanel(){
 sheet('links','강화 조합','<p>두 조건을 채우면 발동하고, 각각 한 단계씩 더 올리면 심화됩니다. 목표를 정하면 필요한 강화에 금색 테두리가 표시됩니다.</p>'+(run.form?'<p class="forecast">'+forms[run.form][0]+' · '+schoolBonus[run.form]+'</p>':'')+'<div class="stack">'+combos.map((r,j)=>linkRow(j)).join('')+'</div>')
}
function inspectUpgrade(i){
let [name,k,,,max,txt]=upgrades[i],q=quote(run,i,bulk),n=run.lv[i];
if(i===20)txt+=' 현재 한도는 파도당 '+n*(6+run.econ[2])*(run.combo(5)?2:1)+'개입니다.';
if(i===19&&run.campaign&&run.wave<30)txt+=' 지금 한 단계 올리면 30파도 전까지 최대 '+(30-run.wave)*4+'개를 추가로 받습니다.';
if(i===0)txt+=' 현재 한 단계당 +'+Math.round((.7+.015*run.tech[0])*1000)/1000+'입니다.';
if((run.stage===1||run.stage===3)&&i===8)txt+=' 산호탑에는 전류 피해가 2배입니다. 산호탑을 직접 조준해도 전류가 흐릅니다.';
if(run.stage===2||run.stage===3){
if(i===11)txt+=' 불타는 적이 쓰러지면 모든 유빙에 피해를 줍니다. 1단계에서 24%, 이후 단계마다 4%p씩 늘어납니다.';
if(i===12)txt+=' 유빙에 닿을 때마다 절반씩 깎습니다. 파도 칼날 발동 중에는 한 번에 깹니다.';
if(i===22)txt+=' 해일 한 번으로 화면의 모든 유빙을 깰 수 있습니다.'
}
sheet('inspect',name+'　'+n+'/'+(max===Infinity?'∞':max),'<p>'+txt+'</p><small>이번 항해에만 적용됩니다.</small><div class="block">'+sym(k)+'<strong>'+q.now+units[i]+(q.count?' → '+q.after+units[i]:'')+'</strong></div>'+
(q.count?btn('buy-'+i,q.can?icon('sun')+q.cost+'　'+q.count+'단계 강화':'별빛 '+(q.cost-run.gold)+' 부족',q.can?'main':'main lock'):'<p>최대 단계입니다.</p>')+skillInfo(i,n,q)+traitDetail(i,n,q)+
'<div class="stack">'+combos.map((r,j)=>r[1]===i||r[3]===i?linkRow(j):'').join('')+'</div>')
}
function buyUpgrade(i){
let v=run,q=quote(v,i,bulk);
if(!q.count)return toast('최대 단계입니다');
if(!q.can)return toast('별빛 '+(q.cost-v.gold)+'개가 더 필요합니다');
if(!el('banner').hidden&&el('banner').textContent.includes('공격력'))el('banner').hidden=true;
const wasLv=v.lv[i];
if(v.upgrade(i,bulk)){
const crossed=skillSteps(i).filter(([n])=>n>wasLv&&n<=v.lv[i]);
if(crossed.length)toast(upgrades[i][0]+' · '+crossed.at(-1)[1]);
hud();save();if(refitting)paint(0)
}
}
function switchTab(i){if(folded)setFold(false);run.tab=i;hud();save()}
el('upgrades').addEventListener('pointerdown',ev=>{
let target=ev.target.closest('.up');if(!target||modal)return;
clearTimeout(press);
let i=Number(target.dataset.a.slice(2));
press=setTimeout(()=>{if(!run||modal||(!refitting&&run.phase!=='live'))return;suppressUntil=performance.now()+420;inspectUpgrade(i)},420)
});
for(let k of ['pointercancel','pointerup','pointermove'])document.addEventListener(k,e=>{if(k!=='pointermove'||Math.abs(e.movementX)+Math.abs(e.movementY)>6)clearTimeout(press)});
el('upgrades').addEventListener('contextmenu',e=>e.preventDefault());
function combatReport(v){
return `<div class="endNumbers"><span>누적 피해 <em>${Math.round(v.stats.dealt).toLocaleString()}</em></span><span>피해 방어 <em>${v.stats.blocked}</em></span><span>강화 지출 <em>${v.invested}</em></span><span>추가 수입 <em>${v.stats.income}</em></span></div><div class="dist">${shops.map(([name,k,col],i)=>'<div><small>'+name+'</small><strong style="color:'+col+'">'+v.ledger[i]+'</strong></div>').join('')}</div>
<p>${combos.filter((r,i)=>v.combo(i)).map(r=>'✦ '+r[0]).join('　')||'활성화된 조합 없음'}</p>${seaReport(v)}`
}
'use strict';
const products={
skipads:['광고 제거권','광고 없이 보상 받기 · 횟수 제한 유지','₩7,900','#ffdf88','play'],
starter:['스타트 팩','출항 시 별빛 +30 · 해일 100% 충전','₩1,900','#ffcc73','sun'],
navigator:['항해사의 나침반','보물 상자 즉시 수거 · 상자마다 별빛 +5','₩3,900','#a1caff','star'],
captain:['별바다 등대','등대지기 후원팩 포함 · 항해 보상 진주 +25%',300,'#70ffd0','moon'],
pearl60:['진주 주머니','진주 60개',60,'#95f2ef','pearl',60],
pearl200:['진주 상자','진주 200개',200,'#90caff','pearl',200],
pearl500:['심해의 보물','진주 500개',500,'#dfb2ff','pearl',500],
sunset:['노을 수호탑','황금 지붕과 노을빛 광선',100,'#ffac54','fire'],
aurora:['오로라 첨탑','극광의 왕관과 보랏빛 광선',180,'#dc9aff','star']
};
const skins=['sunset','aurora','captain'];
const sections={support:['항해 지원',['skipads','starter','navigator']],gems:['다이아 구매',[]],pearl:['진주',['pearl60','pearl200','pearl500']],skin:['외형',skins]};
const isPlay=!!window.MoonBilling;
let owned=[],prices={},pending=[],activeOffer='',syncNote='',shelf='support',inFlight='',shopScroll=0;
const formatPearl=n=>Number(n).toLocaleString('ko-KR');
const gemCost=k=>Number.isSafeInteger(products[k]?.[2])?products[k][2]:0;
const savedSkins=m=>skins.filter(k=>Array.isArray(m.gemSkins)&&m.gemSkins.includes(k));
function withSkins(items){
 return [...new Set([...items.filter(k=>Object.hasOwn(products,k)&&!products[k][5]),...savedSkins(meta)])]
}
function activeSkin(){return skins.includes(meta.skin)&&owned.includes(meta.skin)?meta.skin:''}
function shopColor(){return products[activeSkin()]?.[3]||''}
function benefitText(v){
const list=[v.benefits.starter&&products.starter[0],v.benefits.navigator&&'항해사의 나침반',owned.includes('captain')&&'진주 +25%',hasPass()&&'광고 제거'].filter(Boolean);
return list.length?'<p class="forecast">'+list.join(' · ')+'</p>':''
}
function researchGap(){
let total=0;
for(const group of studyTabs)for(const i of group)for(let j=rankOf(meta,i)+Number(jobs(meta).some(a=>a[0]===i));j<maxOf(i);j++)total+=researchPrice(meta,i,j);
deviceInfo.forEach((_,k)=>{if(deviceOpen(meta,k))for(let j=deviceRank(meta,k);j<deviceLimit(meta);j++)total+=devicePrice(j)});
return Math.max(0,total-meta.pearl)
}
function wallet(){
if(el('diamond'))el('diamond').textContent=formatPearl(gem(meta));
for(let a of document.querySelectorAll('#wallet,.shop-balance'))a.textContent=formatPearl(meta.pearl)
}
function persistGrant(id,amount,demo=false){
if(!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(meta.pearl+amount))return false;
let before=meta.pearl;
if(!demo){
if(!/^[a-f0-9]{64}$/.test(id))return false;
if(meta.receipts.includes(id))return true;
meta.receipts.push(id);meta.paidPearl=(meta.paidPearl||0)+amount
}else meta.demoPearl+=amount;
meta.pearl+=amount;save();
if(!saved){
meta.pearl=before;if(demo)meta.demoPearl-=amount;else{meta.receipts.pop();meta.paidPearl-=amount}
return false
}
wallet();return true
}
function initShop(){
prepHarbor(meta);
pastMilestones(meta);
meta.receipts=Array.isArray(meta.receipts)?meta.receipts:[];
meta.demoPearl=Number.isSafeInteger(meta.demoPearl)?Math.min(meta.pearl,meta.demoPearl):0;
owned=withSkins(isPlay?[]:meta.demoOwned||[]);
if(!isPlay)return;
if(meta.demoPearl||meta.demoOwned?.length){
meta.pearl-=meta.demoPearl;meta.demoPearl=0;meta.demoOwned=[];save()
}
window.storeUpdate=payload=>{
let granted='',qty=0;
const old=owned;
owned=withSkins(payload.owned);prices=payload.prices;pending=payload.pending;
syncNote=payload.note||'';paintKey='';
for(let item of payload.deliveries||[]){
const n=products[item.id]?.[5],isNew=!meta.receipts.includes(item.receipt);
if(!n||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>99)continue;
if(persistGrant(item.receipt,n*item.quantity)){
if(isNew){granted=item.id;qty+=n*item.quantity}
window.MoonBilling.delivered(item.receipt)
}else syncNote='저장 공간을 확인한 뒤 구매 복원을 눌러 주세요.'
}
if(inFlight&&owned.includes(inFlight)&&!old.includes(inFlight))granted=inFlight;
if(granted){
inFlight='';
if(modal==='shop'||modal==='offer')delivered(granted,qty);
else{if(qty&&modal==='lab')lab();toast(qty?'진주 +'+qty:products[granted][0]+' 적용 완료')}
}else if(modal==='shop'){rememberShop();returnShop()}
else if(modal==='offer'&&(pending.includes(activeOffer)||owned.includes(activeOffer)))returnShop();
if(!run&&!modal)home();
if(payload.finished)inFlight=''
};
window.MoonBilling.refresh()
}
function storeArt(){
let old=c;
for(let a of document.querySelectorAll('canvas.skin')){
c=a.getContext('2d');let k=a.dataset.skin,col=products[k][3];
c.setTransform(2,0,0,2,0,0);rect(0,0,82,97,grad(0,97,'#0a1931','#214165','#0c203c'));
glow(43,44,54,col+'89');for(let i=0;i<12;i++)star((i*41.6+8)%79,(i*19+15)%92,1+i%3,col);
dot(53,29,16,'#ffecbd');local(36,84);isle(.76);tower(0,-5,.74,0,'',k);c.restore()
}
c=old
}
function price(k){
 if(gemCost(k))return dockGem+' 다이아 '+formatPearl(gemCost(k))+'개';
 if(!isPlay)return products[k][2];
 return String(prices[k]||'조회 중').replace(/[<>&]/g,'')
}
function shopCards(list){
 return '<div class="stack">'+list.map(k=>{
   const [name,desc,,col,,qty]=products[k],has=owned.includes(k),wear=has&&skins.includes(k),on=wear&&activeSkin()===k;
   const title=qty?desc:name,detail=qty?name+' · 반복 구매':desc;
   const label=wear?'장착하기':pending.includes(k)?'승인 대기':price(k);
   const status=has&&!wear?'✓ 적용 중':on?'✓ 장착 중':qty&&!canBuyPearls()&&!pending.includes(k)?'추가 구매 불필요':'';
   const control=status?'<div class="owned-tag">'+status+'</div>':btn((wear?'wear-':'offer-')+k,label,'shopbtn'+(wear?' equip':''),title+' · '+(wear?'장착하기':pending.includes(k)?'승인 대기':gemCost(k)?'다이아 '+gemCost(k)+'개':price(k)));
   return '<div class="block package '+(has?'hasItem ':'')+(on?'equipped':'')+'" style="--item:'+col+'">'+shelfPic(k)+'<div class="space"><strong style="color:'+col+'">'+title+'</strong><small>'+detail+'</small>'+control+'</div></div>'
 }).join('')+'</div>'
}
function rememberShop(){
 if(modal==='shop')shopScroll=el('overlay').firstChild.scrollTop
}
function returnShop(){shop(shelf,shopScroll)}
function shop(tab=shelf,scroll=0){
 if(run||viewing)return;
 shelf=Object.hasOwn(sections,tab)?tab:'support';activeOffer='';shownDay=localDay();shopScroll=scroll;
 const tabs=Object.entries(sections).map(([id,[name]])=>'<button data-a="shelf-'+id+'" aria-pressed="'+(shelf===id)+'" class="'+(shelf===id?'on':'')+'">'+name+'</button>').join('');
 const balances='<div class="storeline"><span class="storeGems">'+dockGem+' 다이아 <b>'+formatPearl(gem(meta))+'</b></span><span>'+dockPearl+' 진주 <b class="shop-balance">'+formatPearl(meta.pearl)+'</b></span></div>';
 let content='';
 if(shelf==='gems')content=diamondOffers();
 else if(shelf==='support'){
   content='<div class="row between tripHead"><b>영구 혜택</b><small>'+(isPlay?'Google Play':'예시 가격 · 실제 청구 없음')+'</small></div>'+
    shopCards(sections.support[1])+(isPlay?'':supportOptions())+
    '<div class="shopLinks">'+btn(isPlay?'restore':'clearDemo',isPlay?'구매 복원 및 미지급 확인':'체험 상품 초기화','wide subtle')+'</div>'
 }else if(shelf==='pearl'){
   content='<p class="storehint">진주는 연구와 보조 장치 강화에 사용합니다.</p>'+shopCards(sections.pearl[1])+rewardsShop()+btn('lab',icon('lab')+'연구실로 이동','wide')
 }else{
   content='<p class="storehint">구매한 외형은 언제든 다시 장착할 수 있습니다.</p>'+shopCards(sections.skin[1])+btn('wear-default','기본 등대로 변경','wide')
 }
 sheet(shelf==='gems'?'gems':'shop','등대 상점',balances+'<div class="shelves" role="group" aria-label="상점 분류">'+tabs+'</div>'+content+'<div id="shopnote" class="center mint storeStatus"></div>');
 el('shopnote').textContent=syncNote;storeArt();
 if(scroll)el('overlay').firstChild.scrollTop=scroll
}
function offer(k){
 if(run||viewing||modal!=='shop'||!sections[shelf][1].includes(k))return;
 if(owned.includes(k)||products[k][5]&&!canBuyPearls())return;
 if(pending.includes(k))return toast('결제 승인 대기 중입니다');
 const cost=gemCost(k);
 if(!cost&&isPlay&&!prices[k]){window.MoonBilling.refresh();toast('상품 정보를 다시 확인합니다');return}
 rememberShop();activeOffer=k;
 const [name,desc,,col,,qty]=products[k];
 const header='<div class="center">'+shelfPic(k,true)+'<h3 style="color:'+col+'">'+desc+'</h3>';
 const cancel=btn('close','취소','wide subtle');
 if(cost){
   const balance=gem(meta),enough=balance>=cost;
   const text=qty?'<div class="pearl-diff">'+dockPearl+'진주 '+formatPearl(meta.pearl)+' → '+formatPearl(meta.pearl+qty)+'</div>':
    '<p>구매 후 바로 장착할 수 있습니다.'+(k==='captain'?' 후원팩의 진주 보너스는 다른 외형을 장착해도 적용됩니다.':'')+'</p>';
   const warning=qty&&qty>researchGap()?'<p>연구와 장치 강화를 모두 마쳐도 진주 '+formatPearl(qty-researchGap())+'개가 남습니다.</p>':'';
   const summary=enough?'보유 다이아 '+formatPearl(balance)+' → '+formatPearl(balance-cost):'보유 '+formatPearl(balance)+'개 · '+formatPearl(cost-balance)+'개 부족';
   const action=enough?btn('checkout','다이아 '+formatPearl(cost)+'개로 구매','main'):btn('gems','다이아 구매로 이동','main');
   sheet('offer',name,header+text+warning+'<div class="shopPayment"><strong>'+price(k)+'</strong><small>'+summary+'</small></div></div>'+action+cancel)
 }else{
   const terms=k==='skipads'?'한 번 구매하면 광고 시청 없이 보상을 받습니다. 하루 수령 횟수와 항해별 제한은 그대로입니다.':'한 번 구매하면 다음 항해부터 계속 적용됩니다.';
   const billing=isPlay?'Google Play에서 최종 금액을 확인하세요.':'체험용 예시 가격입니다. 실제 청구는 없습니다.';
   sheet('offer',name,header+'<p>'+terms+'</p><strong class="gold">'+price(k)+'</strong><p>'+billing+'</p></div>'+btn('checkout',isPlay?'Google Play 결제창 열기':'0원으로 체험하기','main')+cancel)
 }
 storeArt()
}
function exchange(k){
 const cost=gemCost(k),qty=products[k]?.[5]||0;
 if(!cost||run||viewing||modal!=='offer'||activeOffer!==k||!sections[shelf][1].includes(k)||owned.includes(k)||pending.includes(k))return;
 if(gem(meta)<cost)return toast('다이아가 부족합니다');
 if(qty&&(!canBuyPearls()||!Number.isSafeInteger(meta.pearl+qty)))return shop('pearl');
 const ok=putMeta(m=>{
   const demoBefore=m.demoG||0;
   if(!spendGems(m,cost))return false;
   const demoSpent=demoBefore-(m.demoG||0);
   if(qty){
     m.pearl+=qty;
     if(demoSpent>0)m.demoPearl=(m.demoPearl||0)+Math.floor(qty*demoSpent/cost)
   }else{
     if(!skins.includes(k)||savedSkins(m).includes(k))return false;
     if(demoSpent>0){
       m.demoOwned=[...new Set([...(m.demoOwned||[]),k])];
       m.skinRefund=(m.skinRefund||0)+cost-demoSpent
     }else m.gemSkins=[...savedSkins(m),k]
   }
   return true
 });
 if(!ok)return;
 if(!qty)owned=withSkins([...owned,k]);
 activeOffer='';delivered(k,qty)
}
function delivered(k,qty){
sound('clear');
let title=qty?'진주 '+formatPearl(qty)+'개 지급':products[k][0];
sheet('delivered',gemCost(k)?'구매 완료':isPlay?'지급 완료':'체험 적용 완료',`<div class="center">${shelfPic(k,true)}
<h3 class="gold">${title}</h3><p>${qty?'보유 진주 '+formatPearl(meta.pearl)+'개':products[k][1]}${!qty&&k!=='skipads'&&!skins.includes(k)?'<br>다음 항해부터 적용됩니다.':''}</p></div>
${gemCost(k)?'<p class="center gem">남은 다이아 '+portGem(gem(meta))+'</p>':''}
${qty?btn('lab','연구실에서 사용','main'):skins.includes(k)?btn('wear-'+k,'장착하기','main'):btn('returnHome','항구로','main')}
${btn('close','상점으로','wide subtle')}`);storeArt()
}
function storeAction(cmd,k){
if(cmd==='shop'||cmd==='shelf'){shop(cmd==='shop'?'support':k);return true}
if(cmd==='returnHome'){hide();home();return true}
if(cmd==='wear'){
if(k!=='default'&&(!skins.includes(k)||!owned.includes(k)))return true;
if(putMeta(m=>{m.skin=k==='default'?'':k;return true})){paintKey='';hide();home();toast('외형을 적용했습니다')}return true
}
if(cmd==='offer'&&Object.hasOwn(products,k)){offer(k);return true}
if(cmd==='checkout'&&modal==='offer'){
 const id=activeOffer;
 if(!id||owned.includes(id)||pending.includes(id))return true;
 if(gemCost(id)){exchange(id);return true}
 if(shelf!=='support'||!sections.support[1].includes(id))return true;
 if(isPlay){if(inFlight||!prices[id])return true;inFlight=id;activeOffer='';returnShop();window.MoonBilling.buy(id);return true}
 if(putMeta(m=>{m.demoOwned=[...new Set([...(m.demoOwned||[]),id])];return true})){
   owned=withSkins(meta.demoOwned);delivered(id)
 }
 return true
}
if(cmd==='restore'&&isPlay){window.MoonBilling.refresh();toast('구매 내역 확인 중');return true}
if(cmd==='clearDemo'&&!isPlay){
rememberShop();
sheet('confirmDemo','체험 상품 초기화','<p>항해 패스·보급권·추가 설정·단축권을 지우고 예약 연구의 진주를 반환합니다. 광고 제거권과 체험 상품을 해제하고 미사용 체험 진주 '+meta.demoPearl+'개와 체험 다이아 '+(meta.demoG||0)+'개를 회수합니다. 보상 다이아로 산 외형과 진주, 완료한 연구, 룬, 광고 횟수와 진행 중인 항해는 유지됩니다. 체험 다이아를 섞어 산 외형은 해제하고 사용한 보상 다이아는 돌려드립니다.</p>'+btn('resetDemo','초기화','wide')+btn('close','취소','wide subtle'));return true
}
if(cmd==='resetDemo'&&!isPlay&&modal==='confirmDemo'){
const rollback=JSON.parse(JSON.stringify(meta));clearPort(meta);
meta.demoOwned=[];if(!savedSkins(meta).includes(meta.skin))meta.skin='';
meta.pearl=Math.max(0,meta.pearl-meta.demoPearl);meta.demoPearl=0;
meta.gems=Math.max(0,gem(meta)-(meta.demoG||0))+(meta.skinRefund||0);delete meta.skinRefund;meta.demoG=0;
save();if(!saved){meta=rollback;shop();return true}
owned=withSkins([]);wallet();paintKey='';shop();toast('체험 초기화 완료');return true
}
return false
}
'use strict';
const hasAdSDK=!!window.MoonAds, offlineSpot=!hasAdSDK&&!isPlay, previewMs=6000;
let viewing=null, resultTotal=0, privacyRequired=false;
const hasPass=()=>owned.includes('skipads');
const localDay=()=>Math.floor((Date.now()+9*3600000)/86400000);
function dailyLeft(day=localDay()){
const d=meta.dailyVideo;
return !d||day>d.day?3:Math.max(0,3-d.count)
}
function rewardDetails(slot){
switch(slot){
case 'gem':return ['다이아 광고','다이아 2개','하루 3회 · 오늘 '+gemLeft(meta,localDay())+'회 남음','star',2];
case 'rune':return ['무작위 룬 조각','룬 조각 '+drawSize(meta,false)+'개','무작위 한 종류 · 오늘 '+runeLeft()+'회 남음<br>최고 단계 룬은 나오지 않습니다.','star',1];
case 'daily':return ['오늘의 진주','진주 5개','매일 한국 시간 0시에 충전됩니다. 오늘 '+dailyLeft()+'회 남았습니다.','pearl',5];
case 'supply':return ['별빛 보급','별빛 40개','수령 후 정비 화면에서 강화할 수 있습니다. 4파도 간격으로 한 항해에 최대 3회 받을 수 있습니다.','sun',40];
case 'revive':return ['등대 긴급 복구','내구도 50% · 해일 완충','주변 적을 밀어내고 3초간 무적이 됩니다. 한 항해에 한 번만 부활할 수 있습니다.','heart',1];
case 'double':return ['항해 보상 2배','진주 '+resultTotal+'개 추가','기본 보상은 이미 받았습니다. 추가로 받으면 총 '+(resultTotal*2)+'개입니다.','pearl',resultTotal]
}
}
function available(slot){
if(slot==='gem')return !run&&modal==='gems'&&shelf==='gems'&&gemLeft(meta,localDay())>0;
if(slot==='rune')return !run&&modal==='runes'&&runeLeft()>0&&canDraw(meta);
if(slot==='daily')return !run&&(modal==='lab'||modal==='shop'&&shelf==='pearl')&&dailyLeft()>0;
if(slot==='supply')return !!run?.canDrop;
if(slot==='revive')return run?.phase==='lost'&&!run.rescued;
return slot==='double'&&!run&&resultTotal>0&&modal==='result'
}
function videoBtn(slot,caption,cl='wide'){
return btn('reward-'+slot,icon(hasPass()?'star':'play')+caption,'reward '+cl)
}
function dailyButton(){
return dailyLeft()?videoBtn('daily','진주 +5','daily'):''
}
function rewardsShop(){
const n=dailyLeft();
return '<div class="bonusbox"><div class="row">'+studyPic(8)+'<div class="space"><b>오늘의 진주</b><small>매일 0시 충전 · 한국 시간</small></div><b class="mint">'+n+' / 3</b></div>'+
(n?videoBtn('daily',hasPass()?'바로 받기 · 진주 +5':'광고 시청 · 진주 +5'):'<p class="center">오늘 보상을 모두 받았습니다</p>')+'</div>'
}
function endPanel(v,heading,line,html,flag=''){
 const src=(flag==='victory'?visualFiles.win:flag==='secondWind'?visualFiles.relight:heading==='항해 종료'?visualFiles['port'+v.stage]:'')||'./mw-extra1.avif?v=aa8c021b0369';
 const title='<img alt="" src="'+src+'"><span class="landName">'+icon('wave')+seas[v.stage][0]+'</span><strong>'+heading+'</strong>'+line;
 sheet(flag==='secondWind'?'defeat':'result',title,'<div class="debriefBody">'+html+'</div>',false);
 const root=el('overlay').firstChild;
 root.classList.add('debrief');if(flag)root.classList.add(flag);
 const details=root.querySelector('details');
 if(details)details.addEventListener('toggle',()=>{
  root.scrollTop=details.open?Math.max(0,root.scrollTop+details.getBoundingClientRect().top-root.getBoundingClientRect().top-10):0
 })
}
function lastWatch(v,count){
 const wave=v.stage===3?count:count+' <small>/ '+v.end+'</small>';
 const clock=Math.floor(v.t/60)+':'+String(Math.floor(v.t%60)).padStart(2,'0');
 const ticks=v.stage===3?'':'<div class="voyageTicks" aria-hidden="true">'+Array.from({length:v.end},(_,i)=>'<i class="'+(i<count?'passed':'')+((i+1)%(v.campaign?5:6)===0?' major':'')+'"></i>').join('')+'</div>';
 return '<div class="recap"><div><span>막은 파도</span><b>'+wave+'</b></div><div><span>처치</span><b>'+v.kills.toLocaleString()+'<small> 마리</small></b></div><div><span>전투 시간</span><b>'+clock+'</b></div></div>'+ticks
}
function pearlCount(qty){return '<b class="pearlMarble" aria-hidden="true"></b><span>획득 진주<strong id="resultAward">+'+qty.toLocaleString()+'</strong><small>보유 <span id="resultWallet">'+meta.pearl.toLocaleString()+'</span>개</small></span>'}
function defeat(){
 if(run.rescued)return end(false);
 hud();save();el('banner').hidden=true;
 const v=run,n=v.earned+(owned.includes('captain')?Math.floor(v.earned/4):0);
 const retry=videoBtn('revive',hasPass()?'이용권으로 부활':'광고 보고 부활','reignite');
 const finish=btn('finish',n?dockPearl+'진주 '+n.toLocaleString()+'개 받고 종료':'부활 없이 종료','cashOut');
 endPanel(v,'마지막 기회','<small>파도 '+v.wave+' · 부활 기회 1회</small>',
 lastWatch(v,Math.max(0,v.wave-1))+'<div class="lifeLine"><b>'+icon('heart')+'이번 항해를 이어갈까요?</b><span>내구도 50% 회복 · 해일 완충 · 무적 3초</span></div>'+retry+finish,'secondWind')
}
function openReward(slot){
if(viewing||!available(slot))return;
const [title,value,hint,symbol,qty]=rewardDetails(slot),pass=hasPass();
const o=el('overlay');
viewing={slot,qty,pass,title,value,prior:modal,priorLast:lastModal,previous:modal?o.firstChild:null,scroll:o.firstChild?.scrollTop||0};
if(run)save();
const copy=pass?'광고 제거권 적용 · 시청 없이 받습니다.':offlineSpot?'6초 체험 광고를 끝까지 보면 받습니다.<br>실제 광고 수익은 발생하지 않습니다.':'보상형 광고 1회 시청을 완료하면 받습니다.';
sheet('rewardPrompt',title,'<div class="claimhead">'+prizeIcon(slot,symbol)+'<strong>'+value+'</strong></div><p class="center">'+hint+'</p><div class="reward-rule">'+copy+'</div>'+
btn('watch',pass?'바로 받기':offlineSpot?'체험 광고 보기 · 6초':'광고 보기','main')+(!run&&!isPlay&&!pass&&!meta.triedSkip&&['rune','gem','daily'].includes(slot)?btn('trySkip','광고 제거 1회 체험 · 오늘 횟수 차감','wide'):'')+btn('close','돌아가기','wide subtle'))
}
function restorePrevious(v){
if(!v.previous){hide();return}
setOverlay(v.prior).replaceChildren(v.previous);lastModal=v.priorLast;v.previous.scrollTop=v.scroll
}
function cancelReward(text=''){
const v=viewing;if(!v)return;
if(v.done){if(v.failed)deliverReward();return}
if(v.playing&&hasAdSDK&&!v.pass&&!text){
window.MoonAds.cancel(v.id);return
}
viewing=null;delete meta.rewardRequest;save();restorePrevious(v);
if(text)toast(text)
}
function rewardAction(cmd,arg){
if(viewing){
if(cmd==='trySkip'&&modal==='rewardPrompt'&&!isPlay&&!run&&!viewing.playing&&!hasPass()&&!meta.triedSkip&&['gem','rune','daily'].includes(viewing.slot)){viewing.trial=viewing.pass=true;startReward();return true}
if(cmd==='watch')startReward();
if(cmd==='close'||cmd==='leaveAd')cancelReward(modal==='spot'?'시청을 중단했습니다':'');
if(cmd==='retryGrant'&&viewing.failed)deliverReward();
if(cmd==='abandonGrant'&&viewing.failed){
const v=viewing;if(hasAdSDK&&!v.pass)window.MoonAds.clear(v.id);
viewing=null;delete meta.rewardRequest;save();restorePrevious(v);toast('저장되지 않은 보상을 취소했습니다')
}
if(cmd==='acceptReward'&&modal==='granted')finishReward();
return true
}
if(cmd==='reward'){openReward(arg);return true}
if(cmd==='finish'&&modal==='defeat'){end(false);return true}
if(cmd==='adPrivacy'&&hasAdSDK){window.MoonAds.privacy();return true}
return false
}
function startReward(){
const v=viewing;
if(!v||v.playing||modal!=='rewardPrompt')return;
v.playing=true;v.id=Array.from(crypto.getRandomValues(new Uint32Array(4)),i=>i.toString(16).padStart(8,'0')).join('');
v.day=localDay();
meta.rewardRequest={id:v.id,slot:v.slot,qty:v.qty,day:v.day};save();
if(!saved)return cancelReward('저장 공간이 부족해 시작할 수 없습니다');
if(v.pass&&!hasPass()&&!v.trial)return cancelReward('이용권 상태가 변경되었습니다. 다시 확인해 주세요');
if(v.pass&&(hasPass()||v.trial&&!meta.triedSkip)){v.done=true;deliverReward();return}
if(offlineSpot){beginSpot(v);return}
if(!hasAdSDK)return cancelReward('광고 서비스에 연결할 수 없습니다');
sheet('loadingAd','광고 준비 중','<p class="center">잠시만 기다려 주세요.</p>'+btn('close','취소','wide'),false);
try{window.MoonAds.show(v.id,v.slot)}catch(e){cancelReward('광고를 불러오지 못했습니다')}
}
const adError={cancelled:'시청을 중단했습니다',unavailable:'지금은 광고가 없습니다. 잠시 후 다시 시도해 주세요',consent:'광고 개인정보 설정을 확인해 주세요',loading:'광고 서비스를 준비 중입니다',failed:'광고를 표시하지 못했습니다'};
window.moonAdEvent=(id,event)=>{
const v=viewing;
if(!hasAdSDK||!v||!v.playing||v.done||v.pass||id!==v.id)return;
if(event!=='earned')return cancelReward(adError[event]||adError.failed);
if(window.MoonAds.earned()!==id)return cancelReward(adError.failed);
v.done=true;deliverReward()
};
function storeReward(v){
const p=meta.rewardRequest;
if(!p||v.id!==p.id||p.slot!==v.slot||!Number.isSafeInteger(p.qty)||p.qty<1)return false;
const next={...meta};delete next.rewardRequest;
if(v.trial){if(meta.triedSkip||!v.pass||isPlay||run)return false;next.triedSkip=1}
if(p.slot==='gem'){if(run||p.qty!==2||!gemReward(next,localDay()))return false}
else if(p.slot==='rune'){
if(run||p.qty!==1)return false;
v.pick??=rollShard(meta);v.drop=runeReward(next,v.pick,localDay());if(!v.drop)return false
}else if(p.slot==='daily'){
if(p.qty!==5||dailyLeft(p.day)<=0)return false;
next.dailyVideo={day:Math.max(p.day,meta.dailyVideo?.day||0),count:4-dailyLeft(p.day)};
next.pearl+=5
}else if(p.slot==='double'){
next.pearl+=p.qty
}else{
const snap=run?run.snapshot():meta.save;
if(!snap)return false;
const rewardRun=new Voyage(next,snap.stage,1,snap);
if(!(p.slot==='supply'?rewardRun.supplyDrop():p.slot==='revive'&&rewardRun.revive()))return false;
next.save=rewardRun.snapshot()
}
try{pageMemory.setItem(key,JSON.stringify(next))}catch(e){return false}
delete meta.rewardRequest;Object.assign(meta,next);if(run)Object.assign(run,next.save);
saved=true;
if(hasAdSDK&&!v.pass)window.MoonAds.clear(p.id);
return true
}
function deliverReward(){
const v=viewing;if(!v?.done||v.committed)return;
if(!storeReward(v)){
v.failed=true;sheet('grantRetry','보상 저장 대기','<p>저장 공간을 확보한 뒤 다시 눌러 주세요. 광고를 다시 볼 필요는 없습니다.</p>'+btn('retryGrant','저장 다시 시도','main')+btn('abandonGrant','보상 포기하고 돌아가기','wide subtle'),false);return
}
v.failed=false;v.committed=true;
if(v.slot==='double')resultTotal=0;
if(run){hud(true);layout()}
wallet();sound('clear');
if(v.slot==='rune')return showDrop(v.drop,true);
let name=v.slot==='revive'?'등대 복구 완료':'보상 지급 완료',cta=v.slot==='revive'?'전투 재개':v.slot==='supply'?'강화 정비':v.slot==='double'?'결과 보기':v.prior==='shop'?'상점으로':'확인';
sheet('granted',name,'<div class="claimhead">'+prizeIcon(v.slot,v.slot==='revive'?'heart':v.slot==='supply'?'sun':'pearl')+'<strong>'+v.value+'</strong></div><p class="center">'+(run?v.slot==='supply'?'보유 별빛 '+run.gold+'개':'3초 동안 피해를 받지 않습니다.':v.slot==='gem'?'보유 다이아 '+gem(meta)+'개':'보유 진주 '+formatPearl(meta.pearl)+'개')+'</p>'+btn('acceptReward',cta,'main'),false)
}
function finishReward(){
const v=viewing;if(!v?.committed)return;viewing=null;
if(v.recover){hide();home();return}
if(v.slot==='gem'){hide();home();gemPanel();return}
if(v.slot==='rune'){hide();home();runePanel(v.drop[0]);return}
if(v.slot==='daily'){hide();home();if(v.prior==='shop')shop('pearl');else if(v.prior==='lab')lab();return}
if(v.slot==='double'){
restorePrevious(v);
el('resultReward').innerHTML='<div class="reward-rule">✓ 진주 2배 지급 완료</div>';
el('resultAward').textContent='+'+(v.qty*2).toLocaleString();
el('resultWallet').textContent=meta.pearl.toLocaleString();
const study=el('overlay').querySelector('.run-actions [data-a="lab"]');
const again=el('overlay').querySelector('.run-actions [data-a="start"]');
if(again&&study&&canResearch(meta)){
el('studyPrompt').textContent='진주로 연구실에서 강화할 수 있습니다.';
study.classList.add('researchNow')
}
return
}
hide();hud(true);layout();paintKey='';
if(v.slot==='supply'){if(!refitting)refit();return}
impact('surge');banner('긴급 복구 · 무적 3초')
}
function initRewards(){
const req=meta.rewardRequest;
if(hasAdSDK){
const receipt=window.MoonAds.earned();
if(receipt&&req&&receipt===req.id){
viewing={...req,done:true,playing:true,recover:true,value:({gem:'다이아 2개',rune:'무작위 룬 조각',daily:'진주 5개',double:'진주 '+req.qty+'개 추가',supply:'별빛 40개',revive:'등대 복구'})[req.slot]};
deliverReward()
}else if(receipt)window.MoonAds.clear(receipt);
window.MoonAds.begin()
}
if(req&&!viewing){delete meta.rewardRequest;save()}
}
window.moonPrivacy=required=>{privacyRequired=required;if(modal==='settings')settings()};
function beginSpot(v){
v.elapsed=0;
sheet('spot','체험 광고','<div class="sponsor"><canvas id="spotArt" width="640" height="440" aria-label="등대 외형 미리보기"></canvas><span class="kicker">MOONWATCH　·　등대 공방</span><h3 id="spotName"></h3><small>상점의 외형 탭에서 만나 보세요</small></div><div class="watchmeter"><i id="adProgress"></i></div><div class="row between"><b class="gold">'+v.value+'</b><span id="adClock">6초 남음</span></div>'+btn('leaveAd','시청 중단','wide subtle'),false);
el('overlay').querySelector('h2').after(Object.assign(document.createElement('button'),{className:'round stopAd',innerHTML:icon('x')}));
const close=document.querySelector('.stopAd');close.dataset.a='leaveAd';close.setAttribute('aria-label','광고 닫기');
requestAnimationFrame(function animate(now){
if(viewing!==v||modal!=='spot')return;
if(!document.hidden&&v.prev)v.elapsed+=clamp(now-v.prev,0,120);
v.prev=document.hidden?0:now;
if(v.elapsed>=previewMs){v.done=true;deliverReward();return}
const t=v.elapsed/1000;
el('adClock').textContent=Math.ceil(6-t)+'초 남음';
el('adProgress').style.width=(100*v.elapsed/previewMs)+'%';
const model=['sunset','aurora','captain'][Math.min(2,Math.floor(t/2))];
el('spotName').textContent=model==='captain'?'별바다 등대':products[model][0];
drawSpot(model,t);requestAnimationFrame(animate)
})
}
function drawSpot(model,t){
const temp=c,accent=products[model][3],m=t%2;
try{
c=el('spotArt').getContext('2d');c.setTransform(2,0,0,2,0,0);
rect(0,0,320,220,grad(0,200,'#07122d','#243965',accent));
dot(226,79,42,'#fff6cf');glow(226,79,87,accent+'8a');
for(let i=0;i<45;i++)star((i*77)%320,8+(i*29)%123,1.9+1.4*Math.cos(t*3+i),'#fffccf');
for(let i=0;i<13;i++){
let x=31*i-20,y=133+Math.sin(i*3+1)*11;
rock(x,y,1.45+i%3*.27,i%2?1:-1,'#234559');pine(x,y-15,1+i%4*.35,'#092d42')
}
rect(0,138,320,82,grad(138,220,'#288198','#0a1b38'));
for(let i=0;i<67;i++){
let x=(i*71+Math.sin(t*1.9+i)*5)%320,y=140+(i*73)%80;
line(x,y,x+4+i%13,y,Math.abs(x-221)<21?'#ffe9a3':'#74ebe68a',1.4)
}
let s=1.41+.13*Math.sin(m*1.5);
local(149,183);isle(s,true);tower(0,-12,s,7,'',model);c.restore();
local(149,171-s*64,1,Math.sin(t*3)*.35);
let g=c.createLinearGradient(-170,0,170,0);g.addColorStop(0,'#ffffff00');g.addColorStop(.5,'#fffbdc99');g.addColorStop(1,'#ffffff00');
path('M0 0L180 -29V29ZM0 0L-180 -29V29Z',g);c.restore();
for(let i=0;i<9;i++){
let a=t*1.6+i*TAU/9,x=149+Math.cos(a)*96,y=178+Math.sin(a)*24;
glow(x,y,10,accent+'9a');star(x,y,4,accent,t)
}
if(m<.23){c.globalAlpha=.7*(1-m/.23);rect(0,0,320,220,accent);c.globalAlpha=1}
}finally{c=temp}
}
'use strict';
const icons={
sun:'M12 1L15 9 23 12 15 15 12 23 9 15 1 12 9 9Z',
pearl:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M7 11Q8 7 12 7M14 17L16 16',
power:'M3 21L9 15M5 11L13 19M7 13L16 4 21 3 20 8 11 17',
rate:'M3 5L10 12 3 19M11 5L18 12 11 19M21 5V19',
heart:'M12 22Q3 18 3 5L12 2 21 5Q21 18 12 22M8 11H16M12 7V15',
moon:'M20 15A9 9 0 1 1 9 3Q6 17 20 15ZM17 3V10M13.5 6.5H20.5',
star:'M12 2L15 9 22 9 16.5 14 18 22 12 17 6 22 7.5 14 2 9 9 9Z',
fire:'M10 2Q22 12 19 17A8 8 0 0 1 5 17Q3 13 7 8L9 12Q12 8 10 2ZM12 14L9 19 12 22 15 19Z',
ice:'M12 2V22M3 7L21 17M3 17L21 7M8 4L12 7 16 4M8 20L12 17 16 20',
bolt:'M14 2L4 14 11 13 10 22 20 9 13 10Z',
orb:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M6 11Q-3 20 9 17Q23 13 22 7Q22 5 16 7M19 19H20M4 5H5',
split:'M3 19L12 4 21 19ZM1 12H12L21 7M12 12L23 15',
poison:'M8 21V17C-2 11 5 3 12 3C22 3 24 13 16 17V21ZM8 11L10 12M16 11L14 12M12 18V21',
crit:'M13 1L9 9 2 11 9 14 11 23 15 14 22 11 15 9ZM19 1V6M16.5 3.5H21.5',
heal:'M12 2Q2 12 5 17Q12 26 19 17Q22 12 12 2M9 14H15M12 11V17',
coin:'M4 9A8 4 0 1 1 20 9A8 4 0 1 1 4 9M4 9V17C4 22 20 22 20 17V9M4 13C4 18 20 18 20 13',
play:'M7 4L20 12 7 20Z',left:'M15 5L8 12 15 19',right:'M9 5L16 12 9 19',
lab:'M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16M12 17H13',
gear:'M9 2H15L16 5 19 6 21 10 19 12 21 15 19 19 15 19 14 22 10 22 9 19 5 19 3 15 5 12 3 10 5 6 8 5ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
pause:'M7 5H9V19H7ZM15 5H17V19H15Z',x:'M5 5L19 19M19 5L5 19',
chart:'M3 3V21H21M8 16V10M13 16V5M18 16V8',
lock:'M4 10H20V21H4ZM7 10V7A5 5 0 0 1 17 7V10M12 14V17',
reload:'M4 10A8 8 0 0 1 19 8L21 11M21 5V11H15M20 15A8 8 0 0 1 5 17L3 14M3 20V14H9',
help:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 12L12 14M12 17H12.1',
wave:'M2 16Q9 3 16 5Q22 7 19 12Q16 15 14 11Q14 17 22 17M2 20Q7 18 12 20T22 20',
ship:'M2 14L22 14 18 20H6ZM12 2V14M10 4L4 11H10ZM14 4L20 11H14Z'
};
icons.bag='M4 8H20L22 21H2ZM8 9V6A4 4 0 0 1 16 6V9M12 11L13 14 16 15 13 16 12 19 11 16 8 15 11 14Z';
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const sym=(k,color='#8dece9')=>'<span class="symbol" style="color:'+color+';background:'+color+'15;border-color:'+color+'70">'+icon(k)+'</span>';
const btn=(a,s,cl='',name='')=>'<button class="'+cl+'" data-a="'+a+'" '+(name?'aria-label="'+name+'"':'')+'>'+s+'</button>';
const key='moonwatch-play:save:v1';
let meta=fresh(),run=null,modal='',lastModal='',messageTimer,bannerTimer,saved=true,stamp=0,prev=0,ac,bgm=0,musStep=0,lastShot=0;
try{Object.assign(meta,JSON.parse(pageMemory.getItem(key)||'{}'))}catch(e){saved=false}
function save(){
if(!meta.pond)bankIdle(meta);
if(run&&!run.practice){trackProgress(meta,run,localDay());meta.save=run.snapshot()}
try{pageMemory.setItem(key,JSON.stringify(meta));saved=true}catch(e){if(saved)toast('저장 공간을 확인해 주세요');saved=false}
}
function awaken(){
try{
if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
if(ac.state==='suspended')ac.resume().catch(()=>{})
}catch(e){}
}
function tone(hz,end,dur,gain,type='sine',delay=0){
if(!ac||ac.state!=='running')return;
let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.01)
}
let boomTime=-1,critTime=-1,pickupTime=-1;
function sound(k){
if(!meta.sound||!ac)return;
if(k==='shot'){if(clock-lastShot<.09)return;lastShot=clock;tone(720,223,.13,.037,'triangle')}
else if(k==='boom'){if(clock-boomTime<.16)return;boomTime=clock;tone(127,34,.23,.074,'triangle');tone(82,35,.18,.043)}
else if(k==='crit'){if(clock-critTime<.17)return;critTime=clock;tone(1230,660,.115,.032);tone(1960,1240,.16,.02,'sine',.022)}
else if(k==='hurt')tone(170,44,.34,.13,'triangle');
else if(k==='loot'){if(run?.mass&&clock-pickupTime<.055)return;pickupTime=clock;
 const f=run?.mass?Math.min(1640,960+20*run.chain):1100;tone(f,f*1.3,.12,.023)}
else if(k==='ice'||k==='bolt')tone(1600,185,.22,.037,'triangle');
else if(k==='surge'){tone(120,770,.78,.13,'triangle');tone(90,32,1,.18)}
else if(k==='clear'||k==='buy'){(k==='clear'?[392,494,587,784]:[587,880]).forEach((f,i)=>tone(f,f,.46,.077,'sine',i*.083))}
else tone(460,540,.1,.046)
}
function music(dt){
if(viewing||!meta.music||!ac||ac.state!=='running'||document.hidden||refitting)return;
bgm-=dt;if(bgm>0)return;
bgm=run ? .39 : .54;
let notes=[[147,220,294,370,440],[123.47,185,246.94,294,370],[98,147,196,247,294],[110,165,220,277,330]][Math.floor(musStep/8)%4];
let n=notes[[0,2,3,4,1,3,2,4][musStep%8]];
tone(n,n,1.6,.032);if(musStep%4===0)tone(n/2,n/2,2.2,.047,'triangle');
if(musStep%8===3||musStep%8===6)tone(n*2,n*2,1.05,.013,'sine',.16);musStep++
}
function toast(msg){clearTimeout(messageTimer);el('toast').hidden=false;el('toast').textContent=msg;messageTimer=setTimeout(()=>el('toast').hidden=true,1600)}
function banner(s){clearTimeout(bannerTimer);el('banner').hidden=false;el('banner').innerHTML=s;bannerTimer=setTimeout(()=>el('banner').hidden=true,2300)}
let gearReturn=null;
function openDevices(){
gearReturn=modal==='result'?el('overlay').firstChild:null;
deviceShelf()
}
function closeDevices(){
if(!gearReturn){hide();home();return}
const returnSheet=gearReturn;gearReturn=null;
const slot=returnSheet.querySelector('.device-slot');
if(slot)slot.outerHTML=deviceSlot();
const walletText=returnSheet.querySelector('#resultWallet');
if(walletText)walletText.textContent=meta.pearl.toLocaleString();
clearTimeout(messageTimer);el('toast').hidden=true;
home();setOverlay('result').replaceChildren(returnSheet)
}
function deviceSlot(){
const k=loadout(meta),lock=k<0;
const [name,key,col]=lock?['보조 장치','lock','#adcade']:deviceInfo[k];
const text=lock?'1해역 방어 후 개방':name+' +'+deviceRank(meta,k);
return btn('gear',(lock?icon(key):kitArt(k))+'<b>보조 장치</b><span class="space" style="color:'+col+'">'+text+'</span><em>'+(lock?'미리보기':'설정')+'</em>'+icon('right'),'device-slot')
}
function deviceDesc(k,n){
const val=deviceValue(k,n);
return [
'주 광선을 5번 쏠 때마다 공격력의 '+val+'%로 범위 공격을 합니다. 산호탑을 우선합니다.',
'해일을 2회까지 저장합니다. 연구실과 전투 강화로 높인 충전량이 '+val+'% 더 늘어납니다.',
val+'초마다 적의 탄이나 유빙 하나를 막습니다. 사거리 안의 적에게 최대 내구도의 22%만큼 피해를 줍니다.'
][k]
}
function deviceShelf(){
const active=loadout(meta),cap=deviceLimit(meta);
const cards=deviceInfo.map(([name,key,col,sea],i)=>{
const n=deviceRank(meta,i),lock=!deviceOpen(meta,i),eq=i===active,cost=devicePrice(n);
const equip=lock?'<small>'+icon('lock')+sea+'해역 방어 후</small>':eq?'<b class="equipped">장착 중</b>':btn('equip-'+i,'장착','fitkit',name+' 장착');
const delta=n<cap?['피해량 ','추가 충전 ','대기 시간 '][i]+deviceValue(i,n+1)+(i===2?'초':'%'):'';
const tune=lock?'':n>=cap?'<small class="device-cap">'+(n===6?'최대 강화 완료':(1+n/2)+'해역 방어 시 +'+(n+2)+'까지 강화 가능')+'</small>':
btn('tune-'+i,'<span>강화 → '+delta+'</span><b>'+dockPearl+cost+'</b>','tunekit'+(meta.pearl<cost?' dear':''),name+' 강화, 진주 '+cost+'개');
return '<div class="device-card'+(eq?' chosen':'')+'" style="--kit:'+col+'"><div class="row">'+kitArt(i)+'<strong class="space">'+name+(lock?'':' +'+n)+'</strong>'+equip+'</div><p>'+deviceDesc(i,n)+'</p>'+tune+'</div>'
}).join('');
const note=meta.save?'진행 중인 항해는 그대로 유지됩니다. 변경 사항은 다음 출항부터 적용됩니다.':'출항 전 한 개를 장착하세요. 무료로 교체할 수 있습니다.';
const desc=cap?note:'1해역을 지키면 렌즈와 축전기 중 하나를 골라 쓸 수 있습니다.';
sheet('gear','보조 장치','<div class="labtop row between"><b>'+dockPearl+' 보유 진주</b><strong class="shop-balance">'+formatPearl(meta.pearl)+'</strong></div><p class="labnote">모든 해역에서 연구실 강화와 장치 강화가 유지됩니다. '+desc+'</p><div class="device-list">'+cards+'</div><p class="device-info"><b>2해역 · 산호 해협</b>'+seaBrief[1]+' 전류는 산호탑에 두 배의 피해를 줍니다.</p><p class="device-info"><b>3해역 · 빙하의 끝</b>'+seaBrief[2]+'</p><p class="device-info"><b>4해역 · 폭풍 해구</b>'+seaBrief[4]+'</p><p class="device-info"><b>끝없는 밤</b>'+seaBrief[3]+'</p>')
}
function fitDevice(cmd,k){
if(run||modal!=='gear'||!Number.isInteger(k)||!deviceOpen(meta,k))return;
const prev=meta.device,old=meta.tuning,n=deviceRank(meta,k),top=el('overlay').firstChild.scrollTop;
let cost=0,used=0;
if(cmd==='equip')meta.device=k;
else{
if(n>=deviceLimit(meta))return;
cost=devicePrice(n);
if(meta.pearl<cost)return toast('진주 '+(cost-meta.pearl)+'개 부족');
used=credit(meta);spend(meta,cost);
meta.tuning=deviceInfo.map((d,i)=>i===k?n+1:deviceRank(meta,i))
}
save();
if(!saved){meta.device=prev;meta.tuning=old;meta.pearl+=cost;if(cost)meta[isPlay?'paidPearl':'demoPearl']=used;return toast('저장 실패 · 변경을 취소했습니다')}
wallet();deviceShelf();el('overlay').firstChild.scrollTop=top;
sound('buy');toast(deviceInfo[k][0]+(cost?' +'+(n+1)+' 강화 완료':' 장착')+(meta.save?' · 다음 출항부터':''))
}
function seaHud(v){
let left='',right='';
if(v.device>=0){
const [,key,col]=deviceInfo[v.device];
const state=v.device===0?'공명 '+v.volley%5+'/5':v.device===1?'축전 '+Math.floor(v.charge)+'%':v.t<v.orbitReady?'위성 '+Math.ceil(v.orbitReady-v.t)+'초':'위성 준비';
left='<span style="color:'+col+'">'+icon(key)+state+'</span>'
}
if(v.reef)right='<span style="color:#ffbc9f">'+(v.focus===v.reefId?'산호탑 집중 공격':'산호탑을 눌러 조준')+'</span>';
if(v.threats){
let sec=Math.ceil(Math.min(...v.floes.filter(o=>o.hp>0).map(o=>o.left)));
right+='<span style="color:'+(sec<=2?'#ffa790':'#a5f5ff')+'">'+icon('ice')+'유빙 '+sec+'초</span>'
}
const target=v.stormCaller;
if(target){left='';right=btn('targetCall',(target.kind===5?'보스':'전령')+(v.focus===target.id?' 조준 중':' 조준')+' · 낙뢰 '+Math.ceil(target.call)+'초','targetCall')}
else if(v.t-v.runeTime<1.35&&v.lastRune>=0){const r=runeTypes[v.lastRune];left='<span style="color:'+tier(v.lastRune)[1]+'">'+icon(r[1])+r[0]+' 룬</span>'}
if(!target){
 if(v.t-v.pairTime<1.6)left='<span style="color:#b4ffea">✦ '+runePairs[v.lastPair][2]+'</span>';
 else if(v.t-v.procTime<1.1)left='<span style="color:#ffdf82">✦ '+mastery[v.lastProc][0]+'</span>';
 if(!right&&v.mass&&v.t<v.chainEnd&&v.chain>1)right='<span style="color:#ffdc81">'+v.chain+'연속 · 별빛 +'+v.chainGold+'</span>';
 if(!right&&v.campaign&&!v.practice&&v.wave<30&&[2,4].includes(v.wave%5))right='<span style="color:#c1eaff">다음 '+waveName(v,v.wave+1)+'</span>'
}
if(!left&&!right&&!target&&!v.boss){
 const m=towerParts(v),n=lightSteps[m.tier+1];
 left='<span class="mwLook">'+towerNames[m.tier]+(n?' · '+(n-m.total)+'회 후 변신':' · 최종 외형')+'</span>'
}
if(!target){
 const p=v.guide;
 if(p&&v.t-p.linkTime<1.45)left='<span style="color:'+guides[p.id][6]+'">✦ '+guides[p.id][4]+'</span>';
 if(v.sealed)right='<span style="color:#f4b0fa">룬 봉인 중</span>';
 if(v.shades)right='<span style="color:#94ffe0">영혼 '+v.shades+' · '+Math.max(0,Math.ceil(v.land.souls[0][2]))+'초</span>';
 if(v.dual){
  const l=v.enemies.find(o=>o.dual===2&&o.hp>0),r=v.enemies.find(o=>o.dual===1&&o.hp>0);
  if(v.land.fallen)right='<span style="color:#ffce9b">부활 '+v.land.fallen[0].toFixed(1)+'초</span>';
  else if(l&&r)right='<span style="color:#ffe7a6">☀ '+Math.ceil(r.hp)+'　☾ '+Math.ceil(l.hp)+'</span>'
 }
}
setHTML('seaStrip',left+'<i class="space"></i>'+right)
}
function seaReport(v){
const parts=[];
if(v.stage===1||v.stage===3)parts.push('산호탑 파괴 '+v.reefsBroken+'개');
if(v.stage===2||v.stage===3)parts.push('유빙 파괴 '+v.iceBroken+'개 · 충돌 '+v.iceHits+'회');
if(v.fastReefs)parts.push('빠른 산호탑 파괴 '+v.fastReefs+'회');
if(v.perfectIce)parts.push('유빙 직전 차단 '+v.perfectIce+'회');
if(v.stage===4)parts.push('폭풍 차단 '+v.stopped+'회 · 낙뢰 '+v.strikes+'회');
if(v.device===2)parts.push('위성 요격 '+v.intercepts+'회');
if(v.device===0)parts.push('공명 '+Math.floor(v.volley/5)+'회');
return parts.length?'<p>'+parts.join('　')+'</p>':''
}
function gearStatus(v){
const k=v.device;
return (k<0?'':'<div class="block">'+sym(deviceInfo[k][1],deviceInfo[k][2])+'<div>'+deviceInfo[k][0]+' +'+v.tune+'<small>'+deviceDesc(k,v.tune)+'</small></div></div>')+(v.stage?'<p>'+seaBrief[v.stage]+'</p>':'')
}
function layout(){
let field=el('sea'),top=run?document.querySelector('header').offsetHeight:0,bottom=run?document.querySelector('footer').offsetHeight:0;
el('app').style.setProperty('--foot',bottom+'px');field.style.top=top+'px';field.style.height='calc(100% - '+(top+bottom)+'px)';el('app').style.setProperty('--top',top+'px');resize()
}
const credit=m=>Math.min(m.pearl,Math.max(0,Math.trunc(isPlay?m.paidPearl||0:m.demoPearl||0)));
function spend(m,cost,onlyCredit=false){
if(!Number.isSafeInteger(cost)||cost<1||m.pearl<cost||onlyCredit&&credit(m)<cost)return false;
const charged=credit(m);
const use=onlyCredit?cost:Math.max(0,cost-(m.pearl-charged));
m[isPlay?'paidPearl':'demoPearl']=charged-use;
m.pearl-=cost;
return true
}
function runeLeft(m=meta,day=localDay()){
const d=m.runeDaily;
return !d||day>d.day?3:clamp(3-d.count,0,3)
}
function runeReward(m,i,day){
if(run||!runeLeft(m,day))return false;
const result=grantShard(m,i,drawSize(m,false));
if(result)m.runeDaily={day:Math.max(day,m.runeDaily?.day||0),count:4-runeLeft(m,day)};
return result
}
function paidRune(m){
if(run||!canDraw(m)||gem(m)<runePrice)return false;
const i=rollShard(m);
return spendGems(m,runePrice)&&grantShard(m,i,drawSize(m,true))
}
function canBuyPearls(){
return researchGap()>0
}
function putMeta(change){
const next=JSON.parse(JSON.stringify(meta));
if(!change(next))return false;
const prev=meta;meta=next;save();
if(!saved){meta=prev;toast('저장하지 못해 변경을 취소했습니다.');return false}
wallet();sound('buy');return true
}
let bayOrigin='',bayJob=null,bayChoice=null,bayPreset=0,bayDraft=null;
const portBtn=(a,s,c='')=>btn('mw-'+a,s,'wide '+c);
const portNoteText=s=>'<p class="rgNote">'+s+'</p>';
const portCard=(title,body)=>'<div class="mwBox"><b>'+title+'</b>'+body+'</div>';
const portGrid=(...cells)=>'<div class="mwCols">'+cells.join('')+'</div>';
const portGem=n=>dockGem+' '+formatPearl(n);
function baySheet(id,title,html,back='돌아가기'){
 sheet(id,title,'<div class="mwBody">'+html+portBtn('back',back,'subtle')+'</div>');
}
function supportOptions(){
 const m=meta,p=pathState(m),s=supplyState(m,shownDay),missing=bundleParts(m);
 const item=(id,title,detail,tag)=>portBtn(id,'<span><strong>'+title+'</strong><small>'+detail+'</small></span><em>'+tag+'</em>','mwLine');
 return '<div class="row between tripHead"><b>보급권과 패스</b><small>웹 체험용</small></div><div class="mwBody">'+
  item('club','28일 보급권',s.canStart?'매일 다이아 적립 · 자동 갱신 없음':'남은 적립 '+s.left+'일',s.qty?'+'+s.qty:s.canStart?'보기':'확인')+
  item('path','항해 성장 패스','1~4해역 목표 '+p.opened+'/12 달성',portRight(m,'path')?(p.ready?'받기':'보유'):'보기')+
  '</div><div class="row between tripHead"><b>편의 기능</b><small>웹 체험용</small></div><div class="mwBody">'+
  item('queue','연구 예약','연구칸마다 다음 연구 한 건 예약',portRight(m,'queue')?'관리':'보기')+
  item('tactic','맞춤 자동 강화','강화 순서와 남길 별빛 설정',portRight(m,'tactic')?'설정':'보기')+
  item('book','룬 조합 저장','자주 쓰는 장착 조합 3개 저장',portRight(m,'book')?'관리':'보기')+
  (missing.length>1?item('offerbundle','등대지기 프리미엄','미보유 편의 기능 '+missing.length+'종 묶음','보기'):'')+'</div>'
}
function bayPath(){
 const p=pathState(meta),yes=portRight(meta,'path');
 const board=p.rows.map(({stage,cells})=>portCard(seas[stage][0],'<div class="mwSteps">'+cells.map(c=>'<div class="'+(c.got?'mwDone':c.done?'mwReady':'')+'">'+c.w+'파도<small>'+portGem(c.g)+(c.w===15?' + 1장':'')+'</small><small>'+(c.got?'수령 완료':c.done?'달성':'도전 전')+'</small></div>').join('')+'</div>')).join('');
 baySheet('mwPass','항해 성장 패스',portCard('달성 '+p.opened+' / 12　·　수령 '+p.received+' / 12',studyPath(p.opened,12)+portNoteText('전체 보상 · 다이아 '+(portConfig.gems.reduce((a,n)=>a+n,0)*p.rows.length)+'개와 단축권 '+p.rows.length+'장')+
 '<p>지금 받을 수 있는 보상<br><strong class="gem">'+portGem(p.amount)+'</strong>　30분 단축권 '+p.tickets+'장</p>'+portNoteText('남은 목표 보상 · 다이아 '+p.future+'개　|　기간 제한 없음'))+
 (yes?(p.ready?portBtn('claim','달성 보상 한 번에 받기','main'):portNoteText(p.received===12?'모든 보상을 받았습니다.':'다음 목표를 달성하면 보상을 받을 수 있습니다.')):portBtn('offerpath','0원 체험 안내','main'))+
 board+portNoteText('1~4해역의 15파도 보상에 연구 30분 단축권이 포함됩니다. 끝없는 밤은 제외합니다. 체험 전에 달성한 기록도 인정됩니다.'))
}
function baySupply(){
 const s=supplyState(meta,localDay()),c=portConfig;
 baySheet('mwSupply','28일 보급권',portCard('28일간 총 '+(c.initial+c.daily*c.dayCount)+'다이아','<p>시작 즉시 '+portGem(c.initial)+'　·　매일 '+portGem(c.daily)+'</p>'+portNoteText('시작일 포함 28일간 한국 시간 0시에 적립됩니다. 접속하지 않은 날도 보관하며 모두 받은 뒤 기간이 끝나면 다시 시작할 수 있습니다.'))+
 (s.canStart?portBtn('offerclub','0원 체험 안내','main'):portCard('적립 '+(c.dayCount-s.left)+' / 28일',studyPath(c.dayCount-s.left,28)+'<p>수령 대기 '+s.days+'일분　'+portGem(s.qty)+'</p>'+
 (s.days?portBtn('supply','누적분 받기','main'):portNoteText(s.left?'오늘까지의 적립분을 모두 받았습니다.':'모두 수령했습니다. 다음 날 새로 시작할 수 있습니다.'))))+
 portNoteText('보유 다이아 '+gem(meta)+'개 · 자동 결제 및 자동 갱신 없음'))
}
function bayOffer(id){
 if(!Object.hasOwn(permits,id))return;
 const [title,desc]=permits[id];
 const info={bundle:'추가할 기능 · '+bundleParts(meta).map(k=>permits[k][0]).join(', ')+'<br>이미 사용 중인 기능과 설정은 그대로 유지합니다. 맞춤 자동 강화는 자동 강화 연구가 필요합니다.',path:'기한 없이 달성한 목표마다 한 번씩 받습니다. 일반 해역의 무료 보상은 그대로 유지됩니다.',club:'시작 즉시 다이아를 받고 오늘부터 28일간 일일 지급분이 적립됩니다.',queue:'예약할 때 진주를 미리 사용합니다. 시작 전 취소하면 전액 돌려받습니다. 게임을 닫아도 이어집니다.',tactic:'게임 편의의 자동 강화 연구를 완료한 뒤 사용할 수 있습니다. 진주나 다이아는 자동으로 소비하지 않습니다.',book:'현재 열린 룬 장착칸에서만 작동합니다. 저장한 조합은 다음 출항 전에 적용하세요.'};
 baySheet('mwOffer',title,portCard(desc,'<p>'+info[id]+'</p>')+portNoteText('웹 체험 전용입니다. 실제 청구와 자동 결제는 없습니다. 상점에서 체험 상품을 초기화할 수 있습니다.')+portBtn('unlock'+id,'0원으로 체험 시작','main'),'취소')
}
function bayQueue(){
 if(!portRight(meta,'queue'))return bayOffer('queue');
 const js=jobs(meta);
 baySheet('mwQueue','연구 예약',portNoteText('진행 중인 연구가 끝나면 같은 칸에서 한 건이 이어집니다. 예약 비용은 선납하며 시작 전까지 취소할 수 있습니다.')+
 (js.length?js.map(j=>{
  const q=waiting(meta,j[3]);return portCard((j[3]+1)+'번 칸 · '+titleOf(j[0])+' '+(j[1]+1)+'단계',q?'<p>다음 · '+titleOf(q[1])+' '+(q[2]+1)+'단계</p>'+portBtn('cancel'+j[3],'예약 취소 · 진주 '+q[3]+'개 반환'):portBtn('pick'+j[3],'다음 연구 고르기'))
 }).join(''):portCard('예약 가능한 연구가 없습니다.',portNoteText('연구실 → 게임 편의에서 연구를 먼저 시작하세요.')))+portBtn('lab','연구실 열기'))
}
function bayPicker(j){
 if(!j||!portRight(meta,'queue')||waiting(meta,j[3]))return bayQueue();
 bayJob=j;const q=studyTabs[1].map(id=>nextQuote(meta,j,id)).filter(Boolean);
 baySheet('mwPicker',(j[3]+1)+'번 칸 · 예약',portNoteText(titleOf(j[0])+' 완료 후 진행 · 보유 진주 '+formatPearl(meta.pearl)+'개')+
 (q.length?q.map(([,id,n,cost])=>portBtn('next'+id,'<span>'+titleOf(id)+' '+(n+1)+'단계<small>'+spanText(durationAt(id,n))+'</small></span><em>'+dockPearl+' '+cost+'</em>','mwLine')).join(''):portNoteText('예약할 수 있는 연구가 없습니다.')))
}
function bayBook(){
 if(!portRight(meta,'book'))return bayOffer('book');
 const list=arr=>arr.map(k=>k===null?'빈칸':runeTypes[k]?.[0]||'빈칸').join(' · ');
 baySheet('mwBook','룬 조합 저장',portCard('현재 장착','<p>'+list(rack(meta))+'</p>')+
 [0,1,2].map(i=>{
  const set=meta.rackSets?.[i];return portCard('조합 '+(i+1),'<p>'+(set?list(set):'저장된 조합 없음')+'</p>'+portGrid(portBtn('write'+i,set?'덮어쓰기':'현재 조합 저장'),set?portBtn('load'+i,'장착하기'):''))
 }).join('')+portBtn('runes','룬 보관함 열기'))
}
function bayTactic(){
 if(!portRight(meta,'tactic'))return bayOffer('tactic');
 if(!utility(meta,5))return baySheet('mwTactic','맞춤 자동 강화',portCard('자동 강화 연구가 필요합니다.','<p>연구를 마치면 세 가지 설정을 저장하고 정비 중에도 적용할 수 있습니다.</p>')+portBtn('lab','자동 강화 연구 보기'));
 const custom=customMode(meta);
 baySheet('mwTactic','맞춤 자동 강화',portNoteText('현재 · '+(custom?'맞춤 '+(1+(meta.activeStrat||0)):plans[autoPlan(meta)])+'　|　전투 별빛만 사용합니다.')+
 [0,1,2].map(i=>{
 const p=meta.strats?.[i];return portCard('설정 '+(i+1),p?'<p>'+p[0].map(id=>upgrades[id][0]).join(' → ')+'</p>'+portNoteText('별빛 '+p[1]+'개 보존 · '+(p[2]?'내구도 '+p[2]+'% 이하 생존 우선':'생존 전환 끔'))+portGrid(portBtn('edit'+i,'편집'),portBtn('use'+i,custom&&i===meta.activeStrat?'사용 중':'적용')):portBtn('edit'+i,'새 설정 만들기'))
 }).join('')+(custom?portBtn('off','자동 강화 끄기'):''))
}
function bayEdit(){
 const [seq,res,hp]=bayDraft;
 const picks=upgrades.map((u,i)=>portBtn('add'+i,(seq.indexOf(i)<0?'':(seq.indexOf(i)+1)+' · ')+u[0],seq.includes(i)?'mwChosen':'')).join('');
 baySheet('mwEdit','설정 '+(1+bayPreset)+' 편집',portCard('강화 순서 · 최대 6개','<p>'+(seq.map(i=>upgrades[i][0]).join(' → ')||'아래에서 선택하세요.')+'</p>'+portNoteText('선택한 차례대로 반복합니다. 다시 누르면 제외됩니다. 모두 최대 단계면 균형 방식으로 바뀝니다.'))+
 portGrid(portBtn('reserve','남길 별빛 '+res),portBtn('health',hp?'내구도 '+hp+'% 이하':'생존 전환 끔'))+
 portNoteText('내구도 조건에 도달하면 보강·장갑 등 생존 강화를 우선합니다. 버튼을 눌러 조건을 변경하세요.')+
 portBtn('record','저장하고 적용','main')+'<div class="mwCols">'+picks+'</div>','취소')
}
function bayRunes(){
 const w=wishId(meta);
 const groups=ownedRunes(meta).filter(k=>runeLevel(meta,k)<5);
 baySheet('mwWish','희망 룬',portNoteText('보유한 룬 중 한 종류를 무료로 지정합니다. 등급 확률은 유지되며 해당 등급이 나오면 50% 확률로 지정한 룬을 받습니다. 남은 후보가 두 종류 이하면 균등합니다.')+
 (w>=0?portCard('지정 중 · '+runeTypes[w][0],portBtn('forget','지정 해제')):'')+
 (groups.length?'<div class="mwCols">'+groups.map(i=>portBtn('wish'+i,runeTypes[i][0]+' · '+runeLevel(meta,i)+'단계',w===i?'mwChosen':'')).join('')+'</div>':portNoteText('최고 단계가 아닌 룬을 획득하면 지정할 수 있습니다.'))+odds())
}
function bayBatch(){
 const n=portConfig.batch,cost=n*runePrice;
 baySheet('mwBatch','룬 조각 '+n+'회 뽑기',portCard('보유 '+portGem(gem(meta))+'　·　최대 '+portGem(cost),portNoteText('한 번에 임의의 한 종류를 뽑고 조각 '+drawSize(meta,true)+'개를 받습니다. 매번 최고 단계 룬은 제외됩니다. 전부 완성되면 남은 횟수에는 다이아를 쓰지 않습니다.'))+odds()+
 (gem(meta)>=cost?portBtn('draw',portGem(cost)+' 사용해 '+n+'회 뽑기','main'):portBtn('gems','다이아 획득하기')))
}
function bayShort(j){
 if(!j)return backLab();
 bayJob=j;const t=Date.now(),left=j[2]-t;
 const items=[30,60,180,360].filter(n=>left>n*60000).map(n=>portBtn('cut'+n,'<span>'+spanText(n)+' 단축</span><em>'+portGem(n/10*portConfig.perTen)+'</em>','mwLine')).join('');
 baySheet('mwShort','연구 시간 단축',portCard((j[3]+1)+'번 칸 · '+titleOf(j[0]),'<p>'+timer(left)+' 남음</p>'+portNoteText('이 연구 한 건만 단축합니다. 초과분은 다음 연구에 적용되지 않습니다.'))+
 portNoteText('보유 다이아 '+gem(meta)+'개　·　30분 단축권 '+(meta.coupons||0)+'장')+
 (meta.coupons?portBtn('ticket','30분 단축권 사용'):'')+items+(!items&&!meta.coupons?portNoteText('남은 시간이 30분 이하입니다. 성장 패스에서 단축권을 받거나 이전 화면에서 즉시 완료할 수 있습니다.'):''))
}
function bayExit(){
 if(modal==='mwPicker')return bayQueue();
 if(modal==='mwConfirm')return bayPicker(jobs(meta).find(j=>j[3]===bayJob[3]));
 if(modal==='mwEdit')return bayTactic();
 if(modal==='mwSave')return bayBook();
 if(modal==='mwCut')return bayShort(jobs(meta).find(j=>j[0]===bayJob[0]));
 if(modal==='mwShort')return rushDialog(chosenJob);
 if(bayOrigin==='gems')return gemPanel();
 if(bayOrigin==='runes')return runePanel();
 if(bayOrigin==='journal')return journalPanel();
 if(bayOrigin==='lab')return backLab();
 if(bayOrigin==='rush')return rushDialog(chosenJob);
 return returnShop()
}
function bayAction(a){
 if(run||viewing)return;
 const [_,cmd,num]=a.match(/^([a-z]+)(\d*)$/)||[],id=num?Number(num):-1,t=Date.now(),day=localDay();
 if(!modal.startsWith('mw')){
  bayOrigin=modal;rememberShop();
  if(modal==='lab')scrollLab=el('studies').scrollTop
 }
 if(cmd==='back')return bayExit();
 if(cmd==='path')return bayPath();
 if(cmd==='club')return baySupply();
 if(cmd==='queue')return bayQueue();
 if(cmd==='tactic')return bayTactic();
 if(cmd==='book')return bayBook();
 if(cmd==='select')return bayRunes();
 if(cmd==='batch')return bayBatch();
 if(cmd==='lab')return showStudy(modal==='mwTactic'?11:15);
 if(cmd==='runes')return runePanel();
 if(cmd==='gems')return gemPanel();
 if(cmd==='short'&&modal==='rush')return bayShort(jobs(meta).find(j=>j[0]===chosenJob));
 if(cmd?.startsWith('offer'))return bayOffer(cmd.slice(5));
 if(cmd?.startsWith('unlock')&&modal==='mwOffer'){
  const k=cmd.slice(6);
  if(!putMeta(m=>permit(m,k,day)))return;
  if(k==='bundle')returnShop();else bayAction(k);toast('체험이 적용되었습니다');return
 }
 if(cmd==='claim'&&modal==='mwPass'){
  if(putMeta(payPath)){bayPath();toast('달성 보상을 받았습니다')}return
 }
 if(cmd==='supply'&&modal==='mwSupply'){
  const qty=supplyState(meta,day).qty;
  if(putMeta(m=>takeSupply(m,day))){baySupply();toast('다이아 +'+qty)}return
 }
 if(modal==='mwWish'&&(cmd==='forget'||cmd==='wish')){
  if(putMeta(m=>{m.wish=cmd==='forget'?-1:id;return cmd==='forget'||id>=0&&wishId(m)===id})){bayRunes();toast(cmd==='forget'?'지정을 해제했습니다':'희망 룬을 지정했습니다')}return
 }
 if(modal==='mwBatch'&&cmd==='draw'){
  let results;
  if(!putMeta(m=>(results=drawMany(m,portConfig.batch))))return;
  selectedRune=results.at(-1)[0];
  const summary=new Map();
  for(const [k,count,before,level] of results){
   const prior=summary.get(k);summary.set(k,[(prior?.[0]||0)+count,prior?.[1]??before,level])
  }
  baySheet('mwResult','룬 조각 획득',portNoteText(results.length+'회 · 다이아 '+results.length*runePrice+'개 사용 · '+gem(meta)+'개 남음')+
   Array.from(summary,([k,[n,b,f]])=>'<div class="rgTask">'+crystalGlyph(k)+'<b style="color:'+tier(k)[1]+'">'+runeTypes[k][0]+' +'+n+'</b><small>'+(b===0?'새 룬 · ':b<f?'성장 · ':'')+f+'단계</small></div>').join(''),'보관함으로');return
 }
 if(modal==='mwBook'&&cmd==='write'){
  if(!equipped(meta).length)return toast('먼저 룬을 장착하세요');
  if(meta.rackSets?.[id])return baySheet('mwSave','조합 덮어쓰기','<p>조합 '+(id+1)+'을 현재 장착 순서로 바꿀까요?</p>'+portBtn('replace'+id,'덮어쓰기','main'),'취소')
 }
 if((modal==='mwBook'&&['write','load'].includes(cmd))||(modal==='mwSave'&&cmd==='replace')){
  if(putMeta(m=>saveLoadout(m,id,cmd==='load'))){bayBook();toast(cmd==='load'?'장착 완료 · 다음 출항부터 적용':'조합을 저장했습니다')}else toast('장착칸과 보유 룬을 확인하세요');return
 }
 if(modal==='mwQueue'&&cmd==='pick')return bayPicker(jobs(meta).find(j=>j[3]===id));
 if(modal==='mwQueue'&&cmd==='cancel'){
  if(putMeta(m=>unbook(m,id))){bayQueue();toast('예약을 취소하고 진주를 돌려받았습니다')}else bayQueue();return
 }
 if(modal==='mwPicker'&&cmd==='next'){
  const q=nextQuote(meta,bayJob,id);if(!q)return bayQueue();
  bayChoice=q;
  baySheet('mwConfirm','연구 예약 확인',portCard((q[0]+1)+'번 칸 · '+titleOf(id)+' '+(q[2]+1)+'단계','<p>'+spanText(durationAt(id,q[2]))+' 연구 · 진주 '+q[3]+'개 선납</p>'+portNoteText('보유 진주 '+meta.pearl+'개 · 시작 전에 취소하면 전액 반환됩니다.'))+
  (meta.pearl>=q[3]?portBtn('prepay','진주 '+q[3]+'개로 예약','main'):portNoteText('진주 '+(q[3]-meta.pearl)+'개 부족')),'취소');return
 }
 if(modal==='mwConfirm'&&cmd==='prepay'){
  const ok=putMeta(m=>bookNext(m,bayJob,bayChoice[1],bayChoice[3],t));bayQueue();toast(ok?'다음 연구를 예약했습니다':'연구 상태와 진주를 다시 확인하세요');return
 }
 if(modal==='mwShort'&&(cmd==='ticket'||cmd==='cut')){
  const ticket=cmd==='ticket',minutes=ticket?portConfig.minutes:id,fee=minutes/10*portConfig.perTen;
  if(!ticket&&gem(meta)<fee)return toast('다이아 '+(fee-gem(meta))+'개 부족');
  bayChoice=[minutes,ticket];
  baySheet('mwCut','시간 단축 확인','<p>'+(bayJob[3]+1)+'번 칸 · '+titleOf(bayJob[0])+'<br>'+spanText(minutes)+' 단축 · '+(ticket?'단축권 1장':'다이아 '+fee+'개')+'</p>'+portNoteText('남은 시간을 초과한 단축분은 사라집니다.')+portBtn('applycut','사용하기','main'),'취소');return
 }
 if(modal==='mwCut'&&cmd==='applycut'){
  const ok=putMeta(m=>shorten(m,bayJob,...bayChoice,t));backLab();toast(ok?'선택한 연구를 단축했습니다':'남은 시간이나 잔액이 바뀌었습니다');return
 }
 if(modal==='mwTactic'&&cmd==='edit'){
  bayPreset=id;bayDraft=JSON.parse(JSON.stringify(meta.strats?.[id]||[[0,1,7],20,40]));return bayEdit()
 }
 if(modal==='mwEdit'){
  const seq=bayDraft[0];
  if(cmd==='add'){
   if(seq.includes(id))seq.splice(seq.indexOf(id),1);
   else if(seq.length<6&&upgrades[id])seq.push(id);
   else return toast('최대 여섯 개까지 선택할 수 있습니다')
  }else if(cmd==='reserve')bayDraft[1]=({0:10,10:20,20:40,40:80,80:0})[bayDraft[1]];
  else if(cmd==='health')bayDraft[2]=(bayDraft[2]+20)%100;
  else if(cmd==='record'){
   if(!seq.length)return toast('강화를 하나 이상 골라 주세요');
   if(putMeta(m=>{m.strats=m.strats||[null,null,null];m.strats[bayPreset]=bayDraft;m.activeStrat=bayPreset;m.plan=4;return portRight(m,'tactic')&&utility(m,5)})){bayTactic();toast('저장하고 적용했습니다')}return
  }else return;
  const pos=el('overlay').firstChild.scrollTop;bayEdit();el('overlay').firstChild.scrollTop=pos;return
 }
 if(modal==='mwTactic'&&(cmd==='off'||cmd==='use')){
  if(putMeta(m=>{if(cmd==='off'){m.plan=0;return true}if(!m.strats?.[id]||!portRight(m,'tactic'))return false;m.activeStrat=id;m.plan=4;return true}))bayTactic()
 }
}
function checkinPanel(){
shownDay=localDay();
const ok=canCheck(meta,shownDay),i=meta.sign?.[1]||0,next=ok?i:(i+6)%7;
const days=attendance.map((n,k)=>{
 const done=k<next||!ok&&k===next;
 return '<div class="'+(done?'paidDay':k===next?'current':'')+'">'+(k+1)+'일'+prizePic(k===6?2:0)+'<b>'+(done?'✓':'+'+n)+'</b></div>'
}).join('');
const gifts='<div class="rgDetail dailyGifts"><div class="row between"><b>7일 출석표</b><small>누적 7일마다 반복</small></div><div class="days">'+days+'</div>'+
(ok?btn('sign','오늘 출석　'+dockGem+' +'+attendance[i],'wide'): '<div class="center mint">✓ 오늘 출석 완료</div>')+'</div>';
const today='<div class="prizeToday">'+prizePic(next===6?2:0)+'<div><small>'+(next+1)+'일차 · '+(ok?'오늘 받을 보상':'수령 완료')+'</small><strong>다이아 '+attendance[next]+'개</strong></div></div>';
sheet('checkin','출석 보상',today+gifts+'<p class="rgNote">매일 한국 시간 0시에 다음 보상이 열립니다.<br>7일차 보상을 받으면 1일차부터 다시 시작합니다.</p>');
}
function gemPanel(){shop('gems')}
function diamondOffers(){
 const count=gemLeft(meta,shownDay);
 const offers=packs.map(([n,p],j)=>btn('pack-'+j,prizePic(j+2)+'<b class="gem">'+n+'개</b><small>'+p+'</small>','gemPack','다이아 '+n+'개 · 예시 가격 '+p)).join('');
 const reward=count?videoBtn('gem',(hasPass()?'바로 받기':'광고 보기')+' · '+dockGem+' 다이아 +2　'+count+'/3 남음'):'<p class="center">오늘 다이아 광고 보상을 모두 받았습니다.</p>';
 return '<div class="row between tripHead"><b>다이아 구매</b><small>예시 가격 · 실제 청구 0원</small></div><div class="rgTabs gemChoices">'+offers+'</div>'+
  reward+'<p class="shopNote">광고 보상은 하루 3회까지 받을 수 있습니다. 매일 한국 시간 0시에 갱신됩니다.</p>'+
  (!isPlay&&meta.supply28?portBtn('club','28일 보급권 · 미수령 '+supplyState(meta,shownDay).qty+'개'):'')+
  '<div class="rgGet">'+btn('log-0',prizePic(14)+'일일 과제')+btn('log-3',prizePic(11)+'주간 과제')+'</div>'
}
let scrollLab=0,quoteG=0,chosenJob=0,pickedPack=-1,readClock=-1;
function backLab(){
lab(-1,1);el('studies').scrollTop=scrollLab
}
let jobSeat=-1,jobEnd=0;
const shortStudy={3:'별빛',6:'배속',7:'할인',8:'진주',9:'상한',10:'효율',11:'자동',12:'장착',13:'조각',14:'공명',15:'확장',16:'상자'};
const shortTime=t=>t>=86400000?Math.ceil(t/86400000)+'일':t>=3600000?Math.ceil(t/3600000)+'시간':timer(t).slice(-5);
function jobsBar(t=Date.now()){
 const list=jobs(meta),cap=facilities(meta);
 if(jobSeat>=cap||list.some(a=>a[3]===jobSeat))jobSeat=-1;
 const use=jobSeat<0?slotFree(meta,list):jobSeat;
 const cells=[0,1,2,3,4].map(k=>{
  const job=list.find(j=>j[3]===k);
  if(job)return btn('rush-'+job[0],'<b>'+shortStudy[job[0]]+'</b><small id="left'+job[0]+'">'+shortTime(job[2]-t)+'</small>','working',(k+1)+'번 '+titleOf(job[0])+' 즉시 완료');
  const lock=k>=cap;
  return btn(lock?'expandLab':'desk-'+k,(lock?icon('lock'):'＋')+'<small>'+(k+1)+'칸</small>',lock?'sealed':use===k?'chosen':'free',(k+1)+'번 연구시설 '+(lock?'확장 연구':'비어 있음'))
 }).join('');
 return '<div class="row between"><strong>연구시설 '+Math.min(cap,list.length)+' / '+cap+' 사용</strong><b class="gem">'+dockGem+' '+formatPearl(gem(meta))+'</b></div><div class="sockets">'+cells+'</div><small>'+
 (list.length>cap?'기존 연구 '+(list.length-cap)+'건도 계속 진행됩니다.':use===undefined?'모든 칸을 사용 중입니다. 칸을 눌러 개별 완료하세요.':(use+1)+'번 칸에 시작할 연구를 아래에서 고르세요.')+'</small>'
}
function showStudy(i){
 lab(i,1);
 const pane=el('studies'),row=pane.querySelector('[data-a="lab-'+i+'"],[data-a="rush-'+i+'"]');
 if(row)pane.scrollTop+=row.getBoundingClientRect().top-pane.getBoundingClientRect().top-10
}
function jobDialog(i){
 const list=jobs(meta);
 if(list.length>=facilities(meta)){el('studies').scrollTop=0;return toast('연구시설이 가득 찼습니다. 진행 중인 연구를 먼저 완료하세요.')}
 if(jobSeat<0||jobSeat>=facilities(meta)||list.some(j=>j[3]===jobSeat))jobSeat=slotFree(meta,list);
 scrollLab=el('studies').scrollTop;chosenJob=i;
 const n=rankOf(meta,i),cost=researchPrice(meta,i,n);
 sheet('jobStart',titleOf(i)+' 연구',(i===16?'<p>놓친 보물 상자는 사라질 때나 파도를 막았을 때 자동으로 수거합니다. 연구가 끝나면 모든 항해에 적용됩니다.</p>'+(owned.includes('navigator')?'<p>보유 중인 항해사의 나침반이 이미 상자를 즉시 수거합니다. 보상은 중복되지 않습니다.</p>':''):'')+'<p>'+ (jobSeat+1)+'번 칸 · '+(n+1)+'단계 · '+spanText(duration(meta,i))+'</p><p>진주 '+formatPearl(cost)+'개를 사용합니다. 게임을 닫아도 연구는 계속됩니다.</p><p>보유 진주 '+formatPearl(meta.pearl)+' → '+formatPearl(meta.pearl-cost)+'</p>'+btn('beginJob','연구 시작','main')+btn('close','취소','wide subtle'))
}
function rushDialog(i){
 const job=jobs(meta).find(j=>j[0]===i);
 if(!job)return backLab();
 chosenJob=i;jobEnd=job[2];quoteG=gemFee(job,Date.now());
 sheet('rush','연구 즉시 완료','<p><em>'+(job[3]+1)+'번 칸 · '+titleOf(i)+' '+(job[1]+1)+'단계</em><br>남은 시간 <b id="rushLeft">'+timer(jobEnd-Date.now())+'</b></p><p>이 연구 한 건만 완료합니다. 남은 10분마다 다이아 5개가 필요하며 10분 미만은 올림합니다.</p><p class="gem">보유 '+dockGem+' '+formatPearl(gem(meta))+'　필요 '+dockGem+' '+formatPearl(quoteG)+'</p>'+
 (gem(meta)>=quoteG?btn('fastJob',''+dockGem+' '+formatPearl(quoteG)+' 사용해 즉시 완료','main'):btn('gems','다이아 획득하기','main'))+portBtn('short','일부 단축 · 단축권 '+(meta.coupons||0)+'장')+(!isPlay?portBtn('queue',waiting(meta,job[3])?'예약 확인 · 취소':'다음 연구 예약'):'')+btn('close','돌아가기','wide subtle'))
}
function tickStudy(force=false){
 const t=Date.now();
 if(!force&&t>=readClock&&t-readClock<500)return;
 readClock=t;
 if(!meta.jobs?.length)return;
 const list=jobs(meta);
 if(list.some(j=>j[2]<=t)){
  const done=finishJobs(meta,t);save();paintKey='';
  if(!run&&!modal)home();
  if(modal==='lab'){const top=el('studies').scrollTop;lab();el('studies').scrollTop=top}
  else if(modal==='rush')rushDialog(chosenJob);
  else if(['mwPicker','mwConfirm','mwQueue'].includes(modal))bayQueue();
  else if(['mwShort','mwCut'].includes(modal)&&!jobs(meta).some(j=>j[0]===bayJob[0]&&j[2]===bayJob[2]))backLab();
  else if(modal==='runes')runePanel();
  toast(done.map(titleOf).join(' · ')+' 연구 완료')
 }else if(modal==='lab'&&labTab){
  for(const [i,,end] of list){
   if(el('time'+i))setHTML('time'+i,timer(end-t));
   if(el('left'+i))setHTML('left'+i,shortTime(end-t))
  }
 }else if(modal==='rush'){
  const job=list.find(j=>j[0]===chosenJob);
  if(!job||gemFee(job,t)!==quoteG)rushDialog(chosenJob);
  else setHTML('rushLeft',timer(jobEnd-t))
 }
}
function extraAction(cmd,arg){
if(run||viewing)return false;
const i=Number(arg),d=localDay();
if(modal==='lab'&&labTab&&cmd==='desk'){if(i>=0&&i<facilities(meta)&&!jobs(meta).some(j=>j[3]===i)){jobSeat=i;setHTML('jobsBar',jobsBar())}}
else if(modal==='lab'&&labTab&&cmd==='expandLab')showStudy(15);
else if(cmd==='gems')gemPanel();
else if(cmd==='goLab'){scrollLab=0;backLab()}
else if(cmd==='rank'&&!modal)rankPanel();
else if(cmd==='checkin'&&!modal)checkinPanel();
else if(cmd==='board'&&modal==='ranks'&&ranking&&(i===0||i===1)){
 try{ranking.show(i)}catch{toast('순위표를 열지 못했습니다')}
}else if(cmd==='sign'&&modal==='checkin'){
let n;const paid=d===shownDay&&putMeta(m=>(n=signIn(m,d)));checkinPanel();if(paid)toast('출석 완료 · 다이아 +'+n)
}else if(cmd==='weekly'&&modal==='journal'){
let n;if(d===shownDay&&putMeta(m=>(n=weekPay(m,d,i)))){journalPanel();toast('다이아 +'+n)}else journalPanel()
}else if(cmd==='pack'&&modal==='gems'&&shelf==='gems'&&packs[i]){
pickedPack=i;const [n,p]=packs[i];
sheet('charge','다이아 '+n+'개','<div class="center">'+prizePic(i+2,'bigPrize')+'</div><p>예시 가격 '+p+' · 결제 수단을 사용하지 않습니다.</p><h3 class="gem">'+dockGem+' '+gem(meta)+' → '+(gem(meta)+n)+'</h3>'+btn('payPack','0원으로 체험하기','main')+btn('close','취소','wide subtle'))
}else if(cmd==='payPack'&&modal==='charge'&&shelf==='gems'&&packs[pickedPack]){
const n=packs[pickedPack][0];
if(putMeta(m=>addGems(m,n,true))){pickedPack=-1;gemPanel();toast('다이아 +'+n)}
}else if(cmd==='beginJob'&&modal==='jobStart'){
if(putMeta(m=>startJob(m,chosenJob,Date.now(),jobSeat))){const k=jobSeat;jobSeat=-1;scrollLab=0;backLab();toast((k+1)+'번 칸에서 연구 시작')}else backLab()
}else if(cmd==='rush'&&modal==='lab'){scrollLab=el('studies').scrollTop;rushDialog(i)}
else if(cmd==='fastJob'&&modal==='rush'){
if(putMeta(m=>boostJob(m,chosenJob,Date.now(),quoteG,jobEnd))){paintKey='';backLab();toast(titleOf(chosenJob)+' 연구 완료')}else backLab()
}else return false;
return true
}
let selectedRune=-1,shownDay=-1,bookTab=0;
function runeTiles(m,selected=-1,action='rune'){
const set=equipped(m);
return '<div class="rgTypes">'+ownedRunes(m).map(i=>{
const n=runeLevel(m,i);
return '<button class="rgTile" data-a="'+action+'-'+i+'" aria-pressed="'+(i===selected)+'" style="--rg:'+tier(i)[1]+'">'+crystalGlyph(i)+'<b>'+runeTypes[i][0]+'</b><small style="color:var(--rg)">'+tier(i)[0]+' '+n+'단계</small>'+(set.includes(i)?'<i>장착</i>':'')+'</button>'
}).join('')+'</div>'
}
function odds(){
const [pool,sum]=pools(meta),pick=wishId(meta);
return pool.map(([k,w,ids])=>{
 const p=w*100/sum,bias=ids.includes(pick)&&ids.length>2;
 const info=bias?runeTypes[pick][0]+' '+ +(p/2).toFixed(3)+'%<br>그 외 각 '+ +(p/(2*(ids.length-1))).toFixed(3)+'%':ids.length+'종 · 각 '+ +(p/ids.length).toFixed(3)+'%';
 return '<div class="rgTask"><b style="color:'+tiers[k][1]+'">'+tiers[k][0]+'</b><small>'+info+'</small><b>'+ +p.toFixed(2)+'%</b></div>'
}).join('')+'<p class="rgNote">광고와 다이아 뽑기의 확률은 같습니다. 희망 룬은 같은 등급 후보가 3종 이상일 때 그 등급 내 50%를 차지합니다. 최고 단계는 제외합니다. 연속 뽑기는 매회 남은 후보를 기준으로 다시 계산합니다.</p>'
}
function shardDetail(i,edit=false,preview=false,current=false){
const n=runeLevel(meta,i),v=shards(meta,i),c=tier(i)[1],set=equipped(meta),seat=rack(meta).indexOf(i);
const need=marksNeeded[n],delay=runeCycle(i,n,utility(meta,8)),bonus=gradeBonus(i);
let tools=seat<0?'':'<em>장착 중</em>';
if(edit)tools=seat>=0?btn('seat-'+seat,'교체','rgSmall')+btn('mount-'+i,'해제','rgSmall detach'):btn('mount-'+i,set.length>=runeSlots(meta)?'교체':'장착','rgSmall');
const state=preview?' data-preview="'+i+'" aria-hidden="'+!current+'"'+(current?'':' inert'):'';
return '<div class="rgDetail runeFace" style="--rg:'+c+'"'+state+'><div class="row">'+crystalGlyph(i)+'<div class="space"><strong>'+runeTypes[i][0]+'</strong> <span class="runeGrade">'+tier(i)[0]+' '+n+'단계</span><small>재발동 '+delay+'초'+(bonus?' · 등급 −'+bonus+'%':'')+'</small></div>'+tools+'</div>'+
'<p class="effectLine">'+runeInfo(i,n)+'</p><div class="row between shardCap"><b>조각 '+v+(need?' / '+need:'개')+'</b><small>'+(need?'다음 단계까지 '+(need-v)+'개':'최고 단계')+'</small></div><div class="shardLine"><i style="width:'+(need?v/need*100:100)+'%"></i></div>'+
(preview&&need?'<p class="upNext"><b>다음 단계</b> '+runeInfo(i,n+1,true)+'</p>':'')+'</div>'
}
function runePreview(ids,active,edit){
return '<div class="runeReadout" aria-live="polite" aria-atomic="true">'+ids.map(i=>shardDetail(i,edit,true,i===active)).join('')+'</div>'
}
let logRune=-1;
function readRune(i){
if(!Number.isInteger(i)||!runeTypes[i]||!runeLevel(meta,i))return;
const root=el('overlay').firstChild;
if((modal==='runes'?selectedRune:logRune)===i)return;
if(modal==='runes')selectedRune=i;else logRune=i;
for(const card of root.querySelectorAll('[data-preview]')){
 const off=Number(card.dataset.preview)!==i;
 if(card.getAttribute('aria-hidden')!==String(off)){
  card.setAttribute('aria-hidden',String(off));card.toggleAttribute('inert',off)
 }
}
for(const tile of root.querySelectorAll('.rgTile[data-a^="rune-"]')){
 const pressed=String(tile.dataset.a==='rune-'+i);
 if(tile.getAttribute('aria-pressed')!==pressed)tile.setAttribute('aria-pressed',pressed)
}
}
function collectionRunes(){
const ids=ownedRunes(meta);
if(!ids.length)return '<p>룬 조각을 모으면 이곳에서 효과를 확인할 수 있습니다.</p>'+btn('rune','룬 보관함','wide');
if(!ids.includes(logRune))logRune=ids[0];
return '<div class="logRunes"><div class="row between"><strong>보유 룬 · '+ids.length+'종</strong>'+btn('rune','룬 보관함 '+icon('right'),'subtle')+'</div>'+runePreview(ids,logRune,false)+runeTiles(meta,logRune)+'</div>'
}
let runeSeat=-1;
function runeStrip(){
 const slots=rack(meta);
 return '<div class="sockets">'+[0,1,2,3,4].map(k=>{
  const i=slots[k],lock=k>=slots.length;
  if(lock||i===null)return btn(lock?'openRunes':'seat-'+k,(lock?icon('lock'):'＋')+'<small>'+(k+1)+'칸</small>',lock?'sealed':'free',(k+1)+'번 룬 장착칸 '+(lock?'확장 연구':'비어 있음'));
  return '<button data-a="rune-'+i+'" aria-pressed="'+(i===selectedRune)+'" class="rgTile" aria-label="'+(k+1)+'번 '+runeTypes[i][0]+' 룬 설명" style="--rg:'+tier(i)[1]+'">'+crystalGlyph(i)+'<small>'+runeTypes[i][0]+'</small></button>'
 }).join('')+'</div>'
}
function rackAction(cmd,i){
 if(modal==='runes'&&cmd==='openRunes'){showStudy(12);return true}
 if(modal==='runes'&&cmd==='seat'&&Number.isInteger(i)&&i>=0&&i<runeSlots(meta)){
  runeSeat=i;
  const k=rack(meta)[i],full=k!==null;
  sheet('rackPick',(i+1)+'번 룬 장착칸',(full?shardDetail(k)+btn('unequip','장착 해제','wide'):'')+
   (ownedRunes(meta).length?'<p>장착할 룬을 고르세요. 장착 중인 룬을 고르면 자리가 바뀝니다.</p>'+runeTiles(meta,k,'place'):'<p>보유한 룬이 없습니다. 보관함에서 조각을 받아 첫 룬을 열어 보세요.</p>')+btn('close','보관함으로','wide subtle'));
  return true
 }
 if(modal==='rackPick'&&(cmd==='place'||cmd==='unequip')){
  const from=rack(meta)[runeSeat],k=cmd==='place'?i:null;
  if(from===k||putMeta(m=>putRune(m,runeSeat,k)))runePanel(k??from);
  return true
 }
 return false
}
function runePanel(i=selectedRune){
if(run||viewing)return;
shownDay=localDay();
const set=equipped(meta),all=ownedRunes(meta),left=runeLeft(),can=gem(meta)>=runePrice;
selectedRune=i=all.includes(i)?i:set[0]??all[0]??-1;
const head='<div class="row between rgCount"><b>장착 '+set.length+' / '+runeSlots(meta)+'　보유 '+all.length+'종</b><span class="gem">'+dockGem+' '+gem(meta)+'</span></div>';
const obtain=canDraw(meta)?'<div class="pouch"><div class="row between"><b>'+studyPic(13)+' 룬 조각 뽑기</b>'+btn('odds','획득 확률 '+icon('right'),'subtle odds')+'</div><div class="rgGet">'+(left?videoBtn('rune','<span>'+(hasPass()?'이용권':'광고')+' · '+left+'/3 남음<small>조각 '+drawSize(meta,false)+'개</small></span>','rgAd'):'<button disabled>오늘 3회 완료</button>')+btn(can?'payRune':'gems','<span>'+dockGem+' '+runePrice+(can?'':' 필요')+'<small>조각 '+drawSize(meta,true)+'개'+(can?'':' · 충전')+'</small></span>','rgPaid')+'</div></div>':'<p>모든 룬이 최고 단계입니다.</p>';
const note='<p class="rgNote">룬은 사거리 안에 적이 있을 때 자동으로 발동합니다. 재발동 시간은 등급과 연구 효과를 반영한 값입니다. 장착 변경은 다음 출항부터 적용됩니다.</p><p class="rgNote">무작위 룬 1종의 조각을 받습니다. 같은 조각을 모으면 자동으로 성장합니다. 광고는 매일 한국 시간 0시에 충전됩니다.</p>';
const empty='<div class="rgDetail center emptyRack">'+studyPic(13)+'<strong>첫 룬을 모아 보세요</strong><p>첫 조각으로 룬이 열립니다.<br>빈칸이 있으면 자동으로 장착됩니다.</p></div>';
sheet('runes','룬 보관함',head+runeStrip()+(all.length?runePreview(all,i,true):empty)+runeChart()+obtain+portGrid(canDraw(meta)?portBtn('batch','10회 뽑기 · '+portGem(10*runePrice)):'',all.length&&canDraw(meta)?portBtn('select',wishId(meta)<0?'희망 룬 지정':'희망 · '+runeTypes[meta.wish][0]):'')+(all.length?'<div class="row between tripHead"><b>보유 룬</b><small>'+all.length+' / '+runeTypes.length+'종</small></div>'+runeTiles(meta,i):'')+(!isPlay&&all.length?portBtn('book','룬 조합 저장 · 불러오기'):'')+btn('runeStudy',studyPic(12)+'룬 연구 · 장착칸과 조각 보너스','wide subtle')+note)
}
function showDrop(result,ad){
const [i,qty,before,n]=result;
selectedRune=i;
const title=before===0?'새 룬 획득':before<n?'룬 단계 상승':'룬 조각 획득';
sheet(ad?'granted':'shardResult',title,'<h3 class="center" style="color:'+tier(i)[1]+'">'+runeTypes[i][0]+' 조각 +'+qty+'개</h3>'+shardDetail(i)+
'<p class="center">'+(ad?'오늘 광고 '+runeLeft()+'회 남음':'남은 다이아 '+dockGem+' '+gem(meta))+'</p>'+btn(ad?'acceptReward':'rune-'+i,'보관함으로','main'),false)
}
function shardAction(cmd,i){
if(rackAction(cmd,i))return true;
if(modal==='runes'){
if(cmd==='mount'&&selectedRune===i){
const set=equipped(meta);
if(!set.includes(i)&&set.length>=runeSlots(meta)){
sheet('swapRune','장착 룬 교체','<p>'+runeTypes[i][0]+' 룬을 장착할 자리를 고르세요.</p>'+set.map(k=>btn('swap-'+k,crystalGlyph(k)+runeTypes[k][0]+' · '+tier(k)[0]+' '+runeLevel(meta,k)+'단계 → '+runeTypes[i][0],'wide')).join('')+btn('close','취소','wide subtle'));
return true
}
if(putMeta(m=>mountRune(m,i)))runePanel()
}else if(cmd==='runeStudy'){
showStudy(12)
}else if(cmd==='odds'){
sheet('runeBuy','룬 조각 획득 확률',odds()+'<p>단계별 누적 조각　1 · 6 · 12 · 24 · 48개</p>'+btn('close','돌아가기','wide'))
}else if(cmd==='payRune'&&canDraw(meta)&&gem(meta)>=runePrice){
sheet('buyShard','무작위 룬 조각','<p>다이아 '+runePrice+'개로 룬 한 종류의 조각 '+drawSize(meta,true)+'개를 무작위로 받습니다.</p><h3 class="gem">'+dockGem+' '+gem(meta)+' → '+(gem(meta)-runePrice)+'</h3>'+odds()+btn('confirmRune',''+dockGem+' '+runePrice+' 사용해 뽑기','main')+btn('close','취소','wide subtle'))
}else return false;
return true
}
if(modal==='swapRune'&&cmd==='swap'){
if(putMeta(m=>{
const set=rack(m),index=set.indexOf(i);
if(index<0||set.includes(selectedRune)||!runeLevel(m,selectedRune))return false;
return putRune(m,index,selectedRune)
}))runePanel();
return true
}
if(cmd==='confirmRune'&&modal==='buyShard'){
let result;
if(putMeta(m=>(result=paidRune(m))))showDrop(result,false);
return true
}
return false
}
function journalPanel(tab=bookTab){
if(run||viewing)return;
shownDay=localDay();bookTab=tab;
const j=journal(meta,shownDay);
const w=weekly(meta,shownDay);
const payable=[logGoals.some((g,i)=>j.values[i]>=g[1]&&!(j.claimed&1<<i)),feats.some((g,i)=>g[2](meta)&&!((meta.badges||0)&1<<i)),false,weekGoals.some((g,i)=>w.v[i]>=g[1]&&!(w.got&1<<i))];
const tabs=[0,3,1,2].map(i=>'<button aria-pressed="'+(i===tab)+'" data-a="log-'+i+'">'+['일일','도전','수집','주간'][i]+(payable[i]?'<i class="badge"></i>':'')+'</button>').join('');
const collection=tab!==2?'':collectionRunes()+'<h3>최종 진화 · '+countBits(meta.finalsSeen)+' / 6</h3>'+Object.keys(forms).map((k,f)=>'<p>'+forms[k][0]+'</p><div class="rgGet">'+secondForms[k].map(([s],i)=>'<div class="rgLog"><canvas width="152" height="160" aria-hidden="true"></canvas>'+((meta.finalsSeen||0)&(1<<(f*2+i))?'<em>✓ '+s+'</em>':s+'<small>미발견</small>')+'</div>').join('')+'</div>').join('');
sheet('journal','항해 일지','<div class="rgTabs journalTabs">'+tabs+'</div>'+(tab===3?goals(weekGoals,3,w.v,w.got):tab===0?goals(logGoals,0,j.values,j.claimed):tab===1?goals(feats,1,[],meta.badges||0):collection)+(tab===0||tab===3?'<small class="rgNote">한국 시간 기준 · 항해를 저장하면 진행도가 반영됩니다.</small>':'')+(!isPlay&&tab!==2?portBtn('path','<span>항해 성장 패스</span><small>'+pathState(meta).opened+'/12 · '+(portRight(meta,'path')&&pathState(meta).ready?'보상 받기':'진행 확인')+' ›</small>','mwIntro') :''));if(tab===2)logTowers()
}
function hubAction(cmd,arg){
if(run||viewing)return false;
const i=Number(arg);
if(cmd==='rune'){
 if(arg!==undefined&&(modal==='runes'||modal==='journal'&&bookTab===2))readRune(i);
 else runePanel(arg!==undefined?i:modal==='journal'&&bookTab===2?logRune:selectedRune);
 return true
}
if(cmd==='log'){journalPanel([0,1,2,3].includes(i)?i:0);return true}
if(cmd==='claim'&&modal==='journal'){
if(shownDay!==localDay()){journalPanel();return true}
let n=0;
if(putMeta(m=>(n=redeem(m,i,shownDay)))){journalPanel();toast('진주 +'+n+'개'+(i<3?' · 다이아 +'+dailyG[i]:'') )}
return true
}
return shardAction(cmd,i)
}
function finalPanel(){
const v=run;
sheet('evolve','최종 진화','<p><em>'+v.wave+'파도 방어 성공</em> · '+forms[v.form][0]+'의 능력을 선택하세요.</p>'+forecast(v)+'<div class="stack">'+secondForms[v.form].map(([s,d],i)=>btn('ascend-'+(i+1),'<span class="evoArt"><canvas width="176" height="192" data-final="'+(i+1)+'" aria-hidden="true"></canvas></span>'+'<div class="space"><b>'+s+'</b><small>'+d+'</small></div>','item choice')).join('')+'</div>'+btn('refit','하단 강화 정비','wide'),false);finalViews(v);
save()
}
function voyageSummary(v,live=false){
const extra=v.final?secondForms[v.form][v.final-1]:null;
const panel=extra?'<p><em>최종 진화 · '+extra[0]+'</em><br>'+extra[1]+'</p>':'';
const runes=v.sigils.map(([i,n,t,hits])=>tier(i)[0]+' '+runeTypes[i][0]+' '+n+'단계 · '+hits+'회'+(live?' · '+Math.max(0,Math.ceil(t-v.t))+'초':'')).join('<br>');
return panel+runReport(v)+(runes?'<p><em>장착 룬</em><br>'+runes+'</p>':'')
}
const portArt=i=>'<i aria-hidden="true" class="portArt p'+i+'"></i>';
function portNav(noti){
const hints=[false,equipped(meta).length<Math.min(runeSlots(meta),ownedRunes(meta).length),noti,due(meta,localDay())];
return ['상점','룬','연구실','일지'].map((name,i)=>btn(['shop','rune','lab','log'][i],portArt(i)+name+(hints[i]?'<i class="badge"></i>':''),'',name+(hints[i]?' · 확인할 항목 있음':''))).join('')
}
function routeDots(s){
return '<div class="routeMarks" aria-hidden="true">'+routes.map(i=>'<i class="'+(s===i?'here':meta.wins[i]?'done':'')+'"></i>').join('')+'</div>'
}
function decorate(root,id){
const ix={companions:2,coasts:3,mwPass:3,mwOffer:0,mwSupply:0,mwQueue:2,mwPicker:2,mwConfirm:2,mwShort:2,mwCut:2,mwBook:1,mwSave:1,mwTactic:2,mwEdit:2,mwWish:1,mwBatch:1,mwResult:1,shop:0,offer:0,gems:0,checkin:0,charge:0,runes:1,rackPick:1,runeBuy:1,shardResult:1,buyShard:1,swapRune:1,lab:2,rush:2,jobStart:2,journal:3,ranks:3,gear:2,guide:3,settings:2,delivered:0,granted:1,rewardPrompt:0}[id];
if(run||ix===undefined)return;
root.classList.add('portSheet','port'+ix);
root.dataset.page=id;
if(['shop','gems','runes','lab','gear','journal','ranks'].includes(id))root.classList.add('panorama');
else root.querySelector('h2').insertAdjacentHTML('afterbegin',id==='companions'?artEm('k11'):id==='coasts'?artEm('k13'):id==='checkin'?prizePic(14):id==='charge'||(['granted','rewardPrompt'].includes(id)&&viewing?.slot==='gem')?dockGem:id==='rush'||id==='jobStart'?studyPic(chosenJob):portArt(ix))
}
function studyProgress(){
const ids=studyTabs[0],sum=f=>ids.reduce((d,i)=>d+f(i),0),n=sum(i=>rankOf(meta,i)),max=sum(maxOf);
return '<div class="ledger"><b>전투 연구</b><span>'+n+' / '+max+'단계</span>'+studyPath(n,max)+'</div>'
}
function goals(list,mode,values,mask){
const week=mode===3,feat=mode===1;
let complete=0;
const html=list.map(([label,n,t],i)=>{
const value=feat?+!!t(meta):values[i],cap=feat?1:n,taken=mask&(1<<i),ok=value>=cap;
if(ok)complete++;
const reward=(week?'':dockPearl+' '+(feat?n:t))+(feat?'':'<span class="gem">'+dockGem+' '+(week?t:dailyG[i])+'</span>');
const cmd=week?'weekly-'+i:'claim-'+(feat?i+3:i);
return '<div class="taskRow '+(taken?'claimed':ok?'collect':'')+'">'+questPic(mode,i)+'<div><b>'+label+'</b><small>'+reward+'</small></div>'+(taken?'<em>✓ 수령</em>':ok?btn(cmd,'받기','claimBtn',label+' 보상 받기'):'<strong>'+(feat?'진행 중':value+' / '+cap)+'</strong>')+(!feat?studyPath(Math.min(value,cap),cap):'')+'</div>'
}).join('');
return '<div class="row between tripHead"><b>'+['일일 과제','도전 과제','','주간 과제'][mode]+'　'+complete+' / '+list.length+'</b><small>'+(week?'월요일 0시 갱신':feat?'최초 1회 보상':'매일 0시 갱신')+'</small></div>'+html
}
let crewIndex=0;
const starRow=n=>[1,2,4].map(x=>n&x?'★':'☆').join('');
const crewAge=i=>meta.ages6[i]?ages[meta.ages6[i]]:meta.eggs6&(1<<i)?'알':'미발견';
const growReady=i=>!!growCost[meta.ages6[i]]&&growCost[meta.ages6[i]]<=meta.scales6;
function crewDock(){
 const ready=guides.some((g,i)=>growReady(i));
 return '<div class="portSide podSide">'+btn('menagerie','<canvas id="petHome" width="90" height="90"></canvas>수호수'+(ready?'<i class="badge"></i>':''),ready?'ready':'')+btn('coasts',(artEm('k13')||icon('ship'))+'해역도')+'</div>'
}
function crewHome(){
 const i=meta.guide6>=0?meta.guide6:Math.max(0,companionId(meta.stage));
 guardianThumb(el('petHome'),i,meta.ages6[i]||((meta.eggs6&(1<<i))?0:1))
}
function runeBuddy(){
 const i=meta.guide6;
 if(i<0)return btn('menagerie','수호수와 맞는 룬 확인','wide');
 const [name,,r,,link,effect]=guides[i],on=equipped(meta).includes(r);
 return '<div class="tideReport"><b class="podLine">'+artEm(badgeSprite(i,meta.ages6[i]))+name+' × '+runeTypes[r][0]+'</b><p><em>'+link+(on?' · 활성':' · 미장착')+'</em><br>'+effect+'</p>'+btn('menagerie','동행 수호수 보기','wide')+'</div>'
}
const buddyAbilities=['3파도를 막으면 알을 발견합니다.','기본 공격과 룬 연계를 사용합니다.','고유 기술을 사용합니다.','추가로 적을 공격합니다.','4회마다 각성기를 씁니다.','각성기가 전장 전체를 타격합니다.'];
function showAge(i,stage){
 if(!ages[stage]||!guides[i]||modal!=='companions')return;
 guardianThumb(el('bigPet'),i,stage);
 const now=meta.ages6[i]===stage&&(stage||meta.eggs6&(1<<i));
 el('ageLabel').textContent=ages[stage]+(now?' · 현재':' · 미리보기');
 el('ageEffect').textContent=buddyAbilities[stage];
 for(const [j,b] of Array.from(el('ageTabs').querySelectorAll('button')).entries()){
  b.classList.toggle('lit',stage===j);b.setAttribute('aria-pressed',String(stage===j))
 }
}
function crewPanel(i,view){
 if(!guides[i])i=0;crewIndex=i;
 const [name,skill,r,desc,link,how,col]=guides[i],s=voyages[i],n=meta.ages6[i],own=n>0,active=i===meta.guide6,cost=growCost[n],match=equipped(meta).includes(r);
 const stage=view??(n||((meta.eggs6&(1<<i))?0:1));
 const cells=guides.map(([t],k)=>btn('buddy-'+k,'<canvas id="buddy'+k+'" width="112" height="112"></canvas><span>'+(k===meta.guide6?'동행':meta.ages6[k]||meta.eggs6&(1<<k)?crewAge(k):k+1+'해역')+'</span>',(i===k?'picked ':'')+(meta.ages6[k]?'':'missing')+(growReady(k)?' growable':''),t+' · '+crewAge(k)+(growReady(k)?' · 성장 가능':''))).join('');
 const equip=active?'동행 해제':own?'함께 출항':(i+1)+'해역으로';
 const train=own?cost?btn('growPet-'+i,ages[n+1]+'로 성장 · '+cost+'개',growReady(i)?'lit':''):'<b class="maxPet">'+artEm('k15')+'초월 완료</b>':btn('coasts','획득 조건');
 const ready=active&&match;
 sheet('companions','수호수<span>'+meta.ages6.filter(Boolean).length+' / 10</span>','<div class="crewKit bestiary" style="--tint:'+col+'">'+
 '<div class="crewGrid">'+cells+'</div><div class="seaFlex"><span>'+seas[s][0]+' · '+(active?'동행 중':crewAge(i))+'</span><b>'+artEm('k12')+'달빛 비늘 '+meta.scales6+'개</b></div>'+
 '<div class="crewFace" style="--cove:var(--mw-port'+s+')"><canvas id="bigPet" width="264" height="264" aria-hidden="true"></canvas><div aria-live="polite"><strong>'+name+'</strong><b id="ageLabel"></b><small id="ageEffect"></small></div></div>'+
 '<div class="trialOptions" id="ageTabs" role="group" aria-label="수호수 외형 미리보기">'+ages.map((age,j)=>btn('previewPet-'+j,age,j===stage?'lit':'')).join('')+'</div>'+
 '<div class="crewBtns">'+btn(own?'sailPet-'+i:'sailSea-'+s,equip,'lit')+train+'</div>'+
 '<div class="crewNote bond'+(ready?' linked':'')+'"><b>'+skill+' · 성장기부터</b><p>'+desc+'</p><div class="petRune">'+crystalGlyph(r)+'<div><b>'+link+' × '+runeTypes[r][0]+' 룬</b><small>'+(ready?'다음 항해에 적용':match?'룬 장착 완료 · 동행 필요':runeTypes[r][0]+' 룬 장착 필요')+'</small></div></div><p>'+how+'</p></div>'+
 '<div class="crewBtns">'+btn('crewRunes','룬 장착')+btn('demoPet-'+i,'훈련장 체험')+'</div>'+
 '<p>3파도를 막으면 알을 발견합니다. 첫 승리 전에 동행이 없으면 5파도를 막은 뒤 수호수가 합류합니다. 30파도를 막으면 계속 동행할 수 있습니다.</p><p>8·10·15·20·25·28·30파도를 막으면 달빛 비늘을 얻습니다. 패배해도 모은 비늘은 남습니다. 동행과 성장은 새 항해부터 적용됩니다.</p></div>');
 showAge(i,stage);
 guides.forEach((_,k)=>guardianThumb(el('buddy'+k),k,meta.ages6[k]||((meta.eggs6&(1<<k))?0:1)))
}
function chartRating(mask){
 return '<span class="mapStars" role="img" aria-label="별 '+countBits(mask)+'개">'+[1,2,4].map(n=>'<span class="'+(mask&n?'met':'')+'">'+(artEm('k14')||(mask&n?'★':'☆'))+'</span>').join('')+'</span>'
}
function coastPanel(){
 const total=coastStars(meta);
 sheet('coasts','해역도<span>★ '+total+' / 30</span>','<div class="crewKit seaMap"><div class="chartKey">'+artEm('k15')+'<p>해역 방어, 부활 없이 방어, 특수 목표 달성마다 별을 얻습니다. '+(total===30?'수호수의 황금 고리를 획득했습니다.':'별 30개를 모으면 수호수에 황금 고리가 생깁니다.')+'</p></div>'+
 (meta.save?'<p>이어 하던 항해를 마치면 해역을 바꿀 수 있습니다.</p>':'')+
 routes.map((s,j)=>{
  const lock=seaLocked(meta,s),mask=meta.stars6[s],active=meta.stage===s;
  return '<div class="crewNote coastCard'+(active?' onSea':'')+(lock?' closedSea':'')+'"><div class="seaBand" style="--cove:var(--mw-port'+s+');--horizon:'+(s>=5?19:33)+'%"><div><small>'+(s===3?'무한 해역':String(j+1).padStart(2,'0')+' 해역')+(active?' · 선택 중':lock?' · 잠김':'')+'</small><b>'+seas[s][0]+'</b>'+(s===3?'':chartRating(mask))+'</div><span class="mapLord">'+(s===9?artEm('k6')+artEm('k7'):artEm(kingIcon(s)))+'</span></div>'+
  '<p>'+seaBrief[s]+'</p>'+(s===3?'':'<small class="starGoal'+(mask&4?' done':'')+'">'+(mask&4?'★':'☆')+' '+tasks[j]+'</small>')+
  '<div class="crewBtns">'+(s===3?'':btn('buddy-'+j,artEm(badgeSprite(j,meta.ages6[j]||1))+guides[j][0],'chartPet'))+btn('sailSea-'+s,lock?'이전 해역 필요':active?'선택 중':'해역 선택',active?'lit':'')+'</div></div>'
 }).join('')+'</div>')
}
function podAction(cmd,i){
 if(run)return false;
 switch(cmd){
  case 'menagerie':crewPanel(meta.guide6>=0?meta.guide6:companionId(meta.stage));break;
  case 'coasts':coastPanel();break;
  case 'buddy':crewPanel(i);break;
  case 'previewPet':showAge(crewIndex,i);break;
  case 'crewRunes':runePanel(guides[crewIndex][2]);break;
  case 'sailPet':
   if(meta.ages6[i]&&putMeta(m=>{m.guide6=m.guide6===i?-1:i;return true})){home();crewPanel(i)}
   break;
  case 'growPet':
   if(!growReady(i))toast('달빛 비늘 '+Math.max(0,growCost[meta.ages6[i]]-meta.scales6)+'개 부족');
   else if(putMeta(m=>growGuardian(m,i))){home();crewPanel(i);sound('clear');toast(guides[i][0]+' · '+crewAge(i)+' 성장')}
   break;
  case 'sailSea':
   if(meta.save)return toast('진행 중인 항해를 먼저 마쳐 주세요'),true;
   if(!routes.includes(i))return true;
   if(seaLocked(meta,i))return toast(seas[requiredSea(i)][0]+' 방어 후 개방'),true;
   meta.stage=i;save();home();break;
  case 'demoPet':
   drill.pet=i;drill.age=5;drill.sea=voyages[i];
   drill.pair=runePairs.findIndex(r=>r[0]===guides[i][2]||r[1]===guides[i][2]);drillPanel();break;
  default:return false
 }
 return true
}
function crewLog(v){
 const p=v.guide,i=companionId(v.stage);
 let msg=p?'<b class="podLine">'+artEm(badgeSprite(p.id,p.age))+guides[p.id][0]+' · '+ages[p.age]+(p.guest?' 체험':'')+'</b><p>공격 '+p.casts+'회 · 각성 '+p.ult+'회'+(p.match?'<br><em>'+guides[p.id][4]+' '+p.linked+'회</em>':'')+'</p>':'';
 if(i>=0){
 const z=v.z;
 const stat=[v.highChain+'연속',v.fastReefs+'/'+v.reefsBroken+' 신속 파괴','충돌 '+v.iceHits+'회','낙뢰 '+v.strikes+'회','보스 분화 피해 '+z.volcano+'회','부활·소환 '+z.returns+'마리','회수 '+z.caught+'/'+z.treasure,'반사탄 '+z.bounces+'회',z.together?'동시 격파':'쌍둥이 대기',z.eclipse?'월식 차단':'월식 대기'][i];
 msg+='<small>☆ '+tasks[i]+' · '+stat+'</small>'
 }
 return msg?'<div class="tideReport">'+msg+'</div>':''
}
function podLoot(v,win){
 const i=companionId(v.stage);
 if(i<0||!v.campaign)return '';
 const info=[v.hatched6?artEm(badgeSprite(i,1))+guides[i][0]+' 부화!':v.foundEgg?artEm('k11')+'수호수 알 발견':'',v.scales6?artEm('k12')+'달빛 비늘 +'+v.scales6:'',win?starRow(meta.stars6[v.stage])+' '+(v.starsWon?'새 별 +'+countBits(v.starsWon):''):''].filter(Boolean);
 return info.length?'<div class="podPrize">'+info.map(t=>'<span>'+t+'</span>').join('')+'</div>':''
}
function drillPets(s){
 const i=drill.pet,match=i>=0?guides[i][2]:-1;
 return '<div class="crewKit"><div class="crewBtns">'+btn('trialSea',seas[s][0]+' ›')+btn('trialPet',i<0?'현재 수호수 ›':artEm(badgeSprite(i,drill.age))+guides[i][0]+' ›','podLine')+'</div>'+
 (i>=0?'<div class="crewBtns">'+btn('trialAge',ages[drill.age]+' ›')+btn('trialBond',runeTypes[match][0]+' 룬 맞추기','lit')+'</div>':'')+'</div>'
}
function portSide(){
const ready=canCheck(meta,shownDay),stamp=ready?'<i class="badge" aria-hidden="true"></i>':'<span class="checked" aria-hidden="true">✓</span>';
return '<div class="portSide" role="group" aria-label="항구 바로가기">'+
btn('checkin',prizePic(14)+'출석 보상'+stamp,ready?'ready':'','출석 보상 · '+(ready?'오늘 수령 가능':'오늘 수령 완료'))+
btn('rank-0',prizePic(11)+'랭킹','','항해 랭킹')+'</div>'
}
function home(){
shownDay=localDay();
refitting=false;el('app').classList.remove('refitting');
if(folded)setFold(false);
run=null;effects=[];revealStart=null;shake=blink=0;setOverlay('');el('fight').hidden=true;el('home').hidden=false;lightUp=null;
let s=meta.save?meta.save.stage:meta.stage;meta.stage=s;
let locked=seaLocked(meta,s),noti=canResearch(meta)||pearlsAt(meta).ready>0;
el('home').innerHTML=`<div class="row"><button data-a="shelf-pearl" class="amount" aria-label="진주 상점">${dockPearl}<span id="wallet" class="${meta.pearl>=10000?'longTotal':''}">${formatPearl(meta.pearl)}</span><em>＋</em></button><button data-a="gems" class="amount gem" aria-label="다이아 구매">${dockGem}<span id="diamond" class="${gem(meta)>=10000?'longTotal':''}">${formatPearl(gem(meta))}</span><em>＋</em></button><i class="space"></i>${btn('guide',icon('help'),'round','게임 방법')}${btn('settings',icon('gear'),'round','설정')}</div>
<div class="logo"><h1>달빛 등대</h1><span>MOONWATCH</span></div>
${portSide()}${crewDock()}
<div class="dock"><div class="stage row between">${meta.save?'':btn('prev',icon('left'),'round','이전 해역')}
<div class="space"><span class="kicker">${s===3?'ENDLESS':'SEA  '+String(routes.indexOf(s)+1).padStart(2,'0')}</span><h2>${seas[s][0]}</h2>
<p>${meta.save?(s!==3&&meta.save.mode!==30?'이전 항해 · 파도 ':'진행 중 · 파도 ')+(meta.save.phase==='draft'?meta.save.wave+1:meta.save.wave)+'  ·  내구도 '+meta.save.hp:locked?seas[requiredSea(s)][0]+' 방어 후 개방':s===0&&!meta.wins[0]?'30파도 · 5파도마다 보스 출현':seas[s][1]}</p>${routeDots(s)}</div>${meta.save?'':btn('next',icon('right'),'round','다음 해역')}</div>
${deviceSlot()}
${btn('start',icon(locked?'lock':meta.save?'play':'ship')+(locked?'잠긴 해역':meta.save?'이어하기':'방어 시작'),locked?'main lock':'main')}
<nav>${portNav(noti)}</nav></div>`;
crewHome();
layout()
}
function enter(){
let s=meta.stage;if(seaLocked(meta,s))return toast('이전 해역을 먼저 지켜 주세요');
bulk=1;run=new Voyage(meta,s,Date.now(),meta.save,owned);run.fx=impact;
clearTimeout(messageTimer);el('toast').hidden=true;
el('home').hidden=true;el('fight').hidden=false;el('banner').hidden=true;
el('place').textContent=seas[s][0];effects=[];shake=blink=0;
hud(true);layout();save();
if(run.phase==='evolve')evolvePanel();
else if(run.phase==='lost')defeat();
else if(run.phase!=='live')end(run.phase==='won');
else if(run.campaign)banner(alertText(run));
else if(meta.save&&(run.reef||run.threats))return;
else if(meta.save&&run.boss)banner('파도 '+run.wave+'  ·  심해의 주인 출현');
else if(run.rule)banner('파도 '+run.wave+'  ·  '+warnings[run.rule]);
else if(s>0)banner(['','산호탑을 눌러 집중 공격 · 전류 피해 2배','유빙은 해일로 파괴 · 화상과 칼날도 유효','4파도마다 산호탑과 유빙이 함께 옵니다','전령 조준 · 해일로 낙뢰 차단'][s]);
else banner('파도 '+run.wave+'  ·  '+seas[s][0])
}
function setHTML(id,html){let a=el(id);if(a._v!==html){a._v=html;a.innerHTML=html}}
function hud(full=false){
let v=run;if(!v)return;
let boss=v.enemies.find(e=>e.kind===5&&e.hp>0&&(e.endCast>0||e.roar>0))||v.enemies.find(e=>e.kind===5&&e.hp>0&&e.id===v.focus)||v.enemies.find(e=>e.kind===5&&e.hp>0);
updateHealth(v);
el('progress').firstElementChild.style.width=100*(v.sent-v.enemies.filter(e=>e.kind!==6&&!e.free&&e.hp>0).length)/v.count+'%';
el('boss').hidden=!boss;showBoss(v,boss);if(boss)setHTML('boss','<i style="width:'+100*boss.hp/boss.max+'%"></i><b>'+(boss.roar>0?'포효 차단! 보스를 '+(3-boss.taps)+'번 더 누르세요':bossLabel(v,boss))+'</b>');
setHTML('wave',(v.mass?'빅 ':v.boss?'보스 ':'파도 ')+v.wave+(v.stage===3?'':' / '+v.end));
seaHud(v); workshopPanel(v);
drawSurge(v);
}
function setOverlay(id){
modal=id;
el('home').inert=!!id;
const o=el('overlay');o.hidden=!id;
return o
}
function sheet(id,title,html,close=true){
clearTimeout(messageTimer);el('toast').hidden=true;const o=setOverlay(id);
o.innerHTML='<div class="sheet"><div class="row between"><h2>'+title+'</h2>'+(close?btn('close',icon('x'),'round','닫기'):'')+'</div>'+html+'</div>';
o.firstChild.scrollTop=0;decorate(o.firstChild,id)
}
function hide(){setOverlay('');lastModal='';prev=performance.now()}
const drill={wave:8,form:'nova',final:2,pair:-1,style:0,pet:-1,age:5,sea:-1};
const drillStyles=[['직접 강화',[]],['분광 관통',Array(8).fill(7)],['귀환 전류',Array(8).fill(8)],['연쇄 화상',Array(8).fill(11)],['여진',Array(8).fill(9)],['얼음 파편',Array(8).fill(10)],['회전 참격',Array(8).fill(12)],['광역 집중',[7,9,7,9,7,9,0,0,11,11,11,10,10,10]],['보스 집중',[3,3,3,3,6,6,6,1,1,1,1,1,8,8,8]],['생존 집중',[14,14,14,16,16,16,2,2,2,2,15,15,15]]];
function drillStage(){
if(voyages.includes(drill.sea))return drill.sea;return meta.stage===3||seaLocked(meta,meta.stage)?0:meta.stage}
function drillPanel(){
 const s=drillStage(),k=drill.form,w=drill.wave,r=runePairs[drill.pair];
 const choose=(cmd,t,yes)=>btn(cmd,t,yes?'lit':'');
 const list=(rows,wide=false)=>'<div class="trialOptions'+(wide?' trialPair':'')+'">'+rows.join('')+'</div>';
 sheet('drill','훈련장 · '+seas[s][0],
 '<p>선택한 한 파도를 연습합니다. 훈련용 별빛 2,000개로 정비하고 재개를 누르세요. 진행 중인 항해와 보상, 기록은 유지됩니다.</p>'+
 drillPets(s)+
 '<h3>빅웨이브와 보스</h3>'+[3,5].map(d=>list(Array.from({length:6},(_,i)=>choose('trialWave-'+(i*5+d),i*5+d,w===i*5+d)))).join('')+
 '<p class="forecast">'+w+'파도 · '+(w%5===0?(w===30?seas[s][2]:waveTitles[w-1]):'빅웨이브')+' · '+voyageTable[w-1][0]+'마리</p>'+
 '<h3>등대와 최종 진화</h3>'+list(Object.keys(forms).map(f=>choose('trialForm-'+f,forms[f][0].split(' ')[0],f===k)))+
 list(secondForms[k].map(([t],i)=>choose('trialFinal-'+(i+1),t,drill.final===i+1)),true)+
 '<h3>첫 강화 순서</h3>'+list(drillStyles.map(([t],i)=>choose('trialStyle-'+i,t,drill.style===i)),true)+
 '<h3>룬 시너지</h3>'+btn('trialPair','‹　'+(r?r[2]+' · 1단계 체험':'내 장착 룬')+'　›','wide')+
 (r?'<p>'+runeTypes[r[0]][0]+' ＋ '+runeTypes[r[1]][0]+' · '+r[3]+'</p>':'')+
 btn('trialGo','훈련 준비','main')+'<small>연구와 장치는 현재 상태를 사용합니다. 선택한 강화 비용은 시작 별빛에서 차감합니다.</small>')
}
function beginDrill(){
 const m=JSON.parse(JSON.stringify(meta)),s=drillStage();
 m.save=null;m.plan=0;
 if(drill.pair>=0){
  m.shards=runeTypes.map(()=>1);m.mount=runePairs[drill.pair].slice(0,2)
 }
 const v=new Voyage(m,s,531);
 v.practice=true;v.form=drill.form;v.final=drill.final;v.gold=2000;
if(drill.pet>=0)v.chooseGuide(drill.pet,drill.age);
 v.wave=drill.wave-1;v.newWave();v.charge=100;
 for(const i of drillStyles[drill.style][1])v.upgrade(i);
 v.hp=v.maxHp;
 hide();run=v;bulk=1;run.fx=impact;el('home').hidden=true;el('fight').hidden=false;
 el('place').textContent='훈련장';effects=[];shake=blink=0;
 refitting=false;refit();paint(0)
}
function endDrill(v){
 const won=v.phase==='tested';home();
 sheet('trialEnd',won?'훈련 성공':'훈련 종료','<p>'+v.wave+'파도 · '+v.kills+' / '+v.count+' 처치 · '+v.t.toFixed(1)+'초</p>'+
 (won?'':harmReport(v,true))+runReport(v)+btn('trialGo','같은 조건으로 재도전','main')+btn('trial','훈련 설정','wide')+btn('close','항구로','wide'))
}
function trialAction(cmd,arg){
 if(cmd==='trialLeave'&&run?.practice){home();return}
 if(run)return;
 if(cmd==='trialSea')drill.sea=voyages[(companionId(drillStage())+1)%10];
 if(cmd==='trialPet')drill.pet=(drill.pet+2)%11-1;
 if(cmd==='trialAge')drill.age=1+drill.age%5;
 if(cmd==='trialBond'&&drill.pet>=0)drill.pair=runePairs.findIndex(r=>r[0]===guides[drill.pet][2]||r[1]===guides[drill.pet][2]);
 if(cmd==='trialGo')return beginDrill();
 if(cmd==='trialTest'&&runePairs[+arg])drill.pair=+arg;
 if(cmd==='trialWave')drill.wave=+arg;
 if(cmd==='trialForm')drill.form=arg;
 if(cmd==='trialFinal')drill.final=+arg;
 if(cmd==='trialStyle')drill.style=+arg;
 if(cmd==='trialPair')drill.pair=(drill.pair+2)%(1+runePairs.length)-1;
 drillPanel()
}
function guide(){
const section=(heading,rows)=>'<h3>'+heading+'</h3><div class="stack">'+rows.map(([k,t,s])=>'<div class="block">'+sym(k)+'<div><b>'+t+'</b><small>'+s+'</small></div></div>').join('')+'</div>';
sheet('guide','게임 방법과 훈련',(!run?btn('trial','훈련장 · 빅웨이브와 보스 연습','wide'):'')+'<p>일반 해역은 총 10곳이며 각각 30파도입니다. 3·8·13·18·23·28파도에는 무리가 몰려오고, 5파도마다 보스가 나타납니다.</p>'+
section('수호수와 룬',[
 ['moon','해역에서 알 찾기','3파도를 넘겨 알을 찾고 30파도를 지키면 해당 수호수를 얻습니다. 항구 왼쪽 해역도에서 공략과 목표를 확인하세요.'],
 ['star','수호수 성장','모은 달빛 비늘로 성장시키세요. 수호수마다 맞는 룬을 장착하면 추가 능력이 생깁니다. 룬 두 개의 조합 효과와 함께 쓸 수 있습니다.']
]) +
section('전투 조작',[
 ['power','자동 공격과 집중 공격','등대는 가까운 적을 자동으로 공격합니다. 먼저 쓰러뜨릴 적을 누르면 그 적을 집중 공격합니다.'],
 ['sun','별빛으로 강화하기','공격력과 연사는 제한 없이 올릴 수 있습니다. 길게 누르면 특수 공격의 다음 변화와 현재 효과를 볼 수 있습니다. 초반에는 현상금과 보급으로 후반의 별빛을 준비하세요. 조합 옆 수량 버튼으로 한 번에 강화할 횟수를 정합니다.'],
 ['wave','달빛 해일','오른쪽 아래 원이 시계 방향으로 차오릅니다. 민트색으로 빛날 때 누르면 적을 밀어내고 유빙을 깹니다.'],
 ['pause','정비와 재개','오른쪽 위 정비를 누르면 전투가 멈춥니다. 이때도 하단에서 강화할 수 있습니다. 재개를 누르면 전투가 이어집니다.']
])+
section('이번 항해의 성장',[
 ['split','강화와 조합','조합을 누르면 강화 '+upgrades.length+'종 중 어떤 두 가지를 몇 단계까지 올려야 효과가 발동하는지 알 수 있습니다. 항해를 마치면 남은 별빛과 전투 강화가 사라집니다.'],
 ['split','조합 심화와 룬 시너지','조합을 완성하고 두 항목을 각각 한 단계 더 강화하세요. 진화한 등대에 따라 추가 효과가 달라집니다. 룬 보관함에서 시너지 한 쌍을 함께 장착하면 새 항해부터 추가 효과를 받습니다.'],
['heart','보스와 빅웨이브','붉은 원이 다 차기 전에 달빛 해일로 강타를 끊으세요. 포효 중에는 보스를 3번 누르세요. 빅웨이브의 별빛 표시는 연속 처치로 이미 얻은 별빛의 합계입니다.'],
['moon','축복과 각성','◆ 표시가 있는 강화는 1·3단계에서 축복이 강해지고 5단계에서 각성합니다.'],
 ['ship','등대의 변화와 진화','누적 강화가 '+lightSteps.slice(1).join('·')+'단계에 도달할 때마다 외형이 바뀝니다. 일반 해역은 5·15파도, 끝없는 밤은 4·8파도를 막은 후 진화와 최종 능력을 선택합니다.']
])+
section('항구에서 준비하기',[
 ['pearl','진주와 연구실','파도를 막을 때마다 진주를 얻습니다. 패배해도 진주는 남습니다. 연구 효과는 다음 항해부터 계속 적용됩니다. 연구실의 게임 편의 탭에서 진행 속도를 높일 수 있습니다.'],
 ['orb','보조 장치','1해역을 지키면 공명 렌즈와 해일 축전기, 2해역을 지키면 수호 위성이 열립니다. 하나를 골라 모든 해역에서 사용할 수 있습니다.'],
 ['star','영구 룬','룬 보관함에서 다이아 '+runePrice+'개 또는 광고(하루 3회)로 무작위 룬 조각을 얻습니다. 첫 조각으로 룬이 열리고 누적 '+marksNeeded.slice(1).join('·')+'개에 단계가 오릅니다.'],
 ['chart','과제와 보상','일지에서 일일·주간 과제와 도전 보상을 받으세요. 출석 보상과 랭킹은 항구 오른쪽에서 확인하세요.']
]))
}
function evolvePanel(){
if(run.wave===run.evo2&&run.form)return finalPanel();
el('banner').hidden=true;
let options=Object.entries(forms).map(([k,[name,desc,tip,col,symbol]])=>
`<button data-a="form-${k}" class="item choice" style="--accent:${col};--shade:${col}22"><span class="evoArt"><canvas data-view="${k}" width="176" height="192" aria-hidden="true"></canvas></span><div class="space"><b>${name}</b><small>${desc}</small><small style="color:${col}">${tip}</small><small>심화 · ${schoolBonus[k]}</small></div></button>`
).join('');
sheet('evolve','등대 진화',`<p><em>파도 ${run.wave} 방어 성공</em>　·　진화할 등대를 고르세요.</p>${forecast(run)}<div class="stack">${options}</div><div class="row">${btn('refit','하단 강화 정비','wide')}</div>`,false);showChoices(run);save()
}
function forecast(v){
if(v.campaign)return '<p class="forecast">다음 파도 · '+waveName(v,v.wave+1)+'</p>';
let w=v.wave+1,b=v.stage===3?w%4===0:v.mode===12?w===6||w===12:w===8;
let note=b?'보스 · 거인 사냥과 포효 차단 준비':v.mode===12?warnings[hazard(w,v.stage)]:'';
return note?'<p class="forecast">다음 파도　'+note+'</p>':''
}
function pause(){if(run&&run.phase==='live'&&!refitting)refit()}
function settings(){
sheet('settings','설정 · 7.0.0','<div class="stack">'+[['sound','효과음'],['music','배경 음악'],['shake','화면 흔들림']].map(([k,s])=>btn('set-'+k,s+'<i class="space"></i><em>'+(meta[k]?'켜짐':'꺼짐')+'</em>','item')).join('')+'</div>'+(privacyRequired?btn('adPrivacy','광고 개인정보 설정','wide'):'')+'<p>진행 상황은 이 기기의 현재 브라우저에 저장됩니다. 사이트 데이터를 지우면 기록이 사라집니다.</p><small>MOONWATCH　·　WEB 6.1.1</small>')
}
function baseValue(i,n){
const tech=meta.lab.slice();tech[i]=n;
const v={tech,lv:upgrades.map(()=>0)};
switch(i){
case 0:return valueAt(v,0,0);
case 1:return valueAt(v,1,0)+'회';
case 2:return valueAt(v,2,0);
case 3:return 36+10*n;
case 4:return '+'+2.5*n+'%';
case 5:return valueAt(v,3,0)+'%'
}
}
function marketValue(i,n){
 return ['+'+6*n+'%','+'+2*n,(6+n)+'개·'+Math.round(100+4*n)/100+'%', '−'+n*.5+'%', '+'+n*12+'%', '+'+n*14+'%', '+'+n*10+'%'][i-17]
}
let labTab=0,lastPondRead=-1;
function farmStatus(){
const p=pearlsAt(meta),rate=1+utility(meta,4);
const min=Math.ceil((hour-p.value%hour)/rate/60000);
const next=p.full?'가득 참':min+'분 후 +1';
return '<span>방치 진주 <em>'+p.ready+'개</em><small>'+next+' · 최대 '+(4+utility(meta,3))+'시간</small></span><button data-a="harvest" '+(p.ready?'':'disabled')+'>'+dockPearl+'수령</button>'
}
function paceControl(){
const lv=paceLevel(meta),cap=utility(meta,0);
if(!cap)return '';
return '<div class="paceControl"><span>적용 속도</span><button data-a="pace-down" aria-label="게임 속도 낮추기" '+(lv?'':'disabled')+'>'+icon('left')+'</button><strong>'+speedName(lv)+'</strong><button data-a="pace-up" aria-label="연구한 속도로 높이기" '+(lv===cap?'disabled':'')+'>'+icon('right')+'</button></div>'
}
function lab(last=-1,tab=labTab){
labTab=tab===1?1:0;
const tabs=['전투 · 자원','게임 편의'].map((t,k)=>'<button data-a="study-'+k+'" aria-pressed="'+(k===labTab)+'">'+icon(k?'gear':'power')+t+(k!==labTab&&(canResearch(meta,k)||k&&pearlsAt(meta).ready)?'<i></i>':'')+'</button>').join('');
const note=labTab?'게임을 닫아도 연구가 진행됩니다. 연구 중인 칸을 누르면 해당 연구만 다이아로 즉시 완료할 수 있습니다.':meta.save?'현재 항해는 그대로 유지됩니다. 다음 출항부터 적용됩니다.':'연구한 능력은 새로 출항할 때 모든 해역에 적용됩니다.';
const cards=studyTabs[labTab].map(i=>{
const k=i-6,combat=i<6||i>=17,def=i>=17?market[i-17]:combat?labs[i]:conveniences[k],symbol=combat?def[5]:def[2];
const n=rankOf(meta,i),max=maxOf(i),done=n>=max,cost=researchPrice(meta,i,n),can=!done&&cost<=meta.pearl&&(!labTab||jobs(meta).length<facilities(meta)&&!jobs(meta).some(j=>j[0]===i));
const display=rank=>i>=17?marketValue(i,rank):combat?baseValue(i,rank):utilityText(k,rank);
const diff=display(n)+(done?'':' → <em>'+display(n+1)+'</em>');
const text=isReserved(meta,i)?'다음 연구 예약됨':i===11&&done?'정비에서 설정 · '+plans[autoPlan(meta)]:def[1]+'　'+diff;
const job=jobs(meta).find(j=>j[0]===i),timed=labTab&&!done;
const label=def[0]+' '+n+'단계'+(done?' · 완료':' · 진주 '+cost+'개로 연구');
const row=btn((job?'rush-':'lab-')+i,(i>=17?prizePic([7,10,4,8,12,11,5][i-17],'science'):studyPic(i,'science'))+'<div class="space"><strong>'+def[0]+'</strong><span class="rankno">'+n+' / '+max+'</span><small>'+text+'</small>'+(job?'<small class="busy">'+(job[3]+1)+'번 · <span id="time'+i+'">'+timer(job[2]-Date.now())+'</span></small>':timed?'<small>'+spanText(duration(meta,i))+' 연구</small>':'')+studyPath(n,max)+'</div><b>'+(done?'완료':job?'진행 중':dockPearl+formatPearl(cost))+'</b>','item labrow'+(can?' available':'')+(i===last?' last':'')+(done?' maxed':job?' running':''),job?def[0]+' 즉시 완료':label);
return (i===17?'<h3>자원 연구</h3>':i===12?'<h3>룬 연구</h3>':i===6?'<h3>편의 연구</h3>':'')+row+(i===6?paceControl():'')
}).join('');
const desc=labTab?'<p class="labnote">연구비 할인은 전투·자원 연구와 별빛 저금통에 적용됩니다. 시작 별빛과 파도 보너스는 다음 출항부터 적용됩니다. 룬 연구도 다음 출항부터 적용됩니다. 방치 진주는 게임을 닫아도 쌓입니다.</p>':'';
const pond=labTab?'<div id="jobsBar">'+jobsBar()+'</div><div class="farm" id="farm">'+farmStatus()+'</div>':studyProgress();
const bank='<span class="labBalance" aria-label="보유 진주 '+meta.pearl+'개">'+dockPearl+'<strong class="shop-balance">'+formatPearl(meta.pearl)+'</strong></span>';
sheet('lab','연구실'+bank,'<div class="labtabs" role="group" aria-label="연구 분야">'+tabs+'</div><div id="studies">'+pond+(labTab&&!isPlay?portGrid(portBtn('queue','연구 예약'+(meta.waiting?.length?' · '+meta.waiting.length+'건':'')),portBtn('tactic','맞춤 자동 강화')):'')+'<div class="labgrid">'+cards+'</div>'+portNote()+'<p class="labnote">'+note+'</p>'+desc+'</div>');
el('overlay').firstChild.classList.add('labSheet');
lastPondRead=Date.now()
}
function studyAction(cmd,arg){
if(run||modal!=='lab')return;
const top=el('studies').scrollTop;
if(cmd==='study')return lab(-1,+arg);
let i=-1;
const before=JSON.stringify(meta);
if(cmd==='harvest'){
if(!pearlsAt(meta).ready)return;
bankIdle(meta,true)
}else if(cmd==='pace'){
meta.pace=clamp(paceLevel(meta)+(arg==='up'?1:-1),0,utility(meta,0))
}else if(cmd==='lab'){
i=Number(arg);if(!studyTabs[labTab].includes(i))return;
const n=rankOf(meta,i),cost=researchPrice(meta,i,n);
if(n>=maxOf(i))return toast('최대 단계입니다');
if(labTab&&isReserved(meta,i))return toast('이미 다음 연구로 예약했습니다');
if(labTab&&jobs(meta).length>=facilities(meta))return jobDialog(i);
if(meta.pearl<cost)return toast('진주 '+formatPearl(cost-meta.pearl)+'개 부족 · 전투 보상이나 상점에서 획득');
if(labTab)return jobDialog(i);
spend(meta,cost);raiseStudy(meta,i);
}else return;
save();if(!saved){meta=JSON.parse(before);return toast('저장 실패 · 변경을 취소했습니다')}
wallet();paintKey='';if(cmd!=='pace')sound('buy');
lab(i);el('studies').scrollTop=top;
}
function stats(){
let v=run;sheet('stats','전투 정보',`${watchLog(v)}${benefitText(v)}${gearStatus(v)}${voyageSummary(v,true)}<p><small>이번 항해의 능력치　·　진행 ${speedText(playRate(v))}배</small><br>공격력 <em>${v.power}</em>　초당 <em>${v.rate}</em>회　치명타 <em>${Math.round(v.critical*10000)/100}%</em></p>
<div class="block">${sym('heart')}<div>내구도 ${v.hp} / ${v.maxHp}<small>보강 ${v.lv[2]}회　·　획득 진주 ${v.earned}</small></div></div>${v.form?'<div class="block">'+sym(forms[v.form][4],forms[v.form][3])+'<div>'+forms[v.form][0]+'<small>'+forms[v.form][1]+'</small></div></div>':'<p>파도 '+v.evo1+' 이후 등대가 진화합니다.</p>'}<p>이번 파도 방어 보상　<em>${icon('pearl')} +${v.practice?0:v.waveReward}</em></p>${v.autoBought?'<p>자동 강화 '+v.autoBought+'회 · 최근 '+upgrades[v.autoLast][0]+'</p>':''}${combatReport(v)}<h3>강화로 얻은 효과</h3>${traitList(v)}`);showWatchLog(v)
}
function end(win=false,quit=false){
trackProgress(meta,run,localDay());
giveGuardian(meta,run,win);
const placement=logScore(meta,run,win,localDay());
let v=run,extra=owned.includes('captain')?Math.floor(v.earned/4):0;resultTotal=v.earned+extra;meta.pearl+=resultTotal;meta.save=null;run=null;save();home();
if(placement&&ranking)try{ranking.submit(v.stage,win?v.end:v.wave-1,v.kills)}catch{toast('내 기록에만 저장했습니다')}
const done=win?v.end:Math.max(0,v.wave-1),canStudy=canResearch(meta);
const milestone=v.stage===10?'달빛이 돌아왔습니다':v.stage>=4?seas[v.stage+1][0]+' 개방':['공명 렌즈와 해일 축전기 개방 · 장치 +2까지','수호 위성 개방 · 장치 +4까지','장치 +6 · 폭풍 해구와 끝없는 밤 개방','','폭풍 해구 도전 과제 달성'][v.stage];
const prompt=win&&v.stage===10?'월식이 끝났습니다. 열 해역에 다시 달이 떴습니다.':win?'다음 해역 · '+seas[nextSea(v.stage)][0]+(meta.wins[v.stage]===1?'<br>'+milestone:''):canStudy?'진주로 연구실에서 강화할 수 있습니다.':resultTotal?'획득한 진주는 다음 항해에도 남습니다.':'첫 파도를 막고 진주를 모아 보세요.';
const again=win&&v.stage===10?btn('buddy-9','월광룡 보기','main'):btn(win?'advance':'start',icon('play')+(win?'다음 해역':'다시 도전'),'main');
const research=btn('lab',icon('lab')+'연구실','wide'+(canStudy?' researchNow':''));
const more=resultTotal?videoBtn('double','<span>'+(hasPass()?'이용권으로':'광고로')+' 2배<small>진주 +'+resultTotal.toLocaleString()+' 추가</small></span>','twofold'):'<span class="nextPay">첫 파도 방어 시<br>진주 +'+v.waveReward+'</span>';
const summary=lastWatch(v,done)+'<div class="pearlPayout">'+pearlCount(resultTotal)+'<div id="resultReward">'+more+'</div></div>';
const bonus=(v.pearlBonus?'파도 보너스 +'+v.pearlBonus+'　':'')+(extra?'후원 보너스 +'+extra:'');
const controls=podLoot(v,win)+(!win&&!quit?harmReport(v,true):'')+'<p id="studyPrompt">'+prompt+'</p><div class="run-actions">'+research+again+'</div>'+(win?deviceSlot():'');
const records='<details class="afterLog"><summary>'+icon('chart')+'전투 기록</summary><div class="reportInside"><div class="shipRecord"><canvas id="arrival" width="672" height="176" aria-label="이번 항해의 등대"></canvas><p>누적 강화 <em>'+towerParts(v).total+'단계</em>'+(v.form?'　'+forms[v.form][0]:'')+'</p></div>'+(bonus?'<p class="payNotes">획득 진주에 포함된 보너스<br><em>'+bonus+'</em></p>':'')+combatReport(v)+voyageSummary(v)+(placement?'<p class="scoreHint">항구의 일지에서 랭킹을 확인하세요.</p>':'')+'</div></details>';
endPanel(v,win?'방어 성공':quit?'항해 종료':'방어 종료',placement||'<small>파도 '+v.wave+' · '+(quit?'항구 귀환':'항해 기록')+'</small>',summary+controls+'<div class="portFoot">'+records+btn('close',icon('ship')+'항구로','harborBack')+'</div>',win?'victory':'');
drawVoyage(v,win)
}
function closePanel(){
if(viewing){if(modal==='granted')finishReward();else cancelReward();return}
if(modal.startsWith('mw'))return bayExit();
if(modal==='charge')return gemPanel();
if(modal==='jobStart'||modal==='rush')return backLab();
if(['runeBuy','buyShard','shardResult','swapRune','rackPick'].includes(modal))return runePanel();
if(modal==='gear')return closeDevices();
if(modal==='defeat')return;
if(['offer','confirmDemo','delivered'].includes(modal))return returnShop();
if(modal==='evolve')return;
if(!run){hide();home();return}
if(refitting)return hide();
if(modal!=='pause'){
if(run.phase==='evolve')return evolvePanel();
if(modal==='quit'){hide();return pause()}
}
hide()
}
function act(a){
let [cmd,arg]=a.split('-');
if(podAction(cmd,+arg))return;
if(cmd.startsWith('trial'))return trialAction(cmd,arg);
if(run?.practice&&['supply','end','dock','quit','plan','start','advance'].includes(cmd))return;
if(rewardAction(cmd,arg))return;
tickStudy(true);
if(cmd==='mw')return bayAction(arg);
if(extraAction(cmd,arg))return;
if(hubAction(cmd,arg))return;
if(cmd==='targetCall'&&run&&!modal&&!refitting){const e=run.stormCaller;if(e){run.aim(e.id);hud()}return}
if(cmd==='ascend'&&modal==='evolve'&&run?.ascend(+arg)){beginReveal(run);hide();hud(true);layout();sound('clear');banner(secondForms[run.form][run.final-1][0]+' 최종 진화');save();return}
if(storeAction(cmd,arg))return;
if(cmd==='gear'&&!run)return openDevices();
if(cmd==='equip'||cmd==='tune')return fitDevice(cmd,+arg);
if(cmd==='fold'&&run){setFold(!folded);return}
if(cmd==='refit')return refit();
if(cmd==='bulk')return nextQuantity();
if(cmd==='tab')return switchTab(+arg);
if(cmd==='goal'&&run&&combos[+arg]){
 run.goal=run.goal===+arg?-1:+arg;hide();
 const t=shops.findIndex(tab=>tab[3].some(i=>isTarget(run,i)));if(t>=0)switchTab(t);else{hud();save()}return
}
if(cmd==='links'){lastModal='';return linksPanel()}
if(cmd==='jump'){hide();switchTab(shops.findIndex(g=>g[3].includes(+arg)));return inspectUpgrade(+arg)}
if(cmd==='buy'){if(quote(run,+arg,bulk).can){hide();buyUpgrade(+arg)}return}
if(cmd==='close')return closePanel();
if(cmd==='start'||cmd==='advance'){hide();if(cmd==='advance')meta.stage=nextSea(meta.stage);enter();return}
if(cmd==='prev'||cmd==='next'){meta.stage=stepSea(meta.stage,cmd==='prev'?-1:1);home();save();return}
if(cmd==='guide'||cmd==='settings'||cmd==='stats'||cmd==='relics'){
lastModal=modal;
if(cmd==='guide')guide();else if(cmd==='settings')settings();else stats();return
}
if(cmd==='set'){meta[arg]=!meta[arg];settings();save();return}
if(cmd==='lab'&&arg===undefined&&!run)return lab(-1,0);
if(['lab','pace','study','harvest'].includes(cmd))return studyAction(cmd,arg);
if(cmd==='plan'&&run&&refitting&&utility(meta,5)){
meta.plan=(autoPlan(meta)+1)%(portRight(meta,'tactic')&&meta.strats?.[meta.activeStrat]?5:4);
run.autoStep=0;run.autoIn=1.5;save();hud();return
}
if(!run)return;
if(cmd==='pause')return refitting?refit():pause();
if(cmd==='dock'){save();hide();home();return}
if(cmd==='quit'){sheet('quit','항해를 끝낼까요?','<p>지금까지 얻은 진주 '+run.earned+'개를 받고 항구로 돌아갑니다. 이번 전투의 강화는 사라집니다.</p>'+btn('end','진주 받고 끝내기','wide')+btn('close','취소','wide subtle'),false);return}
if(cmd==='end')return end(false,true);
if(cmd==='form'){
beginReveal(run);run.evolve(arg);hide();hud(true);layout();sound('clear');banner(forms[arg][0]+' 진화 완료');save();return
}
if(cmd==='surge'){
if(refitting||run.phase!=='live')return;
if(!run.surge())toast(run.charge<100?'충전 중 · 적을 처치하면 더 빨라집니다':'적이 나타나면 발동할 수 있습니다');
else save();
hud();return
}
if(cmd.startsWith('up'))return buyUpgrade(Number(cmd.slice(2)))
}
el('app').addEventListener('click',ev=>{
if(performance.now()<suppressUntil)return;let target=ev.target.closest('button');if(!target||!target.isConnected)return;
if(!el('overlay').hidden&&!el('overlay').contains(target))return;
awaken();sound('tap');act(target.dataset.a)
});
canvas.addEventListener('pointerdown',ev=>{
if(!run||modal||refitting||run.phase!=='live')return;
let b=canvas.getBoundingClientRect(),x=(ev.clientX-b.left-vw/2)/scale,y=(ev.clientY-b.top-vh/2)/scale;
if(run.supply&&Math.hypot(run.supply.x-x,run.supply.y-y)<30){run.collect();hud();return}
let roar=run.enemies.find(e=>(e.roar>0||e.endCast>0)&&Math.hypot(e.x-x,e.y-y)<50);if(roar){run.aim(roar.id);return}
const reef=run.reef;
if(reef&&Math.hypot(reef.x-x,reef.y-y)<30){run.aim(reef.id);hud();sound('tap');return}
let dist=31,focus=0;for(let e of run.enemies){let d=Math.hypot(x-e.x,y-e.y);if(d<dist){dist=d;focus=e.id}}
run.aim(focus);if(focus)sound('tap')
});
function background(){
if(run&&run.phase==='live'&&!modal&&!refitting)pause();else save();
if(viewing)viewing.prev=0;
if(ac)ac.suspend().catch(()=>{})
}
window.gamePause=background;
window.gameBack=()=>{if(modal)closePanel();else if(refitting)refit();else if(run)pause();else return true;return false};
document.addEventListener('visibilitychange',()=>{if(document.hidden)background();else prev=performance.now()});
window.addEventListener('pagehide',background);
window.addEventListener('resize',layout);
window.addEventListener('keydown',e=>{if(e.code==='Escape')window.gameBack()});
function frame(now){
if(now-prev<(run?15:31)&&paintKey){requestAnimationFrame(frame);return}
let dt=clamp((now-prev)/1000,0,.1);prev=now;
tickStudy();
if(shownDay!==localDay()){if(!run&&!modal)home();else if(modal==='gems')gemPanel();else if(modal==='shop'&&(shelf==='support'||shelf==='pearl')){rememberShop();returnShop()}else if(modal==='checkin')checkinPanel();else if(modal==='ranks')rankPanel()}
if((modal==='runes'||modal==='journal')&&shownDay!==localDay()){if(modal==='runes')runePanel();else journalPanel()}
if(modal==='lab'&&labTab===1&&Date.now()-lastPondRead>=1000){lastPondRead=Date.now();setHTML('farm',farmStatus())}
music(dt);
if(!modal&&!refitting)clock+=dt;
if(run&&!modal&&!refitting){
const before=run.wave;let left=dt*playRate(run);
while(left>0&&run.phase==='live'){let step=Math.min(1/40,left);run.tick(step);left-=step}
if(run.practice&&run.phase!=='live')endDrill(run);
else if(run.phase==='lost')defeat();
else if(run.phase==='won')end(true);
else if(run.phase==='evolve'){hud();evolvePanel()}
else if(before!==run.wave){
stamp=now;hud();save();frame.saved=now;
if(run.campaign){
 if(run.stage===10&&run.wave===29)banner(alertText(run));
 else if(before%5===3&&run.recentChain>1)banner(run.recentChain+'연속 처치 · 별빛 +'+run.recentGold);
 else banner(alertText(run))
}else if(run.boss||run.rule)banner('파도 '+run.wave+'  ·  '+(run.boss?'보스 출현':warnings[run.rule]));
}else if(now-stamp>=90){stamp=now;hud();if(now-(frame.saved||0)>2200){save();frame.saved=now}}
}
if(!modal&&!refitting||paintKey===''||!frame.drawn){paint(modal||refitting?0:dt);frame.drawn=true}
requestAnimationFrame(frame)
}
initShop();home();initRewards();if(!saved)toast('이 환경에서는 진행 상황을 저장할 수 없습니다');requestAnimationFrame(frame);
new ResizeObserver(()=>layout()).observe(surface);
})().then(()=>document.getElementById('launch').hidden=true).catch(error=>{console.error(error);showLoadError()});
