"""Exercise the real game in Chromium with WebGL disabled."""
from pathlib import Path
import http.server,json,os,threading
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    opts={'args':['--disable-webgl']}
    if os.getenv('PIG_CHROMIUM') or Path('/tmp/chromium').exists():opts['executable_path']=os.getenv('PIG_CHROMIUM','/tmp/chromium')
    browser=pw.chromium.launch(**opts)
    page=browser.new_page(viewport={'width':390,'height':750})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{srv.server_port}/')
    page.wait_for_function("document.getElementById('lesson').hidden")
    assert page.locator('#notice').inner_text()=='' and page.evaluate("!!document.querySelector('canvas').getContext('2d')")
    page.screenshot(path='evidence/software-portrait.png')
    def score():return int(page.locator('.track').get_attribute('aria-valuenow'))
    page.mouse.move(15,260);page.mouse.down();page.wait_for_timeout(450);page.mouse.up();assert score()==0
    page.mouse.move(165,362);page.mouse.down();page.wait_for_timeout(1600);assert score()>0
    page.screenshot(path='evidence/software-washing.png');page.mouse.up();s=score()
    page.locator('#rotate').click();page.mouse.move(113,360);page.mouse.down();page.mouse.move(302,381,steps=8);page.mouse.up();page.wait_for_timeout(600)
    assert score()==s;page.screenshot(path='evidence/software-reverse.png')
    page.set_viewport_size({'width':1080,'height':730});page.wait_for_timeout(700);page.screenshot(path='evidence/software-desktop.png')
    assert not errors,errors
    result={'air':0,'afterHit':s,'afterRotate':score(),'errors':errors}
    Path('evidence/software.json').write_text(json.dumps(result,indent=2));print(result)
    browser.close()
