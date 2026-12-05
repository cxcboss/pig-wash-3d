"""Read actual layout and WebGL drawing-buffer sizes after live viewport changes."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys,json,threading,http.server
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
engine=sys.argv[1]
with sync_playwright() as pw:
 opts={'executable_path':os.environ.get('PIG_CHROMIUM','/tmp/chromium'),'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']} if engine=='chromium' else {}
 b=getattr(pw,engine).launch(**opts);page=b.new_page(viewport={'width':390,'height':750},device_scale_factor=1);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(f'http://127.0.0.1:{srv.server_port}');page.wait_for_timeout(4200);rows=[]
 for width,height in [(390,750),(1080,730),(320,568),(844,390),(1440,900)]:
  page.set_viewport_size({'width':width,'height':height})
  page.wait_for_function('document.querySelector("#view").width===innerWidth && document.querySelector("#view").height===innerHeight',timeout=12000)
  page.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))')
  r=page.evaluate('''()=>{const c=document.querySelector('#view');const gl=c.getContext('webgl2');const rect=id=>{const r=document.getElementById(id).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};return {screen:[innerWidth,innerHeight],buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],stage:rect('view'),buttons:['wash','rotate','audio','guests'].map(rect),tutorialHidden:document.getElementById('lesson').hidden,scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight]}}''')
  print(engine,r,flush=True);assert r['stage']==[0,0,width,height] and r['buffer']==[width,height] and r['scroll']==[width,height] and r['tutorialHidden']
  assert all(l>=0 and t>=0 and rr<=width+.1 and bb<=height+.1 for l,t,rr,bb in r['buttons']);rows.append(r)
  page.locator('#guests').click()
  choices=page.locator('[data-animal]').evaluate_all('(els)=>els.map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})')
  assert len(choices)==3 and all(l>=0 and t>=0 and rr<=width+.1 and bb<=height+.1 for l,t,rr,bb in choices)
  r['animalChoices']=choices
  page.locator('#guests').click()
  page.screenshot(path=f'evidence/v2/{engine}/layout-{width}x{height}.png')
 assert not errors,errors
 Path('evidence/v2/'+engine+'/layout.json').write_text(json.dumps(rows,indent=2));b.close()
