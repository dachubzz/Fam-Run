const CACHE='flappy-fam-flat-v1';
const ASSETS=[
  './','./index.html','./style.css','./game.js','./manifest.webmanifest',
  './favicon.png','./og-image.jpg','./collage.png',
  './icon-64.png','./icon-128.png','./icon-192.png','./icon-256.png','./icon-512.png',
  './chicken.png','./frog.png','./cat.png','./duck.png','./pig.png',
  './quack.wav','./oink.wav','./ribbit.wav','./boom.wav','./bruh.wav','./point.wav','./flap.wav'
];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); });
self.addEventListener('fetch', e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const copy=resp.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); return resp;}).catch(()=>caches.match('./index.html'))));
});