import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(d=>d.isFile()).map(d=>(d.parentPath+'/'+d.name).replaceAll('\\','/').slice(5)).filter(f=>!['sw.js','.nojekyll'].includes(f))
// Refuse accidental publication when someone stores a shelf backup in public/.
if(files.some(f=>/\.private[^/]*\.json$/i.test(f))) throw new Error('请把书房备份移出 public 目录，再重新构建。')
const hash=createHash('sha256')
for(const f of files)hash.update(f).update(readFileSync('dist/'+f))
const version=hash.digest('hex').slice(0,14)
writeFileSync('dist/.nojekyll','')
writeFileSync('dist/sw.js',`const version="atlas-${version}";
const urls=${JSON.stringify(files)}
self.addEventListener("install",event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls.map(s=>new Request('./'+s,{cache:'reload'}))))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("atlas-")&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 const key=event.request.mode==='navigate'?'./index.html':event.request
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(key))||fetch(event.request)))
});`)
console.log('Offline:',version,files)
