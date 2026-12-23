import {createIcons,ArrowRight,ArrowLeft,ArrowUpRight,Search,Moon,Sun,Bookmark,Network,BookOpen,Settings2,Landmark,ChartSpline,Globe,Layers,Factory,Calculator,Scale,Coins,Shield,Activity,ScrollText,X,Check,ChevronRight,Plus,Minus,RotateCcw,Download,FlaskConical,NotebookPen,Share2} from 'lucide'
import gsap from 'gsap'
import book from './content/book.json'
import {take,edges,nodes,more,status,checks,update} from './extra.mjs'
import {labs,topic,markets,trades,shock,price} from './models.mjs'
const {lessons:L,refs:R,history:H}=book
const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)]
const main=$('main'),modal=$('#modal')
const esc=t=>String(t).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const ic=n=>`<i data-lucide="${n}" aria-hidden="true"></i>`
const icons=()=>createIcons({icons:{ArrowRight,ArrowLeft,ArrowUpRight,Search,Moon,Sun,Bookmark,Network,BookOpen,Settings2,Landmark,ChartSpline,Globe,Layers,Factory,Calculator,Scale,Coins,Shield,Activity,ScrollText,X,Check,ChevronRight,Plus,Minus,RotateCcw,Download,FlaskConical,NotebookPen,Share2},attrs:{'aria-hidden':'true','stroke-width':1.65}})
const glyph=['landmark','coins','chart-spline','activity','globe','layers','scroll-text','calculator','factory','scale','network','shield']
const id=n=>String(n+1).padStart(2,'0')
const indexes=L.map((x,i)=>i).filter(i=>!i||L[i].ch!==L[i-1].ch)
const flowIcons=['1 6 8 1','1 0 8 1','3 1 2 7','4 8 6 7','0 1 4 6','1 6 7 2','8 7 0 6','6 1 4 7','6 8 5 7','6 3 0 1','8 1 7 2','5 8 6 1','6 10 9 0','4 10 6 2','11 7 3 9'].map(t=>t.split(' '))
const terms=[...L.flatMap((x,i)=>x.terms.map(([k,v])=>[k,v,i])),...more].sort((a,b)=>b[0].length-a[0].length)
const state0={last:null,marks:[],done:[],notes:{},pos:{},quick:false,size:18,motion:true}
let state
try{state={...state0,...JSON.parse(localStorage.faStudy||'{}')}}catch{state=structuredClone(state0)}
let page='',n=0,activeLab,tl,cleanup=()=>{},timer
function say(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)}
const save=()=>{try{localStorage.faStudy=JSON.stringify(state)}catch{say('本机无法保存，请在书房导出备份。')}}
const canMove=()=>state.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches
function dialog(title,inner){
 modal.innerHTML=`<div class="between"><h2 id="modalTitle">${title}</h2><button aria-label="关闭" data-do="close">${ic('x')}</button></div>${inner}`
 icons();if(!modal.open)modal.showModal()
}
const lessonLink=i=>'#/read/'+(i+1)
const link=(i,t)=>`<a class="textlink" href="${lessonLink(i)}">${t||L[i].title} ↗</a>`
const title=(en,cn,sub='')=>`<div class="heading"><div class="eyebrow">${en}</div><h1>${cn}</h1>${sub?'<p>'+sub+'</p>':''}</div>`
const mark=(i=0)=>state.done.includes(i)?'已读':state.last===i?'在读':''
function row(i){return `<a class="row" href="${lessonLink(i)}"><small>${id(i)}</small><span>${L[i].title}</span><em>${mark(i)||L[i].tag}</em>${ic('arrow-up-right')}</a>`}
function cards(){return indexes.map((i,j)=>`<a class="chapter" href="${lessonLink(i)}"><div class="between"><span>${ic(glyph[j])}</span><small>CH. ${id(j)}</small></div><h3>${L[i].group}</h3><p>${L[i].title}${[6,8,12].includes(i)?"":"？"}</p><div class="between"><span>${L.filter(x=>x.ch===id(j)).length} 节　·　${L.filter(x=>x.ch===id(j)).length*4} 个要点</span>${ic('arrow-up-right')}</div></a>`).join('')}
function home(){
 main.innerHTML=$('#home').innerHTML+`<section class="wrap chaptergrid"><div class="between"><div><div class="eyebrow">LEARNING PATH</div><h2>系统课程</h2></div><a class="textlink" href="#/library">全部 12 章 ${ic('arrow-right')}</a></div><div class="grid">${cards()}</div></section>
 <section class="wrap subbox"><div><div class="eyebrow">FIELD LAB</div><h2>如果明天降息呢？</h2><p>用一张债券，比较利率变化前后的价格。</p><a class="primary" href="#/lab/6">进入实验 ${ic('arrow-right')}</a></div><div>${curve(4,10,5)}</div></section>`
 if(state.last!=null){$('#resume').href=lessonLink(state.last);$('#resume').innerHTML='续读第 '+L[state.last].ch+' 章 '+ic('arrow-right')}
 if(canMove()){
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const path=$('.arc path')
   const track=path.getTotalLength()
   gsap.timeline({defaults:{ease:'power2.out'}}).from('.intro > *',{autoAlpha:0,y:10,stagger:.05,duration:.45}).fromTo(path,{strokeDasharray:track,strokeDashoffset:track},{strokeDashoffset:0,duration:1.65},.12).from('.arc circle',{scale:0,transformOrigin:'center',stagger:.33,duration:.4},.2).from('.boat',{x:-45,duration:3.6},0)
   gsap.to('.sun',{scale:1.06,transformOrigin:'center',duration:3.9})
  });cleanup=()=>mm.revert()
 }
}
function library(){
 main.innerHTML=`<div class="wrap slim">${title('CURRICULUM　 /　01 – 12','课程目录','15 节课程，60 个知识点。按顺序阅读，或从一个问题开始。')}${indexes.map((i,j)=>`<div class="group"><h2>${ic(glyph[j])} ${id(j)}　${L[i].group}</h2>${L.map((l,k)=>l.ch===id(j)?row(k):'').join('')}</div>`).join('')}</div>`
}
function gloss(text){return text.replace(new RegExp(terms.map(t=>t[0]).join('|'),'g'),w=>`<button class="term" data-term="${terms.findIndex(t=>t[0]===w)}">${w}</button>`)}
const source=r=>`<a class="src" href="${esc(R[r-1][1])}" target="_blank" rel="noopener noreferrer">${esc(R[r-1][0])} ↗</a>`
function reader(i){
 const x=L[i],isQuick=state.quick
 state.last=i;save()
 main.innerHTML=`<div class="wrap reading"><aside class="sidenav"><a href="#/library" class="eyebrow">${ic('book-open')} 课程目录</a>${L.map((l,k)=>`<a class="${i===k?'selected':''}" href="${lessonLink(k)}"><small>${id(k)}</small>${l.title}</a>`).join('')}</aside>
 <article style="--fs:${state.size}px"><div class="between tools"><a href="#/library">第 ${x.ch} 章　${x.group}</a><div class="actions"><button data-do="size" title="调整字号" aria-label="调整字号">Aa</button><button data-do="mark" aria-label="收藏本节" aria-pressed="${state.marks.includes(i)}">${ic('bookmark')}</button><button data-do="note" aria-label="个人笔记">${ic('notebook-pen')}</button><button data-do="share" aria-label="复制本节链接">${ic('share-2')}</button></div></div>
 <h1>${x.title}${[1,2,3,6,8,12].includes(i)?'':'？'}</h1>
 <small class="meta">${status(x.tag).join('　·　')}</small>
 <div class="pills"><button data-do="deep" aria-pressed="${!isQuick}">深度学习</button><button data-do="quick" aria-pressed="${isQuick}">快速复习</button></div>
 <p class="lead">${isQuick?take[i]:gloss(x.lead)}</p>
 <div class="process">${x.flow.map((s,k)=>`<span>${ic(glyph[flowIcons[i][k]])}${s}</span>${k<3?ic('arrow-right'):''}`).join('')}</div>
 ${isQuick?`<details><summary>展开四个要点</summary>`:''}
 ${x.body.map(([h,p],k)=>`<section id="part${k}"><h2><small>${id(k)}</small>${h}</h2><p>${gloss(p)}</p></section>${!isQuick&&k===1?'<div id="experiment"></div>':''}`).join('')}
 ${isQuick?'</details><details class="compactlab"><summary>动手实验 · '+labs[i][0]+'</summary><div id="experiment"></div></details>':'<blockquote>'+take[i]+'</blockquote>'}
 <section id="terms"><h2>术语速查</h2>${x.terms.map(([k,v])=>`<p class="definition"><strong>${k}</strong> ${v}</p>`).join('')}</section>
 <section class="quiz" id="quiz"><div class="eyebrow">SELF CHECK　 /　自测</div><h3>${x.quiz[0]}</h3><details><summary>查看答案与解析</summary><p>${x.quiz[1]}</p></details></section>
 <section id="sources"><h3>资料与延伸阅读</h3>${x.refs.map(source).join('')}${H.map((h,j)=>h[2]===x.ch?`<a class="src" href="#/history/${j+1}">案例 · ${h[0]} ${h[1]} →</a>`:'').join('')}</section>
 <div class="between end"><button data-do="done" class="outline" aria-pressed="${state.done.includes(i)}">${state.done.includes(i)?'已读 ✓':'标为已读'}</button><a class="primary" href="${i<L.length-1?lessonLink(i+1):'#/library'}">${i<L.length-1?'下一节':'返回课程'} ${ic('arrow-right')}</a></div></article>
 <aside class="rail"><small>本节导航</small>${x.body.map(([h],k)=>`<button data-jump="part${k}">${h}</button>`).join('')}<button data-jump="experiment">交互实验</button><button data-jump="quiz">自测题</button><button data-jump="sources">资料来源</button><hr/><a href="#/map/${Number(x.ch)}">关联图谱 ↗</a></aside></div><div id="track"></div>`
 renderLab(i,$('#experiment'))
 const track=$('#track')
 track.style.transform='scaleX(0)'
 const updatePos=()=>{let pos=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));track.style.transform='scaleX('+pos+')';if(!state.quick){state.pos[i]=pos;save()}}
 const resume=state.pos[i]||0
 if(!isQuick&&resume>.02)scrollTo(0,resume*(document.documentElement.scrollHeight-innerHeight))
 window.addEventListener('scroll',updatePos,{passive:true});cleanup=()=>window.removeEventListener('scroll',updatePos)
}
function curve(y,n,c){
 const x=v=>42+v*30, v=r=>price(r,n,c)
 const hi=v(0),lo=v(12),py=a=>153-126*(a-lo)/(hi-lo),xy=r=>x(r)+' '+py(v(r))
 const path='M'+Array.from({length:97},(_,i)=>xy(i/8)).join(' L')
 return `<svg class="curve" role="img" aria-label="收益率从零到百分之十二，债券价格从${hi.toFixed(2)}降至${lo.toFixed(2)}元，当前为${v(y).toFixed(2)}元" viewBox="0 0 437 196">
 <defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#2db29b" stop-opacity=".35"/><stop offset="1" stop-color="#2db29b" stop-opacity="0"/></linearGradient></defs>
 ${[0,3,6,9,12].map(t=>`<path d="M${x(t)} 23V159" stroke="currentColor" opacity=".13"/><text x="${x(t)}" y="180" text-anchor="middle">${t}%</text>`).join('')}
 <text x="0" y="15">价格 / 元</text><text x="0" y="38">${hi.toFixed(0)}</text><text x="0" y="155">${lo.toFixed(0)}</text>
 <path d="${path}V160H42Z" fill="url(#fill)"/><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="M${xy(y)}V160" stroke="currentColor" stroke-dasharray="3 3"/>
 <circle cx="${x(y)}" cy="${py(v(y))}" r="6" fill="var(--copper)"/><text x="${x(y)+(y>9?-58:12)}" y="${py(v(y))-8}">${v(y).toFixed(2)}</text></svg>`
}
function renderLab(i,el){
 activeLab=i
 const [name,prompt,inputs,calc,info]=labs[i]
 el.innerHTML=`<div class="lab"><div class="between"><div class="eyebrow">${ic('flask-conical')} 实验 ${id(i)}　/　教学模拟</div><button aria-label="重置实验" data-do="reset">${ic('rotate-ccw')}</button></div><h3>${name}</h3><p>${prompt}</p>
 ${i<2?`<div class="pills">${(i?markets:trades).map(([t],j)=>`<button data-sel="${j}">${t}</button>`).join('')}</div>`:i===2?`<div class="choices">${[['已充分预期','意外加息'],['增长强劲','衰退压力'],['通胀预期高','通胀预期稳定']].map(([a,b],k)=>`<label>${['会前预期','经济背景','价格环境'][k]}<select name="shock${k}"><option>${a}</option><option>${b}</option></select></label>`).join('')}</div>`:inputs.map(([title,unit,min,max,step,val],k)=>`<label class="slider" for="slider${k}">${title}<output></output><input id="slider${k}" name="param${k}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`).join('')}
 <div class="result" aria-live="polite"></div><small>${info}</small></div>`
 const target=$('.result',el)
 if(i===5)target.setAttribute('aria-label','固定利率债券价格曲线')
 function refresh(j=0){
 if(i<2){
 const [,from,to,token,ex]=(i?markets:trades)[j]
 all('[data-sel]',el).forEach((b,t)=>b.setAttribute('aria-pressed',t===j))
 target.innerHTML=`<div class="transfer"><b>${ic(from.includes("银行")?"landmark":from.includes("厂")?"factory":"coins")}${from}</b><div><span>${i?to:'10,000 元'}</span><div class="path"><em></em></div>${i?'':`<small>← ${token}</small>`}</div><b>${ic((i?token:to).includes("厂")?"factory":(i?token:to).includes("银行")?"landmark":"scroll-text")}${i?token:to}</b></div>${i?'':'<strong>电机厂收到 '+(j===1?'0':'10,000')+' 元</strong>'}<p>${ex}</p>`
 if(canMove()){tl?.kill();tl=gsap.timeline({defaults:{ease:'power2.out'}}).fromTo($('.path em',el),{xPercent:0,autoAlpha:1},{xPercent:950,duration:.8,ease:'power1.inOut'}).to($('.path em',el),{autoAlpha:0,duration:.12}).fromTo(all('.transfer b',el)[1],{scale:.95},{scale:1,duration:.25},'<')}
 }else if(i===2){
 target.innerHTML=shock(...all('select',el).map(a=>!a.selectedIndex)).map(([k,v])=>`<div class="branch"><b>${k}</b><span>${v}</span></div>`).join('')
 if(canMove())gsap.from(all('.branch',el),{y:6,autoAlpha:.5,stagger:.04,duration:.26})
 }else{
 const values=all('input',el).map((a,k)=>{const v=a.valueAsNumber;a.previousElementSibling.textContent=v+inputs[k][1];return v})
 const res=calc(...values),ex=res.pop()
 target.innerHTML=(i===5?curve(...values):'')+'<div class="figures">'+res.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')+'</div><p>'+ex+'</p>'
 }}
 el.oninput=()=>refresh()
 all('[data-sel]',el).forEach((b,j)=>b.onclick=()=>refresh(j));refresh()
}
function labView(i){
 main.innerHTML=`<div class="wrap labpage">${title('LABORATORY','金融实验室')}<div class="twocol"><div class="lablist">${labs.map(([a],j)=>`<a href="#/lab/${j+1}" class="${j===i?'selected':''}">${id(j)}　${a}</a>`).join('')}</div><div class="labmain"><label class="mobile">切换实验 <select name="experiments" id="picker">${labs.map(([t],j)=>`<option value="${j+1}" ${i===j?'selected':''}>${id(j)}　${t}</option>`).join('')}</select></label><div id="experiment"></div>${link(topic[i],'回到课程 · '+L[topic[i]].title)}</div></div></div>`
 renderLab(i,$('#experiment'));$('#picker').onchange=e=>location.hash='/lab/'+e.target.value
}
function graph(i){
 const pts=nodes.map((s,j)=>[370+278*Math.sin(j*Math.PI/6),278-221*Math.cos(j*Math.PI/6)])
 const connected=e=>e.slice(0,2).includes(i)
 main.innerHTML=`<div class="wrap"><div class="between">${title('CONCEPT MAP','知识图谱','选择章节或连线，查看传导方向与成立条件。')}<div class="actions"><button data-zoom="1.25" aria-label="放大">${ic('plus')}</button><button data-zoom=".8" aria-label="缩小">${ic('minus')}</button><button data-zoom="0" aria-label="还原">${ic('rotate-ccw')}</button></div></div>
 <div class="graphlayout"><div class="map"><svg viewBox="0 0 740 556" aria-label="十二章关系网络"><defs><marker id="head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path fill="var(--accent)" d="M0 0L7 3.5 0 7Z"/></marker></defs><g id="canvas">
 ${edges.map(([a,b,label],j)=>{
 const [x,y]=pts[a],[u,v]=pts[b],dx=u-x,dy=v-y,d=Math.max(Math.abs(dx)/54,Math.abs(dy)/25),path=`M${x} ${y} L${u-dx/d} ${v-dy/d}`
 return `<g class="wire ${connected(edges[j])?'on':''}" role="button" tabindex="0" aria-label="${nodes[a]}到${nodes[b]} ${label}" data-edge="${j}"><path d="${path}" stroke="transparent" stroke-width="14"/><path marker-end="url(#head)" d="${path}" stroke="var(--accent)" stroke-width="${connected(edges[j])?2.6:1.6}"/></g>`}).join('')}
 ${nodes.map((v,j)=>`<g class="node ${i===j?'chosen':''} ${state.done.includes(indexes[j])?'seen':''}" data-node="${j}" tabindex="0" role="button" aria-label="${v}" transform="translate(${pts[j].join(' ')})"><rect x="-50" y="-21" width="100" height="42" rx="12"/><text text-anchor="middle" y="5">${v}</text>${state.done.includes(indexes[j])?'<circle r="6" cx="45" cy="-18" fill="var(--copper)"/>':''}</g>`).join('')}</g></svg></div>
 <div class="panel"><label>章节 <select name="node" id="nodepick">${nodes.map((t,j)=>`<option ${j===i?'selected':''} value="${j+1}">${t}</option>`).join('')}</select></label><p>${take[indexes[i]]}</p>${link(indexes[i],'进入本章')}<h3>相关路径</h3>${edges.map(([a,b,label],j)=>connected(edges[j])?`<button data-edge="${j}" class="branch">${nodes[a]} → ${nodes[b]} <em>${label}</em></button>`:'').join('')}<p class="hint">铜色圆点表示章首已读。可拖动画布，双击还原。</p></div></div></div>`
 $('#nodepick').onchange=e=>location.hash='/map/'+e.target.value
 const svg=$('.map svg'),can=$('#canvas')
 let x=0,y=0,z=1,start
 function transform(){can.setAttribute('transform',`translate(${370+x} ${278+y}) scale(${z}) translate(-370 -278)`)}
 all('[data-zoom]').forEach(b=>b.onclick=()=>{let k=+b.dataset.zoom;if(!k){x=y=0;z=1}else z=Math.max(.65,Math.min(3,z*k));transform()})
 svg.ondblclick=()=>$('[data-zoom="0"]').click()
 svg.onpointerdown=e=>{if(e.target.closest('[role=button]'))return;svg.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,x,y,740/svg.getBoundingClientRect().width]}
 svg.onpointermove=e=>{if(!start)return;x=start[2]+(e.clientX-start[0])*start[4];y=start[3]+(e.clientY-start[1])*start[4];transform()}
 svg.onpointerup=svg.onpointercancel=()=>start=null
 svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}
}
function historyView(i){
 const [yr,t,ch,...paras]=H[i]
 main.innerHTML=`<div class="wrap slim">${title('ARCHIVE　/　1929 — 2022','历史案例库')}<div class="years">${H.map(([a],k)=>`<a class="${i===k?'selected':''}" href="#/history/${k+1}">${a}</a>`).join('')}</div>
 <article class="panel archive"><div class="year">${yr}</div><h2>${t}</h2>${paras.map((p,j)=>`<h3>${['事件背景','市场与政策','复盘思考'][j]}</h3><p>${gloss(p)}</p>`).join('')}${source(14+i)}${link(indexes[+ch-1],'回看第 '+ch+' 章')}</article><h2>时间索引</h2>${H.map(([a,b],j)=>`<a class="row" href="#/history/${j+1}">${a}<span>${b}</span>${ic('arrow-up-right')}</a>`).join('')}</div>`
}
function dictionary(){
 main.innerHTML=`<div class="wrap slim">${title('GLOSSARY　 /　'+terms.length+' TERMS','金融词典')}<input name="dictionary" type="search" placeholder="查找概念，如折现、PMI…" autocomplete="off" aria-label="搜索金融词典"/><div id="definitions"></div></div>`
 const field=$('input',main)
 const draw=()=>{$('#definitions').innerHTML=terms.map(([k,v,i],j)=>[k,v,i,j]).filter(([k,v])=>(k+v).toLowerCase().includes(field.value.trim().toLowerCase())).sort((x,y)=>x[2]-y[2]).map(([k,v,i,j])=>`<div class="def"><button data-term="${j}">${k}</button><span>${v}</span>${link(i,'第 '+L[i].ch+' 章')}</div>`).join('')||'没有匹配结果，试试更短的关键词。'}
 field.oninput=draw;draw()
}
function search(){
 dialog('搜索全书',`<input id="query" name="query" type="search" autocomplete="off" aria-label="搜索全书" placeholder="输入课程、案例或术语，如利率…"><div id="hits"></div>`)
 const q=$('#query'),data=[...L.map((x,i)=>['课程',x.title,lessonLink(i),JSON.stringify(x)]),...H.map(([y,t,...a],i)=>['案例',y+' '+t,'#/history/'+(i+1),a.join('')]),...labs.map(([t,p],i)=>['实验',t,'#/lab/'+(i+1),p]),...terms.map(([t,v,i])=>['术语',t,lessonLink(i),v])]
 q.oninput=()=>{let k=q.value.trim().toLowerCase()
 $('#hits').innerHTML=data.filter(([,a,,v])=>(a+v).toLowerCase().includes(k)).sort((a,b)=>Number(b[1].toLowerCase().includes(k))-Number(a[1].toLowerCase().includes(k))).map(([tag,a,u,v])=>`<a class="row" href="${u}"><small>${tag}</small><span>${a}${tag==='术语'?' · '+v:''}</span></a>`).join('')||'<p>暂无匹配内容，请更换关键词。</p>'}
 q.oninput();q.focus()
}
function shelf(){
 main.innerHTML=`<div class="wrap slim">${title('PRIVATE SHELF','我的书房','记录保存在此浏览器。换设备时，可导出并导入个人备份。')}
 <div class="panel"><div class="between"><h2>已读 ${state.done.length} / ${L.length} 节</h2>${state.last==null?link(0,'开始学习'):link(state.last,'继续阅读')}</div>
 <progress max="${L.length}" value="${state.done.length}"></progress>
 ${state.done.map(i=>row(i)).join('')}
 <button class="outline" data-do="motion">动效 · ${state.motion?'跟随系统':'关闭'}</button></div>
 <h2>收藏</h2>${state.marks.map(i=>row(i)).join('')||'<p>在课程标题上方点击书签，收藏本节。</p>'}
 <h2>笔记</h2>${Object.entries(state.notes).filter(([,t])=>t).map(([i,t])=>`<div class="panel">${link(+i)}<p class="note">${esc(t)}</p></div>`).join('')||'<p>在阅读页使用笔记按钮记录想法。</p>'}
 <h2>备份与同步</h2><div class="pills"><button data-do="export">导出备份</button><button data-do="import">导入备份</button><button data-do="cloud">云端同步</button></div><input id="upload" type="file" accept=".json" hidden>
 <h2>资料时效</h2><p>本版资料核对日 ${update}。页面不接入实时行情。</p>${checks.map(([a,b])=>`<div class="branch"><b>${a}</b>${b}</div>`).join('')}<h2>练习回顾</h2>${L.map((x,i)=>`<details><summary>${x.quiz[0]}</summary><p>${x.quiz[1]}</p>${link(i)}</details>`).join('')}</div>`
 $('#upload').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{restore(JSON.parse(await file.text()))}catch{say('文件无效，请导入图册导出的 JSON 备份。')}e.target.value=''}
}
function restore(v){
 const valid=i=>Number.isInteger(i)&&!!L[i]
 if(!v||![v.marks,v.done].every(arr=>Array.isArray(arr)&&arr.every(valid))||!(v.last===null||valid(v.last))||!v.notes||!v.pos||!Object.entries(v.notes).every(([i,t])=>valid(+i)&&typeof t==='string')||!Object.entries(v.pos).every(([i,p])=>valid(+i)&&Number.isFinite(p)&&p>=0&&p<=1))throw Error('invalid')
 if(!confirm('用备份覆盖本机阅读记录、收藏和笔记？建议先导出当前记录。'))return
 state={...state0,last:v.last,marks:[...new Set(v.marks)],done:[...new Set(v.done)],pos:v.pos,notes:v.notes,size:[16,18,20,22].includes(v.size)?v.size:18,motion:v.motion!==false,quick:!!v.quick}
 save();modal.close();route();say('已恢复备份')
}
async function cloud(){const {show}=await import('./sync.js');await show(dialog,state,restore)}
function route(){
 cleanup();cleanup=()=>{};tl?.kill();modal.close()
 const [,a,b]=location.hash.split('/')
 page=['library','read','dict','history','lab','map','me'].includes(a)?a:''
 const limit={read:L.length,map:nodes.length,history:H.length,lab:labs.length}[page]
 n=Number.isInteger(+b)&&+b>0&&+b<=limit?b-1:0
 scrollTo(0,0)
 const nav=page==='read'?'library':page
 all('nav a').forEach(a=>{if(a.hash==='#/'+nav)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 const views={'':home,library,read:reader,dict:dictionary,history:historyView,lab:labView,map:graph,me:shelf}
 views[page](n)
 document.title=$('h1',main).textContent+' · Finance Atlas'
 icons()
 main.focus({preventScroll:true})
}
function toggle(key){state[key]=state[key].includes(n)?state[key].filter(i=>i!==n):[...state[key],n];save()}
const actions={
 close:()=>modal.requestClose?modal.requestClose():modal.close(),mark:b=>{toggle('marks');b.setAttribute('aria-pressed',state.marks.includes(n));say(state.marks.includes(n)?'已收藏':'已移除收藏')},
 done:b=>{toggle('done');const done=state.done.includes(n);b.setAttribute('aria-pressed',done);b.textContent=done?'已读 ✓':'标为已读'},
 quick:()=>{state.quick=true;save();route()},deep:()=>{state.quick=false;save();route()},
 size:()=>{state.size=state.size===22?16:state.size+2;save();$('article').style.setProperty('--fs',state.size+'px');say('字号 '+state.size)},
 note:()=>{dialog('本节笔记',`<p>${L[n].title} · 保存在此浏览器</p><textarea name="note" aria-label="笔记内容" rows="8" maxlength="15000" placeholder="写下你的理解…">${esc(state.notes[n]||'')}</textarea><button class="primary" data-do="store">保存笔记</button>`);$('textarea').focus()},
 store:()=>{state.notes[n]=$('textarea').value;save();modal.close();say('已保存到书房')},
 reset:()=>{renderLab(activeLab,$('#experiment'));icons()},
 share:async()=>{try{await navigator.clipboard.writeText(location.href);say('链接已复制')}catch{dialog('本节链接','<input aria-label="本节链接" readonly value="'+esc(location.href)+'">')}},
 motion:()=>{state.motion=!state.motion;save();theme();shelf();icons()},
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Finance-Atlas.private.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)},
 import:()=>$('#upload').click(),cloud
}
function theme(){
 const dark=document.documentElement.dataset.theme==='night'
 document.documentElement.classList.toggle('still',!state.motion)
 $('meta[name="theme-color"]').content=dark?'#102422':'#f8f7f0'
 $('#night').innerHTML=ic(dark?'sun':'moon');icons()
}
$('.skip').onclick=e=>{e.preventDefault();main.focus({preventScroll:true});scrollTo(0,0)}
$('#night').onclick=()=>{const h=document.documentElement;h.dataset.theme=h.dataset.theme==='night'?'day':'night';try{localStorage.faTheme=h.dataset.theme}catch{}theme()}
$('#find').onclick=search
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!modal.open){e.preventDefault();search()}})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do],[data-term],[data-jump],[data-edge],[data-node],a')
 if(!b)return
 const d=b.dataset
 if(b.tagName==='A'){modal.close();return}
 if(d.do)actions[d.do]?.(b)
 if(d.term){const [k,v,i]=terms[d.term];dialog(k,`<p>${v}</p><div class="panel">${L[i].flow.join(' → ')}</div>${link(i,'关联课程 · '+L[i].title)}`)}
 if(d.jump){const target=$('#'+d.jump);if(target.closest('details'))target.closest('details').open=true;target.scrollIntoView({block:'start',behavior:canMove()?'smooth':'instant'})}
 if(d.node)location.hash='/map/'+(+d.node+1)
 if(d.edge){const [a,c,t,m]=edges[d.edge];dialog(nodes[a]+' → '+nodes[c],`<b>${t}关系</b><p>${m}</p>${link(indexes[a])}<hr>${link(indexes[c])}<hr><a href="#/lab/${indexes[c]+1}">相关实验 ↗</a>`)}
})
modal.addEventListener('cancel',e=>{if($('textarea',modal)&&$('textarea',modal).value!==(state.notes[n]||'')&&!confirm('放弃未保存的笔记？'))e.preventDefault()})
window.addEventListener('hashchange',route)
if('scrollRestoration'in history)history.scrollRestoration='manual'
theme();route()
if('serviceWorker'in navigator&&import.meta.env.PROD)navigator.serviceWorker.register('./sw.js').catch(()=>say('离线缓存暂不可用，仍可在线阅读。'))
