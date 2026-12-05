"""Record a continuous session with normal player controls."""
from pathlib import Path
import sys,threading,http.server,os
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
 opts={'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']}
 if os.getenv('PIG_CHROMIUM') or Path('/tmp/chromium').exists():opts['executable_path']=os.getenv('PIG_CHROMIUM','/tmp/chromium')
 b=p.chromium.launch(**opts);ctx=b.new_context(viewport={'width':390,'height':720},has_touch=True,record_video_dir='test-results/film',record_video_size={'width':390,'height':720})
 page=ctx.new_page();page.goto(f'http://127.0.0.1:{srv.server_port}');page.wait_for_timeout(1100);cdp=ctx.new_cdp_session(page)
 box=page.locator('#view').bounding_box();cx=box['x']+box['width']/2;cy=box['y']+box['height']/2;px=box['width']/3.22;off=min(39,box['height']*.065)
 def touch(t,u=0,v=0):
  cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':cx+u*px,'y':cy+v*px+off,'id':1}]})
 trail=[(-.60,-.52),(-.79,-.25),(-.77,.13),(-.62,.35),(-.48,.07),(-.37,-.29),(-.22,-.44),(-.15,-.16),(-.06,.17),(.04,.47),(.22,.37),(.36,.16),(.47,.05),(.5,-.21),(.41,-.43)]
 touch('touchStart',*trail[0]);page.wait_for_timeout(320)
 for a,d in zip(trail,trail[1:]):
  for j in (1,2,3):touch('touchMove',a[0]+(d[0]-a[0])*j/3,a[1]+(d[1]-a[1])*j/3);page.wait_for_timeout(63)
 touch('touchEnd');page.wait_for_timeout(250);page.locator('#rotate').tap();touch('touchStart',-.8,.1)
 for k in range(18):touch('touchMove',-.8+k*.112,.1-k*.012);page.wait_for_timeout(32)
 touch('touchEnd');page.wait_for_timeout(550);page.locator('#wash').tap();touch('touchStart',.02,-.34)
 for k in range(17):touch('touchMove',.02-.02*k,-.34+.045*k);page.wait_for_timeout(55)
 touch('touchEnd');page.wait_for_timeout(400);print('Recorded progress',page.locator('.track').get_attribute('aria-valuenow'),flush=True)
 video=page.video;ctx.close();video.save_as('test-results/bath-session.webm');b.close()
