/* Regras da gestão: níveis, contratantes, propostas, negociação, custos e fechamento.
   Só contas: as telas ficam em gestao.js. */
const NIV=[
{n:'Festa da escola',fa:0,pub:100,of:800,tp:30,al:20,som:200,en:60,dv:50,loc:[[5,'Festa da escola']],ct:['lou','lou','ger'],bpm:100,lv:0},
{n:'Feira da cidade',fa:100,pub:400,of:1800,tp:80,al:40,som:540,en:150,dv:130,loc:[[6,'Feira da cidade']],ct:['ger','lou','kik'],bpm:104,lv:0},
{n:'Festivais de verão',fa:500,pub:1500,of:4000,tp:230,al:80,som:1270,en:300,dv:300,loc:[[7,'Festival em Florianópolis'],[0,'Festival no Rio de Janeiro']],ct:['bia','kik','bia'],bpm:108,lv:1},
{n:'Grandes teatros',fa:2000,pub:6000,of:10000,tp:600,al:150,som:3250,en:900,dv:900,loc:[[8,'Teatro em Curitiba']],ct:['ota','bia','ota'],bpm:112,lv:1},
{n:'Ginásios',fa:8000,pub:22000,of:30000,tp:1800,al:400,som:10400,en:2500,dv:2500,loc:[[1,'Ginásio em São Paulo']],ct:['bri','ota','kik'],bpm:118,lv:2},
{n:'Turnê internacional',fa:30000,pub:50000,of:80000,tp:6000,al:1000,som:24000,en:7000,dv:7000,loc:[[4,'Estádio em Seul'],[2,'Arena em Tóquio'],[3,'Noite de gala em Paris']],ct:['bri','bia','ota'],bpm:122,lv:2}];
const PALE={p:[4,10,6],u:[1,3,9],d:[2,7,0],e:[0,1,8],b:[8,9,3]};
/* mx: quanto pode pagar acima da primeira oferta; f: quanto desconta ao trocar uma condição; ar: chance de armadilha */
const CT={
lou:{n:'Dona Lourdes',o:'Diretora de escola',mx:[1.12,1.22],pac:4,f:.5,ar:0,oi:'Os alunos adoram vocês! Nosso dinheiro é pouquinho, mas o carinho é enorme.',sim:'Combinado, meus queridos!',nao:'Ai, assim o orçamento da escola não aguenta.',tchau:'Que pena, desta vez não vai dar. Volto a procurar vocês!'},
ger:{n:'Seu Geraldo',o:'Dono da feira',mx:[1.35,1.5],pac:3,f:1.3,ar:.3,oi:'Esse preço é uma pechincha! Pegar ou largar, hein?',sim:'Você negocia bem! Fechado.',nao:'Tá caro! Assim eu vendo é banana.',tchau:'Vou levar uma dupla de sanfona. Até outro dia!'},
bia:{n:'Bia',o:'Produtora de festivais',mx:[1.22,1.35],pac:3,f:.65,ar:.15,oi:'Gosto de tudo organizado. Vamos achar um valor bom para os dois lados?',sim:'Perfeito, já anotei na planilha!',nao:'Esse valor passa do que eu planejei.',tchau:'Preciso fechar a programação. Fica para o próximo festival!'},
ota:{n:'Doutor Otávio',o:'Diretor de teatro',mx:[1.2,1.32],pac:3,f:.8,ar:.1,oi:'Meu público é exigente. Pago bem, desde que o espetáculo seja impecável.',sim:'Muito bem. Espero excelência.',nao:'Seja razoável, por favor.',tchau:'Não chegamos a um acordo. Passar bem.'},
kik:{n:'Kiko',o:'Promotor de eventos',mx:[1.25,1.4],pac:3,f:1.4,ar:1,oi:'Vocês vão ficar famosos! Assina logo, nem precisa ler tudo!',sim:'Fechou, estrelas! Assina aqui rapidinho.',nao:'Que isso! E a fama que eu vou dar para vocês?',tchau:'Vou chamar outra banda então. Fui!'},
bri:{n:'Marina, da Marca Brilho',o:'Patrocinadora',mx:[1.25,1.35],pac:3,f:.6,ar:.1,oi:'Queremos a banda usando a nossa cor no palco. Em troca, pagamos bem.',sim:'A marca aprova! Vamos juntos.',nao:'A diretoria não libera tanto assim.',tchau:'Vamos procurar outro rosto para a campanha. Obrigada!'}};
const ARM={
tarde:{r:'O restante do cachê só será pago depois de mais dois shows.',b:'O restante do cachê é pago logo depois do show.',q:'Pagar só daqui a dois shows deixa a banda sem dinheiro.',dica:'Veja quando o resto do dinheiro chega.'},
chuva:{r:'Se chover, a banda devolve metade do cachê.',b:'Se chover, o contratante arruma uma cobertura.',q:'A chuva não é culpa da banda.',dica:'Veja quem perde dinheiro se o tempo virar.'},
som:{r:'A banda paga 50% a mais pelo som do evento.',b:'O som é cobrado pelo preço normal.',q:'Não há motivo para o som custar mais para vocês.',dica:'Procure um custo que ficou mais caro só para vocês.'},
com:{r:'O contratante fica com 20% do cachê como comissão.',b:'O cachê combinado é inteiro da banda.',q:'20% é um quinto do cachê! Ele já ganha com o evento.',dica:'Procure uma porcentagem e pense de quem ela sai.'}};
const alea=(a,b)=>a+Math.random()*(b-a),arr=v=>v<1000?Math.round(v/10)*10:v<10000?Math.round(v/50)*50:Math.round(v/500)*500;
const nivel=f=>{let i=0;NIV.forEach((n,k)=>{if(f>=n.fa)i=k});return i};
const fm=v=>(v<0?'− ':'')+'R$ '+Math.abs(Math.round(v)).toLocaleString('pt-BR'),nf=v=>Math.round(v).toLocaleString('pt-BR');
function proposta(nv,ct){const N=NIV[nv],l=N.loc[Math.floor(Math.random()*N.loc.length)],c=ct||N.ct[Math.floor(Math.random()*N.ct.length)],K=CT[c],of=arr(N.of*alea(.92,1.1)*(c=='lou'?.95:1));
const s='pudeb'[Math.floor(Math.random()*5)],arm=[],ks=Object.keys(ARM).sort(()=>Math.random()-.5);if(nv>0){if(Math.random()<K.ar)arm.push(ks[0]);if(c=='kik'&&nv>1&&Math.random()<.5)arm.push(ks[1])}
return{id:Math.floor(Math.random()*1e9),nv,ct:c,loc:l[0],t:l[1],s:nv==0&&c=='lou'?'pud'[Math.floor(Math.random()*3)]:s,of0:of,of,mx:arr(of*alea(...K.mx)),pac:K.pac,args:[],na:0,tr:0,al:0,arm,ok:[],bc:c=='bri'?[2,3,5,6,7,4][Math.floor(Math.random()*6)]:-1,fz:'neg',orc:{som:0,tra:0,ens:0,div:0,fig:0},adv:0,cus:0,fig:0,imp:null}}
function propostas(f){const n=nivel(f),l=[proposta(n),proposta(n),proposta(Math.max(0,n-(Math.random()<.5?1:0)))];if(l[0].ct==l[1].ct){const o=NIV[n].ct.find(c=>c!=l[0].ct);if(o)l[1]=proposta(n,o)}return l}
/* pedido de valor: devolve a reação do contratante */
function pede(p,v){if(v<=p.of)return'menos';if(v<=p.mx){p.of=v;p.fz='con';return'sim'}if(v<=p.mx*1.2){p.pac--;p.of=Math.max(p.of,arr((p.of+p.mx)/2));if(p.of>p.mx)p.of=p.mx;return p.pac<=0?'tchau':'contra'}p.pac-=2;return p.pac<=0?'tchau':'nao'}
function argumenta(p,verdade){if(!verdade){p.pac--;return p.pac<=0?'tchau':'mentira'}p.na++;if(p.na>2)return'chega';p.mx=arr(p.mx*1.05);p.of=Math.min(p.mx,arr(p.of*1.04));return'bom'}
const custoItem=(p,n)=>{const N=NIV[p.nv];return{tra:N.tp*n,al:N.al*n}};
const troca=(p,k,n)=>{const c=custoItem(p,n)[k];return{c,d:arr(c*CT[p.ct].f)}};
/* orçamento: três escolhas por envelope */
const OPC={som:[['Simples',1],['Bom',1.3],['Incrível',1.6]],tra:[['Simples',1],['Confortável',1.3]],ens:[['Sem ensaio extra',0],['Um ensaio',1],['Dois ensaios',2]],div:[['Boca a boca',0],['Cartazes',1],['Campanha',2.2]]};
const temVan=p=>p.vn??(typeof S!='undefined'&&S&&S.prj&&S.prj[0]?1:0);
function custos(p,n,o=p.orc){if(p.praca)return{som:0,tra:0,al:0,ens:0,div:0,tot:0};const N=NIV[p.nv],pega=p.arm.includes('som')&&!p.ok.includes('som');const c={som:arr(N.som*OPC.som[o.som][1]*(pega?1.5:1)),tra:p.tr?0:arr(N.tp*n*OPC.tra[o.tra][1]*(temVan(p)?.7:1)),al:p.al?0:N.al*n,ens:arr(N.en*OPC.ens[o.ens][1]),div:arr(N.dv*OPC.div[o.div][1])};c.tot=c.som+c.tra+c.al+c.ens+c.div;return c}
const publico2=(p,n)=>p.praca?60:Math.round(NIV[p.nv].pub*[1,1.25,1.5][p.orc.div]*(1+.05*Math.max(0,n-2)));
const palcoN=p=>p.praca?10:[10,15,20][p.orc.som],ensN=p=>p.praca?4+(p.co?2:0):Math.min(10,[2,6,8][p.orc.ens]+(p.orc.tra?2:0)+(p.co?2:0));
const nota=(p,m,l)=>Math.max(0,Math.min(100,Math.round(m*.4+l*.3+palcoN(p)+ensN(p)-(p.imp&&p.imp.r=='nao'?8:0))));
/* imprevistos: um a cada quatro shows, a partir do nível 2 */
const IMP=[{k:'van',t:'A van quebrou!',x:'O mecânico conserta na hora.',s:'Pagar o conserto',n:'Ir de ônibus, com pressa'},{k:'chuva',t:'Começou a chover!',x:'Dá para alugar uma cobertura para o palco.',s:'Alugar a cobertura',n:'Cantar na chuva'},{k:'mic',t:'O microfone falhou!',x:'A loja ao lado tem um para alugar.',s:'Alugar o microfone',n:'Dividir os microfones'},{k:'rasg',t:'Uma roupa rasgou!',x:'A costureira do bairro resolve em minutos.',s:'Chamar a costureira',n:'Disfarçar com um alfinete'}];
function sorteiaImp(p){if(p.praca||p.nv<1||Math.random()>=.25)return null;const i=Math.floor(Math.random()*IMP.length);return{i,c:arr(p.of*alea(.05,.1)),r:''}}
/* fechamento: devolve as linhas da conta; quem chama aplica ao cofre */
function fecha(p,n,nt,cor=true){if(p.praca){const v=100+Math.round(nt)*2;return{ent:[['Contribuição do público',v]],sai:[],luc:v,agora:v,depois:0,fas:Math.round(60*nt/100*.3),av:[]}}
const ck=custos(p,n),tem=k=>p.arm.includes(k)&&!p.ok.includes(k),ent=[['Cachê combinado',p.of]],sai=[],av=[];let extra=0;
if(p.ct=='bia'&&nt>=80){const b=arr(p.of*.1);ent.push(['Bônus de 10% pela nota acima de 80',b]);extra+=b}
if(p.ct=='ota'&&nt<60){const b=arr(p.of*.1);sai.push(['Desconto de 10% pela nota abaixo de 60',b]);extra-=b}
if(p.ct=='bri'&&!cor){const b=arr(p.of*.2);sai.push(['Multa de 20%: faltou a cor da marca',b]);extra-=b}
if(tem('com')){const b=arr(p.of*.2);sai.push(['Comissão de 20% do contrato',b]);extra-=b;av.push('com')}
if(tem('chuva')&&p.imp&&IMP[p.imp.i].k=='chuva'){const b=arr(p.of*.5);sai.push(['Devolução por causa da chuva',b]);extra-=b;av.push('chuva')}
if(tem('som'))av.push('som');
[['Transporte',ck.tra],['Alimentação',ck.al],['Som e luz',ck.som],['Ensaio',ck.ens],['Divulgação',ck.div],['Figurino',p.fig],['Imprevisto',p.imp&&p.imp.r=='sim'?p.imp.c:0]].forEach(x=>x[1]&&sai.push(x));
const resto=p.of-p.adv+extra,luc=ent.reduce((a,x)=>a+x[1],0)-sai.reduce((a,x)=>a+x[1],0),td=tem('tarde')&&resto>0;if(td)av.push('tarde');
return{ent,sai,luc,agora:td?0:resto,depois:td?resto:0,fas:Math.round(publico2(p,n)*nt/100*.3),av}}
