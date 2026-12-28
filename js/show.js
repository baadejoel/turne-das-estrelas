/* Dança, ritmo e pontuação do show */
let run=null;
const PO=[[13,-6,13,-6,0],[48,-98,48,-98,0],[152,34,152,34,0],[155,8,48,-98,-4],[48,-98,155,8,4],[95,12,95,12,0],[88,80,30,20,5],[30,20,88,80,-5]];
const CH=[0,6,0,7,1,3,1,4],CC=[2,5,2,1,3,4,2,2];
const pose=(e,p)=>{const q=(c,v)=>e.querySelector(c).setAttribute('transform',v);q('.a0',`rotate(${p[0]})`);q('.f0',`translate(0 42) rotate(${p[1]})`);q('.a1',`rotate(${p[2]})`);q('.f1',`translate(0 42) rotate(${p[3]})`)};
/* ---------- show ---------- */
const LC=['#ff5f9c','#ffe05c','#5fe0c4'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* coluna do ritmo que cada integrante acompanha; em dupla, a do meio é do mascote */
const lane=(i,n)=>Math.floor((i+.5)/n*3);
const fila2=f=>S.m.map((g,i)=>`<div>${doll(f&&S.f2&&S.f2[i]?{...g,...S.f2[i]}:g)}</div>`).join('');
const palco=f=>`<div id="dance">${fila2(f)}</div><div class="mst" style="left:${S.m.length%2?100/S.m.length*((S.m.length-1)/2):50}%">${mascote(S.mas)}</div>`;
const publico=()=>`<div class="pub">${[0,1].map(q=>`<svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${q?'':`<defs><g id="lsG">${stick(S.ls,1)}</g></defs>`}${[0,1,2,3,4,5].map(i=>{const x=60+q*100+i*200;return `<path d="M${x-30} 170Q${x-28} 128 ${x} 126Q${x+28} 128 ${x+30} 170Z" fill="#2b0a1b"/><path d="M${x+26} 170L${x+44} 112" stroke="#2b0a1b" stroke-width="14" stroke-linecap="round"/><use href="#lsG" transform="translate(${x+20} 4) scale(.56)"/>`}).join('')}</svg>`).join('')}</div>`;
function prep(){fig(0);cala();const s=atual(),m=musica();S.sh.co=new Set(S.pal.cor).size>=5?1:0;go('show');$('stage').innerHTML=bg(s,1)+palco()+(S.pal.tr?`<div id="dance2" hidden>${fila2(1)}</div>`:'')+'<canvas id="efx"></canvas>'+publico()+'<div id="clar"></div><div id="flsh"></div>';$('clic').hidden=true;$('combo').hidden=true;$('pause').textContent='Sair';
$('msg').hidden=false;$('msg').innerHTML=`<h1>${m.n}</h1><p>${s.c}. Toque na coluna quando a bolinha chegar no círculo. ${esc(S.g.n)}, é com vocês!</p><p>Toque na câmera para tirar até três fotos. No refrão, com a pose firme, elas ficam perfeitas.</p><button class="go" id="st1">Tocar a música</button><button class="alt" id="st0">Só assistir ao show</button>`;size();draw(-9)}
/* move os integrantes e o mascote conforme a batida */
function danca(els,ms,bt,pz,extra){const c=corpo(bt),bob=Math.abs(Math.sin(bt*Math.PI));if(ms)ms.style.transform=`translateX(-50%) translateY(${calm?0:-bob*7-(extra?extra(-1):0)*24}%) rotate(${calm?0:Math.sin(bt*Math.PI)*5}deg)`;
els.forEach((e,i)=>{if(pz)pose(e.firstElementChild,c.p);e.style.transform=calm?'':`translate(${c.x.toFixed(2)}%,${(-(bob*1.4+c.j+(extra?extra(i):0)*5)).toFixed(2)}%) rotate(${c.p[4].toFixed(2)}deg) scaleX(${(Math.abs(c.g)<.08?.08:c.g).toFixed(3)})`})}
let cv=$('trk'),cx=cv.getContext('2d'),w=0,h=0;
function size(){const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0)}
new ResizeObserver(()=>{if(typeof view!='undefined'&&view=='show'){size();draw(run?run.t:-9)}}).observe(cv);
function start(play){const M=musica(),f=M.arq?M:null;$('msg').innerHTML='<h1>Afinando os instrumentos...</h1>';
audio().then(()=>f?carrega(f).catch(()=>null):null).then(b=>{if(view!='show'||run)return;const bpm=100,e=30/bpm;let notes,r;if(b)notes=f.no.map(n=>({t:n[0],L:n[1],h:0}));else{notes=[];SONG.forEach((q,i)=>q&&q.forEach((m,j)=>{if(m&&j%4==0){let L=[0,2,1][m%3];const pv=notes[notes.length-1];if(pv&&pv.L==L&&(i+j)%3)L=(L+1)%3;notes.push({t:(i*8+j)*e,L,h:0})}}))}
$('msg').hidden=true;$('pause').textContent='Pausar';$('combo').hidden=!play;$('clic').hidden=false;const t0=ac.currentTime+.35;
run=r={play,f:b?f:null,e,notes,n:0,t0,t:-1,cb:0,sc:0,fx:[],hop:[-9,-9,-9],flash:[-9,-9,-9],end:b?f.dur:SONG.length*8*e+.3,co:b?f.co:[[80*e,144*e],[176*e,240*e]],bi:0,els:[...$('dance').children],ms:$('stage').querySelector('.mst'),lp:0,pb:$('stage').querySelector('.pub'),paused:false,tr:0,fot:[],av:null,E:{p:[]},cx:$('efx').getContext('2d'),fxs:calm?[]:S.pal.fx.slice(0,maxFx()),cor:LZ[S.pal.luz][1]};
if(b){const s=ac.createBufferSource();s.buffer=b;s.connect(master);s.start(t0)}else{run.tm=setInterval(feed,50);feed()}hudF();requestAnimationFrame(frame)}).catch(()=>{prep()})}
function feed(){if(!run||run.paused)return;while(run.n<SONG.length*8&&run.t0+run.n*run.e<ac.currentTime+.25){step(run.n,Math.max(ac.currentTime,run.t0+run.n*run.e),run.e);run.n++}}
/* batida atual, com fração; nas faixas, segue as batidas marcadas uma a uma */
function batida(r,t){if(!r.f)return Math.max(0,t/(r.e*2));const b=r.f.b;while(r.bi<b.length-2&&t>=b[r.bi+1])r.bi++;const i=r.bi,v=i+(t-b[i])/(b[i+1]-b[i])-r.f.ph;return Math.max(0,r.f.id=='feira'?v/2:v)}
function frame(){const r=run;if(!r||r.paused)return;r.t=ac.currentTime-r.t0-(ac.outputLatency||0)-S.off/1000;const t=r.t,now=performance.now(),dt=Math.min(.06,(now-(r.un||now))/1000);r.un=now;
for(const n of r.notes)if(!n.h){if(r.play){if(t-n.t>.22){n.h=-1;r.cb=0}}else if(t>=n.t){n.h=1;r.hop[n.L]=t;r.fx.push({L:n.L,t,x:''})}}
const bt=batida(r,t),ch=r.co.some(c=>t>=c[0]&&t<c[1]),bar=Math.floor(bt/4),nb=bar!=r.bar;r.bar=bar;
const ult=r.co[r.co.length-1][0]-.12;if(!r.tr&&t>=ult){r.tr=1;const d=$('dance2');if(d){$('clar').classList.add('vai');$('dance').hidden=true;d.hidden=false;r.els=[...d.children]}}
const pz=now-r.lp>21;if(pz)r.lp=now;const pulo=L=>Math.sin(Math.max(0,1-(t-r.hop[L])/.3)*Math.PI),N=S.m.length;danca(r.els,r.ms,bt,pz,i=>i<0?(N==2?pulo(1):0):pulo(lane(i,N)));
r.els.forEach((e,i)=>{const sing=t-r.hop[lane(i,N)]<.3;if(e.sg!==sing){e.sg=sing;e.querySelector('.mo').setAttribute('d',sing?'M111 118Q120 114 129 118Q129 132 120 132Q111 132 111 118Z':'M109 117Q120 133 131 117Q120 121 109 117Z')}});
if(pz){luzes($('stage'),bt);const c=r.cx.canvas,W=c.clientWidth,H=c.clientHeight;if(c.width!=W||c.height!=H){c.width=W;c.height=H}efeitos(r.cx,W,H,r.E,t,Math.min(.06,(now-(r.ue||now))/1000),ch,nb||r.nb,r.fxs,r.cor);r.ue=now;r.nb=0}else if(nb)r.nb=1;
r.pb.classList.toggle('on',ch);if(ch&&!calm){const bob=Math.abs(Math.sin(bt*Math.PI)),v=Math.sin(bt*Math.PI)*5;r.pb.children[0].style.transform=`translateY(${-bob*6}%) rotate(${v*.4}deg)`;r.pb.children[1].style.transform=`translateY(${-6+bob*6}%) rotate(${-v*.4}deg)`}
draw(t);const av=r.av&&t<r.av[1];$('combo').hidden=!r.play&&!av;$('combo').textContent=av?r.av[0]:r.cb>2?`${r.cb} seguidas!`:'No ritmo!';
if(t>r.end)return finish();requestAnimationFrame(frame)}
function draw(t){const r=run,cw=w/3,ty=h-Math.min(56,h*.24),R=Math.min(34,cw*.24,h*.17),lead=1.7;cx.fillStyle='#43102b';cx.fillRect(0,0,w,h);
for(let i=0;i<3;i++){const x=cw*(i+.5);if(r&&t-r.flash[i]<.15){cx.fillStyle=LC[i]+'44';cx.fillRect(cw*i,0,cw,h)}cx.fillStyle='#5b1a3c';cx.fillRect(x-R*.35,0,R*.7,ty);cx.lineWidth=5;cx.strokeStyle=LC[i];cx.fillStyle='#2b0a1b';cx.beginPath();cx.arc(x,ty,R,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.textAlign='left';cx.font='600 16px Fredoka,sans-serif';const nm=S.m.length==2&&i==1?[S.mas.n]:S.m.filter((_,k)=>lane(k,S.m.length)==i).map(g=>g.n);if(cw>200)nm.forEach((q,k)=>cx.fillText(q,x+R+12,ty+6+(k-(nm.length-1)/2)*20,cw/2-R-16))}
if(!r)return;for(const n of r.notes){const d=n.t-t;if(n.h||d>lead||d<-.25)continue;const x=cw*(n.L+.5),y=ty*(1-d/lead);cx.fillStyle=LC[n.L];cx.beginPath();cx.arc(x,y,R*.82,0,7);cx.fill();cx.fillStyle='#ffffffcc';cx.beginPath();cx.arc(x-R*.26,y-R*.28,R*.18,0,7);cx.fill()}
r.fx=r.fx.filter(f=>t-f.t<.5);cx.textAlign='center';for(const f of r.fx){const a=(t-f.t)/.5,x=cw*(f.L+.5);cx.globalAlpha=1-a;cx.strokeStyle=LC[f.L];cx.lineWidth=6*(1-a)+1;cx.beginPath();cx.arc(x,ty,R*(1+a),0,7);cx.stroke();if(f.x){cx.fillStyle='#fff';cx.font='700 22px Fredoka,sans-serif';cx.fillText(f.x,x,ty-R-12-a*16)}cx.globalAlpha=1}}
function tap(L){const r=run;if(!r||r.paused||!r.play)return;const t=ac.currentTime-r.t0-(ac.outputLatency||0)-S.off/1000;r.flash[L]=t;let b=null;for(const n of r.notes)if(!n.h&&n.L==L&&Math.abs(n.t-t)<.22&&(!b||Math.abs(n.t-t)<Math.abs(b.t-t)))b=n;
if(!b)return;const g=Math.abs(b.t-t)<.11;b.h=1;r.sc+=g?1:.7;r.cb++;r.hop[L]=t;r.fx.push({L,t,x:g?'Ótimo!':'Bom!'})}
function stop(){if(run){clearInterval(run.tm);run=null}if(ac){ac.suspend();ac.close();ac=null}}
function pauseShow(){if(!run)return;if(!run.paused){run.paused=true;ac.suspend();$('msg').hidden=false;$('msg').innerHTML='<h1>Pausa</h1><button class="go" id="cont">Continuar</button><button class="alt" id="quit">Sair do show</button>'}}
function finish(){const r=run,l=lookT(),m=r.play?Math.round(r.sc/r.notes.length*100):50;stop();S.sh.play=r.play;S.sh.fe=Math.max(0,...r.fot.map(f=>f.st));encerra(m,l);guardaFotos(r);S.sh.fim.cor=temCor(S.sh);save();go('res')}
