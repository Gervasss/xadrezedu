from playwright.sync_api import sync_playwright
from pathlib import Path
import os, subprocess, tempfile, sys
# Requer Playwright Python e Chromium; nenhum acesso a contas reais.
root=Path(__file__).resolve().parent.parent
output = tempfile.TemporaryDirectory() if len(sys.argv)==1 else None
p=Path(output.name if output else sys.argv[1]).resolve()
p.mkdir(parents=True, exist_ok=True)
subprocess.run(['node', str(root/'scripts/render-layout-fixtures.cjs'), str(p)], check=True)
widths=[320,360,375,390,430,640,641,767,768,820,1024,1440]
rows=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
 page=b.new_page(viewport={'width':320,'height':900},reduced_motion='reduce')
 for w in widths:
  page.set_viewport_size({'width':w,'height':900})
  for fixture in ['home-ready','home-loading','home-error','lesson',('mobile-' if w<=767 else 'desktop-')+'true',('mobile-' if w<=767 else 'desktop-')+'false']:
   page.set_content((p/(fixture+'.html')).read_text()); metrics=page.evaluate('''() => {const q=s=>Array.from(document.querySelectorAll(s));const r=e=>e.getBoundingClientRect();return {overflow:document.documentElement.scrollWidth-innerWidth, cards:q('.lesson-item').map(e=>{let a=r(e),b=r(e.querySelector('.btn-practice')),t=r(e.querySelector('.lesson-title')),st=r(e.querySelector('.lesson-status'));return {sym:Math.abs((b.top-a.top)-(a.bottom-b.bottom)),bw:b.width,bh:b.height,lines:t.height/parseFloat(getComputedStyle(e.querySelector('.lesson-title')).lineHeight),titleStatusOverlap:!(t.right<=st.left||t.bottom<=st.top||st.bottom<=t.top||st.right<=t.left)}}),board:q('.interactive-board').map(e=>({w:r(e).width,h:r(e).height,tiles:q('.board-square').length, maxSquareDiff:Math.max(...q('.board-square').map(s=>Math.abs(r(s).width-r(s).height)))})),anim:q('.typing-line').map(e=>getComputedStyle(e).animationName),form:q('.input-field').map(e=>({width:r(e).width,height:r(e).height})),broken:q('img').filter(e=>!e.complete||e.naturalWidth===0).length}}''')
   assert metrics['overflow']==0,(w,fixture,metrics)
   assert not metrics['broken'],(w,fixture,'img')
   for c in metrics['cards']: assert c['sym']<=1 and c['bh']>=44 and not c['titleStatusOverlap'] and c['lines']<=3.01,(w,fixture,c)
   if metrics['cards']: assert max(c['bw'] for c in metrics['cards'])-min(c['bw'] for c in metrics['cards'])<=1,(w,fixture,'largura dos botões')
   for c in metrics['board']: assert abs(c['w']-c['h'])<=1 and c['tiles']==64 and c['maxSquareDiff']<=1,(w,fixture,c)
   assert all(x=='none' for x in metrics['anim']),(w,fixture,metrics['anim'])
   if metrics['cards']: print(w,fixture,'max title lines',round(max(c['lines'] for c in metrics['cards']),1),'max asym',round(max(c['sym'] for c in metrics['cards']),2))
   rows.append((w,fixture))
   if w==375 and fixture=='home-loading': page.locator('.module-card').first.screenshot(path=str(p/'mobile-cards.png'))
   if w==1440 and fixture=='desktop-true': page.screenshot(path=str(p/'desktop-login.png'),full_page=True)
   if w==375 and fixture=='mobile-true': page.screenshot(path=str(p/'mobile-login.png'),full_page=True)
 # Regressão de altura: entrada completa sem scroll nas telas de referência.
 for w,h in [(320,568),(360,600),(360,640),(375,667),(390,844),(430,932)]:
  page.set_viewport_size({'width':w,'height':h});page.set_content((p/'mobile-true.html').read_text())
  metrics=page.evaluate("""() => {const r=s=>document.querySelector(s).getBoundingClientRect();return {overflow:document.documentElement.scrollHeight-innerHeight, asym:Math.abs((r('.header-section').top-r('.mobile-topbar').bottom)-(innerHeight-r('.auth-card').bottom)), submit:r('.btn-primary').height, input:r('.input-field').height}}""")
  assert metrics['overflow']==0 and metrics['asym']<=1 and metrics['submit']>=44 and metrics['input']>=44,(w,h,metrics)
  print('Login compacto',w,h,metrics)
  assert page.locator('.mobile-brand-mark').evaluate("(e)=>e.complete && e.naturalWidth>0 && e.getBoundingClientRect().width>0 && atob(e.src.split(',')[1]).includes('fill=\"#171717\"') && atob(e.src.split(',')[1]).includes('fill=\"#586B45\"')"), (w,h,'marca tradicional')
  if (w,h)==(375,667):page.screenshot(path=str(p/'mobile-compact.png'))
  if (w,h)==(320,568):page.screenshot(path=str(p/'mobile-small.png'))
 # Cadastro em telas curtas deve continuar rolável e permitir alcançar a ação.
 page.set_viewport_size({'width':320,'height':480});page.set_content((p/'mobile-false.html').read_text())
 assert page.evaluate('document.documentElement.scrollHeight > innerHeight')
 page.locator('.btn-primary').scroll_into_view_if_needed()
 assert page.locator('.btn-primary').evaluate('(e)=>e.getBoundingClientRect().bottom <= innerHeight')
 # Consistência cromática dos cabeçalhos e legibilidade do menu claro.
 for fixture,selector,w in [('mobile-true','.mobile-topbar',375),('desktop-true','.app-header',1440),('home-ready','.dashboard-header',1440),('lesson','.dashboard-header',375)]:
  page.set_viewport_size({'width':w,'height':900});page.set_content((p/(fixture+'.html')).read_text())
  header=page.locator(selector)
  assert header.count()==1, (fixture, "cabeçalho único")
  assert header.evaluate('(e)=>getComputedStyle(e).backgroundColor')=='rgb(23, 23, 23)',fixture
  assert header.locator('img').first.evaluate('(e)=>e.complete && e.naturalWidth>0 && atob(e.src.split(",")[1]).includes(\'fill="#FFFFFF"\')'),fixture
  assert header.locator('img').first.evaluate('(e)=>atob(e.src.split(",")[1]).includes(\'fill="#82946D"\')'),fixture
  assert header.locator('.brand-wordmark > span, .logo-text > span').evaluate('(e)=>getComputedStyle(e).color')=='rgb(130, 148, 109)',fixture
  if fixture=='home-ready':
   page.locator('.user-profile').click()
   assert page.locator('.account-panel').evaluate('(e)=>getComputedStyle(e).color')=='rgb(23, 23, 23)'
   assert page.locator('.account-panel').evaluate('(e)=>getComputedStyle(e).backgroundColor')=='rgb(255, 255, 255)'
   page.locator('.user-profile').click();page.screenshot(path=str(p/'dashboard.png'))
  if fixture=='desktop-true':
   assert page.locator('.hero-logo-mark').evaluate('(e)=>e.complete && e.naturalWidth>0')
   page.screenshot(path=str(p/'desktop-login.png'))
 page.emulate_media(reduced_motion='no-preference');page.set_viewport_size({'width':1440,'height':900});page.set_content((p/'desktop-true.html').read_text());assert page.locator('.typing-line').evaluate('(e)=>getComputedStyle(e).animationName')=='edu-type';b.close()
print('PASS:',len(rows),'combinações de tela/estado; simetria, overflow, board, imagens e reduced motion.')
