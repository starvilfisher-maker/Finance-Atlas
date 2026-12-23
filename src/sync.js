import {createClient} from '@supabase/supabase-js'
// Configuration stays on the current device. Use a public client key only.
export async function show(dialog,state,restore){
dialog('同步个人书房',`<p>可选的私人 Supabase 同步。使用已开启行级权限的项目与已有账号，笔记仅在选择上传时发送。也可直接用书房的文件备份换设备。</p>
<form><label>项目地址<input name="url" type="url" required placeholder="https://…supabase.co" autocomplete="off"></label><label>公开密钥<input name="key" required placeholder="sb_publishable_…" autocomplete="off"></label>
<label>邮箱<input type="email" name="email" autocomplete="username" required></label><label>密码<input type="password" name="pass" autocomplete="current-password" required></label>
<button class="primary">连接私人书房</button></form><div id="options" class="pills"></div><div role="status" id="syncStatus"></div>`)
const $=s=>document.querySelector('dialog '+s),f=$('form'),out=$('#syncStatus')
f.onsubmit=async e=>{
 e.preventDefault()
 const {url,key,email,pass}=Object.fromEntries(new FormData(f))
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url)||!key.startsWith('sb_publishable_')){out.textContent='请使用官方项目域名和公开密钥。';return}
 out.textContent='正在连接…'
 try{
 const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
 const {data,error}=await client.auth.signInWithPassword({email,password:pass})
 if(error)throw error
 const owner=data.user.id
 f.reset();f.hidden=true
 document.querySelector('dialog').addEventListener('close',()=>client.auth.signOut({scope:'local'}),{once:true})
 out.textContent='已连接，请选择同步方向。'
 $('#options').innerHTML='<button id="push">上传本机备份</button><button id="pull">恢复云端备份</button>'
 $('#push').onclick=async()=>{
 if(!confirm('上传本机记录与笔记并替换此账号的云端备份？'))return
 const {error}=await client.from('study').upsert({owner,payload:state,updated_at:new Date().toISOString()})
 out.textContent=error?'上传失败，请检查数据表与权限。':'已上传。'
 }
 $('#pull').onclick=async()=>{
 const {data,error}=await client.from('study').select('payload').eq('owner',owner).maybeSingle()
 if(error||!data){out.textContent='未读取到备份，请检查账号。';return}
 try{restore(data.payload)}catch{out.textContent='备份格式无效。'}
 }
 }catch{out.textContent='连接失败，请检查项目地址、密钥和账号。'}
}
}
