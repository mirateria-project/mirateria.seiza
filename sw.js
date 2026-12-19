const CACHE='seiza-v1.5.1';
const FILES=["./", "home-guide.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "logo.jpg", "opening.jpg", "manifest.json", "seiza.html", "v_jaan.mp4", "v_open.mp4", "v_s01.mp4", "v_s02.mp4", "v_s03.mp4", "v_s04.mp4", "v_s05.mp4", "v_s06.mp4", "v_s07.mp4", "v_s08.mp4", "v_s09.mp4", "v_s10.mp4", "v_s11.mp4", "v_s12.mp4", "v_scope.mp4", "v_smoke.mp4", "v_tube.mp4"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  const isPage=req.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/')||url.pathname.endsWith('sw.js')||url.pathname.endsWith('manifest.json');
  if(isPage){
    e.respondWith(fetch(req,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }else{
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));return res})));
  }
});
