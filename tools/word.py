from pathlib import Path
import json,sys
from docx import Document
from docx.shared import Pt,Cm,RGBColor
from docx.oxml import OxmlElement as O
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from PIL import Image, ImageDraw, ImageFont
import math
root=Path(__file__).resolve().parents[1]
src=json.loads((root/'src/content/book.json').read_text(encoding='utf8'))
pieces=src['lessons'];refs=src['refs'];history=src['history']
doc=Document();sec=doc.sections[0];sec.page_width=Cm(21);sec.page_height=Cm(29.7);sec.top_margin=Cm(2.05);sec.bottom_margin=Cm(1.95);sec.left_margin=sec.right_margin=Cm(2.15);sec.header_distance=sec.footer_distance=Cm(1.03)
doc.core_properties.author='Finance Atlas';doc.core_properties.title='金融市场学习手册';doc.core_properties.comments=''
navy='112F48';teal='006F68';gray='526879';gold='9B5018'
def element(tag,**kw):
 x=O('w:'+tag)
 for k,v in kw.items():x.set(qn('w:'+k),str(v))
 return x
def font(r,size,col,b=False):
 r.font.name='Calibri';r.font.size=Pt(size);r.font.color.rgb=RGBColor.from_string(col);r.bold=b
 r._element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'微软雅黑')
 return r
for nm in ['Normal','Title','Heading 1','Heading 2']:
 st=doc.styles[nm];props=st.element.get_or_add_pPr();props.append(element('snapToGrid',val=0))
 for f in list(props):
  if f.tag==qn('w:pBdr'):props.remove(f)
def p(t,size=11,col=navy,b=False,bef=0,aft=0,obj=None,style=None,lh=None,page=False):
 q=doc.add_paragraph(style=style) if obj is None else obj;pf=q.paragraph_format
 pf.space_before=Pt(bef);pf.space_after=Pt(aft);pf.line_spacing=Pt(lh or size*1.64);pf.page_break_before=page
 font(q.add_run(t),size,col,b)
 return q
def link(q,title,url):
 l=O('w:hyperlink');l.set(qn('r:id'),q.part.relate_to(url,RT.HYPERLINK,is_external=True));r=font(q.add_run(title),9.5,teal);r.underline=True;l.append(r._r);q._p.append(l)
def strip(items,fill='E9F3F1',size=10,col=teal):
 tb=doc.add_table(rows=1,cols=len(items));tb.autofit=False
 for j,(cell,t) in enumerate(zip(tb.rows[0].cells,items)):
  cell.width=tb.columns[j].width=Cm(16.6/len(items));cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
  cell._tc.get_or_add_tcPr().append(element('shd',fill=(fill if j%2==0 else 'D6EAE7')))
  z=p(t,size,col,True,5,5,cell.paragraphs[0]);z.alignment=1 if len(items)>1 else 0
def new(k,t,first=False):
 p(k,10,teal,True,0,4,page=not first);p(t,21,navy,True,0,8,style='Heading 1')
def heading(t):p(t,13,teal,True,9,2,style='Heading 2')
p('FINANCE   /   ATLAS                                         金融市场研习     •     基础篇',9,gray,True,obj=sec.header.paragraphs[0])
ft=p('FINANCE ATLAS      /      01                                      教学示例     ·     不构成投资建议                    ',8.5,gray,obj=sec.footer.paragraphs[0]);ft._p.append(element('fldSimple',instr='PAGE'))
p('FINANCE  ATLAS      /      01 — 12',12,teal,True,6,2)
p('金融市场学习手册',30,'000000',True,0,6,style='Title')
p('从一家电机厂的融资决定，读懂货币、市场与投资风险',14,navy,True,0,12)
p('学完本册，你可以沿着一笔交易追问钱流向谁、买方得到什么权利、风险转移给谁，以及哪些新信息会改变价格。先读总览，再从感兴趣的案例回到相应章节。',11,navy,False,0,12)
im=Image.new('RGB',(1800,480),'#0C2D39');g=ImageDraw.Draw(im)
for i in range(33):
 pts=[(x,235+(i-16)*11+84*math.sin(x/228+i*.076)*math.sin(x/501)) for x in range(1800)]
 g.line(pts,(23,80+i*2,90+i*2),2)
