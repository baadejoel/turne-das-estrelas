/* Coreografia, efeitos de palco, segundo figurino e a tela Montar o show */
/* cada passo: duas poses que se alternam a cada batida. Pose: ombro e cotovelo esquerdo, ombro e cotovelo direito, inclinação */
const PASSOS=[
{n:'Coração no alto',a:[152,34,152,34,0],b:[146,46,146,46,0]},
{n:'Mãos na cintura',a:[48,-98,48,-98,-5],b:[48,-98,48,-98,5]},
{n:'Estrela',a:[132,0,132,0,0],b:[100,0,100,0,0],j:1},
{n:'Aponta para o céu',a:[158,4,48,-98,-4],b:[70,10,48,-98,3]},
{n:'Onda',a:[112,-34,72,34,-5],b:[72,34,112,-34,5]},
{n:'Pulo',a:[150,10,150,10,0],b:[24,-20,24,-20,0],j:2},
{n:'Giro',a:[92,10,92,10,0],b:[92,10,92,10,0],g:1},
{n:'Robô',a:[90,-90,90,90,0],b:[90,90,90,-90,0]},
{n:'Palmas em cima',a:[158,34,158,34,0],b:[132,12,132,12,0]},
{n:'Coraçãozinho',a:[66,-128,16,-6,-4],b:[16,-6,66,-128,4]},
{n:'Balanço',a:[88,80,30,20,6],b:[30,20,88,80,-6]},
{n:'Tchau, fãs!',a:[148,30,20,-8,-3],b:[148,-14,20,-8,3]},
{n:'Asas',a:[118,16,118,16,0],b:[58,-10,58,-10,0]},
{n:'Passo de lado',a:[40,-60,100,0,-3],b:[100,0,40,-60,3],x:1},
{n:'Microfone',a:[28,-138,92,14,-3],b:[28,-138,120,20,3]},
{n:'Pose final',a:[155,8,48,-98,-5],b:[155,8,48,-98,-5]}];
const icone=p=>{const f=(s,u,l)=>{const r=Math.PI/180,x=30+s*7,y=24,ax=x+s*Math.sin(u*r)*11,ay=y+Math.cos(u*r)*11,v=(u+l)*r;return `M${x} ${y}L${ax.toFixed(1)} ${ay.toFixed(1)}L${(ax+s*Math.sin(v)*11).toFixed(1)} ${(ay+Math.cos(v)*11).toFixed(1)}`};return `<svg viewBox="0 0 60 62" aria-hidden="true"><g transform="rotate(${p[4]} 30 58)"><circle cx="30" cy="12" r="8.500" fill="var(--ink)"/><path d="M23 23h14l3 18H20z" fill="var(--red)"/><path d="M26 41V58M34 41V58" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="${f(-1,p[0],p[1])}${f(1,p[2],p[3])}" stroke="var(--ink)" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`};
/* posição do corpo na batida bt: mistura a pose anterior com a atual */
const daPose=k=>{const s=PASSOS[S.pal.cor[Math.floor(Math.max(0,k)/4)%8]];return k%2?s.b:s.a};
function corpo(bt){const k=Math.max(0,Math.floor(bt)),fr=bt-k,q=Math.min(1,fr/.42),z=q*q*(3-2*q),a=k?daPose(k-1):PO[0],b=daPose(k),s=PASSOS[S.pal.cor[Math.floor(k/4)%8]],p=a.map((v,i)=>v+(b[i]-v)*z);
return{p,j:s.j?Math.abs(Math.sin(fr*Math.PI))*(s.j==2?(k%2?0:7):3):0,g:s.g?Math.cos((k%4+fr)/4*Math.PI*2):1,x:s.x?Math.sin((k%4+fr)/4*Math.PI*2)*9:0}}
/* ---------- efeitos ---------- */
const EFE=['Confete','Fumaça','Bolhas','Estrelas','Raios de luz','Corações','Fogos'],CONF=['#ff5f9c','#ffe05c','#5fe0c4','#5cc4ff','#fff'];
const maxFx=()=>S.sh&&!S.sh.praca?S.sh.orc.som+1:1;
let nuvem=null;
function efeitos(c,W,H,E,t,dt,forte,batida,fx,cor){c.clearRect(0,0,W,H);const n=E.p,add=(o,q)=>{if(n.length<90)n.push({t:0,...o,k:q})},rd=(a,b)=>a+Math.random()*(b-a),tx=forte?1:.3;
for(const f of fx){if(f==0&&Math.random()<tx*dt*22)add({x:rd(0,W),y:-10,vx:rd(-20,20),vy:rd(70,130),r:rd(4,8),c:pick(CONF),l:H/80},0);
if(f==1&&Math.random()<dt*(forte?5:2.5))add({x:rd(0,W),y:H+rd(-6,16),vx:rd(-22,22),vy:rd(-16,-6),r:rd(W*.07,W*.13),l:3.5},1);
if(f==2&&Math.random()<tx*dt*9)add({x:rd(0,W),y:H,vx:rd(-10,10),vy:rd(-90,-45),r:rd(6,17),l:H/50},2);
if(f==3&&Math.random()<tx*dt*14)add({x:rd(0,W),y:rd(0,H*.62),vx:0,vy:0,r:rd(6,15),l:.9},3);
if(f==5&&Math.random()<tx*dt*9)add({x:rd(0,W),y:H,vx:rd(-14,14),vy:rd(-110,-60),r:rd(.8,1.7),c:pick(['#ff5f9c','#ff8fb8','#dc1f4e']),l:H/65},5);
if(f==6&&forte&&batida){const x=rd(W*.1,W*.9),y=rd(H*.06,H*.34),q=pick(CONF);for(let i=0;i<16;i++)add({x,y,vx:Math.cos(i*.393)*rd(80,125),vy:Math.sin(i*.393)*rd(80,125),r:3.5,c:q,l:.9},6)}
if(f==4){c.save();c.globalAlpha=forte?.5:.22;c.strokeStyle=cor;c.lineWidth=W*.006;for(let i=0;i<6;i++){const a=Math.sin(t*1.3+i*1.1)*.75;c.beginPath();c.moveTo(W*(i+.5)/6,0);c.lineTo(W*(i+.5)/6+Math.sin(a)*H*1.3,Math.cos(a)*H*1.3);c.stroke()}c.restore()}}
for(let i=n.length;i--;){const p=n[i];p.t+=dt;if(p.t>p.l||p.y>H+30&&p.k!=1){n.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;const v=1-p.t/p.l;
if(p.k==0){c.fillStyle=p.c;c.save();c.translate(p.x,p.y);c.rotate(p.t*4+p.r);c.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6);c.restore()}
else if(p.k==1){if(!nuvem){nuvem=document.createElement('canvas');nuvem.width=nuvem.height=128;const g=nuvem.getContext('2d'),q=g.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}c.globalAlpha=Math.sin(Math.min(1,p.t/p.l)*Math.PI);c.drawImage(nuvem,p.x-p.r,p.y-p.r,p.r*2,p.r*2);c.globalAlpha=1}
else if(p.k==2){c.globalAlpha=Math.min(1,v*2);c.strokeStyle='#fff';c.lineWidth=2;c.fillStyle='rgba(190,235,255,.3)';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();c.stroke();c.globalAlpha=1}
else if(p.k==3){c.globalAlpha=Math.sin(v*Math.PI);c.fillStyle='#fff6c9';c.beginPath();for(let q=0;q<8;q++){const a=q*Math.PI/4,r=q%2?p.r*.28:p.r;c.lineTo(p.x+Math.sin(a)*r,p.y-Math.cos(a)*r)}c.fill();c.globalAlpha=1}
else if(p.k==5){c.globalAlpha=Math.min(1,v*2);c.save();c.translate(p.x+Math.sin(p.t*3)*8,p.y);c.scale(p.r,p.r);c.fillStyle=p.c;c.fill(CORA||(CORA=new Path2D(CAR[1][1])));c.restore();c.globalAlpha=1}
else{p.vy+=60*dt;c.globalAlpha=v;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();c.globalAlpha=1}}}
let CORA=null;
/* ---------- segundo figurino ---------- */
const FSL=['top','bot','one','sho',...ACS,'hair','mq'],copiaF=m=>structuredClone(Object.fromEntries(FSL.map(k=>[k,m[k]])));
function garante2(){if(!Array.isArray(S.f2)||S.f2.length!=S.m.length)S.f2=S.m.map((m,i)=>S.f2&&S.f2[i]?S.f2[i]:copiaF(m))}
function fig(n){if(!S||(S.fv|0)==n)return;garante2();S.m.forEach((m,i)=>{const o=copiaF(m);Object.assign(m,S.f2[i]);S.f2[i]=o});S.fv=n}
const lookT=()=>{fig(0);const a=look().v;if(!S.pal.tr)return a;fig(1);const b=look().v;fig(0);return Math.min(100,Math.round((a+b)/2)+10)};
/* ---------- músicas ---------- */
const TEMA={id:'tema',n:'Tema da banda',lv:0},MUS=()=>[TEMA,...FAIXAS],livreM=i=>nivel(S.fas)>=i;
const musica=()=>{const M=MUS(),i=M.findIndex(x=>x.id==S.pal.mus);return i>=0&&livreM(i)?M[i]:M[Math.min(M.length-1,nivel(S.fas))]};
const BUF={};async function carrega(f){if(BUF[f.id])return BUF[f.id];const r=await fetch(f.arq);if(!r.ok)throw 0;const b=await ac.decodeAudioData(await r.arrayBuffer());for(const k in BUF)delete BUF[k];return BUF[f.id]=b}
let trecho=null;function cala(){if(trecho){clearTimeout(trecho.tm);trecho=null;if(!run&&ac){ac.close();ac=null}}}
async function ouve(f){cala();const eu=trecho={id:f.id};rPal();try{await audio();const b=await carrega(f);if(trecho!=eu||run)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.connect(g);g.connect(master);const t=ac.currentTime+.05;g.gain.setValueAtTime(1,t+11);g.gain.linearRampToValueAtTime(0,t+13);s.start(t,f.co[0][0],13);eu.tm=setTimeout(()=>{if(trecho==eu){cala();if(view=='pal')rPal()}},13200)}catch(e){if(trecho==eu){cala();dic='Não consegui tocar o trecho agora.';if(view=='pal')rPal()}}}
/* ---------- tela ---------- */
let pab='mus',vaga=0,sola=-1,pan=0,t0p=0;
const NVM=['Fácil','Média','Difícil'];
function rPal(){const p=S.pal,m=musica();if(!$('pal').querySelector('#dance'))cena('pal',bg(atual(),1)+palco()+'<canvas id="efp"></canvas>');let h='';
if(pab=='mus')h=`<h2>Qual música?</h2><div class="col">${MUS().map((f,i)=>{const l=livreM(i);return `<div class="mu ${m.id==f.id?'sim':''}"><button data-a="pm:${f.id}" ${P(m.id==f.id)} ${l?'':'disabled'}><b>${f.n}</b><small>${l?NVM[f.lv]:'Abre em: '+NIV[i].n.toLowerCase()}</small></button>${l&&f.arq?`<button class="ch" data-a="pou:${f.id}">${trecho&&trecho.id==f.id?'Parar':'Ouvir'}</button>`:''}</div>`}).join('')}</div>`;
else if(pab=='cor')h=`<h2>Monte a coreografia</h2><p>Toque em um dos oito quadros e escolha o passo.</p><div class="vag">${p.cor.map((c,i)=>`<button data-a="pv:${i}" ${P(i==vaga)} aria-label="Quadro ${i+1}: ${PASSOS[c].n}">${icone(PASSOS[c].a)}</button>`).join('')}</div><div class="its pa">${PASSOS.map((s,i)=>`<button class="it" data-a="pp:${i}" ${P(p.cor[vaga]==i)}>${icone(s.a)}<b>${s.n}</b></button>`).join('')}</div><div class="chs" style="margin-top:12px"><button class="ch" data-a="psor">Sortear tudo</button></div><p style="margin-top:10px">${new Set(p.cor).size>=5?'Coreografia variada: 2 pontos a mais no ensaio!':'Use pelo menos cinco passos diferentes para ganhar 2 pontos no ensaio.'}</p>`;
else if(pab=='luz'){const mx=maxFx();h=`<h2>Luzes e efeitos</h2><h3>Cor das luzes: ${LZ[p.luz][0].toLowerCase()}</h3>${sws(LZ,p.luz,'pl')}<h3>Efeitos: até ${mx}</h3><p>${S.sh&&!S.sh.praca?`O som e luz ${OPC.som[S.sh.orc.som][0].toLowerCase()} do orçamento permite ${mx}.`:'Na praça cabe um efeito.'} Eles ficam mais fortes no refrão.</p><div class="chs">${EFE.map((e,i)=>`<button class="ch" data-a="pf:${i}" ${P(p.fx.slice(0,mx).includes(i))}>${e}</button>`).join('')}</div>`}
else h=`<h2>Troca de roupa no palco</h2><p>No último refrão, a banda aparece com o segundo figurino.</p><div class="chs"><button class="ch" data-a="pt:1" ${P(p.tr)}>Com troca</button><button class="ch" data-a="pt:0" ${P(!p.tr)}>Sem troca</button></div>${p.tr?`<div class="trio2">${S.m.map((g,i)=>`<div>${doll({...g,...S.f2[i]})}</div>`).join('')}</div><button class="go" data-a="pt2">Vestir o segundo figurino</button><p style="margin-top:10px">A troca vale 10 pontos a mais no visual.</p>`:''}`;
painel('pal',`<div class="tabs">${[['mus','Música'],['cor','Coreografia'],['luz','Luzes'],['tro','Troca de roupa']].map(t=>`<button data-a="pab:${t[0]}" ${P(pab==t[0])}>${t[1]}</button>`).join('')}</div><div class="corpo">${h}${dic?`<p class="dica">${dic}</p>`:''}</div><div class="pe"><button class="alt" data-a="go:cam">Camarim</button><p>${m.n}</p><button class="go" data-a="palco">Começar o show</button></div>`);dic='';if(!pan){t0p=performance.now();pan=requestAnimationFrame(aPal)}}
const EP={p:[]};let upP=0;
function aPal(now){pan=0;if(view!='pal')return;pan=requestAnimationFrame(aPal);const dt=Math.min(.05,(now-upP)/1000);if(now-upP<21)return;upP=now;const el=$('pal').querySelector('#dance');if(!el)return;let bt=(now-t0p)/1000*1.85;if(sola>=0){if(bt>=8)sola=-1;else bt=sola*4+bt%4}danca([...el.children],$('pal').querySelector('.mst'),bt,1);
const c=$('efp'),W=c.clientWidth,H=c.clientHeight;if(c.width!=W){c.width=W;c.height=H}efeitos(c.getContext('2d'),W,H,EP,now/1000,dt,pab=='luz',Math.floor(bt/4)!=EP.b&&!!(EP.b=Math.floor(bt/4),1),calm?[]:S.pal.fx.slice(0,maxFx()),LZ[S.pal.luz][1]);luzes($('pal'),bt);
if(pab=='cor'){const v=Math.floor(bt/4)%8;if(EP.v!=v||!$('pal').querySelector('.vag .ja')){EP.v=v;$('pal').querySelectorAll('.vag button').forEach((b,i)=>b.classList.toggle('ja',i==v))}}}
const luzes=(e,bt)=>e.querySelectorAll('.bm').forEach((b,i)=>{b.style.fill=LZ[S.pal.luz][1];b.style.opacity=.34;if(!calm){b.style.transformOrigin=`${200+i*400}px -200px`;b.style.transform=`rotate(${(Math.sin(bt*Math.PI/4+i*1.7)*7).toFixed(2)}deg)`}});
Object.assign(A,{pab:v=>{pab=v;rPal();$('pal').querySelector('.corpo').scrollTop=0},pm:v=>{S.pal.mus=v;rPal()},pou:v=>{if(trecho&&trecho.id==v){cala();return rPal()}ouve(FAIXAS.find(f=>f.id==v))},
pv:v=>{vaga=+v;sola=vaga;t0p=performance.now();rPal()},pp:v=>{S.pal.cor[vaga]=+v;sola=vaga;t0p=performance.now();rPal()},psor(){S.pal.cor=[...PASSOS.keys()].slice(0,15).sort(()=>Math.random()-.5).slice(0,7).concat(15);sola=-1;t0p=performance.now();rPal()},
pl:v=>{S.pal.luz=+v;rPal()},pf:v=>{const mx=maxFx();let f=S.pal.fx.slice(0,mx);f=f.includes(+v)?f.filter(x=>x!=+v):[...f,+v].slice(-mx);S.pal.fx=f;rPal()},
pt:v=>{S.pal.tr=+v;if(+v)garante2();rPal()},pt2(){go('cam');fig(1);cat='top';rCam()},cf:v=>{if(v=='1'){S.pal.tr=1;garante2()}fig(+v);rCam()}});
