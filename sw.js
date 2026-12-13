const C='flc-v3',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','SolaimanLipi.ttf'];
// একটি ফাইল না থাকলেও বাকিগুলো সেভ হবে
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// আগে ফোনের কপি দেখাও, ইন্টারনেট থাকলে পেছনে নতুন কপি নাও
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
const net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(r,x.clone());return x});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||net.catch(()=>r.mode=='navigate'?caches.match('index.html'):Response.error())))});
