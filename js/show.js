/* Dança, ritmo e pontuação do show */
let run=null;
const PO=[[13,-6,13,-6,0],[48,-98,48,-98,0],[152,34,152,34,0],[155,8,48,-98,-4],[48,-98,155,8,4],[95,12,95,12,0],[88,80,30,20,5],[30,20,88,80,-5]];
const CH=[0,6,0,7,1,3,1,4],CC=[2,5,2,1,3,4,2,2];
const pose=(e,p)=>{const q=(c,v)=>e.querySelector(c).setAttribute('transform',v);q('.a0',`rotate(${p[0]})`);q('.f0',`translate(0 42) rotate(${p[1]})`);q('.a1',`rotate(${p[2]})`);q('.f1',`translate(0 42) rotate(${p[3]})`)};
/* ---------- show ---------- */
const LC=['#ff5f9c','#ffe05c','#5fe0c4'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* coluna do ritmo que cada integrante acompanha; em dupla, a do meio é do mascote */
const lane=(i,n)=>Math.floor((i+.5)/n*3);
const palco=()=>`<div id="dance">${S.m.map(g=>`<div>${doll(g)}</div>`).join('')}</div><div class="mst" style="left:${S.m.length%2?100/S.m.length*((S.m.length-1)/2):50}%">${mascote(S.mas)}</div>`;
const publico=()=>`<div class="pub">${[0,1].map(q=>`<svg viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${q?'':`<defs><g id="lsG">${stick(S.ls,1)}</g></defs>`}${[0,1,2,3,4,5].map(i=>{const x=60+q*100+i*200;return `<path d="M${x-30} 170Q${x-28} 128 ${x} 126Q${x+28} 128 ${x+30} 170Z" fill="#2b0a1b"/><path d="M${x+26} 170L${x+44} 112" stroke="#2b0a1b" stroke-width="14" stroke-linecap="round"/><use href="#lsG" transform="translate(${x+20} 4) scale(.56)"/>`}).join('')}</svg>`).join('')}</div>`;
function prep(){const s=SHOWS[S.cur];go('show');$('stage').innerHTML=bg(s,1)+palco()+publico();$('combo').hidden=true;$('pause').textContent='Sair';
$('msg').hidden=false;$('msg').innerHTML=`<h1>${s.c}</h1><p>Toque na coluna quando a bolinha chegar no círculo. ${esc(S.g.n)}, é com vocês!</p><button class="go" id="st1">Tocar a música</button><button class="alt" id="st0">Só assistir ao show</button>`;size();draw(-9)}
let cv=$('trk'),cx=cv.getContext('2d'),w=0,h=0;
function size(){const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0)}
new ResizeObserver(()=>{if(typeof view!='undefined'&&view=='show'){size();draw(run?run.t:-9)}}).observe(cv);
function start(play){const s=SHOWS[S.cur],e=30/s.bpm,notes=[];SONG.forEach((b,i)=>b&&b.forEach((m,j)=>{if(m&&(s.lv==0?j%4==0:s.lv==1?j%2==0:1)){let L=[0,2,1][m%3];const pv=notes[notes.length-1];if(pv&&pv.L==L&&(i+j)%3)L=(L+1+j%2)%3;notes.push({t:(i*8+j)*e,L,h:0})}}));
$('msg').hidden=true;$('pause').textContent='Pausar';$('combo').hidden=!play;
audio().then(()=>{run={play,s,e,notes,n:0,t0:ac.currentTime+.25,t:-1,cb:0,sc:0,fx:[],hop:[-9,-9,-9],flash:[-9,-9,-9],end:SONG.length*8*e+.3,els:[...$('dance').children],ms:$('stage').querySelector('.mst'),lp:0,pb:$('stage').querySelector('.pub'),paused:false};run.tm=setInterval(feed,50);feed();requestAnimationFrame(frame)}).catch(()=>{$('msg').hidden=false})}
function feed(){if(!run||run.paused)return;while(run.n<SONG.length*8&&run.t0+run.n*run.e<ac.currentTime+.25){step(run.n,Math.max(ac.currentTime,run.t0+run.n*run.e),run.e);run.n++}}
function frame(){const r=run;if(!r||r.paused)return;r.t=ac.currentTime-r.t0-(ac.outputLatency||0)-S.off/1000;const t=r.t;
for(const n of r.notes)if(!n.h){if(r.play){if(t-n.t>.22){n.h=-1;r.cb=0}}else if(t>=n.t){n.h=1;r.hop[n.L]=t;r.fx.push({L:n.L,t,x:''})}}
const bt=Math.max(0,t/(r.e*2)),k=Math.floor(bt),bar=k>>2,ch=bar>=10&&bar<18||bar>=22,seq=ch?CC:CH,a=PO[k?seq[(k-1)%8]:0],b=PO[bar<1?0:seq[k%8]],q=Math.min(1,(bt-k)/.38),z=q*q*(3-2*q),p=a.map((v,i)=>v+(b[i]-v)*z),bob=Math.abs(Math.sin(bt*Math.PI));
const now=performance.now(),pz=now-r.lp>21;if(pz)r.lp=now;const mj=S.m.length==2?Math.max(0,1-(t-r.hop[1])/.3):0;r.ms.style.transform=`translateX(-50%) translateY(${calm?0:-bob*7-Math.sin(mj*Math.PI)*24}%) rotate(${calm?0:Math.sin(bt*Math.PI)*5}deg)`;
r.els.forEach((e,i)=>{if(pz)pose(e.firstElementChild,p);const ln=lane(i,S.m.length),j=Math.max(0,1-(t-r.hop[ln])/.3),up=calm?0:bob*1.6+Math.sin(j*Math.PI)*5;e.style.transform=`translateY(${-up}%) rotate(${calm?0:p[4]}deg)`;const mo=e.querySelector('.mo'),sing=t-r.hop[ln]<.3;if(e.sg!==sing){e.sg=sing;mo.setAttribute('d',sing?'M111 118Q120 114 129 118Q129 132 120 132Q111 132 111 118Z':'M109 117Q120 133 131 117Q120 121 109 117Z')}});
r.pb.classList.toggle('on',ch);if(ch&&!calm){const v=Math.sin(bt*Math.PI)*5;r.pb.children[0].style.transform=`translateY(${-bob*6}%) rotate(${v*.4}deg)`;r.pb.children[1].style.transform=`translateY(${-6+bob*6}%) rotate(${-v*.4}deg)`}
draw(t);$('combo').textContent=r.cb>2?`${r.cb} seguidas!`:'No ritmo!';
if(t>r.end)return finish();requestAnimationFrame(frame)}
function draw(t){const r=run,cw=w/3,ty=h-Math.min(56,h*.24),R=Math.min(34,cw*.24,h*.17),lead=1.7;cx.fillStyle='#43102b';cx.fillRect(0,0,w,h);
for(let i=0;i<3;i++){const x=cw*(i+.5);if(r&&t-r.flash[i]<.15){cx.fillStyle=LC[i]+'44';cx.fillRect(cw*i,0,cw,h)}cx.fillStyle='#5b1a3c';cx.fillRect(x-R*.35,0,R*.7,ty);cx.lineWidth=5;cx.strokeStyle=LC[i];cx.fillStyle='#2b0a1b';cx.beginPath();cx.arc(x,ty,R,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.textAlign='left';cx.font='600 16px Fredoka,sans-serif';const nm=S.m.length==2&&i==1?[S.mas.n]:S.m.filter((_,k)=>lane(k,S.m.length)==i).map(g=>g.n);if(cw>200)nm.forEach((q,k)=>cx.fillText(q,x+R+12,ty+6+(k-(nm.length-1)/2)*20,cw/2-R-16))}
if(!r)return;for(const n of r.notes){const d=n.t-t;if(n.h||d>lead||d<-.25)continue;const x=cw*(n.L+.5),y=ty*(1-d/lead);cx.fillStyle=LC[n.L];cx.beginPath();cx.arc(x,y,R*.82,0,7);cx.fill();cx.fillStyle='#ffffffcc';cx.beginPath();cx.arc(x-R*.26,y-R*.28,R*.18,0,7);cx.fill()}
r.fx=r.fx.filter(f=>t-f.t<.5);cx.textAlign='center';for(const f of r.fx){const a=(t-f.t)/.5,x=cw*(f.L+.5);cx.globalAlpha=1-a;cx.strokeStyle=LC[f.L];cx.lineWidth=6*(1-a)+1;cx.beginPath();cx.arc(x,ty,R*(1+a),0,7);cx.stroke();if(f.x){cx.fillStyle='#fff';cx.font='700 22px Fredoka,sans-serif';cx.fillText(f.x,x,ty-R-12-a*16)}cx.globalAlpha=1}}
function tap(L){const r=run;if(!r||r.paused||!r.play)return;const t=ac.currentTime-r.t0-(ac.outputLatency||0)-S.off/1000;r.flash[L]=t;let b=null;for(const n of r.notes)if(!n.h&&n.L==L&&Math.abs(n.t-t)<.22&&(!b||Math.abs(n.t-t)<Math.abs(b.t-t)))b=n;
if(!b)return;const g=Math.abs(b.t-t)<.11;b.h=1;r.sc+=g?1:.7;r.cb++;r.hop[L]=t;r.fx.push({L,t,x:g?'Ótimo!':'Bom!'})}
function stop(){if(run){clearInterval(run.tm);run=null}if(ac){ac.suspend();ac.close();ac=null}}
function pauseShow(){if(!run)return;if(!run.paused){run.paused=true;ac.suspend();$('msg').hidden=false;$('msg').innerHTML='<h1>Pausa</h1><button class="go" id="cont">Continuar</button><button class="alt" id="quit">Sair do show</button>'}}
function finish(){const r=run,i=S.cur,l=look().v,m=r.play?Math.round(r.sc/r.notes.length*100):50,tot=l*.5+m*.5,st=tot>=78?3:tot>=52?2:1,p=Math.round((30+tot*1.2+(S.done[i]?0:30))/5)*5;stop();S.pts+=p;S.done[i]=Math.max(S.done[i],st);last={i,l,m,st,p};save();go('res')}
