const C='dms-v100';
const CORE=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png'];
const FB='https://www.gstatic.com/firebasejs/';
const FBF=['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(f=>FB+'12.7.0/'+f);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).then(()=>Promise.all(FBF.map(u=>c.add(u).catch(()=>{}))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=e.request.url;
  // Only the app's own files and Firebase's code files are cached. Sign-in and sync traffic always goes straight to the network.
  if(!u.startsWith(self.location.origin)&&!u.startsWith(FB))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
