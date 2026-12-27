/* Catálogo: cores, roupas, sapatos, acessórios e cabelos */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const C=[['Branco','#fffdf8'],['Preto','#352c3c'],['Rosa','#ff7fb0'],['Cereja','#dc1f4e'],['Amarelo','#ffd23f'],['Menta','#6fdcc0'],['Azul','#4aa8f0'],['Lilás','#b79cf2'],['Dourado','#dfa935'],['Prata','#c3c8d6'],['Laranja','#ff9152'],['Jeans','#4a6fa5']];
const HC=[['Preto','#2c2027'],['Castanho','#6b3f2c'],['Mel','#c98a45'],['Loiro','#f0cf83'],['Rosa','#f788b3'],['Cereja','#b3203f'],['Azul','#4c7fd0'],['Lilás','#a98be0'],['Menta','#62c9b1'],['Prata','#c9cbd8']];
const ST={p:'Praia',u:'Urbano',d:'Doce',e:'Elegante',b:'Brilho'};
const mix=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-f)+parseInt(b.substr(i,2),16)*f).toString(16).padStart(2,'0')).join('');
const dk=c=>mix(c,'#5a1238',.24);
let uid=0;
const sh=(d,c,x='')=>{const i='c'+(++uid);return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${dk(c)}" stroke="${mix(c,'#5a1238',.42)}" stroke-width="1.6" stroke-linejoin="round"/><g clip-path="url(#${i})"><path d="${d}" fill="${c}" transform="translate(-7 -4)"/>${x}</g>`};
const fil=(p,o=1)=>`<rect x="20" y="130" width="200" height="300" fill="url(#${p})" opacity="${o}"/>`;
const starP=(x,y,r)=>{let s='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;s+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return s+'Z'};
const W='#fffdf8',G='#dfa935';
const TB='M95 148Q120 164 145 148L155 156C153 180 149 196 149 214L154 238Q120 247 86 238L91 214C91 196 87 180 85 156Z';
const TO='M95 147Q120 160 145 147L160 158C160 186 160 220 161 246Q120 256 79 246C80 220 80 186 80 158Z';
/* blusas: manga s=curta l=longa p=bufante n=sem manga */
const TOP=[
{id:'cam',n:'Camiseta estrela',s:'pu',p:0,m:'s',d:c=>sh(TB,c,`<path d="${starP(120,196,19)}" fill="${c==C[4][1]?W:C[4][1]}"/>`)},
{id:'bab',n:'Blusa de babados',s:'d',p:0,m:'p',d:c=>sh(TB,c,`<path d="M84 196q9 9 18 0t18 0t18 0t18 0v11q-9 9-18 0t-18 0t-18 0t-18 0Z" fill="#fff" opacity=".6"/>`)+`<path d="M120 160l-15-8v17zM120 160l15-8v17z" fill="${dk(c)}"/><circle cx="120" cy="160" r="4.500" fill="${c}"/>`},
{id:'flo',n:'Camisa florida',s:'p',p:60,m:'s',d:c=>sh(TO,c,fil('pFlo'))+`<path d="M103 150L120 178L137 150L145 158L122 186V248h-4V186L95 158Z" fill="${dk(c)}"/>`},
{id:'mol',n:'Moletom largo',s:'u',p:70,m:'l',d:c=>sh(TO,c,`<rect x="70" y="190" width="100" height="22" fill="#fff" opacity=".85"/><path d="M98 246l6-24h32l6 24z" fill="${dk(c)}"/>`)+`<path d="M92 150Q120 178 148 150Q142 140 120 143Q98 140 92 150Z" fill="${dk(c)}"/><path d="M112 164v22M128 164v22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
{id:'jaq',n:'Jaqueta curta',s:'u',p:100,m:'l',d:c=>sh(TB,W)+sh('M95 148L111 158L108 236Q96 237 84 232C88 200 82 180 83 156Z',c)+sh('M145 148L129 158L132 236Q144 237 156 232C152 200 158 180 157 156Z',c)+`<path d="M95 172h11M134 172h11" stroke="${dk(c)}" stroke-width="4"/>`},
{id:'gra',n:'Camisa com gravata',s:'e',p:0,m:'s',d:c=>sh(TB,W)+`<path d="M98 149L120 166L107 176ZM142 149L120 166L133 176Z" fill="#fff" stroke="#d9c3cd"/>`+sh('M114 166h12l-3 9l7 36l-10 12l-10-12l7-36z',c)},
{id:'cha',n:'Casaco chique',s:'e',p:130,m:'l',d:c=>sh(TB,c,fil('pXad',.5))+`<path d="M95 148Q120 164 145 148l4 7Q120 176 91 155ZM116 166h8v77h-8Z" fill="${W}"/>`+[180,200,220].map(y=>`<circle cx="120" cy="${y}" r="4.500" fill="${G}"/>`).join('')},
{id:'pae',n:'Blusa de paetê',s:'b',p:120,m:'n',d:c=>sh(TB,c,fil('pSeq'))},
{id:'pal',n:'Jaqueta de palco',s:'be',p:200,m:'l',d:c=>sh(TB,c)+`<path d="M95 148Q120 164 145 148l3 9Q120 176 92 157Z" fill="${G}"/>`+[178,196,214].map(y=>`<path d="M100 ${y}q20 9 40 0" stroke="${G}" stroke-width="5" fill="none"/><circle cx="100" cy="${y}" r="4.500" fill="#ffe9a8"/><circle cx="140" cy="${y}" r="4.500" fill="#ffe9a8"/>`).join('')+`<path d="M78 156q7-12 21-8l-3 12zM162 156q-7-12-21-8l3 12z" fill="${G}"/>`}
];
const SK='M89 222Q120 232 151 222L174 288Q120 306 66 288Z',PT='M88 222Q120 232 152 222L160 412Q142 416 127 412L120 268L113 412Q98 416 80 412Z',SO='M88 222Q120 232 152 222L159 284Q141 290 125 286L120 258L115 286Q99 290 81 284Z';
const BOT=[
{id:'shj',n:'Short',s:'pu',p:0,d:c=>sh(SO,c,`<path d="M80 277h80" stroke="#fff" stroke-width="4" opacity=".7"/>`)+`<path d="M89 228q31 9 62 0" stroke="${dk(c)}" stroke-width="3" fill="none"/>`},
{id:'pli',n:'Saia plissada',s:'de',p:0,d:c=>sh(SK,c,[0,1,2,3,4,5].map(i=>`<path d="M${95+i*10} 224L${80+i*16} 304" stroke="${dk(c)}" stroke-width="3"/>`).join('')+`<path d="M62 280Q120 298 178 280" stroke="#fff" stroke-width="5" fill="none"/>`)},
{id:'jea',n:'Calça jeans',s:'u',p:0,d:c=>sh(PT,c,`<path d="M80 402h80M100 250q-8 16-14 14M140 250q8 16 14 14" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`)+`<path d="M88 226q32 10 64 0" stroke="${dk(c)}" stroke-width="4" fill="none"/>`},
{id:'car',n:'Calça cargo',s:'u',p:80,d:c=>sh(PT,c)+[84,136].map(x=>`<rect x="${x}" y="306" width="21" height="28" rx="4" fill="${dk(c)}"/><path d="M${x} 314h21" stroke="${c}" stroke-width="3"/>`).join('')},
{id:'can',n:'Saia de verão',s:'p',p:60,d:c=>sh('M89 222Q120 232 151 222L172 330Q146 346 120 336Q94 346 68 330Z',c,fil('pFlo'))},
{id:'xad',n:'Saia xadrez',s:'ue',p:70,d:c=>sh(SK,c,fil('pXad'))},
{id:'tul',n:'Saia de tule',s:'d',p:110,d:c=>sh('M89 222Q120 230 151 222Q190 270 184 300Q170 312 152 304Q136 316 120 306Q104 316 88 304Q70 312 56 300Q50 270 89 222Z',mix(c,'#ffffff',.35),`<path d="M89 222Q120 230 151 222Q176 252 172 276Q146 290 120 280Q94 290 68 276Q64 252 89 222Z" fill="${c}"/>`+fil('pBol',.6))},
{id:'soc',n:'Calça social',s:'e',p:90,d:c=>sh(PT,c,`<path d="M99 250L97 412M141 250L143 412" stroke="${dk(c)}" stroke-width="3"/>`)+`<path d="M88 222Q120 232 152 222v9Q120 241 88 231Z" fill="${G}"/>`},
{id:'spa',n:'Saia de paetê',s:'b',p:120,d:c=>sh(SK,c,fil('pSeq'))},
{id:'gal',n:'Saia de gala',s:'eb',p:190,d:c=>sh('M89 222Q120 232 151 222Q160 300 186 388Q120 410 54 388Q80 300 89 222Z',c,`<path d="M112 230Q104 320 92 400M130 230Q138 320 152 400" stroke="${dk(c)}" stroke-width="4" fill="none"/>`+`<rect x="20" y="340" width="200" height="80" fill="url(#pSeq)"/>`)}
];
const two=f=>`<g transform="translate(103 416)">${f()}</g><g transform="translate(137 416) scale(-1 1)">${f()}</g>`;
const SN='M-10-16H11V8Q11 14 6 14H-20Q-22 2-10-4Z';
const SHO=[
{id:'ten',n:'Tênis',s:'pu',p:0,d:c=>two(()=>sh(SN,c)+`<path d="M-21 9H11v7H-21Z" fill="#fff" stroke="#c9b2bd"/><path d="M-10-3l8 4M-7-8l8 4" stroke="#fff" stroke-width="2.500"/>`)},
{id:'bon',n:'Boneca',s:'de',p:0,d:c=>two(()=>`<path d="M-10-44H10V6H-10Z" fill="#fff" stroke="#dcc6d0"/>`+sh('M-10-2Q-2 6 11-4V15H-19Q-22 3-10-2Z',c)+`<path d="M-11-9H11" stroke="${c}" stroke-width="5"/>`)},
{id:'san',n:'Sandália',s:'p',p:50,d:c=>two(()=>`<path d="M-10-10H10V9H-17Q-19 2-10-3Z" fill="#f3c7a6"/><path d="M-20 8H12v8H-20Z" fill="#b8804c"/><path d="M-15 6L-2-6M-11-9H11" stroke="${c}" stroke-width="5"/>`)},
{id:'cot',n:'Coturno',s:'u',p:90,d:c=>two(()=>sh('M-12-62H12V10H-20Q-23-2-12-8Z',c)+`<path d="M-22 8H13v9H-22Z" fill="#241a26"/><path d="M-10-50h14M-10-38h14M-10-26h14M-10-14h14" stroke="#fff" stroke-width="2.500"/>`)},
{id:'pla',n:'Plataforma',s:'ed',p:90,d:c=>two(()=>sh('M-10-2Q-2 6 11-6V8H-19Q-20 2-10-2Z',c)+`<path d="M-20 7H12v11H-20Z" fill="${dk(c)}"/><path d="M-11-12H11" stroke="${c}" stroke-width="5"/><circle cx="-1" cy="-12" r="3.500" fill="${G}"/>`)},
{id:'bri',n:'Bota brilhante',s:'b',p:140,d:c=>two(()=>sh('M-13-88H13V10H-20Q-23-2-12-8Z',c,`<rect x="-30" y="-92" width="50" height="110" fill="url(#pSeq)"/>`)+`<path d="M-21 8H13v8H-21Z" fill="${dk(c)}"/>`)}
];
const ACC=[
{id:'nad',n:'Sem acessório',s:'',p:0,d:()=>''},
{id:'lac',n:'Laço',s:'d',p:0,d:c=>sh('M154 44C130 22 126 62 154 50C182 66 182 22 154 44Z',c)+`<circle cx="154" cy="47" r="6" fill="${dk(c)}"/>`},
{id:'fon',n:'Microfone',s:'ub',p:0,d:c=>`<path d="M70 92C70 18 170 18 170 92" fill="none" stroke="${c}" stroke-width="7"/><rect x="61" y="84" width="16" height="27" rx="8" fill="${c}" stroke="${dk(c)}"/><rect x="163" y="84" width="16" height="27" rx="8" fill="${c}" stroke="${dk(c)}"/><path d="M70 108Q76 134 100 128" fill="none" stroke="#2b2430" stroke-width="3"/><circle cx="101" cy="127" r="5" fill="#2b2430"/>`},
{id:'sol',n:'Óculos de sol',s:'pu',p:50,d:c=>`<g transform="translate(0 -36)"><path d="M88 90h28q2 20-13 20t-15-20zM124 90h28q0 20-15 20t-13-20z" fill="#40283a" stroke="${c}" stroke-width="4"/><path d="M114 92h12" stroke="${c}" stroke-width="4"/><path d="M93 95l8 0M129 95h8" stroke="#fff" stroke-width="3" opacity=".7"/></g>`},
{id:'boi',n:'Boina',s:'e',p:70,d:c=>sh('M70 58C60 22 110 8 146 16C184 22 184 50 168 58Q120 40 70 58Z',c)+`<path d="M126 14q2-9 8-10" stroke="${dk(c)}" stroke-width="5" stroke-linecap="round"/>`},
{id:'fl',n:'Flor',s:'pd',p:60,d:c=>[0,1,2,3,4].map(i=>`<circle cx="${(158+11*Math.cos(i*1.257)).toFixed(1)}" cy="${(56+11*Math.sin(i*1.257)).toFixed(1)}" r="8.500" fill="${c}" stroke="${dk(c)}"/>`).join('')+`<circle cx="158" cy="56" r="6" fill="#ffe05c"/>`},
{id:'coi',n:'Coroa',s:'be',p:180,d:c=>sh('M86 42L82 12L102 26L120 4L138 26L158 12L154 42Q120 32 86 42Z',c)+`<circle cx="120" cy="25" r="5" fill="#dc1f4e"/><circle cx="101" cy="31" r="3.500" fill="#fff"/><circle cx="139" cy="31" r="3.500" fill="#fff"/>`}
];
const mir=s=>s+`<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
const CAP='M68 96C58 30 182 30 172 96C172 124 160 132 120 132C80 132 68 124 68 96Z';
const cir=(x,y,r)=>`M${(x-r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const CUR='M70 92C60 32 180 32 170 92C171 110 165 120 160 122H80C75 120 69 110 70 92Z';
const FR={p:'M69 106L66 76L56 64L71 58L68 40L86 42L92 23L106 34L120 17L133 33L151 23L154 42L173 40L169 59L184 66L174 78L171 106C167 95 164 86 160 76L149 89L140 74L127 90L114 74L101 89L92 74L80 87C77 95 73 100 69 106Z',q:'M70 104C65 84 67 66 76 56C72 28 110 11 148 18C176 23 180 44 168 58C175 70 175 88 170 104C167 92 165 82 160 72C140 77 104 75 86 63C80 76 76 92 70 104Z',r:'M70 104C58 46 88 30 120 30C154 30 182 48 170 104C167 90 161 80 150 66C132 83 104 85 80 78C76 90 74 98 70 104Z',b:'M67 108C56 46 88 28 120 28C154 28 184 48 173 108C169 102 166 96 164 88Q120 98 76 88C74 96 71 102 67 108Z',k:[[78,72,15],[94,57,17],[116,49,19],[139,54,17],[158,68,16],[73,90,9],[167,88,9],[108,68,12],[128,70,12]].map(a=>cir(...a)).join(''),f:'M69 110C58 50 86 30 120 30C154 30 182 50 171 110C167 100 163 92 160 80C151 87 138 86 131 80C124 87 113 87 106 80C99 87 90 87 80 80C78 92 73 100 69 110Z',c:'M69 114C56 48 86 30 120 30C154 30 184 48 171 114C168 90 150 68 120 52C90 68 72 90 69 114Z',s:'M69 114C56 48 86 30 120 30C154 30 184 48 171 114C167 92 161 80 150 66C132 84 102 86 80 82C76 92 73 102 69 114Z'};
const LK='M69 98C61 130 63 162 70 186C80 172 81 140 80 108Z';
const HAI=[
{id:'lon',n:'Longo liso',f:'f',b:c=>sh('M66 90C58 28 182 28 174 90C183 140 185 190 179 238Q120 252 61 238C55 190 57 140 66 90Z',c),k:1},
{id:'bob',n:'Chanel',f:'f',b:c=>sh('M66 90C58 28 182 28 174 90C182 118 180 136 171 150Q120 158 69 150C60 136 58 118 66 90Z',c)},
{id:'ond',n:'Ondulado',f:'c',k:1,b:c=>sh('M66 90C58 28 182 28 174 90C190 110 174 130 188 150C200 172 180 186 193 206C196 230 172 240 160 232C140 242 100 242 80 232C68 240 44 230 47 206C60 186 40 172 52 150C66 130 50 110 66 90Z',c)},
{id:'rab',n:'Rabo de cavalo',f:'s',b:c=>sh('M140 38C172 4 212 30 208 82C205 122 218 152 198 196C184 172 182 140 180 110C176 78 164 58 140 56Z',c)+sh(CAP,c)+`<circle cx="150" cy="36" r="8" fill="#dc1f4e"/>`},
{id:'chi',n:'Marias-chiquinhas',f:'f',b:c=>mir(sh('M80 58C40 44 20 88 30 130C36 160 26 184 38 212C58 192 66 152 63 120C62 96 70 80 84 76Z',c)+`<circle cx="77" cy="62" r="8" fill="#ffd23f"/>`)+sh(CAP,c)},
{id:'coq',n:'Dois coques',f:'c',b:c=>mir(sh('M62 34a21 21 0 1 0 42 0a21 21 0 1 0-42 0',c)+`<path d="M72 30q10-10 20 0" stroke="${dk(c)}" stroke-width="3" fill="none"/>`)+sh(CAP,c)},
{id:'tra',n:'Duas tranças',f:'c',e:1,b:c=>mir(sh([0,1,2,3,4,5].map(i=>cir(62-i*2.4,128+i*19,13-i*.9)).join(''),c)+`<circle cx="49" cy="238" r="6.500" fill="#ff7fb0"/>`)+sh(CAP,c)},
{id:'trl',n:'Trança de lado',f:'s',e:1,b:c=>sh(CAP,c)+sh([0,1,2,3,4,5,6].map(i=>cir(172+Math.sin(i)*4,122+i*18,15-i)).join(''),c)+`<circle cx="171" cy="240" r="6.500" fill="#6fdcc0"/>`},
{id:'mei',n:'Meio preso',f:'c',k:1,b:c=>sh(cir(120,24,19),c)+sh('M66 90C58 28 182 28 174 90C183 130 184 176 180 222Q120 236 60 222C56 176 57 130 66 90Z',c)+`<path d="M104 38q16 7 32 0" stroke="#ffd23f" stroke-width="6" fill="none" stroke-linecap="round"/>`},
{id:'cac',n:'Cacheado volumoso',f:'k',b:c=>sh([[62,70,24],[52,102,25],[50,136,25],[60,168,23],[178,70,24],[188,102,25],[190,136,25],[180,168,23],[84,42,25],[120,30,27],[156,42,25],[88,170,24],[152,170,24]].map(a=>cir(...a)).join('')+'M60 60V175H180V60Z',c)},
{id:'coa',n:'Coque alto',f:'f',e:1,b:c=>sh(cir(120,20,24),c)+`<path d="M106 12q14-10 26 4" stroke="${dk(c)}" stroke-width="3" fill="none"/>`+sh(CAP,c)+`<path d="M100 38q20 8 40 0" stroke="#dc1f4e" stroke-width="7" fill="none" stroke-linecap="round"/>`},
{id:'rep',n:'Longo repicado',f:'s',k:1,b:c=>sh('M66 90C58 28 182 28 174 90C180 120 178 140 196 158L180 160L200 190L182 188L192 222L166 210L150 232L136 212L120 236L104 212L90 232L74 210L48 222L58 188L40 190L60 160L44 158C62 140 60 120 66 90Z',c)},
{id:'cur',n:'Curto de lado',f:'r',e:1,h:1,b:c=>sh(CUR,c)},
{id:'esp',n:'Espetado',f:'p',e:1,h:1,b:c=>sh(CUR,c)},
{id:'tig',n:'Tigelinha',f:'b',h:1,b:c=>sh(CUR,c)},
{id:'cch',n:'Curto cacheado',f:'k',e:1,h:1,b:c=>sh(CUR,c)},
{id:'top',n:'Topete',f:'q',e:1,h:1,b:c=>sh(CUR,mix(c,'#000000',.18))},
{id:'mul',n:'Mullet',f:'p',h:1,b:c=>sh('M70 92C60 32 180 32 170 92C178 116 180 140 186 158L168 152L156 166L140 154L120 168L100 154L84 166L72 152L54 158C60 140 62 116 70 92Z',c)}
];
const SKIN=['#ffe6d6','#ffdcc2','#f6c9a4','#dfa678','#b5764c','#875338'];
