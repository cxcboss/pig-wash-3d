"""Check the 2.0 dock, guest drawer and drawing buffer on real layouts."""
import http.server, json, os, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
engine=sys.argv[1];out=Path('test-results/v3')/(engine+'-layout');out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 opts={'executable_path':os.getenv('PIG_CHROMIUM','/tmp/chromium'),'args':['--use-angle=swiftshader','--enable-unsafe-swiftshader']} if engine=='chromium' else {}
 b=getattr(pw,engine).launch(**opts);results=[]
 for w,h,dpr in [(320,568,3),(390,844,2),(844,390,2),(1440,900,1)]:
  page=b.new_page(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=True)
  page.goto(f'http://127.0.0.1:{srv.server_port}/'+('?compat=1' if engine=='webkit' else ''))
  page.locator('#guests').click();page.locator('#choices').wait_for()
  r=page.evaluate("""()=>{let bounds={};for(const e of document.querySelectorAll('#order-badge,#guests,#audio,#choices button,#turn-bar,.tools button')){let b=e.getBoundingClientRect();bounds[e.id||e.dataset.animal]=[b.x,b.y,b.right,b.bottom]}let c=document.querySelector('canvas');return {bounds,buffer:[c.width,c.height],dpr:devicePixelRatio,scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight]}}""")
  assert r['scroll']==[w,h] and r['dpr']==dpr and len(r['bounds'])==15,r
  assert all(x>=-.1 and y>=-.1 and right<=w+.1 and bottom<=h+.1 for x,y,right,bottom in r['bounds'].values()),r
  assert 0<r['buffer'][0]<=w*1.65+1 and 0<r['buffer'][1]<=h*1.65+1
  page.locator('#guests').click();page.locator('#order-badge').click()
  cells=page.locator('#order-map button').evaluate_all("els=>els.map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})")
  assert len(cells)==20 and all(0<=x<right<=w and 0<=y<bottom<=h for x,y,right,bottom in cells),cells
  r['map']=cells;page.locator('#orders-close').click()
  page.screenshot(path=str(out/f'{w}x{h}.jpg'),quality=78,scale='css');results.append(r);page.close()
 (out/'layout.json').write_text(json.dumps(results,indent=2));b.close()
