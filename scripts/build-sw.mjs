import {readdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
async function files(dir){const entries=await readdir(dir,{withFileTypes:true});return(await Promise.all(entries.filter(e=>e.name!=='sw.js').map(e=>e.isDirectory()?files(dir+'/'+e.name):[dir+'/'+e.name]))).flat()}
const list=(await files('dist')).map(p=>'./'+p.slice(5));
const hash=createHash('sha256');for(const p of list){hash.update(p);hash.update(await readFile('dist/'+p.slice(2)))}const version=hash.digest('hex').slice(0,10);
await writeFile('dist/sw.js',`const CACHE='timosha-${version}';const FILES=${JSON.stringify(list)};self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('timosha-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreVary:true}).then(cached=>cached||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});`);
console.log('Service worker: '+list.length+' offline files');
