const CACHE_PREFIX='fiveplay-shell-';
const CACHE_NAME=CACHE_PREFIX+'v20261227-playmax-1';
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/fiveplay-icon.svg'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.all(SHELL.map(async url=>{try{const response=await fetch(url,{cache:'reload'});if(response.ok)await cache.put(url,response)}catch(e){}}));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE_NAME).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const fresh=await fetch(request,{cache:'no-store'});
    if(fresh&&fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put('./index.html',fresh.clone()).catch(()=>{});}
    return fresh;
   }catch(e){return (await caches.match('./index.html'))||Response.error();}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(request);
  const network=fetch(request).then(async response=>{
   if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone()).catch(()=>{});}
   return response;
  }).catch(()=>null);
  return cached||await network||Response.error();
 })());
});