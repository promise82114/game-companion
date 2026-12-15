const prefix='game-companion.no-more-heroes-3.assets.',cache=prefix+'v2';
const files=['./','./index.html','./app.js','./model.js','./store.js','./style.css','./data.json','./ui-layout.css','./ui-layout.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==location.origin)return;const scope=self.registration.scope;
 if(!url.href.startsWith(scope))return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(cache).then(c=>c.put(event.request,copy)));}return response;}).catch(async()=>{const c=await caches.open(cache),hit=await c.match(event.request);if(hit)return hit;if(event.request.mode==='navigate'&&url.href.startsWith(scope))return c.match(new URL('./',scope).href);throw Error('離線資源未快取');}));
});
