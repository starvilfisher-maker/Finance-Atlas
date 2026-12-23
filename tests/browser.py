"""Run after pnpm build. Pass an existing preview or production URL."""
import json,sys,os,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
url=(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8747/Finance-Atlas/').rstrip('/')+'/'
with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
 b=p.chromium.launch(channel='msedge' if os.name=='nt' else 'chromium', headless=True)
 errors=[]
 for w in [1440,768,390,320]:
  ctx=b.new_context(viewport={'width':w,'height':900}, reduced_motion='reduce' if w in [768,320] else 'no-preference')
  page=ctx.new_page()
  page.set_default_timeout(5000)
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.on('dialog',lambda e:e.accept())
  page.goto(url,timeout=45000)
  page.wait_for_load_state('networkidle',timeout=30000)
  Q=page.locator
  def go(r):
   page.evaluate("r=>location.hash='/'+r",r)
   page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(w,r,'overflow')
  def shot(s):
   if os.getenv('FA_SHOTS') and w in [1440,390]:
    page.screenshot(path=str(Path(os.environ['FA_SHOTS'])/f'{s}{w}.png'))
  assert Q('.chapter').count()==12
  if w==1440: page.wait_for_timeout(2100)
  shot('home')
  Q('#resume').click()
  Q('article').wait_for()
  shot('reading')
  Q('.term').first.click()
  Q('#modalTitle').wait_for()
  Q('[data-do=close]').click()
  Q('[data-do=mark]').click()
  Q('[data-do=note]').click()
  Q('textarea').fill('<b>note</b> 备注')
  Q('[data-do=store]').click()
  Q('[data-do=quick]').click()
  assert Q('.compactlab').count()==1
  Q('.compactlab summary').click()
  Q('[data-sel="1"]').click()
  assert '0 元' in Q('.result strong').inner_text()
  Q('[data-do=deep]').click()
  Q('[data-do=done]').click()
  go('me')
  assert '<b>note</b>' in Q('.note').inner_text()
  with page.expect_download() as download:Q('[data-do=export]').click()
  out=Path(tmp)/'backup.json'
  download.value.save_as(out)
  assert json.loads(out.read_text('utf8'))['marks']==[0]
  Q('#upload').set_input_files(out)
  Q('#toast').get_by_text('已恢复备份').wait_for()
  Q('[data-do=cloud]').click()
  Q('dialog form').wait_for()
  Q('[data-do=close]').click()
  Q('#find').click()
  Q('#query').fill('债券')
  assert Q('#hits .row').count()>=3
  Q('[data-do=close]').click()
  Q('#night').click()
  go('library')
  assert Q('.group').count()==12
  for i in range(1,16):
   go('read/'+str(i))
   assert Q('article h2').count()==5 and Q('.quiz summary').count()==1
   assert Q('.result').inner_text()
  go('read/4')
  page.evaluate('window.scrollTo(0,600)')
  page.wait_for_function("JSON.parse(localStorage.faStudy).pos[3]>0")
  go('library');go('read/4')
  assert page.evaluate('window.scrollY')>300
  go('map/3')
  shot('map')
  Q('[data-zoom="1.25"]').click()
  Q('.panel [data-edge]').first.click()
  Q('dialog[open]').wait_for()
  Q('[data-do=close]').click()
  Q('[data-zoom="0"]').click()
  Q('g[data-node="4"]').click()
  page.wait_for_url('**/#/map/5')
  for i in range(1,19):
   go('lab/'+str(i))
   assert Q('.result').inner_text()
   if i==3:
    Q('select[name=shock0]').select_option(index=1)
    assert '高于预期' in Q('.result').inner_text()
   if i==6:
    Q('#slider0').fill('3')
    assert '101.94' in Q('.result').inner_text()
    shot('curve')
   for slider in Q('.slider input').all():
    slider.fill(slider.get_attribute('max'))
    assert 'NaN' not in Q('.result').inner_text()
   Q('[data-do=reset]').click()
  for i in range(1,8):
   go('history/'+str(i));assert Q('.archive .src').count()==1
  go('dict')
  assert Q('.def').count()==72
  Q('[name=dictionary]').fill('PMI')
  assert Q('.def').count()>0
  go('me')
  assert page.evaluate("navigator.serviceWorker.ready.then(r=>!!r.active)")
  ctx.set_offline(True)
  page.reload()
  Q('progress').wait_for()
  go('lab/6');assert Q('.curve').count()==1
  print('PASS',w,'course, graph, glossary, experiments, cases, search, backup, resume, offline')
  ctx.close()
 b.close()
 assert not errors,errors
