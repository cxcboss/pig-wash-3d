"""End-to-end washing with browser pointers. The only observations are rendered UI and its accessibility state."""
from pathlib import Path
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright

engine=sys.argv[1]
species=os.getenv('PIG_GUEST','pig')
guests=['pig','rabbit','bear','capybara','dumpling','ginger','panda','lamb']
assert species in guests
compat='--compat' in sys.argv
dpr=int(os.getenv('PIG_DPR','2'))
width,height=map(int,os.getenv('PIG_VIEW','360x640').split('x'))
out=Path('test-results/v3')/(engine+'-'+species+('-compat' if compat else ''))
out.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
with sync_playwright() as pw:
 opts={'executable_path':os.getenv('PIG_CHROMIUM','/tmp/chromium'),'args':['--use-angle=swiftshader','--enable-unsafe-swiftshader']} if engine=='chromium' else {}
 browser=getattr(pw,engine).launch(**opts)
 page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=dpr,has_touch=True)
 errors=[];page.on('pageerror',lambda e:(print('page error',str(e),flush=True) if not errors else None,errors.append(str(e))))
 page.goto(f'http://127.0.0.1:{srv.server_port}/?animal={species}'+('&compat=1' if compat else ''))
 page.wait_for_function("document.querySelector('#lesson').hidden && document.querySelector('[data-animal][aria-pressed=true]').dataset.animal===new URL(location).searchParams.get('animal')")
 pause=page.wait_for_timeout
 def score():return int(page.locator('.track').get_attribute('aria-valuenow'))
 def snap(name):page.screenshot(path=str(out/(name+'.jpg')),type='jpeg',quality=78,scale='css')
 def aim(u,v):return (width*(.5+u/3.22),height*.5+width*v/3.22)
 def hold(u,v,ms):
  page.mouse.move(*aim(u,v));page.mouse.down();pause(ms);page.mouse.up();pause(90)
 def sweep():
  page.mouse.move(*aim(0,.03));page.mouse.down();pause(220)
  for ir in range(7):
   for ic in range(7):
    u=-1.13+(ic if ir%2==0 else 6-ic)*.375
    page.mouse.move(*aim(u,-.90+ir*.285));pause(60)
  page.mouse.up();pause(140)
 def turn(dx,dy):
  page.mouse.move(width*.5,height*.5);page.mouse.down(button='right')
  page.mouse.move(width*(.5+dx),height*.5+width*dy,steps=5);page.mouse.up(button='right');pause(490)
 page.evaluate("""()=>{const score=document.querySelector('.track'),seek=document.querySelector('#seek'),note=document.querySelector('#notice');
 window.observed={hints:[],finish:[],score:[]};
 new MutationObserver(()=>{let v=+score.getAttribute('aria-valuenow');observed.score.push(v);if(!seek.hidden)observed.hints.push(v);if(note.textContent.includes('收尾冲净'))observed.finish.push(v)}).observe(document.querySelector('#stage'),{attributes:true,childList:true,subtree:true,attributeFilter:['aria-valuenow','hidden']})}""")
 snap('initial');assert score()==0 and page.locator('#seek').is_hidden()
 hold(-1.43,-1.45,560);assert score()==0
 for tool in ['foam','jet','shower']:
  page.locator('#tool-'+tool).click()
  assert page.locator('#tool-'+tool).get_attribute('aria-pressed')=='true'
  page.mouse.move(*aim(-.3,.13));page.mouse.down();pause(900);snap(tool);page.mouse.up();pause(130)
  if tool=='foam':foam_score=score()
  if tool=='jet':rinse_score=score()
 assert rinse_score>=foam_score
 hold(-.3,.13,1400);sat=score();hold(-.3,.13,1500);stationary=score();assert stationary-sat<=1
 page.evaluate("""()=>{window.inputTrace=[];for(const key of ['pointerdown','pointerup','pointercancel'])document.addEventListener(key,e=>inputTrace.push([key,e.clientX,e.clientY,e.target.id,Math.round(e.timeStamp)]),true)}""")
 sweep();sweep();front=score();print('front',front,'sat',sat,'rinsed',rinse_score,'input',page.evaluate('inputTrace.slice(-4)'),flush=True);assert 10<front<70 and page.locator('#win').is_hidden(),front
 turn(.47,.04);snap('turned')
 for dx,dy in [(0,0),(.34,.07),(.27,-.08),(.38,-.31),(.33,.52),(.48,-.16)]:
  if not page.locator('#seek').is_hidden():break
  turn(dx,dy);sweep()
 hints=0
 while not page.locator('#win').is_visible() and hints<50:
  if page.locator('#seek').is_hidden():pause(750);break
  page.locator('#seek').click();pause(820)
  mark=page.locator('#target-ring').bounding_box()
  if not mark:break
  if hints==0:snap('hint')
  tx=mark['x']+mark['width']/2;ty=mark['y']+mark['height']/2
  page.mouse.move(tx,ty);page.mouse.down();pause(790);page.mouse.up();pause(240);hints+=1
  print(species,'hint',hints,score(),flush=True)
 page.locator('#win').wait_for(timeout=10000);assert score()==100
 obs=page.evaluate('observed');assert min(obs['hints'])>=65 and min(obs['hints'])<85 and obs['finish'],obs
 snap('complete')
 page.mouse.click(*aim(.12,.06));pause(200);assert page.locator('#mood').inner_text() and score()==100
 heading=page.locator('#turn-bar').get_attribute('aria-valuenow');turn(.3,.08);assert page.locator('#turn-bar').get_attribute('aria-valuenow')!=heading
 hold(0,.03,570);assert score()==100 and page.locator('#cursor').is_hidden()
 next_guest=species in ('rabbit','capybara')
 page.locator('#next-guest' if next_guest else '#again').click()
 page.wait_for_function("document.querySelector('.track').getAttribute('aria-valuenow')==='0' && document.querySelector('#win').hidden")
 now=page.locator('[data-animal][aria-pressed=true]').get_attribute('data-animal')
 assert now==(guests[(guests.index(species)+1)%len(guests)] if next_guest else species) and not errors
 renderer=page.locator('#view').evaluate("c=>c.getContext('webgl2')?'WebGL 2':'Canvas 2D'")
 result=dict(engine=engine,renderer=renderer,version=browser.version,species=species,compat=compat,dpr=dpr,viewport=[width,height],air=0,foam=foam_score,rinsed=rinse_score,stationary=[sat,stationary],front=front,firstHint=min(obs['hints']),autoFinish=obs['finish'],complete=100,nextGuest=now,reset=0,pageErrors=errors)
 (out/'play.json').write_text(json.dumps(result,indent=2));print(result,flush=True)
 browser.close()
