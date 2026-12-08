const CACHE='game-companion.titanfall-2.assets.v4';
const prefix='game-companion.titanfall-2.assets.';
const files=['./ui-layout.css','./ui-layout.js','./','./index.html','./app.js?v=1.0.0','./app.js','./model.js','./store.js','./data.json','./style.css?v=1.0.0-spacing1','./style.css'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET')return;
 if(!url.href.startsWith(self.registration.scope))return;
 event.respondWith(fetch(event.request).catch(async()=>{const cache=await caches.open(CACHE);const response=await cache.match(event.request,{ignoreSearch:true});if(response)return response;if(event.request.mode==='navigate')return cache.match('./index.html');throw Error('離線資源尚未快取');}));
});
