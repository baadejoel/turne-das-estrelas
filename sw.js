/* Guarda o jogo no aparelho para funcionar sem internet. Mude V a cada versão. */
const V='turne2-e3-1',F=['./','index.html','estilo.css','app.webmanifest','icone-192.png','icone-512.png',...['roupas','pecas','palcos','economia','boneca','musica','show','telas','atelie','gestao','inicio'].map(n=>`js/${n}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('turne2-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode=='navigate'}).then(r=>r||fetch(e.request).then(n=>{if(/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const c=n.clone();caches.open(V).then(q=>q.put(e.request,c))}return n})))});
