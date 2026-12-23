// Deterministic hand-composed atlas engraving. Run from repository root.
import { writeFileSync } from 'node:fs'
let seed=8765
const r=()=> (seed=seed*16807%2147483647)/2147483647
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const line=(d,c,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>'
const shape=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
let s='<svg viewBox="0 0 920 490" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="gold"><stop stop-color="#ffedb1"/><stop offset="1" stop-color="#f2ae5f"/></radialGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#accdc1"/><stop offset="1" stop-color="#eceddc"/></linearGradient><pattern id="wins" width="8" height="10" patternUnits="userSpaceOnUse"><path d="M0 0V10M3 0V10M5 2H7" stroke="#c1d9bf" stroke-width="1"/></pattern><filter id="grain"><feTurbulence baseFrequency=".54" numOctaves="3" stitchTiles="stitch"/></filter></defs>'
const pine=(x,y,h,c)=>shape('M'+x+' '+y+'l'+(-h*.19)+' 0 '+h*.12+' '+-h*.4+'h'+(-h*.06)+'l'+h*.13+' '+-h*.6+' '+h*.13+' '+h*.6+'h'+-h*.06+'l'+h*.12+' '+h*.4+'Z',c)
s+='<g class="sun"><circle cx="558" cy="167" r="104" fill="url(#gold)"/>'+seq(5,i=>'<circle cx="558" cy="167" r="'+(115+i*26)+'" stroke="#bca26c" stroke-dasharray="'+(i%2?'2 6':'1 0')+'" stroke-opacity=".38" fill="none"/>')+'</g>'
s+=seq(35,i=>line('M'+Math.round(270+r()*630)+' '+Math.round(40+r()*216)+'h'+Math.round(r()*120+22),'#faf7e6',r()*4,.7))
s+=seq(8,i=>line('M'+(265+Math.round(r()*200))+' '+(85+Math.round(r()*75))+'q7 -2 10 4q3 -7 12 -7','#346257',1.2))
for(let j=0;j<3;j++){
 let d='M0 350'
 for(let x=0;x<=920;x+=8)d+=' L'+x+' '+Math.round(196+j*42+23*Math.sin(x/49+j*2)+15*Math.sin(x/30)+7*Math.sin(x/11)+r()*11-90*Math.max(0,(x-620)/280))
 s+=shape(d+'V355H0Z',['#c8d7c5','#9abbb0','#6b9c94'][j])
}
s+=rect(0,327,920,163,'url(#water)')
s+=seq(205,i=>line('M'+Math.round(90+r()*830)+' '+Math.round(325+r()*165)+'h'+Math.round(3+r()*73),r()>.35?'#498178':'#fffbe1',r()*1.8,.47))
function building(x,b,w,h,c){
 let y=b-h;return rect(x,y,w,h,c)+shape('M'+x+' '+y+'l'+w*.35+' -7h'+w+'l'+(-w*.35)+' 7Z','#eddfb5')+shape('M'+(x+w)+' '+y+'l'+w*.35+' -7v'+h+'l'+(-w*.35)+' 7Z','#225751')+rect(x+3,y+3,w-5,h-4,'url(#wins)')
}
for(let i=0;i<21;i++)s+=building(566+i*18,329,15+Math.floor(r()*18),Math.floor(21+r()*98),'#528579')
s+=building(715,327,37,163,'#326a63')+building(719,164,28,30,'#42796c')+line('M733 138V92','#21544f',2)
s+=building(787,328,42,205,'#23534d')+building(795,124,27,22,'#38665b')+building(655,332,31,109,'#256356')
s+=shape('M286 337L320 306H392L450 327L479 340Z','#30655e')
s+=rect(328,254,9,69,'#915639')+rect(363,236,10,88,'#bc6945')
s+=seq(3,i=>shape('M'+(296+40*i)+' 326v-36l40 -17v53Z','#e9d6a9')+rect(300+40*i,294,31,24,'url(#wins)')+rect(300+40*i,296,31,6,'#16534d'))
s+=line('M222 321Q445 315 918 342','#174b48',7)
for(let x of [462,639]){
 s+=line('M'+(x-6)+' 348V213h12V348M'+(x-6)+' 239h12','#174b48',4)
 s+=line('M'+(x-170)+' 322Q'+(x-56)+' 310 '+x+' 214Q'+(x+62)+' 308 '+(x+160)+' 335','#265e58',2)
}
s+=line('M462 213q88 147 177 0','#174b48',2)
s+=seq(16,i=>{let t=(i+1)/17;return line('M'+Math.round(462+t*177)+' '+Math.round(214+294*t*(1-t))+'V327','#245752',1)})
s+=shape('M920 312Q722 344 600 353L920 372Z','#164c46')
s+=shape('M0 269Q113 226 261 322T454 384Q200 389 0 437Z','#47786b')
s+=seq(120,i=>{let x=Math.floor(265*r()+51);return pine(x,Math.round(325+40*Math.sin((x-220)/72)+r()*25),Math.round(r()*61+14),'#24594d')})
s+=shape('M0 300Q195 312 312 383L151 427 0 452Z','#164e44')
s+=shape('M920 347Q839 398 747 395T479 490H920Z','#47786a')
s+=seq(175,i=>{let x=Math.floor(535+385*r());return pine(x,Math.round(483-(x-535)*.27+r()*51),Math.round((x-505)*.27*r()+9),i%3?'#174c44':'#306556')})
s+=shape('M540 498Q809 452 920 404V498Z','#123f38')
s+='<g class="boat">'+shape('M478 416h79l-14 10h-54Z','#233f3c')+shape('M518 412l-2 -63 -32 63Z','#fffae5')+shape('M522 412v-52l27 52Z','#ce7447')+line('M519 344V420','#1f4741',2)+line('M482 430h74m-82 4h44','#f8f3d5',2)+'</g>'
s+='<g class="arc">'+line('M231 275Q332 8 538 171T840 64','#915737',1.5,.8)+seq(3,i=>'<circle cx="'+[231,538,840][i]+'" cy="'+[275,171,64][i]+'" r="5" fill="#bc5d28" stroke="#fff5ca" stroke-width="2"/>')+'</g>'
s+='<rect width="920" height="490" filter="url(#grain)" opacity=".11"/></svg>'
writeFileSync('src/landscape.svg',s)
