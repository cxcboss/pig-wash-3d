"""Play the twenty orders through the visible controls; persist only progress earned by actual play."""
import json,os,threading,http.server,time,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
out=Path('test-results/v3/orders');out.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
origin='http://127.0.0.1:'+str(srv.server_port)
engine=os.getenv('ENGINE','chromium');pet=bool(os.getenv('AFTERCARE'));record=bool(os.getenv('FILM'));gl=bool(os.getenv('NATIVE'))
source=out
if pet or gl or engine!='chromium':out=source/(engine+('-webgl' if gl else '-compat'));out.mkdir(exist_ok=True)
first=int(os.getenv('FIRST','1'));last=int(os.getenv('LAST','20'))
opts={'executable_path':os.getenv('PIG_CHROMIUM','/tmp/chromium'),'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']} if engine=='chromium' else {}
with sync_playwright() as pw:
 b=getattr(pw,engine).launch(**opts);state=None
 if first>1:
  state=json.loads((source/f'earned-{first-1}.json').read_text())
  for row in state['origins']:row['origin']=origin
 ctx=b.new_context(viewport={'width':360,'height':640},device_scale_factor=2,has_touch=True,storage_state=state,record_video_dir=str(out/'film') if record else None,record_video_size={'width':360,'height':640} if record else None);page=ctx.new_page()
 errors=[];page.on('pageerror',lambda e:(errors.append(str(e)),print(str(e),flush=True) if len(errors)<3 else None))
 page.goto(origin+('/' if gl else '/?compat=1'));page.wait_for_function("document.querySelector('#fill').style.getPropertyValue('--amount')!==''")
 wait=page.wait_for_timeout
 def score():return int(page.locator('.track').get_attribute('aria-valuenow'))
 def snap(n):page.screenshot(path=str(out/(n+'.jpg')),quality=80,scale='css')
 def charge(x,y,duration):
  page.mouse.move(x,y);page.mouse.down();wait(duration);page.mouse.up()
 def turn(x,y):
  page.mouse.move(180,330);page.mouse.down(button='right');page.mouse.move(180+x,330+y,steps=4);page.mouse.up(button='right');wait(320)
 def sweep():
  page.mouse.move(180,338);page.mouse.down();wait(180)
  for row in range(6):
   for col in range(7):
    page.mouse.move(65+(col if row%2==0 else 6-col)*39,224+row*35);wait(52)
  page.mouse.up();wait(120)
 page.locator('#order-badge').click();assert page.locator('#order-map button').count()==20
 if first==1:assert page.locator('#order-map button:enabled').count()==1;snap('map')
 page.locator('#play-order' if first==1 else f'[data-level="{first}"]').click()
 for i in range(first,last+1):
  page.wait_for_function("i=>document.querySelector('#order-name').textContent.startsWith('第 '+i+' 关 ·') && document.querySelector('#win').hidden",arg=i)
  began=time.monotonic();assert score()==0;goal=page.locator('#order-goal').inner_text()
  if '打泡' in goal:
   for x,y in [(187,345),(148,326),(210,320)]:
    page.locator('#tool-foam').click();previous=score();charge(x,y,1500);assert score()==previous
    page.locator('#tool-shower').click();charge(x,y,1100)
    if page.locator('#order-goal').get_attribute('data-task-done')=='true':break
   assert page.locator('#order-goal').get_attribute('data-task-done')=='true',('foam not rinsed',i)
  if '高压' in goal:page.locator('#tool-jet').click()
  if i in [1,5,8,12,13,20]:snap('start-'+str(i))
  hints=0
  for view,(dx,dy) in enumerate([(0,0),(165,3),(118,19),(120,-74),(-150,100),(133,28),(-110,-112),(100,32)]):
   if page.locator('#win').is_visible() or not page.locator('#seek').is_hidden():break
   if dx or dy:turn(dx,dy)
   sweep()
   if '高压' in goal and page.locator('#tool-jet').get_attribute('aria-pressed')=='true' and page.locator('#order-goal').get_attribute('data-task-done')=='true':page.locator('#tool-shower').click()
   if page.locator('#order-loss').is_visible():raise Exception(('lost',i,score()))
  while not page.locator('#win').is_visible() and hints<44:
   if page.locator('#order-loss').is_visible():raise Exception(('lost',i,score()))
   if page.locator('#seek').is_hidden():wait(900);break
   page.locator('#seek').click();wait(650)
   q=page.locator('#target-ring').bounding_box()
   if q:charge(q['x']+q['width']/2,q['y']+q['height']/2,740)
   else:sweep()
   wait(150);hints+=1
  assert not errors,errors
  page.locator('#win').wait_for(timeout=5500);assert score()==100
  elapsed=round(time.monotonic()-began,1)
  if i in [1,5,8,12,13,20]:snap('completed-'+str(i))
  ctx.storage_state(path=str(out/f'earned-{i}.json'))
  timing={'level':i,'name':page.locator('#order-name').inner_text(),'species':page.locator('[data-animal][aria-pressed=true]').get_attribute('data-animal'),'elapsed':elapsed,'hints':hints,'clock':page.locator('#order-clock').inner_text(),'goal':page.locator('#order-goal').inner_text(),'supplies':page.locator('#order-hud').inner_text(),'score':score(),'errors':errors}
  (out/f'level-{i}.json').write_text(json.dumps(timing,ensure_ascii=False,indent=2));print(timing,flush=True)
  if pet and i==last:
   settled=page.locator('#order-hud').inner_text();heading=page.locator('#turn-bar').get_attribute('aria-valuenow')
   old_zoom=page.locator('#view').get_attribute('aria-description')
   page.touchscreen.tap(188,345);wait(320);mood=page.locator('#mood').text_content()
   channel=ctx.new_cdp_session(page)
   def touch(kind,points):
    channel.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[dict(id=k,x=x,y=y) for k,x,y in points]})
   touch('touchStart',[(1,135,328),(2,210,337)])
   for j in range(1,9):touch('touchMove',[(1,135-j*4,328+j),(2,210+j*9,337+j)]);wait(45)
   touch('touchCancel',[]);wait(570)
   zoom=page.locator('#view').get_attribute('aria-description');assert zoom!=old_zoom,(old_zoom,zoom)
   touch('touchStart',[(3,175,330)]);touch('touchMove',[(3,243,355)]);touch('touchEnd',[]);wait(500)
   turn_end=page.locator('#turn-bar').get_attribute('aria-valuenow')
   assert turn_end!=heading and page.locator('#cursor').is_hidden() and score()==100 and mood
   assert settled==page.locator('#order-hud').inner_text()
   snap('aftercare');page.locator('#again').click();page.wait_for_function("document.querySelector('.track').getAttribute('aria-valuenow')==='0'")
   (out/'aftercare.json').write_text(json.dumps(dict(mood=mood,zoom=[old_zoom,zoom],heading=[heading,turn_end],clockAndSuppliesLocked=True,scoreReset=score(),errors=errors),ensure_ascii=False,indent=2))
  if i==20:
   page.locator('#next-guest').click();page.locator('#orders').wait_for()
   assert page.locator('#order-map .stamped').count()==20
   snap('all-stamps');page.reload();page.locator('#order-badge').click()
   assert page.locator('#order-map .stamped').count()==20
   page.locator('#orders-free').click();assert page.locator('#order-hud').is_hidden()
  if i<last:page.locator('#next-guest').click()
 if record:
  video=page.video;ctx.close();video.save_as(str(out/'run.webm'))
 b.close()
