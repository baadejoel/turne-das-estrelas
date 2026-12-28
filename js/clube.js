/* Fã-clube: lojinha do lightstick, mensagens dos fãs, fotos do show e álbum */
/* ---------- lojinha ---------- */
/* LOJ: vendas esperadas por nível, com preço de R$ 60 e nota perto de 80 */
const LOJ=[8,20,45,90,200,400],CUL=25,PRM=[30,120];
const procura=(pr,nv,nt)=>LOJ[nv]*Math.max(0,1.9-pr*.015)*(.6+nt/200);
const lojaAberta=()=>nivel(S.fas)>=1;
function vende(p,nt){const l=S.loja;if(!lojaAberta()||!l.est&&!l.tot)return null;const d=Math.round(procura(l.pr,p.praca?0:p.nv,nt)*alea(.85,1.15)),q=Math.min(d,l.est);l.est-=q;l.tot+=q;S.din+=q*l.pr;return l.ult={q,pr:l.pr,falt:d-q,est:l.est}}
const lotes=()=>{const b=LOJ[nivel(S.fas)];return[.5,1,1.5,2.5].map(k=>Math.max(5,Math.round(b*k/5)*5))};
let lote=1;
/* ---------- mensagens ---------- */
const FAS=['Duda','Caio','Isa','Rafa','Manu','Teo','Lia','Nina','Gabi','Igor','Malu','Cadu','Bela','Tomás','Yasmin','Enzo','Clara','Vini','Júlia','Beto'],FASM=[1,3,5,9,11,13,15,17,19];
const RESP=['Que recado lindo!','Vocês são demais!','Até o próximo show!'];
/* cada fã nasce de um número: mesmo número, mesmo rosto */
function fa(s){let a=s||1;const r=n=>{a=(a*48271)%2147483647;return a%n},i=r(FAS.length),b=FASM.includes(i),h=HAI.filter(x=>b?x.h:!x.h),q=FIG(b?'m':'f',r(4),r(EY.length),[h[r(h.length)].id,r(HC.length)],{top:[b?'cam':['cam','bab','gra'][r(3)],2+r(9)],cab:['nad',0]});return{n:FAS[i],g:q}}
function recados(p,x){const cid=p.praca?'na praça':`no show “${p.t}”`,m=musica().n,L=S.m[S.lid].n,q=S.m[rnd(S.m.length)].n,ls=S.ls.n.trim()||'lightstick',e=ST[p.s].toLowerCase(),cr=S.cri.find(c=>S.m.some(g=>g[c.k][0]==c.id)),lj=x.lj;
const dic=[],bom=[
`Não paro de cantar “${m}”!`,
`Eu estava ${cid} e gritei até ficar sem voz!`,
`${q} olhou para mim! Eu juro que olhou!`,
`${L} lidera a banda muito bem. Quero ser assim quando crescer.`,
`${S.mas.n||'O mascote'} dançando foi a parte mais fofa da noite.`,
`Minha irmã não gostava de show. Agora ela só fala em ${S.g.n}.`,
`Fiz um caderno com as letras de vocês. “${m}” está na primeira página!`,
`Ensaiei o passo ${PASSOS[S.pal.cor[rnd(8)]].n.toLowerCase()} no quintal. Ficou igualzinho!`];
if(x.l>=70)bom.push(`As roupas estavam no estilo ${e} certinho. Que capricho!`,'Quem escolheu os figurinos merece um prêmio.');
if(x.m>=80)bom.push('Vocês não erraram quase nada! Como conseguem?');
if(S.pal.tr)bom.push('A troca de roupa no refrão foi mágica! Pisquei e já era outro figurino.');
if(cr)bom.push(`Onde vende a peça “${cr.n}”? Quero uma igual!`);
if(!p.praca&&S.pal.fx.length)bom.push(`Amei o efeito do palco: ${EFE[S.pal.fx[0]].toLowerCase()}!`);
if(S.g.fa.trim())bom.push(`Fã-clube ${S.g.fa} presente! Já marcamos de ir ao próximo.`);
if(x.st==3)bom.push('Melhor show da minha vida!');
if(lj&&lj.q)bom.push(`Comprei o ${ls} na lojinha. Ele fica aceso ao lado da minha cama.`);
if(lj&&lj.falt>1)dic.push(`Cheguei à lojinha e o ${ls} tinha acabado! Façam mais, por favor.`);
if(lj&&lj.pr>=85)dic.push(`O ${ls} é lindo, mas ${fm(lj.pr)} é muito para a minha mesada.`);
if(x.play&&x.m<55)dic.push('Adorei o show! Acho que a música merece mais um ensaio.');
if(x.l<50)dic.push(`Queria ver mais roupas no estilo ${e}. Ia combinar com o lugar!`);
if(new Set(S.pal.cor).size<5)dic.push('A dança podia ter mais passos diferentes. Vocês sabem tantos!');
if(p.imp&&p.imp.r=='nao')dic.push('Vi que deu um problema no palco, mas vocês continuaram. Que coragem!');
const ja=S.msg.slice(-9).map(z=>z.t),nv=a=>a.filter(t=>!ja.includes(t)).sort(()=>Math.random()-.5),a=nv(dic).slice(0,1),b=nv(bom);
while(a.length<3&&b.length)a.push(b.shift());return a.sort(()=>Math.random()-.5)}
function fimClube(p,x){const lj=vende(p,x.nt);x.lj=lj;
recados(p,x).forEach(t=>S.msg.push({s:1+rnd(1e6),t:tx(t,170),r:-1,v:0,g:''}));
/* a cada quatro shows, um fã manda um presente para o camarim */
if(S.tot%4==0){const g=DE.filter(d=>d.g&&!S.dec.it.some(i=>i.i==d.id));if(g.length){const d=pick(g);ganha(d.id,0);S.msg.push({s:1+rnd(1e6),t:`Fizemos uma surpresa para o camarim de vocês: ${d.n.toLowerCase()}! Está nos guardados.`,r:-1,v:0,g:d.id})}}
S.msg=S.msg.slice(-24);return lj}
const novas=()=>S.msg.filter(m=>!m.v).length;
/* ---------- fotos ---------- */
/* a foto guarda a cena, não a imagem: ocupa pouco espaço e fica nítida em qualquer tamanho */
const FSP=['top','bot','one','sho',...ACS,'hair'],MOL=['Branca','Rosa','Estrelas','Corações','Filme'],MAXF=24;
const tira1=(g,f)=>{const m=f?{...g,...f}:g;return[m.sx,m.sk,m.ey,...FSP.map(k=>m[k][0]+':'+m[k][1]),[m.mq.s,m.mq.b,m.mq.a,m.mq.ac,m.mq.u].join(',')].join('|')};
function abre1(t){const a=String(t).split('|'),b=a[0]=='m',g={n:'',sx:b?'m':'f',sk:nu(a[1],5,1),ey:nu(a[2],3)};FSP.forEach((k,i)=>{const[q,c]=(a[3+i]||'').split(':');g[k]=[tx(q,24),nu(c,k=='hair'?HC.length-1:11)]});const z=(a[3+FSP.length]||'').split(',');g.mq={s:nu(z[0],11,-1,-1),b:nu(z[1],11,-1,-1),a:nu(z[2],6),ac:nu(z[3],11,4),u:nu(z[4],11,-1,-1)};return g}
const comPose=(s,p)=>s.replace(/(<g class="a0" transform=")[^"]*/,`$1rotate(${p[0]})`).replace(/(<g class="f0" transform=")[^"]*/,`$1translate(0 42) rotate(${p[1]})`).replace(/(<g class="a1" transform=")[^"]*/,`$1rotate(${p[2]})`).replace(/(<g class="f1" transform=")[^"]*/,`$1translate(0 42) rotate(${p[3]})`);
const tiraFoto=(bt,ch,f2)=>{const c=corpo(bt),fr=bt%1,s=S.sh,P0=c.p.map(v=>Math.round(v));return{id:Date.now()+rnd(999),loc:atual().livre?0:s.loc,t:s?s.t:'',mu:musica().n,luz:S.pal.luz,fx:calm?-1:(S.pal.fx[0]??-1),p:P0,j:Math.round(c.j*10)/10,ch:ch?1:0,st:1+(ch?1:0)+(fr>.35&&fr<.95?1:0),nt:0,m:S.m.map((g,i)=>tira1(g,f2&&S.f2?S.f2[i]:null)),mas:{...S.mas},mo:0,le:'',fv:0}};
const enfe=f=>{let a=f.id%2147483647||7;const r=n=>{a=(a*48271)%2147483647;return a%n},o=[];if(f.fx<0)return'';for(let i=0;i<(f.ch?26:12);i++){const x=r(800),y=r(430),c=CONF[r(5)];o.push(f.fx==0?`<rect x="${x}" y="${y}" width="9" height="15" fill="${c}" transform="rotate(${r(180)} ${x} ${y})"/>`:f.fx==1?`<circle cx="${x}" cy="${520+r(80)}" r="${40+r(50)}" fill="#fff" opacity=".18"/>`:f.fx==2?`<circle cx="${x}" cy="${y}" r="${8+r(18)}" fill="#beebff" fill-opacity=".35" stroke="#fff" stroke-width="2"/>`:f.fx==3?`<path d="${starP(x,y,8+r(12))}" fill="#fff6c9"/>`:f.fx==4?(i<6?`<path d="M${60+i*136} 0L${r(800)} 600" stroke="${LZ[f.luz][1]}" stroke-width="7" opacity=".4"/>`:''):f.fx==5?`<path transform="translate(${x} ${y}) scale(${1+r(10)/10})" d="${CAR[1][1]}" fill="${['#ff5f9c','#ff8fb8','#dc1f4e'][r(3)]}"/>`:f.ch&&i<4?Array.from({length:14},(_,k)=>`<circle cx="${(100+i*200+Math.cos(k*.45)*60).toFixed(0)}" cy="${(80+(i%2)*60+Math.sin(k*.45)*60).toFixed(0)}" r="6" fill="${c}"/>`).join(''):'')}return `<svg class="efs" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o.join('')}</svg>`};
const fotoIm=f=>{const n=f.m.length;return bg(SHOWS[f.loc],1).replace(/class="bm"/g,`class="bm" style="fill:${LZ[f.luz][1]};opacity:.34"`)+`<div class="trio">${f.m.map(t=>`<div style="transform:translateY(${-f.j}%) rotate(${f.p[4]}deg)">${comPose(doll(abre1(t)),f.p)}</div>`).join('')}</div><div class="mst" style="left:${n%2?100/n*((n-1)/2):50}%">${mascote(f.mas)}</div>`+enfe(f)};
const mold=(f,b='')=>`<div class="foto mo${f.mo}"><div class="ftim">${fotoIm(f)}${f.mo==2||f.mo==3?`<svg class="efs" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">${[[34,34,2],[120,24,1.2],[766,34,2],[680,24,1.2],[34,566,2],[766,566,2],[24,480,1.2],[776,120,1.2]].map(q=>f.mo==2?`<path d="${starP(q[0],q[1],q[2]*17)}" fill="#ffe05c" stroke="#fff" stroke-width="4"/>`:`<path transform="translate(${q[0]} ${q[1]}) scale(${q[2]*1.5})" d="${CAR[1][1]}" fill="#ff5f9c" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`:''}</div>${b}</div>`;
let fts=[];
/* toque na câmera durante o show */
function clique(){const r=run;if(!r||r.paused||r.fot.length>=3)return;const bt=batida(r,r.t),ch=r.co.some(c=>r.t>=c[0]&&r.t<c[1]),f=tiraFoto(bt,ch,r.tr&&S.pal.tr);r.fot.push(f);r.av=[`Foto ${f.st==3?'perfeita':f.st==2?'boa':'guardada'}!`,r.t+1.4];const l=$('flsh');l.classList.remove('vai');void l.getBoundingClientRect();l.classList.add('vai');hudF()}
const CAMI='<svg width="34" height="28" viewBox="0 0 34 28" aria-hidden="true"><path d="M3 7h7l3-5h8l3 5h7q2 0 2 2v15q0 2-2 2H3q-2 0-2-2V9q0-2 2-2z" fill="currentColor"/><circle cx="17" cy="16" r="6.500" fill="none" stroke="#fff" stroke-width="3"/></svg>';
function hudF(){const b=$('clic'),n=run?3-run.fot.length:3;b.innerHTML=`${CAMI}<span>${n}</span>`;b.disabled=!n;b.setAttribute('aria-label',`Tirar foto. Restam ${n}.`)}
function guardaFotos(r){const nt=S.sh.fim.nt;fts=r.fot.length?r.fot:[{...tiraFoto(125.6,1,0),st:2}];fts.forEach(f=>{f.nt=nt;S.fot.push(f)});while(S.fot.length>MAXF){const i=S.fot.findIndex(f=>!f.fv&&!fts.includes(f));S.fot.splice(i<0?0:i,1)}}
const melhor=()=>[...fts].sort((a,b)=>b.st-a.st)[0]||S.fot[S.fot.length-1];
/* ---------- tela do fã-clube ---------- */
let fab='msg',fsel=null,fpg=0,msel=-1;
function rFas(){const n=novas();let h='',pe='';
if(fab=='msg'){const L=S.msg.map((m,i)=>[m,i]).reverse();if(msel<0||!S.msg[msel])msel=L.length?L[0][1]:-1;const m=S.msg[msel];if(m)m.v=1;const f=m&&fa(m.s);
cena('fas',bg(SHOWS[2],1)+(m?`<p class="fala2">${esc(m.t)}</p>${m.r>=0?`<p class="fala2 rsp">${esc(S.g.n)}: ${RESP[m.r]}</p>`:''}<div class="big">${comPose(doll(f.g),m.g?PASSOS[0].a:PASSOS[11].a)}</div><p class="fila nmf">${f.n}</p>`:`<p class="fala2">Depois do próximo show, os recados dos fãs chegam aqui.</p><div class="big">${mascote(S.mas)}</div>`));
h=`<h2>Recados dos fãs</h2>${L.length?`<p>Toque em um recado para ler e responder. Quem recebe resposta traz mais fãs!</p><div class="col">${L.map(([m,i])=>{const f=fa(m.s);return `<button class="rec" data-a="fm:${i}" ${P(i==msel)}><span class="rst">${doll(f.g,1)}</span><span><b>${f.n}</b>${esc(m.t)}</span>${m.v?m.r>=0?'<em>Respondido</em>':'':'<em class="nv">Novo</em>'}</button>`}).join('')}</div>`:'<p>Ainda não chegou nenhum recado. Façam um show!</p>'}`;
pe=m&&m.r<0?RESP.map((t,i)=>`<button class="alt" data-a="fr:${i}">${t}</button>`).join(''):`<p>${m?'Escolha outro recado ou volte para a banda.':''}</p>${m&&m.g?'<button class="alt" data-a="go:dec">Ver no camarim</button>':''}<button class="go" data-a="go:casa">Pronto</button>`}
else if(fab=='loj'){const l=S.loja,q=lotes(),k=q[lote],lc=l.pr-CUL,ab=lojaAberta();
cena('fas',barraca());
h=ab?`<h2>Lojinha do ${esc(S.ls.n.trim()||'lightstick')}</h2><p>Cada um custa ${fm(CUL)} para fabricar. Os fãs compram durante o show.</p><h3>Preço de venda</h3><div class="pd"><button class="ch" data-a="lp:-5" aria-label="Diminuir o preço">−</button><b>${fm(l.pr)}</b><button class="ch" data-a="lp:5" aria-label="Aumentar o preço">+</button></div><p>Em cada venda, o lucro é ${fm(l.pr)} − ${fm(CUL)} = <b>${fm(lc)}</b>.</p><h3>Quantos fabricar?</h3><div class="chs">${q.map((v,i)=>`<button class="ch" data-a="lq:${i}" ${P(i==lote)}>${v}<small>${fm(v*CUL)}</small></button>`).join('')}</div><div class="cxa ct2"><p>Se vender os ${k}: ${k} × ${fm(lc)} = <b>${fm(k*lc)}</b> de lucro.</p></div>${l.ult?`<h3>No último show</h3><p>${l.ult.q?`Vocês venderam ${l.ult.q} por ${fm(l.ult.pr)} cada.`:l.ult.falt?'A lojinha estava sem estoque.':'Ninguém comprou desta vez.'} ${l.ult.falt?`Mais ${l.ult.falt} ${l.ult.falt==1?'fã queria':'fãs queriam'} comprar, mas acabou.`:l.ult.est?`Sobraram ${l.ult.est} para o próximo.`:''}</p>`:''}${dic?`<p class="dica">${dic}</p>`:''}`:`<h2>Lojinha do lightstick</h2><p>Ela abre quando a banda chegar a ${nf(NIV[1].fa)} fãs. Faltam ${nf(NIV[1].fa-S.fas)}.</p><p style="margin-top:10px">Enquanto isso, deixe o lightstick bem bonito: é ele que os fãs vão comprar.</p>`;
pe=ab?`<button class="alt am" data-a="ldic">Pedir dica</button><p class="${S.din<k*CUL?'er':''}">${S.din<k*CUL?`Faltam ${fm(k*CUL-S.din)} no cofre.`:`Estoque: <b>${l.est}</b>`}</p><button class="go" data-a="lfab" ${S.din<k*CUL?'disabled':''}>Fabricar ${k}</button>`:'<p></p><button class="go" data-a="go:lsk">Mudar o lightstick</button>'}
else{const L=[...S.fot].reverse(),np=Math.max(1,Math.ceil(L.length/6));fpg=Math.min(fpg,np-1);const f=S.fot.find(x=>x.id==fsel)||L[0];fsel=f?f.id:null;
cena('fas',bg(SHOWS[f?f.loc:2])+(f?`<div class="gra">${mold(f,`<p>${esc(f.le)||esc(f.t)}</p>`)}<p class="fala2">${esc(f.t)}. ${f.mu}. ${stars(f.st)}</p></div>`:`<p class="fala2">Toque na câmera durante o show para tirar fotos.</p><div class="big">${mascote(S.mas)}</div>`));
h=`<h2>Álbum de fotos</h2>${f?`<div class="alb">${L.slice(fpg*6,fpg*6+6).map(x=>`<button data-a="fs:${x.id}" ${P(x.id==fsel)} aria-label="Foto de ${esc(x.t)}">${mold(x)}${x.fv?'<i class="fav"></i>':''}</button>`).join('')}</div>${np>1?`<div class="pgs"><button class="ch" data-a="fp:-1" ${fpg?'':'disabled'}>Mais novas</button><span>${fpg+1} de ${np}</span><button class="ch" data-a="fp:1" ${fpg<np-1?'':'disabled'}>Mais antigas</button></div>`:''}<h3>Legenda</h3><input type="text" id="fl" maxlength="28" value="${esc(f.le)}" placeholder="Escreva o que aconteceu" aria-label="Legenda da foto" autocomplete="off" spellcheck="false"><h3>Moldura</h3>${chs(MOL,f.mo,'fmo')}<h3>Outras opções</h3><div class="chs"><button class="ch" data-a="ffv" ${P(f.fv)}>${f.fv?'Favorita':'Marcar como favorita'}</button><button class="ch" data-a="fpo" ${P(S.dec.po==f.id)}>${S.dec.po==f.id?'No quadro do camarim':'Pôr no quadro do camarim'}</button><button class="ch" data-a="fap">${sure=='fap'?'Toque de novo para apagar':'Apagar foto'}</button></div><p style="margin-top:12px">Cabem ${MAXF} fotos. Quando encher, saem as mais antigas que não são favoritas.</p>`:'<p>Cada show permite três fotos. No refrão, com a pose firme, elas ganham três estrelas.</p>'}`;pe='<p></p><button class="go" data-a="go:casa">Pronto</button>'}
painel('fas',`<div class="tabs">${[['msg',`Recados${n&&fab!='msg'?` (${n})`:''}`],['loj','Lojinha'],['alb','Álbum']].map(t=>`<button data-a="fab:${t[0]}" ${P(fab==t[0])}>${t[1]}</button>`).join('')}</div><div class="corpo">${h}</div><div class="pe">${pe}</div>`)}
const barraca=()=>{const k=cores(),n=Math.min(9,Math.ceil(S.loja.est/Math.max(1,LOJ[nivel(S.fas)]/8))),s=stick(S.ls,1);return bg(SHOWS[6])+`<svg class="bgx" viewBox="0 0 800 700" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Barraca da lojinha com ${S.loja.est} no estoque"><path d="M120 210h22v440h-22zM658 210h22v440h-22z" fill="#8a5636"/><path d="M150 240H650V460H150z" fill="${mix(k.c,'#ffffff',.72)}"/>${Array.from({length:n},(_,i)=>`<g transform="translate(${168+i*52} 268) scale(.72)">${s}</g>`).join('')}<path d="M90 440H710v44H90z" fill="#b1754a"/><path d="M110 484H690V660H110z" fill="${k.c}"/>${[0,1,2,3,4].map(i=>`<path d="M${110+i*116} 484h58V660h-58z" fill="${k.b}"/>`).join('')}<path d="M70 210L130 96H670L730 210Z" fill="${k.c}"/>${[0,1,2,3,4,5].map(i=>`<path d="M${70+i*110} 210L${130+i*90} 96h45L${125+i*110} 210z" fill="#fff"/>`).join('')}${Array.from({length:12},(_,i)=>`<path d="M${70+i*55} 208h55v14a27.500 27.500 0 0 1-55 0z" fill="${i%2?k.c:'#fff'}"/>`).join('')}<g transform="translate(300 512)"><rect width="200" height="96" rx="18" fill="#fffafc"/><text x="100" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="46" fill="#3a0d22">${fm(S.loja.pr)}</text></g>${S.loja.est?'':`<text x="400" y="360" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="36" fill="#3a0d22">Prateleira vazia</text>`}</svg><div class="vend">${doll(S.m[S.lid])}</div>`};
/* ---------- valores iniciais e conferência dos perfis salvos ---------- */
function completa(p){const o=x=>x&&typeof x=='object'?x:{},l=o(p.loja),dn=v=>Math.max(0,Math.round(Number(v)||0)),u=l.ult?o(l.ult):null;
p.loja={est:dn(l.est),pr:Math.round(nu(l.pr,PRM[1],60,PRM[0])/5)*5,tot:dn(l.tot),ult:u?{q:dn(u.q),pr:dn(u.pr),falt:dn(u.falt),est:dn(u.est)}:null};
p.msg=(Array.isArray(p.msg)?p.msg:[]).filter(m=>m&&m.t).slice(-24).map(m=>({s:nu(m.s,2e9,1,1),t:tx(m.t,170),r:nu(m.r,2,-1,-1),v:m.v?1:0,g:tx(m.g,12).replace(/\W/g,'')}));
p.fot=(Array.isArray(p.fot)?p.fot:[]).filter(f=>f&&Array.isArray(f.m)&&f.m.length>1&&f.m.length<6&&Array.isArray(f.p)).slice(-MAXF).map(f=>{const q=o(f.mas),b=bicho(),mas={n:'',c1:nu(q.c1,11,2),c2:nu(q.c2,11)};for(const k in MN)mas[k]=nu(q[k],MA[k].length-1);return{id:nu(f.id,9e15),loc:nu(f.loc,SHOWS.length-1),t:tx(f.t,40),mu:esc(tx(f.mu,24)),luz:nu(f.luz,7),fx:nu(f.fx,EFE.length-1,-1,-1),p:Array.from({length:5},(_,i)=>Math.max(-200,Math.min(200,Math.round(Number(f.p[i])||0)))),j:Math.max(0,Math.min(12,Number(f.j)||0)),ch:f.ch?1:0,st:nu(f.st,3,1,1),nt:nu(f.nt,100),m:f.m.map(x=>tx(x,420)),mas,mo:nu(f.mo,4),le:tx(f.le,28),fv:f.fv?1:0}});
if(p.ready&&!p.dec)p.nvd=1;return completaDec(p)}
/* ---------- ações ---------- */
Object.assign(A,{fab:v=>{fab=v;dic='';sure='';rFas();$('fas').querySelector('.corpo').scrollTop=0},fcl:v=>{fab=v;msel=-1;fsel=null;fpg=0;go('fas')},
fm:v=>{msel=+v;rFas()},fr:v=>{const m=S.msg[msel];if(!m||m.r>=0)return;m.r=+v;const b=NIV[nivel(S.fas)+1],g=Math.max(2,Math.round(S.fas*.002));S.fas=Math.min(S.fas+g,b?Math.max(S.fas,b.fa-1):9e9);rFas()},
lp:v=>{S.loja.pr=Math.max(PRM[0],Math.min(PRM[1],S.loja.pr+ +v));dic='';rFas()},lq:v=>{lote=+v;dic='';rFas()},
lfab(){const k=lotes()[lote];if(S.din<k*CUL)return;S.din-=k*CUL;S.loja.est+=k;dic=`${k} prontos! Agora é só fazer um show.`;rFas();rBar()},
ldic(){const l=S.loja,u=l.ult;dic=l.est>LOJ[nivel(S.fas)]*1.5?'Já há bastante estoque. Venda esses antes de fabricar mais.':u&&u.falt?'Acabou antes da hora. Fabrique um pouco mais ou aumente o preço: assim menos gente compra, mas cada venda rende mais.':l.pr<50?'O preço está baixo. Vende muito, mas sobra pouco em cada um.':l.pr>90?'Com preço alto, poucos fãs compram. Compare: 10 vendas de R$ 35 de lucro rendem mais que 4 de R$ 75.':'Preço e quantidade andam juntos. Mude um de cada vez e veja o que acontece no próximo show.';rFas();mostra()},
fs:v=>{fsel=+v;sure='';rFas()},fp:v=>{fpg=Math.max(0,fpg+ +v);rFas()},fmo:v=>{const f=S.fot.find(x=>x.id==fsel);if(f)f.mo=+v;rFas()},ffv(){const f=S.fot.find(x=>x.id==fsel);if(f)f.fv=f.fv?0:1;rFas()},
fpo(){S.dec.po=S.dec.po==fsel?0:fsel;if(S.dec.po&&!S.dec.it.some(i=>i.i=='qua'))ganha('qua',1);rFas()},
fap(){if(sure!='fap'){sure='fap';return rFas()}sure='';S.fot=S.fot.filter(x=>x.id!=fsel);if(S.dec.po==fsel)S.dec.po=0;fsel=null;rFas()},
minha(){$('imp').innerHTML=`<div><h2>Minha banda</h2><div class="col"><button class="ch" data-a="go:gente" data-fim="1">Integrantes</button><button class="ch" data-a="go:masc" data-fim="1">Mascote</button><button class="ch" data-a="go:banda" data-fim="1">Nome e logo</button><button class="ch" data-a="go:lsk" data-fim="1">Lightstick</button><button class="ch" data-a="trocar" data-fim="1">Trocar de perfil</button></div><button class="go" data-a="nada" data-fim="1">Voltar</button></div>`;$('imp').hidden=false},nada(){}});
document.addEventListener('input',e=>{if(e.target.id!='fl')return;const f=S.fot.find(x=>x.id==fsel);if(!f)return;f.le=e.target.value;const p=$('fas').querySelector('.gra .foto>p');if(p)p.textContent=f.le||f.t;save()});
$('clic').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();clique()});
$('clic').addEventListener('click',e=>{if(!e.detail)clique()});
document.addEventListener('keydown',e=>{if(run&&(e.key=='f'||e.key=='F')&&!e.repeat)clique()});
