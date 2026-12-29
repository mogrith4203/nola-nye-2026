const C='nola-7dfa8fc22e',F=['./','nola_nye_2026_calendar.ics','images/hero.jpg','images/icon-180.png','images/01_nola_nye_fireworks.jpg','images/02_swamp_airboat.jpg','images/03_french_quarter_beignets.jpg','images/04_nola_motorsports_gokarts.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nola-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.mode==='navigate'&&!e.request.url.includes('.ics')){e.respondWith(Promise.race([fetch(e.request).then(r=>{if(!r.ok)throw 0;return r}),new Promise((_,n)=>setTimeout(n,3500))]).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});