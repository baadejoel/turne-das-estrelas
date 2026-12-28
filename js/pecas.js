/* Moldes que servem ao catálogo e às criações do ateliê, novas peças e acessórios.
   As peças com e:1 nasceram dos desenhos da estilista do jogo. */
const pin=(pt,x=20,y=120)=>pt?`<rect x="${x}" y="${y}" width="200" height="330" fill="url(#${pt})"/>`:'';
const GOLA=['Redonda','Em V','Alta','Alcinha','De camisa'],MANGA=[['Sem manga','n'],['Curta','s'],['Bufante','p'],['Longa','l'],['Sino','b']],COMP=['Na cintura','Comprida','Com babado'];
const TIPO=['Justa','Reta','Pantalona','Short','Saia evasê','Saia longa','Saia rodada','Bermuda'],CANO=['Curto','Médio','Alto','Até o joelho'],SOLA=['Baixa','Plataforma','Com salto'],DET=['Lisa','Listrada','Cadarço','Fivelas','Estrela','Pelinho'];
function bTop(o,c,x={}){const d=x.dc||dk(c),lado=o.co==1?'L159 262Q120 273 81 262L91 214':'L154 238Q120 247 86 238L91 214';
const g=[`M95 148Q120 164 145 148L155 156C153 180 149 196 149 214${lado}C91 196 87 180 85 156Z`,`M97 148L120 174L143 148L155 156C153 180 149 196 149 214${lado}C91 196 87 180 85 156Z`,0,`M89 170Q104 174 120 182Q136 174 151 170C152 188 149 200 149 214${lado}C91 200 88 188 89 170Z`,0];
const p=g[o.go]||g[0];let r=sh(p,c,pin(x.pt)+(x.in||''));
if(o.co==2)r+=sh('M88 232Q120 242 152 232L164 256Q154 264 146 257Q138 266 129 258Q120 267 111 258Q102 266 94 257Q86 264 76 256Z',d);
if(o.go==2)r+=sh('M106 134Q120 141 134 134L137 153Q120 163 103 153Z',c,pin(x.pt));
if(o.go==3)r+=`<path d="M98 149L92 173M142 149L148 173" stroke="${d}" stroke-width="5" stroke-linecap="round"/><path d="M90 171Q104 175 120 183Q136 175 150 171" stroke="${d}" stroke-width="3" fill="none"/>`;
if(o.go==4)r+=`<path d="M98 146L120 164L104 178L91 156ZM142 146L120 164L136 178L149 156Z" fill="${d}" stroke="${dk(d)}" stroke-width="1.500" stroke-linejoin="round"/>`+[188,206,224].map(y=>`<circle cx="120" cy="${y}" r="3.500" fill="${d}" stroke="${dk(d)}"/>`).join('');
return r}
const TP=['M88 222Q120 232 152 222L151 412Q139 416 129 412L120 262L111 412Q101 416 89 412Z',PT,'M88 222Q120 232 152 222Q169 320 187 418Q156 428 126 420L120 268L114 420Q84 428 53 418Q71 320 88 222Z',SO,SK,'M89 222Q120 232 151 222Q160 300 184 392Q120 412 56 392Q80 300 89 222Z','M89 222Q120 230 151 222Q176 252 190 290Q180 304 168 294Q157 308 144 297Q132 311 120 299Q108 311 96 297Q83 308 72 294Q60 304 50 290Q64 252 89 222Z','M88 222Q120 232 152 222L166 334Q146 341 126 336L120 262L114 336Q94 341 74 334Z'];
const rasgo=(x,y,s,sk)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13-11L-4-16L6-13L14-6L12 6L15 13L2 16L-10 13L-15 3Z" fill="${sk}"/><path d="M-13-7L13-3M-14 1L13 4M-12 8L13 11" stroke="#fff" stroke-width="2" opacity=".9"/><path d="M-13-11L-4-16L6-13L14-6L12 6L15 13L2 16L-10 13L-15 3Z" fill="none" stroke="#fff" stroke-width="1.500" stroke-dasharray="2 2" opacity=".7"/></g>`;
function bBot(o,c,sk='#ffdcc2',x={}){const t=o.ti,d=x.dc||dk(c),perna=t<3||t==7,lg=t==2;let r=sh(TP[t]||PT,c,pin(x.pt)+(x.in||'')+(lg?`<path d="M99 252Q92 330 84 424M141 252Q148 330 156 424" stroke="${dk(c)}" stroke-width="3" fill="none"/>`:''));
r+=`<path d="M88 222Q120 232 152 222L153 231Q120 241 87 231Z" fill="${d}"/>`;
if(o.bo)r+=perna||t==3?[90,132].map(q=>`<path d="M${q} 246h18v20l-9 6l-9-6z" fill="${dk(c)}" stroke="${d}" stroke-width="1.500"/><path d="M${q} 252h18" stroke="#fff" stroke-width="1.500" stroke-dasharray="3 2"/>`).join(''):`<path d="M90 244q9 14 20 4M150 244q-9 14-20 4" stroke="${dk(c)}" stroke-width="4" fill="none"/>`;
if(o.ra&&perna)r+=rasgo(lg?146:138,t==7?306:326,lg?1.25:.8,sk)+rasgo(lg?90:101,t==7?290:300,lg?.8:.6,sk);
return r}
const CAH=[34,58,90,122];
function bSho(o,c,x={}){const h=CAH[o.ca],d=x.dc||dk(c),P=`M-14-${h}Q0-${h-6} 14-${h}L12 9H-20Q-24-3-12-9Z`;
const det=[()=>'',()=>[-8,-3,2,7].map(q=>`<path d="M${q}-${h}V8" stroke="${d}" stroke-width="2.500" opacity=".75"/>`).join(''),()=>Array.from({length:Math.floor((h-14)/11)},(_,i)=>`<path d="M-9-${14+i*11}L6-${20+i*11}M-9-${20+i*11}L6-${14+i*11}" stroke="#fff" stroke-width="2"/>`).join(''),()=>[.25,.55,.85].filter((_,i)=>i<o.ca+1).map(q=>`<path d="M-16-${(h*q+8).toFixed(0)}h32" stroke="${d}" stroke-width="6"/><rect x="-7" y="-${(h*q+13).toFixed(0)}" width="10" height="10" rx="2" fill="none" stroke="#f0c04a" stroke-width="2.500"/>`).join(''),()=>`<path d="${starP(0,-h*.6,10)}" fill="${x.dc||'#ffe05c'}"/>`,()=>''][o.dt]();
return two(()=>sh(P,c,pin(x.pt,-90,-140)+det)+(o.dt==5?sh([[-10,0,7],[0,2,8],[10,0,7]].map(q=>cir(q[0],q[1]-h,q[2])).join(''),x.dc||'#fffdf8'):'')+[`<path d="M-22 8H13v6H-22Z" fill="${dk(d)}"/>`,`<path d="M-22 6H13v12H-22Z" fill="${dk(d)}"/><path d="M-22 11H13" stroke="#fff" stroke-width="1.500" opacity=".5"/>`,`<path d="M-22 8H-2L3 6H13V18H4V13H-20Z" fill="${dk(d)}"/>`][o.so])}
/* --- blusas --- */
const VT='46 126 148 134';
TOP.push(
{id:'alc',n:'Blusa de alcinha',s:'pd',p:0,m:'n',e:1,d:c=>bTop({go:3,co:0},c)},
{id:'gol',n:'Gola alta',s:'e',p:50,m:'l',d:c=>bTop({go:2,co:0},c)},
{id:'reg',n:'Regata número 7',s:'pu',p:40,m:'n',d:c=>bTop({go:0,co:1},c)+'<path d="M108 184H133L120 224" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"/>'},
{id:'sin',n:'Blusa manga sino',s:'de',p:70,m:'b',d:c=>bTop({go:1,co:2},c)},
{id:'cou',n:'Jaqueta de couro',s:'ub',p:140,m:'l',d:c=>sh(TB,W)+sh('M95 148L116 172L104 238Q94 238 84 234C88 200 82 180 83 156Z',c)+sh('M145 148L124 172L136 238Q146 238 156 234C152 200 158 180 157 156Z',c)+`<path d="M97 148L117 172L100 180L88 160ZM143 148L123 172L140 180L152 160Z" fill="${dk(c)}"/><path d="M106 182L104 236M134 182L136 236" stroke="#e6e9f2" stroke-width="2.500" stroke-dasharray="3 2"/>`},
{id:'col',n:'Colete com broches',s:'u',p:80,m:'n',d:c=>sh(TB,W)+sh('M97 148L113 176L109 240Q96 240 84 234C88 200 82 180 85 156Z',c)+sh('M143 148L127 176L131 240Q144 240 156 234C152 200 158 180 155 156Z',c)+`<circle cx="98" cy="186" r="5" fill="#ffe05c"/><path d="${starP(144,190,8)}" fill="#ff7fb0"/><circle cx="100" cy="204" r="4" fill="#6fdcc0"/>`},
{id:'xda',n:'Camisa xadrez',s:'u',p:60,m:'l',d:c=>bTop({go:4,co:1},c,{in:fil('pXad')})},
{id:'ble',n:'Blazer de show',s:'eb',p:150,m:'l',d:c=>sh(TB,'#352c3c')+sh('M95 148L117 196L112 264Q96 268 79 262C88 210 82 180 84 156Z',c,fil('pSeq',.7))+sh('M145 148L123 196L128 264Q144 268 161 262C152 210 158 180 156 156Z',c,fil('pSeq',.7))+`<circle cx="114" cy="212" r="4" fill="${G}"/>`});
/* --- saias e calças --- */
BOT.push(
{id:'pra',n:'Pantalona rasgada',s:'ub',p:0,e:1,v:'44 214 152 218',d:(c,sk)=>bBot({ti:2,ra:1,bo:1},c,sk)},
{id:'pan',n:'Pantalona',s:'e',p:60,v:'44 214 152 218',d:c=>bBot({ti:2},c)},
{id:'leg',n:'Calça com faixa',s:'ub',p:50,ju:1,d:c=>bBot({ti:0},c,0,{in:'<path d="M91 230V412M149 230V412" stroke="#fff" stroke-width="6"/>'})},
{id:'jra',n:'Jeans rasgado',s:'u',p:70,d:(c,sk)=>bBot({ti:1,ra:1,bo:1},c,sk)},
{id:'jus',n:'Calça de vinil',s:'b',p:110,ju:1,d:c=>bBot({ti:0},c,0,{in:'<path d="M97 240V400M136 270V400" stroke="#fff" stroke-width="4" opacity=".55"/>'})},
{id:'ber',n:'Bermuda larga',s:'up',p:40,v:'60 214 120 130',d:c=>bBot({ti:7,bo:1},c)},
{id:'sco',n:'Saia com corrente',s:'ub',p:90,v:'60 214 120 96',d:c=>bBot({ti:4},c)+'<path d="M90 236Q100 268 122 240M118 238Q136 276 152 236" stroke="#dfe3ee" stroke-width="4" fill="none" stroke-dasharray="5 2"/>'},
{id:'rod',n:'Saia rodada estrelada',s:'d',p:80,v:'44 214 152 100',d:c=>bBot({ti:6},c,0,{in:[[86,262],[112,276],[140,266],[164,284],[66,284],[124,248]].map(q=>`<path d="${starP(...q,7)}" fill="#fff"/>`).join('')})});
/* --- peças inteiras: b desenha a parte de baixo e d a de cima --- */
const VO='40 128 160 304',VV='40 128 160 190';
const ONE=[
{id:'mes',n:'Macacão da estilista',s:'ub',p:0,e:1,m:'n',v:VO,b:(c,sk)=>bBot({ti:2,ra:1,bo:1},c,sk),d:c=>bTop({go:3,co:0},mix(c,'#d9d4ec',.62),{dc:c})+CIN[1].d('#b5753c')},
{id:'mli',n:'Macacão pantalona',s:'e',p:90,m:'n',v:VO,b:c=>bBot({ti:2},c),d:c=>bTop({go:1,co:0},c)},
{id:'jar',n:'Jardineira',s:'pd',p:60,m:'s',v:VO,b:c=>bBot({ti:1,bo:1},c),d:c=>bTop({go:0,co:0},W)+sh('M99 178H141L146 238Q120 246 94 238Z',c)+`<path d="M100 180L98 148M140 180L142 148" stroke="${c}" stroke-width="8"/><circle cx="101" cy="182" r="4" fill="${G}"/><circle cx="139" cy="182" r="4" fill="${G}"/><path d="M108 196h24v18q-12 8-24 0z" fill="${dk(c)}"/>`},
{id:'vro',n:'Vestido rodado',s:'d',p:0,m:'p',v:VV,b:c=>bBot({ti:6},c,0,{in:fil('pBol')}),d:c=>bTop({go:0,co:0},c)+CIN[3].d('#fffdf8')},
{id:'vga',n:'Vestido de gala',s:'eb',p:180,m:'n',v:VO,b:c=>bBot({ti:5},c,0,{in:'<rect x="20" y="330" width="200" height="90" fill="url(#pSeq)"/>'}),d:c=>bTop({go:3,co:0},c,{in:fil('pSeq',.7)})},
{id:'esp',n:'Macacão espacial',s:'b',p:160,ju:1,m:'l',v:VO,b:c=>bBot({ti:0},c,0,{in:'<path d="M92 230L104 412M148 230L136 412" stroke="#fff" stroke-width="5"/>'}),d:c=>bTop({go:2,co:0},c)+'<path d="M88 160L120 196L152 160" stroke="#fff" stroke-width="6" fill="none"/><circle cx="120" cy="198" r="9" fill="#6fdcc0" stroke="#fff" stroke-width="3"/>'},
{id:'mol',n:'Vestido moletom',s:'u',p:80,m:'l',v:VV,b:c=>'',d:c=>sh('M95 147Q120 160 145 147L160 158C160 200 164 250 168 284Q120 298 72 284C76 250 80 200 80 158Z',c,'<rect x="60" y="196" width="120" height="24" fill="#fff" opacity=".9"/>')+`<path d="M92 150Q120 178 148 150Q142 140 120 143Q98 140 92 150Z" fill="${dk(c)}"/>`},
{id:'bab',n:'Vestido de babados',s:'pd',p:100,m:'b',v:VV,b:c=>[0,1,2].map(i=>bBot({ti:6},mix(c,'#ffffff',i*.22)).replace(/^/,`<g transform="translate(120 222) scale(${1-i*.2} ${1-i*.3}) translate(-120 -222)">`)+'</g>').join(''),d:c=>bTop({go:1,co:0},c)}];
/* --- calçados --- */
const VB2='66 288 108 150',VB1='66 346 108 92';
SHO.push(
{id:'bes',n:'Bota da estilista',s:'ub',p:0,e:1,al:1,v:VB2,d:c=>bSho({ca:2,so:0,dt:1},c)},
{id:'bjo',n:'Bota até o joelho',s:'b',p:120,al:1,v:VB2,d:c=>bSho({ca:3,so:2,dt:0},c)},
{id:'bfi',n:'Bota com fivelas',s:'u',p:100,al:1,v:VB2,d:c=>bSho({ca:2,so:1,dt:3},c)},
{id:'bpe',n:'Bota de pelinho',s:'d',p:60,v:VB1,d:c=>bSho({ca:1,so:0,dt:5},c)},
{id:'bes2',n:'Botinha estrela',s:'pd',p:50,v:VB1,d:c=>bSho({ca:1,so:1,dt:4},c)},
{id:'gal',n:'Galocha',s:'p',p:40,v:VB1,d:c=>bSho({ca:1,so:0,dt:0},c)},
{id:'bsa',n:'Botinha de salto',s:'e',p:80,v:VB1,d:c=>bSho({ca:0,so:2,dt:0},c)},
{id:'pat',n:'Patins',s:'bd',p:130,v:VB1,d:c=>two(()=>`<g transform="translate(0 -8)">${sh('M-13-52Q0-47 13-52L12 8H-20Q-24-3-12-9Z',c)}<path d="M-9-42L6-36M-9-32L6-26M-9-22L6-16" stroke="#fff" stroke-width="2.500"/><path d="M-20 8H13v4H-20Z" fill="#c3c8d6"/></g><circle cx="-13" cy="10" r="6" fill="#ffd23f" stroke="#3a0d22"/><circle cx="6" cy="10" r="6" fill="#ffd23f" stroke="#3a0d22"/>`)});
/* --- acessórios por lugar --- */
const NAD={id:'nad',n:'Nada',s:'',p:0,d:()=>''},velho=(id,p={})=>({...ACC.find(x=>x.id==id),...p});
const CAB=[NAD,velho('lac'),velho('boi'),velho('fl'),velho('coi'),
{id:'tia',n:'Tiara de gatinho',s:'d',p:40,v:'60 -8 120 104',d:c=>`<path d="M72 78C70 20 170 20 168 78" fill="none" stroke="${c}" stroke-width="7"/>`+mir(sh('M78 44L76 4L108 26Z',c)+'<path d="M84 34L83 16L98 26Z" fill="#fff" opacity=".7"/>')},
{id:'bon',n:'Boné',s:'u',p:50,v:'52 0 146 90',d:c=>sh('M70 66C66 22 96 16 120 16C146 16 174 24 170 66Q120 48 70 66Z',c)+sh('M112 58Q160 46 194 72Q160 72 118 72Z',dk(c))+`<circle cx="120" cy="16" r="5" fill="${dk(c)}"/><path d="${starP(112,38,10)}" fill="#fff"/>`},
{id:'gor',n:'Gorro com pompom',s:'u',p:40,v:'60 -14 120 90',d:c=>sh('M70 62C66 18 96 10 120 10C146 10 174 18 170 62Z',c)+sh('M64 52H176V72H64Z',dk(c))+sh(cir(120,4,14),'#fffdf8')},
{id:'pre',n:'Presilhas de estrela',s:'db',p:30,v:'126 36 60 60',d:c=>[[156,54,11],[164,74,9],[143,46,7]].map(q=>`<path d="${starP(...q)}" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/>`).join('')},
{id:'fai',n:'Faixa na testa',s:'pu',p:30,v:'56 40 130 60',d:c=>`<path d="M69 76Q120 56 171 76L172 88Q120 68 68 88Z" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/><path d="M170 80l22 14l-4-16l10-8z" fill="${c}" stroke="${dk(c)}"/>`},
{id:'pra',n:'Tiara de pérolas',s:'e',p:60,v:'60 10 120 90',d:c=>Array.from({length:15},(_,i)=>{const a=Math.PI*(1.06+i*.063);return `<circle cx="${(120+51*Math.cos(a)).toFixed(1)}" cy="${(80+50*Math.sin(a)).toFixed(1)}" r="5" fill="${mix(c,'#ffffff',.45)}" stroke="${dk(c)}"/>`}).join('')}];
const arco=c=>`<path d="M70 92C70 18 170 18 170 92" fill="none" stroke="${c}" stroke-width="7"/>`;
const FON=[NAD,velho('fon',{n:'Fone com microfone'}),
{id:'gra',n:'Fone grande',s:'u',p:40,v:'52 14 136 110',d:c=>arco(c)+mir(`<rect x="55" y="78" width="21" height="38" rx="10" fill="${c}" stroke="${dk(c)}" stroke-width="2"/><rect x="59" y="86" width="8" height="22" rx="4" fill="#fff" opacity=".6"/>`)},
{id:'gat',n:'Fone de gatinho',s:'db',p:80,v:'52 -4 136 128',d:c=>arco(c)+mir(sh('M80 44L80 8L108 27Z',c)+`<circle cx="66" cy="97" r="17" fill="${c}" stroke="${dk(c)}" stroke-width="2"/><circle cx="66" cy="97" r="9" fill="#fff" opacity=".65"/>`)},
{id:'pon',n:'Ponto de palco',s:'be',p:50,v:'56 84 56 50',d:c=>`<circle cx="75" cy="100" r="7" fill="${c}" stroke="${dk(c)}"/><path d="M72 106Q76 128 96 126" stroke="${c}" stroke-width="3" fill="none"/><circle cx="98" cy="125" r="4" fill="#2b2430"/>`}];
const ocu=(p,c)=>mir(`<g transform="translate(101 99)"><path d="${p}" fill="${c}" fill-opacity=".4" stroke="${dk(c)}" stroke-width="3.500"/><path d="M-9-6h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`)+`<path d="M116 97h8" stroke="${dk(c)}" stroke-width="4"/>`;
const VO2='76 74 88 50';
const OCU=[NAD,velho('sol',{n:'Escuros na cabeça'}),
{id:'red',n:'Redondos',s:'ue',p:30,v:VO2,d:c=>ocu(cir(0,0,15),c)},
{id:'cor',n:'De coração',s:'dp',p:50,v:VO2,d:c=>ocu('M0 15C-20 2-18-13-8-13Q-1-13 0-6Q1-13 8-13C18-13 20 2 0 15Z',c)},
{id:'est',n:'De estrela',s:'b',p:70,v:VO2,d:c=>ocu(starP(0,1,19),c)},
{id:'qua',n:'Quadrados',s:'eu',p:30,v:VO2,d:c=>ocu('M-15-10H14V9Q0 14-15 9Z',c)}];
const bri=(f)=>c=>mir(`<g transform="translate(73 113)">${f(c)}</g>`),VR='56 100 34 44';
const BRI=[NAD,
{id:'arg',n:'Argolas',s:'ub',p:0,v:VR,d:bri(c=>`<circle cy="9" r="9" fill="none" stroke="${dk(c)}" stroke-width="5"/><circle cy="9" r="9" fill="none" stroke="${c}" stroke-width="3"/>`)},
{id:'per',n:'Pérolas',s:'e',p:0,v:VR,d:bri(c=>`<circle cy="3" r="5" fill="${mix(c,'#ffffff',.5)}" stroke="${dk(c)}"/><circle cy="13" r="6.500" fill="${mix(c,'#ffffff',.5)}" stroke="${dk(c)}"/>`)},
{id:'est',n:'Estrelas',s:'b',p:40,v:VR,d:bri(c=>`<path d="M0 0V8" stroke="${dk(c)}" stroke-width="2"/><path d="${starP(0,15,10)}" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/>`)},
{id:'cor',n:'Corações',s:'d',p:30,v:VR,d:bri(c=>`<path d="M0 22C-13 12-11 3-5 3Q-1 3 0 7Q1 3 5 3C11 3 13 12 0 22Z" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/>`)},
{id:'lon',n:'Correntes longas',s:'ub',p:60,v:VR,d:bri(c=>`<path d="M-3 0V24M3 0V18" stroke="${c}" stroke-width="3" stroke-dasharray="4 2"/><circle cx="-3" cy="27" r="3.500" fill="${c}" stroke="${dk(c)}"/>`)},
{id:'rai',n:'Raios',s:'u',p:40,v:VR,d:bri(c=>`<path d="M3 0L-7 14H0L-3 26L9 9H2Z" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/>`)}];
const fio=(r,y,n,t,c)=>Array.from({length:n},(_,i)=>{const a=Math.PI*(.09+.82*i/(n-1));return `<circle cx="${(120+r*Math.cos(a)).toFixed(1)}" cy="${(y+r*.72*Math.sin(a)).toFixed(1)}" r="${t}" fill="${c}" stroke="${dk(c)}"/>`}).join('');
const VC='88 128 64 58';
const COL=[NAD,
{id:'dup',n:'Colar duplo da estilista',s:'eb',p:0,e:1,v:VC,d:c=>fio(15,140,9,3.4,mix(c,'#ffffff',.25))+fio(24,144,12,4.6,mix(c,'#ffffff',.45))},
{id:'per',n:'Colar de pérolas',s:'e',p:30,v:VC,d:c=>fio(23,143,12,4.4,mix(c,'#ffffff',.55))},
{id:'gar',n:'Gargantilha',s:'u',p:0,v:VC,d:c=>`<path d="M107 137Q120 146 133 137V145Q120 154 107 145Z" fill="${c}" stroke="${dk(c)}"/><circle cx="120" cy="150" r="4" fill="${G}"/>`},
{id:'cor',n:'Pingente de coração',s:'d',p:30,v:VC,d:c=>`<path d="M103 150Q120 176 137 150" stroke="${G}" stroke-width="2.500" fill="none"/><path d="M120 184C106 174 109 163 115 163Q119 163 120 168Q121 163 125 163C131 163 134 174 120 184Z" fill="${c}" stroke="${dk(c)}"/>`},
{id:'est',n:'Pingente de estrela',s:'pb',p:40,v:VC,d:c=>`<path d="M103 150Q120 174 137 150" stroke="#c3c8d6" stroke-width="2.500" fill="none"/><path d="${starP(120,171,11)}" fill="${c}" stroke="${dk(c)}"/>`},
{id:'crt',n:'Correntes',s:'u',p:60,v:'84 128 72 76',d:c=>`<path d="M101 150Q120 188 139 150M98 152Q120 208 142 152" stroke="${dk(c)}" stroke-width="5" fill="none"/><path d="M101 150Q120 188 139 150M98 152Q120 208 142 152" stroke="${c}" stroke-width="3.500" fill="none" stroke-dasharray="5 2"/>`},
{id:'len',n:'Lenço',s:'pe',p:40,v:VC,d:c=>sh('M100 143Q120 158 140 143L138 156L124 162L134 184L120 176L106 184L116 162L102 156Z',c,fil('pBol',.8))}];
const cinta=(c,x='')=>`<path d="M87 224Q120 234 153 224L154 238Q120 248 86 238Z" fill="${c}" stroke="${dk(c)}" stroke-width="1.500"/>${x}`,VI='78 212 84 60';
const CIN=[NAD,
{id:'fiv',n:'Cinto com fivela',s:'ue',p:0,e:1,v:VI,d:c=>cinta(c,`<circle cx="98" cy="234" r="1.800" fill="${dk(c)}"/><circle cx="146" cy="234" r="1.800" fill="${dk(c)}"/><rect x="108" y="225" width="24" height="19" rx="4" fill="none" stroke="#f0c04a" stroke-width="4"/><path d="M120 234h10" stroke="#f0c04a" stroke-width="3"/>`)},
{id:'est',n:'Cinto de estrelas',s:'b',p:50,v:VI,d:c=>cinta('#352c3c',[96,112,128,144].map(x=>`<path d="${starP(x,235-Math.abs(x-120)*.09,7)}" fill="${c}"/>`).join(''))},
{id:'lac',n:'Faixa com laço',s:'d',p:30,v:VI,d:c=>cinta(c,sh('M120 236C98 220 96 250 120 238C144 250 142 220 120 236Z',c)+`<path d="M117 240L108 264L120 256L132 264L123 240Z" fill="${c}" stroke="${dk(c)}"/>`)},
{id:'cor',n:'Corrente na cintura',s:'ub',p:60,v:VI,d:c=>`<path d="M88 230Q120 242 152 230M128 238Q150 274 152 232" stroke="${dk(c)}" stroke-width="6" fill="none"/><path d="M88 230Q120 242 152 230M128 238Q150 274 152 232" stroke="${c}" stroke-width="4" fill="none" stroke-dasharray="6 2"/>`},
{id:'poc',n:'Pochete',s:'pu',p:50,v:VI,d:c=>cinta(dk(c),sh('M100 230H140Q146 254 132 256H108Q94 254 100 230Z',c)+'<path d="M106 238H134" stroke="#fff" stroke-width="2.500" stroke-dasharray="3 2"/>')}];
/* as peças das mãos são desenhadas dentro do braço */
const MAO=[NAD,
{id:'luc',n:'Luvas curtas',s:'u',p:40,a:c=>`<path d="M0 32V40" stroke="${dk(c)}" stroke-width="15"/><circle cy="42" r="9" fill="${c}" stroke="${dk(c)}"/>`},
{id:'lul',n:'Luvas longas',s:'eb',p:80,a:c=>`<path d="M0 0V38" stroke="${dk(c)}" stroke-width="17"/><path d="M-1 0V38" stroke="${c}" stroke-width="14"/><circle cy="42" r="9" fill="${c}" stroke="${dk(c)}"/>`},
{id:'pul',n:'Pulseiras',s:'pd',p:0,a:c=>[24,29,34].map((y,i)=>`<path d="M-8 ${y}H8" stroke="${i%2?'#fffdf8':c}" stroke-width="4.500" stroke-linecap="round"/>`).join('')},
{id:'per',n:'Pulseira de pérolas',s:'e',p:30,a:c=>[-7,-2.3,2.3,7].map(x=>`<circle cx="${x}" cy="31" r="3.600" fill="${mix(c,'#ffffff',.5)}" stroke="${dk(c)}"/>`).join('')},
{id:'mun',n:'Munhequeiras',s:'u',p:30,a:c=>`<path d="M0 22V33" stroke="${dk(c)}" stroke-width="18"/><path d="M0 23V32" stroke="${c}" stroke-width="16"/>`}];
const ACS=['cab','fon','ocu','bri','col','cin','mao'],SLOT=['top','bot','sho',...ACS];
const CAT={hair:['Cabelo',HAI],top:['Blusa',TOP],bot:['Saia e calça',BOT],one:['Macacão e vestido',ONE],sho:['Calçado',SHO],cab:['Cabeça',CAB],fon:['Fones',FON],ocu:['Óculos',OCU],bri:['Brincos',BRI],col:['Colares',COL],cin:['Cintos',CIN],mao:['Mãos',MAO]};
/* ---------- estampas ---------- */
const hrt=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 10C-14 1-12-9-5-9Q-1-9 0-4Q1-9 5-9C12-9 14 1 0 10Z"/>`;
const EST=[['Listras','<path d="M0 10H40M0 30H40" stroke="#C" stroke-width="8"/>'],['Listras em pé','<path d="M10 0V40M30 0V40" stroke="#C" stroke-width="7"/>'],['Xadrez','<path d="M0 0H20V20H0ZM20 20H40V40H20Z" fill="#C"/>'],['Escocês','<path d="M0 12H40M12 0V40" stroke="#C" stroke-width="9" opacity=".6"/><path d="M0 30H40M30 0V40" stroke="#C" stroke-width="3"/>'],['Bolinhas','<g fill="#C"><circle cx="10" cy="10" r="6"/><circle cx="30" cy="30" r="6"/></g>'],['Estrelas',`<path d="${starP(11,11,9)}${starP(30,30,7)}" fill="#C"/>`],['Corações',`<g fill="#C">${hrt(11,11,.8)}${hrt(30,31,.65)}</g>`],['Flores',`<g fill="#C">${[0,1,2,3,4].map(i=>`<circle cx="${(14+6*Math.cos(i*1.257)).toFixed(1)}" cy="${(14+6*Math.sin(i*1.257)).toFixed(1)}" r="4.500"/>`).join('')}<circle cx="33" cy="33" r="3"/></g>`],['Raios','<path d="M14 2L5 16H12L8 27L22 11H14ZM33 20L27 30H32L29 38L39 27H33Z" fill="#C"/>'],['Ondas','<path d="M0 12Q10 2 20 12T40 12M0 32Q10 22 20 32T40 32" stroke="#C" stroke-width="5" fill="none"/>'],['Oncinha','<g fill="none" stroke="#C" stroke-width="4.500" stroke-linecap="round"><path d="M6 10Q8 3 15 5M18 11Q17 18 9 17M26 26Q30 19 36 25M36 32Q31 38 26 33M30 6L34 9M6 30L10 34"/></g>'],['Cerejas','<g fill="#C"><circle cx="10" cy="22" r="6"/><circle cx="24" cy="25" r="6"/></g><path d="M10 17Q14 8 24 4Q22 12 24 19" stroke="#2f8f63" stroke-width="2.500" fill="none"/>']];
const CAR=[['Estrela',starP(0,0,10)],['Coração','M0 10C-14 1-12-9-5-9Q-1-9 0-4Q1-9 5-9C12-9 14 1 0 10Z'],['Flor',[0,1,2,3,4].map(i=>cir(5.5*Math.sin(i*1.257),-5.5*Math.cos(i*1.257),4.2)).join('')],['Raio','M3-11L-7 2H-1L-3 11L7-3H1Z'],['Nuvem',cir(-6,2,5)+cir(6,2,5)+cir(0,-2,7)],['Lua','M4-9A10 10 0 1 0 9 5A8 8 0 0 1 4-9Z']];
/* desenho da jogadora: traços e carimbos em um quadrado de 100 por 100 */
const traco=p=>{let s=`M${p[0]} ${p[1]}`;if(p.length<4)return s+'h.1';for(let i=2;i<p.length-2;i+=2)s+=`Q${p[i]} ${p[i+1]} ${(p[i]+p[i+2])/2} ${(p[i+1]+p[i+3])/2}`;return s+`L${p[p.length-2]} ${p[p.length-1]}`};
const item=(q,i)=>q.k!=null?`<path data-i="${i}" transform="translate(${q.x} ${q.y}) scale(${q.w/8})" d="${CAR[q.k][1]}" fill="${C[q.c][1]}"/>`:`<path data-i="${i}" d="${traco(q.p)}" fill="none" stroke="${C[q.c][1]}" stroke-width="${q.w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const desG=d=>d.t.map(item).join('');
const APL=[...CAR.slice(0,4),['Botão',cir(0,0,7)],['Pérola',cir(0,0,5)],['Laço','M0 0C-16-13-19 11 0 1C19 11 16-13 0 0Z'],['Cereja',cir(-5,4,5)+cir(5,5,5)]];
const apl=a=>`<g transform="translate(${a[1]} ${a[2]})"><path d="${APL[a[0]][1]}" fill="${C[a[3]][1]}" stroke="${dk(C[a[3]][1])}" stroke-width="1.500"/>${a[0]==4?'<circle cx="-2" cy="-1" r="1.200" fill="#3a0d22"/><circle cx="2" cy="1" r="1.200" fill="#3a0d22"/>':''}${a[0]==7?'<path d="M-5 0Q-2-9 5-11Q3-5 5 0" stroke="#2f8f63" stroke-width="2" fill="none"/>':''}</g>`;
/* ---------- criações do ateliê viram peças ---------- */
/* estampas ilustradas: o terceiro valor é a imagem, o quarto é quantas repetições cabem nela */
EST.push(...[['Cerejas doces',1,2],['Arco-íris',2,2],['Noite estrelada',3,2],['Mar agitado',4,1],['Cerejeira',5,2],['Corações coloridos',6,2]].map(e=>[e[0],'','img/e'+e[1]+'.webp',e[2]]));
const temEst=q=>q.est>=0||q.des;
function padrao(q){const z=[16,26,42][q.esc];const d=q.des&&S.des.find(x=>x.id==q.des);if(q.des&&(!d||q.uni))return'';
const im=!d&&q.est>=0&&EST[q.est][2];if(im){const w=[62,92,132][q.esc]*EST[q.est][3];return `<pattern id="pt${q.id.slice(1)}" width="${w}" height="${w}" x="96" y="140" patternUnits="userSpaceOnUse"><image href="${im}" width="${w}" height="${w}"/></pattern>`}
return `<pattern id="pt${q.id.slice(1)}" width="${d?z*1.5:z}" height="${d?z*1.5:z}" patternUnits="userSpaceOnUse"><g transform="scale(${d?z*1.5/100:z/40})">${d?desG(d):q.est>=0?EST[q.est][1].replace(/#C/g,C[q.c2][1]):''}</g></pattern>`}
function defs(){$('dx').innerHTML=S?`<defs>${[...S.cri,...(S.ras?[S.ras]:[])].filter(temEst).map(padrao).join('')}</defs>`:''}
function daCri(q){const c=C[q.c1][1],dc=C[q.c2][1],pt=temEst(q)&&!(q.des&&q.uni)?'pt'+q.id.slice(1):'',x={pt,dc},ds=q.uni&&q.des&&S.des.find(e=>e.id==q.des),fig=ds?`<g transform="translate(98 184) scale(.44)">${desG(ds)}</g>`:'',ap=q.ap.map(apl).join('');
const o={id:q.id,n:q.n,s:q.st,p:0,cri:1,cor:c,cs:[q.c1,q.c2],pt,m:MANGA[q.ma][1]};
if(q.k=='top')o.d=()=>bTop(q,c,x)+fig+ap,o.v=q.co?'46 126 148 150':VT;
else if(q.k=='bot')o.d=(_,sk)=>bBot(q,c,sk,x)+ap,o.ju=q.ti==0,o.v=[,,'44 214 152 218','66 214 108 82','60 214 120 96','44 214 152 200','44 214 152 100','60 214 120 130'][q.ti];
else if(q.k=='one')o.b=(_,sk)=>bBot(q,c,sk,x),o.d=()=>bTop({...q,co:0},c,x)+fig+ap,o.ju=q.ti==0,o.v=[3,4,6,7].includes(q.ti)?VV:VO;
else o.d=()=>bSho(q,c,x),o.al=q.ca>1,o.v=q.ca>1?VB2:VB1;
return o}
const by=(k,id)=>{if(id&&id[0]=='@'){const q=S&&(S.ras&&S.ras.id==id?S.ras:S.cri.find(x=>x.id==id));if(q&&q.k==k)return daCri(q)}return CAT[k][1].find(x=>x.id==id)||CAT[k][1][0]};
/* ---------- lightstick ---------- */
const PONTA=['Globo','Forma solta','Diamante','Coração'],ENF=['Liso','Listras','Bolinhas','Estrelinhas','Espiral'],LZ=[['Rosa','#ff6fae'],['Vermelha','#ff4d5e'],['Laranja','#ff9d4a'],['Amarela','#ffe05c'],['Verde','#6be88f'],['Azul','#5cc4ff'],['Lilás','#b792ff'],['Branca','#fff6e0']];
function stick(l,soG){const z=LZ[l.luz][1],k=C[l.cabo][1],k2=C[l.c2][1],ds=l.des&&S.des.find(d=>d.id==l.des);
const f=ds?`<g transform="translate(24 30) scale(.52)">${desG(ds)}</g>`:`<g transform="translate(${l.pt==1?6:24} ${l.pt==1?12:30}) scale(${l.pt==1?2.2:1.3})"><path d="${SIM[l.fo][1]}" fill="${l.pt==1?z:'#fff'}" stroke="${l.pt==1?'#fff':z}" stroke-width="${l.pt==1?1.6:2.4}" stroke-linejoin="round"/></g>`;
const i='c'+(++uid),casca=['M10 56a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z','','M50 8L88 44L50 100L12 44Z','M50 100C-6 62 8 14 34 16Q48 18 50 34Q52 18 66 16C92 14 106 62 50 100Z'][l.pt];
const g=`<circle cx="50" cy="56" r="56" fill="${z}" opacity=".28"/><circle cx="50" cy="56" r="47" fill="${z}" opacity=".3"/><clipPath id="${i}"><path d="M40 108H60L58 228Q50 234 42 228Z"/></clipPath><path d="M40 108H60L58 228Q50 234 42 228Z" fill="${k}" stroke="${dk(k)}" stroke-width="2"/><g clip-path="url(#${i})">${['',[118,138,158,178,198,218].map(y=>`<path d="M36 ${y}H64" stroke="${k2}" stroke-width="8"/>`).join(''),[[46,120],[55,134],[46,148],[55,162],[46,176],[55,190],[46,204],[55,218]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="${k2}"/>`).join(''),[124,146,168,190,212].map(y=>`<path d="${starP(50,y,8)}" fill="${k2}"/>`).join(''),[106,130,154,178,202,226].map(y=>`<path d="M36 ${y+14}L64 ${y}" stroke="${k2}" stroke-width="7"/>`).join('')][l.enf]}<path d="M54 100H64V240H54Z" fill="#3a0d22" opacity=".16"/></g>${casca?`<path d="${casca}" fill="${z}" fill-opacity=".72" stroke="#fff" stroke-width="3"/>`:''}${f}${casca?'<path d="M22 44Q26 28 40 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>':''}<path d="M34 96H66L62 112H38Z" fill="${k2}" stroke="${dk(k2)}" stroke-width="2"/>${l.la?sh('M50 112C20 92 18 132 50 116C82 132 80 92 50 112Z',LZ[l.luz][1])+'<circle cx="50" cy="114" r="6" fill="#fff"/>':''}`;
return soG?g:`<svg viewBox="-10 -4 120 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${g}</svg>`}