for i,L in enumerate(['储蓄','融资','生产','回款']):
 x=219+i*450;y=202+int(70*math.sin(x/270))
 g.ellipse((x-84,y-84,x+84,y+84),'#123B47','#77CEBA',4);g.text((x,y),L,font=ImageFont.truetype('C:/Windows/Fonts/msyhbd.ttc',45),anchor='mm',fill='#FFFFFF')
 if i!=3:g.text((x+220,215),'→',font=ImageFont.truetype('C:/Windows/Fonts/msyh.ttc',60),anchor='mm',fill='#F8C980')
im.save(str(root/'tools/plate.png'));doc.add_picture(str(root/'tools/plate.png'),width=Cm(16.6))._inline.docPr.set('descr','从储蓄到融资，再到生产和回款')
heading('课程索引')
groups=list(dict.fromkeys(x['group'] for x in pieces))
for i,y in enumerate(groups):
 z=next(j for j,x in enumerate(pieces) if x['group']==y)
 q=p('%02d     '%(i+1)+y,10.5,navy,True,1,1,lh=19)
 q.paragraph_format.tab_stops.add_tab_stop(Cm(5));q.paragraph_format.tab_stops.add_tab_stop(Cm(15.4));font(q.add_run('\t'+pieces[z]['title']+'\t%02d'%(z+2)),10.5,gray)
p('17—18    七次历史事件复盘                         19    资料索引与更新说明',10,teal,True,9,4)
p('电机厂为虚构案例，未特别注明的金额和回报均为教学假设。制度按沪深市场列示，历史资料另附来源。',9.5,gray)
for i,x in enumerate(pieces):
 new(x['ch']+'    /    '+x['group']+'      ·      '+x['tag'],x['title'])
 p(x['lead'],11.5,navy,True,0,9);strip([a+('  →' if j!=3 else '') for j,a in enumerate(x['flow'])],size=9.2)
 for h,txt in x['body']:heading(h);p(txt,11,lh=18.8)
 heading('术语速查')
 for k,v in x['terms']:
  q=p(k+'    ',10,teal,True,1,1);font(q.add_run(v),10,gray)
 q=p('自测    '+x['quiz'][0],10.5,gold,True,10,2);p(x['quiz'][1],10.5)
 p('延伸阅读    '+ '   /   '.join('［%02d］'%r+refs[r-1][0].split(' · ')[0] for r in x['refs']),9,gray,False,10,0)
for j in [0,4]:
 new('CASE STUDIES     /     0'+str(1+j//4),'历史事件中的金融传导' if j==0 else '从杠杆到利率重估')
 for k,(yr,t,ch,a,b,c) in enumerate(history[j:j+4]):
  heading(yr+'    '+t);p(a,10.7);p(b,10.7);p(c,10.5,teal,False,2,3);p('回看第 '+ch+' 章     /     资料［'+str(14+j+k)+'］',9,gray)
 if j:heading('复盘练习');p('选一个事件，写下消息公布前能查到的事实、参与者的负债期限和当时可选的行动。遮住后来的结果再做判断，最后指出哪一条新证据会改变你的判断。')
new('SOURCES     /     2026.12.23','资料索引与更新说明')
p('点击下列名称打开来源。教材中的计算由各节假设推导，事件部分将史实与机制解释分开。历史档案用于回溯当时信息，不能据此推断下一次市场反应。',11,navy,False,0,7)
for j,(t,u) in enumerate(refs):
 q=p('%02d     '%(j+1),10,gray,True,2,2,lh=19);link(q,t,u)
heading('如何复核')
p('阅读交易制度时先核对市场、板块、证券类型与生效日，再看配套通知和暂缓实施条款。跨市场比较应统一币种、报价方向与时间。遇到有条件的经济关系，尝试构造一个结论相反的情景。')
doc.save(root/'public/Finance-Atlas.docx')
