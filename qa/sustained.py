from pathlib import Path
import threading,http.server,json,os
from playwright.sync_api import sync_playwright
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start();out=Path('test-results/v3');out.mkdir(exist_ok=True,parents=True)
rows=[]
with sync_playwright() as pw:
 for name,compat in [('chromium',False),('webkit',False),('webkit',True)]:
  opts={'executable_path':os.getenv('PIG_CHROMIUM','/tmp/chromium'),'args':['--use-angle=swiftshader','--enable-unsafe-swiftshader']} if name=='chromium' else {}
  b=getattr(pw,name).launch(**opts);page=b.new_page(viewport={'width':360,'height':640},device_scale_factor=2)
  page.goto(f'http://127.0.0.1:{srv.server_port}/'+('?compat=1' if compat else ''));page.wait_for_function("document.getElementById('fill').style.getPropertyValue('--amount')!==''")
  page.mouse.move(167,352);page.mouse.down();page.wait_for_function("Number(document.querySelector('.track').getAttribute('aria-valuenow'))>0")
  data=page.evaluate("""()=>new Promise(resolve=>{const times=[];function frame(t){times.push(t);if(t-times[0]<11000){requestAnimationFrame(frame);return}const c=document.querySelector('canvas'),gl=c.getContext('webgl2');resolve({durationMs:Math.round(t-times[0]),frames:times.length-1,fps:+(1000*(times.length-1)/(t-times[0])).toFixed(1),buffer:[c.width,c.height],renderer:gl?'WebGL 2':'Canvas 2D'})}requestAnimationFrame(frame)})""")
  page.mouse.up();data.update(engine=name,compat=compat,deviceScaleFactor=2);rows.append(data);print(data,flush=True);b.close()
  (out/'sustained.json').write_text(json.dumps(rows,indent=2))
