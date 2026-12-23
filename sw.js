const name='makaut-sem7-v1',root=self.registration.scope;
const files=['./','index.html','manifest.webmanifest'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||!files.includes(u.href))return;
 e.respondWith((async()=>{
 const c=await caches.open(name);
 try{const response=await fetch(e.request);if(response.ok){await c.put(u.href,response.clone());return response}return await c.match(u.href)||response}
 catch{return await c.match(u.href)||Response.error()}
 })())
});
