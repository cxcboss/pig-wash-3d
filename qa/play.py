"""Play a complete bath using native browser mouse events and visible controls."""
from pathlib import Path
import http.server,threading,os,sys,json,math,time
from playwright.sync_api import sync_playwright
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
out=Path(os.environ.get('PIG_EVIDENCE','evidence/compat' if '--compat' in sys.argv else 'evidence'));out.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
engine=sys.argv[1]
with sync_playwright() as pw:
 args={'executable_path':os.getenv('PIG_CHROMIUM','/tmp/chromium'),'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']} if engine=='chromium' else {}
 b=getattr(pw,engine).launch(**args);ctx=b.new_context(viewport={'width':360,'height':640},has_touch=True,device_scale_factor=1)
 page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 compat='--compat' in sys.argv
 species=os.environ.get('PIG_GUEST','pig');assert species in ['pig','rabbit','bear']
 page.goto(f'http://127.0.0.1:{srv.server_port}/?animal='+species+('&compat=1' if compat else ''));page.wait_for_timeout(700)
 assert not page.locator('#notice').inner_text()
 def score():return int(page.locator('.track').get_attribute('aria-valuenow'))
 def snap(s):page.screenshot(path=str(out/f'{engine}-{s}.png'))
 def pause(ms):page.wait_for_timeout(ms)
 box=page.locator('canvas').bounding_box();X,Y,W,H=[box[k] for k in ('x','y','width','height')]
 cx=X+W/2;cy=Y+H/2;pix=min(W/3.22,H/3.66)
 def pos(u,v):return (cx+u*pix,cy+v*pix)
 def hold(u,v,ms):
  page.mouse.move(*pos(u,v));page.mouse.down();pause(ms);page.mouse.up();pause(120)
 def turn(a,e):
  page.locator('#rotate').click();page.mouse.move(cx,cy);page.mouse.down()
  page.mouse.move(cx+a*min(W,H)/4.7,cy+e*min(W,H)/4.7,steps=5);page.mouse.up();pause(550);page.locator('#wash').click()
 def sweep():
  page.mouse.move(*pos(-1.13,-.93));page.mouse.down()
  for row in range(9):
   y=-.93+row*.235
   for col in range(11):
    x=-1.18+(col if row%2==0 else 10-col)*.236
    page.mouse.move(*pos(x,y));pause(80)
  page.mouse.up();pause(200)
 page.wait_for_function("document.getElementById('lesson').hidden");snap('initial');assert score()==0
 hold(-1.35,-1.4,900);assert score()==0
 hold(-.44,-.04,2800);sat=score();hold(-.44,-.04,2100);again=score();assert again-sat<=1 and sat>0,(sat,again)
 page.mouse.move(*pos(-.27,.14));page.mouse.down();pause(380);snap('washing');page.mouse.up();s=score();pause(500);assert score()==s
 sweep();sweep();front=score();print(engine,'front',front,'local',sat,again,flush=True);assert 18<front<75 and not page.locator('#win').is_visible()
 turn(2.55,0);snap('reverse')
 steps=[(0,0),(1.45,.18),(1.5,-.08),(1.5,-1.46),(2.0,-.13),(.9,2.87),(1.8,0),(-1.6,-1.1)]
 scores=[]
 for a,e in steps:
  if score()>=86:break
  if a or e:turn(a,e)
  if abs(e)>1:snap('underside' if e<0 else 'overhead')
  sweep();scores.append(score());print(engine,'sweep',scores[-1],flush=True)
 assert score()>=86,scores
 hints=0
 while score()<100 and hints<68:
  page.locator('#seek').click();pause(820)
  mark=page.locator('#cursor').bounding_box()
  if not mark:break
  tx,ty=mark['x']+mark['width']/2,mark['y']+mark['height']/2
  page.mouse.move(tx,ty);page.mouse.down();pause(710);page.mouse.up();pause(110);hints+=1
  if hints%5==0:print(engine,'hint',hints,score(),flush=True)
 assert score()==100 and page.locator('#win').is_visible(),(score(),hints)
 pause(1700);snap('complete')
 page.locator('#again').click();pause(350);assert score()==0 and not page.locator('#win').is_visible()
 page.set_viewport_size({'width':320,'height':568});pause(350);snap('320')
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight')
 for sel in ['#wash','#rotate','#audio']:
  r=page.locator(sel).bounding_box();assert r and r['x']>=0 and r['x']+r['width']<=321 and r['y']+r['height']<=569
 assert not errors,errors
 result=dict(engine=engine,version=b.version,air=0,stationary=[sat,again],front_only=front,sweeps=scores,hints=hints,complete=100,replay=0,viewport=[320,568],page_errors=errors)
 (out/(engine+'-play.json')).write_text(json.dumps(result,indent=2));print(result,flush=True);b.close()
