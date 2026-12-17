const CACHE = 'habit-planner-v8';
const ROOT = '/';
const LEGACY_LOADER = '/habit-adsterra-loader.js';
const PAUSE_GUARD = "/* Apps & Games \u2014 temporary advertising pause, private source proposal.\n * No provider request, ad insertion, cookie read, storage write or automatic reactivation.\n * Restore only after Shared Core verification and separate explicit approval.\n */\n\"use strict\";\n";
const CORE = ['/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/third-party-notices.txt', '/privacy-choice.js', '/privacy-choice.css'];
function sameOriginAsset(url) {
  try {
    const p = new URL(url, self.location.origin);
    if (p.origin !== self.location.origin || p.pathname === LEGACY_LOADER || p.search) return null;
    if (!/\.(?:js|css|webmanifest|png|jpg|jpeg|svg|ico|woff2?)$/i.test(p.pathname)) return null;
    return p.pathname;
  } catch { return null; }
}
async function fetchShell() {
  const response = await fetch(ROOT, { cache: 'no-store', redirect: 'error' });
  if (!response.ok || response.redirected || !/^text\/html(?:;|$)/i.test(response.headers.get('content-type') || '')) throw new Error('APP_SHELL_FETCH_FAILED');
  return response;
}
async function precache() {
  const cache = await caches.open(CACHE);
  const response = await fetchShell();
  const html = await response.clone().text();
  const discovered = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map(m => sameOriginAsset(m[1])).filter(Boolean);
  await cache.addAll([...new Set([...CORE.slice(1), ...discovered])].map(p => new Request(p,{cache:'reload',redirect:'error'})));
  await cache.put(ROOT,response);
}
self.addEventListener('install', event => {
  event.waitUntil((async()=>{ await precache(); await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{ const keys=await caches.keys(); await Promise.all(keys.filter(k=>k.startsWith('habit-planner-')&&k!==CACHE).map(k=>caches.delete(k))); await self.clients.claim(); })());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;
  if(url.pathname===LEGACY_LOADER){
    event.respondWith(Promise.resolve(new Response(PAUSE_GUARD,{headers:{'content-type':'text/javascript; charset=utf-8','cache-control':'no-store'}})));return;
  }
  if(req.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html')){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);try{return await fetchShell();}catch{return (await cache.match(ROOT))||new Response('Offline',{status:503,headers:{'content-type':'text/plain'}});}})());return;
  }
  if(url.search||(!sameOriginAsset(url.href)&&url.pathname!=='/third-party-notices.txt')) return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
});
