"use strict";
const CACHE="chrome-ai-studio-shell-v2";
const SHELL=["./","./index.html","./studio.css","./studio.js","./candidate-runner.js"];
const allowed=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("chrome-ai-studio-shell-")&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
    if(e.request.method!=="GET"||!allowed.has(e.request.url))return;
    e.respondWith(fetch(e.request).then(async r=>{if(r.ok){try{await(await caches.open(CACHE)).put(e.request,r.clone());}catch{}}return r;}).catch(async()=>await caches.match(e.request)||Response.error()));
});
