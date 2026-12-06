"""Measure challenge time and supplies with the shipping controls at wall-clock speed."""
from pathlib import Path
import json,os,sys,http.server,threading,time
from playwright.sync_api import sync_playwright

case=sys.argv[1]
out=Path('test-results/v3/orders')
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{srv.server_port}'
level={'timeout':1,'water':7,'water-gl':7,'foam':8}[case]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('PIG_CHROMIUM','/tmp/chromium'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 state=None
 if level>1:
  earned=out/f'earned-{level-1}.json'
  for attempt in range(180):
   if earned.exists():break
   time.sleep(1)
  state=json.loads(earned.read_text())
  for row in state['origins']:row['origin']=origin
 ctx=browser.new_context(viewport={'width':360,'height':640},device_scale_factor=2,storage_state=state)
 p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(origin+('/' if case=='water-gl' else '/?compat=1'));wait=p.wait_for_timeout
 p.locator('#order-badge').click();p.locator(f'[data-level="{level}"]').click()
 p.wait_for_function("!document.querySelector('#order-hud').hidden && document.querySelector('#guests').disabled")
 def clock():
  m,s=p.locator('#order-clock').inner_text().split(':');return int(m)*60+int(s)
 def supply():
  return p.locator('#supply-'+('foam' if case=='foam' else 'water')+' meter').evaluate('e=>e.value')*({'foam':22,'water':65,'water-gl':65}.get(case,1))
 def score():return int(p.locator('.track').get_attribute('aria-valuenow'))
 initial=clock();report=dict(level=level,case=case,initial=initial)
 if case=='timeout':
  p.locator('#order-badge').click();c=clock();wait(3400);assert c==clock()
  p.locator('#orders-close').click();wait(1000)
  p.evaluate("""()=>{const f=document.createElement('iframe');f.id='focus-probe';f.style.width='1px';f.style.height='1px';document.body.append(f);f.contentWindow.focus()}""")
  wait(350);frozen=clock();wait(2700);assert frozen==clock(),(frozen,clock())
  p.evaluate("()=>{window.focus();document.querySelector('#focus-probe').remove()}");p.mouse.click(80,185)
  wait(1450);assert clock()<frozen
  p.evaluate("""()=>{window.life=[];for(const key of ['freeze','resume','visibilitychange'])document.addEventListener(key,e=>window.life.push({event:key,hidden:document.hidden,trusted:e.isTrusted}))}""")
  prior=clock();cdp=ctx.new_cdp_session(p);cdp.send('Page.setWebLifecycleState',{'state':'frozen'});time.sleep(3)
  cdp.send('Page.setWebLifecycleState',{'state':'active'});wait(350)
  events=p.evaluate('window.life')
  delivered=any(e['trusted'] and (e['event']=='freeze' or e['hidden']) for e in events)
  if delivered:assert abs(clock()-prior)<=1,(prior,clock(),events)
  report.update(menuPause=True,blurPause=True,systemFreezeEvents=events,systemFreezeVerified=delivered)
  p.locator('#order-loss').wait_for(timeout=110000)
 else:
  which='foam' if case=='foam' else 'jet';cap=supply()
  p.locator('#tool-'+which).click()
  p.mouse.click(185,350);p.mouse.move(30,159);p.mouse.down();p.mouse.move(105,160,steps=6);p.mouse.up();wait(400)
  assert abs(supply()-cap)<.001 and score()==0
  p.mouse.move(182,350);p.mouse.down();wait(500);p.mouse.move(12,170);wait(520)
  oldscore=score();a=supply();left=clock()
  sample=p.evaluate("""()=>new Promise(resolve=>{const start=performance.now();let n=0;function tick(t){n++;if(t-start>=10000)resolve({ms:t-start,frames:n});else requestAnimationFrame(tick)}requestAnimationFrame(tick)})""")
  z=supply();spent=left-clock();p.mouse.up();wait(450)
  assert abs((a-z)-sample['ms']/1000*(1 if which=='foam' else 1.5))<1.25,(a,z,sample)
  assert 9<=spent<=12 and oldscore==score(),(spent,oldscore,score())
  off=supply();wait(1400);assert abs(supply()-off)<.01
  report.update(seconds=round(sample['ms']/1000,2),fps=round(sample['frames']*1000/sample['ms'],1),supplyUsed=round(a-z,2),clockUsed=spent,airScore=[oldscore,score()],releaseStopped=True,tapAndTurnCost=0)
  p.mouse.move(182,350);p.mouse.down();wait(260)
  if which!='foam':p.mouse.move(12,170)
  p.locator('#order-loss').wait_for(timeout=70000);p.mouse.up()
  if which=='foam':assert score()==0
  report['remaining']=supply();assert supply()==0
 reason=p.locator('#loss-name').inner_text()
 p.screenshot(path=str(out/(case+'-loss.jpg')),quality=78,scale='css')
 p.locator('#order-retry').click();p.locator('#order-loss').wait_for(state='hidden');wait(400)
 assert score()==0 and clock()>=initial-1
 if case!='timeout':assert abs(supply()-cap)<.01
 report.update(reason=reason,retry=True,errors=errors);assert not errors
 (out/(case+'.json')).write_text(json.dumps(report,indent=2,ensure_ascii=False));print(report,flush=True)
 browser.close()
