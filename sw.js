// Offline-Speicher der App. Bei neuen Dateien die Versionsnummer erhöhen.
const V='training-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','lilita.woff2','barlow400.woff2','barlow500.woff2','barlow600.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('training-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){const alt=()=>caches.match('index.html');
  e.respondWith(Promise.race([fetch(r).then(async a=>{if(a.ok)(await caches.open(V)).put('index.html',a.clone());return a.ok?a:(await alt())||a}),new Promise((_,n)=>setTimeout(n,2500))]).catch(async()=>(await alt())||fetch(r)));return}
 e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
