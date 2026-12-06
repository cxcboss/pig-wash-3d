"""Touch the visible tool rack, the animal and the mode selector in a small mobile viewport."""
import http.server, os, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
out=Path('test-results/tool-hand');out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('PIG_CHROMIUM','/tmp/chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 page=browser.new_page(viewport={'width':320,'height':568},device_scale_factor=2,has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 url=os.getenv('PIG_PLAY_URL',f'http://127.0.0.1:{server.server_port}/?compat=1')
 page.goto(url)
 page.wait_for_function("document.querySelector('#fill').style.getPropertyValue('--amount')!==''")
 def tap(id):page.locator('#'+id).tap()
 def text(id):return page.locator('#'+id).inner_text()
 def shot(n):page.screenshot(path=str(out/(n+'.jpg')),scale='css',quality=82)
 def score():return int(page.locator('.track').get_attribute('aria-valuenow'))
 assert '自由洗澡' in text('free-goal');shot('free')
 for tool in ['shower','jet','foam']:
  if page.locator('#tool-'+tool).get_attribute('aria-pressed')=='false':tap('tool-'+tool)
  tap('put-down')
  assert page.locator('.tools [aria-pressed=true]').count()==0 and '空手' in text('hand-text')
  tap('tool-'+tool);tap('tool-'+tool)
  assert page.locator('.tools [aria-pressed=true]').count()==0
 page.touchscreen.tap(176,290)
 page.wait_for_function("document.querySelector('#mood').textContent.length>0")
 c=page.context.new_cdp_session(page)
 def touch(kind,points):c.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[dict(id=i,x=x,y=y) for i,x,y in points]})
 touch('touchStart',[(1,150,314)]);page.wait_for_timeout(700);touch('touchEnd',[])
 assert score()==0 and page.locator('#cursor').is_hidden()
 shot('empty');tap('tool-shower');touch('touchStart',[(1,150,314)])
 page.wait_for_function("Number(document.querySelector('.track').getAttribute('aria-valuenow'))>0")
 btn=page.locator('#put-down').bounding_box()
 touch('touchStart',[(1,150,314),(2,btn['x']+btn['width']/2,btn['y']+btn['height']/2)])
 touch('touchEnd',[(1,150,314)]);touch('touchEnd',[])
 assert page.locator('#put-down').is_hidden() and page.locator('#cursor').is_hidden()
 frozen=score();page.wait_for_timeout(700);assert score()==frozen
 tap('order-badge');assert text('play-order')=='开始第 1 关';shot('choose');tap('play-order')
 assert '第 1 关' in text('order-name') and '脸' in text('order-goal');shot('level')
 tap('order-badge');assert text('play-order')=='继续第 1 关';tap('orders-free')
 assert page.locator('#order-hud').is_hidden() and page.locator('#free-goal').is_visible()
 for w,h in [(320,568),(844,390),(1440,900)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(200)
  for id in ['put-down','tool-shower','order-badge','guests']:
   b=page.locator('#'+id).bounding_box();assert b and b['x']>=0 and b['y']>=0 and b['x']+b['width']<=w+.1 and b['y']+b['height']<=h+.1,(w,h,id,b)
 assert not errors,errors
 print('Passed tool toggles, put-down, empty-hand pet, release and re-equip, free/challenge switching and three viewport sizes.')
 browser.close()
