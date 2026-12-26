var CACHE='rents-v1';
var ASSETS=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='POST'&&req.url.indexOf('script.google.com')<0&&req.url.indexOf('googleusercontent')<0){
    e.respondWith(caches.match(req).then(function(hit){return hit||fetch(req).then(function(res){return res}).catch(function(){return caches.match('index.html')})}));
    return;
  }
  e.respondWith(fetch(req).catch(function(){return caches.match('index.html')}));
});
