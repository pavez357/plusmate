const CACHE='plusmate-email-confirm-redirect-v56';
const FILES=['./','./index.html','./manifest.webmanifest','./chess.js','./stockfish-worker.js','./plusmate-web.webp'];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))
  )).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  // No interceptar bibliotecas externas, fuentes ni otros recursos de terceros.
  if(url.origin!==self.location.origin)return;

  event.respondWith((async()=>{
    const cached=await caches.match(request);
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response&&response.ok&&response.type==='basic'){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(request,copy));
      }
      return response;
    }catch(error){
      if(request.mode==='navigate'){
        return (await caches.match('./index.html'))||Response.error();
      }
      return (await caches.match(request))||Response.error();
    }
  })());
});
