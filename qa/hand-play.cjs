// Native input through the browser protocol; page-side probes read UI, events and frame timing only.
const {createServer}=require('node:http');
const fs=require('node:fs'), path=require('node:path'),assert=require('node:assert/strict'),pw=require('playwright');
process.env.PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1';
(async()=>{
 const engine=process.argv[2],compat=process.argv.includes('--compat'),baseline=process.argv.includes('--baseline');
 const dir=path.resolve(process.env.PIG_ROOT||'.'),out=path.resolve('test-results/2.0',engine+'-touch'+(compat?'-compat':'')+(baseline?'-baseline':''));
 fs.mkdirSync(out,{recursive:true});
 const server=createServer((req,res)=>{
  const uri=new URL(req.url,'http://localhost'),file=path.join(dir,uri.pathname==='/'?'index.html':uri.pathname);
  res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.PIG_CHROMIUM||'/tmp/chromium',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']}:{});
 try{
 const dpr=Number(process.env.PIG_DPR||2),ctx=await browser.newContext({viewport:{width:360,height:640},deviceScaleFactor:dpr,isMobile:true,hasTouch:true}),page=await ctx.newPage();
 const errors=[];page.on('pageerror',e=>{if(errors.length<3)console.log('page error',e.message);errors.push(e.message)});
 await page.goto('http://127.0.0.1:'+server.address().port+'/?animal=pig'+(compat?'&compat=1':''));
 await page.waitForFunction(()=>document.querySelector('#lesson').hidden && document.querySelector('#fill').style.getPropertyValue('--amount')!=='');await page.waitForTimeout(300);
 await page.evaluate(()=>{window.events=[];for(const name of ['pointerdown','pointerup','pointercancel','lostpointercapture','blur'])
  window.addEventListener(name,e=>events.push({type:name,t:e.timeStamp,id:e.pointerId,x:e.clientX,y:e.clientY,target:e.target.id,trusted:e.isTrusted}),true);
 });
 const channel=engine==='chromium'?await ctx.newCDPSession(page):pw._connection.toImpl(page).delegate._pageProxySession;
 let points=[];
 const send=async(type,pts)=>channel.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([id,x,y])=>({id,x:Math.round(x),y:Math.round(y)}))});
 const down=async p=>{points.push(p);await send('touchStart',engine==='webkit'?[p]:points)};
 const move=async(id,x,y)=>{let p=points.find(v=>v[0]===id);p[1]=x;p[2]=y;await send('touchMove',points)};
 const end=async(cancel=false)=>{await send(cancel?'touchCancel':'touchEnd',engine==='webkit'?points:[]);points=[]};
 const wait=ms=>page.waitForTimeout(ms),ring=()=>page.locator('#cursor').isVisible(),score=async()=>Number(await page.locator('.track').getAttribute('aria-valuenow'));
 const visible=async()=>{try{await page.locator('#cursor').waitFor({state:'visible',timeout:8000})}catch(error){await snap('failed');console.log(await page.evaluate(()=>({events:window.events.slice(-20),score:document.querySelector('.track').ariaValueNow,viewport:[innerWidth,innerHeight],at:document.elementFromPoint(139,355)?.id})),errors);throw error}};
 const snap=n=>page.screenshot({path:out+'/'+n+'.jpg',type:'jpeg',quality:80,scale:'css'});
 const record={engine,dpr,compat,baseline};
 // Quick tap and background drag are negative controls.
 await page.touchscreen.tap(210,332);await page.waitForFunction(()=>document.querySelector('#mood').textContent.includes('猪'),{},{timeout:4000});assert.equal(await score(),0);
 const start=down([2,148,351]);await wait(85);const finish=end();await Promise.all([start,finish]);await wait(150);record.shortPress=await score();
 record.tapDurationMs=await page.evaluate(()=>{const a=events.filter(e=>e.type==='pointerdown').at(-1),b=events.filter(e=>e.type==='pointerup').at(-1);return Math.round(b.t-a.t)});console.log('tap',record);
 if(!baseline)assert.equal(record.shortPress,0,JSON.stringify(record));
 await down([3,320,150]);await move(3,275,165);await end();assert(!(await ring()));const before=await score();
 // Do not move the shower contact for ten seconds.
 await down([4,139,355]);await visible();
 const cursor=await page.locator('#cursor').evaluate(e=>[parseFloat(e.style.left),parseFloat(e.style.top)]);
 assert(Math.abs(cursor[0]-139)<2&&cursor[1]<335,cursor);
 record.cursorOffset=355-cursor[1];
 const frames=await page.evaluate(()=>new Promise(resolve=>{let times=[];function sample(t){times.push(t);if(t-times[0]<10100)requestAnimationFrame(sample);else resolve(times)}requestAnimationFrame(sample)}));
 record.holdDurationMs=Math.round(frames.at(-1)-frames[0]);record.meanFPS=+((frames.length-1)*1000/(frames.at(-1)-frames[0])).toFixed(1);
 record.held=await score();assert(record.held>before);
 await down([5,40,415]);await wait(260);record.sprayAfterSecond=await ring();
 if(baseline){console.log(record);assert(!record.sprayAfterSecond||record.shortPress>0);fs.writeFileSync(out+'/touch.json',JSON.stringify(record,null,2));return}
 assert(record.sprayAfterSecond);await down([6,280,440]);
 for(let i=1;i<=8;i++){await move(5,40+i*25,415-i*3);await wait(50)}
 await wait(400);assert(await ring());record.whileTurning=await score();assert(record.whileTurning>record.held,JSON.stringify({record,errors}));await snap('ten-second-two-hand');
 // On WebKit the dispatcher can lift one contact while others remain.
 if(engine==='webkit'){
   await send('touchEnd',[points[2]]);points.splice(2,1);
   await send('touchEnd',[points[1]]);points.splice(1,1);await wait(100);assert(await ring());record.turnFingerLift=true;
 }
 await end();await wait(200);assert(!(await ring()));record.stop=await score();await wait(260);assert.equal(await score(),record.stop);
 // Two fingers together are a silent orbit; a cancelled stream must not re-arm.
 await send('touchStart',[[7,120,335],[8,210,345]]);points=[[7,120,335],[8,210,345]];await wait(340);
 assert(!(await ring()));await move(8,244,323);await end(true);await wait(130);assert.equal(await score(),record.stop);
 // Turn first on blank background then add shower finger.
 await down([9,315,152]);await move(9,290,157);await wait(220);await down([10,178,359]);await visible();await end(true);await wait(100);assert(!(await ring()));record.backgroundFirst=true;
 // The slider owns its own contact in both touch orders.
 const box=await page.locator('#turn-bar').boundingBox(),bx=Math.round(box.x+box.width/2),by=Math.round(box.y+box.height/2);
 for(const first of ['bar','body']){
  if(first==='bar'){await down([11,bx,by]);await down([12,175,350])}else{await down([12,175,350]);await visible();await down([11,bx,by])}
  await move(11,bx-43,by-4);await visible();assert(await page.locator('#turn-bar').evaluate(el=>el.classList.contains('active')));
  await end();await wait(120);assert(!(await ring()));assert(!(await page.locator('#turn-bar').evaluate(el=>el.classList.contains('active'))));}
 record.sliderBothOrders=true;
 // Move a trusted contact across the drag threshold before releasing.
 await down([14,155,357]);await move(14,179,352);await visible();await end(true);await wait(240);assert(!(await ring()));
 // Give a different browsing context focus, causing a trusted window blur during the hold.
 await down([15,175,354]);await visible();await page.evaluate(()=>{const frame=document.createElement('iframe');frame.style.cssText='position:fixed;width:2px;height:2px;left:0;bottom:0';document.body.append(frame);frame.contentWindow.focus()});
 await wait(200);assert(!(await ring()));await end();await page.locator('iframe').evaluate(e=>e.remove());
 const events=await page.evaluate(()=>events);
 record.trustedCancel=events.some(e=>e.trusted&&e.type==='pointercancel');record.trustedBlur=events.some(e=>e.trusted&&e.type==='blur');assert(record.trustedCancel&&record.trustedBlur);
 await down([16,165,356]);await visible();await end();record.recovered=true;
 // Return to the initial pose through the guest menu. The top ear sits above the usual touch offset.
 await page.reload();await page.waitForFunction(()=>document.querySelector('[data-animal=pig]').getAttribute('aria-pressed')==='true' && document.querySelector('#lesson').hidden && document.querySelector('#fill').style.getPropertyValue('--amount')!=='');
 await wait(300);await down([18,262,227]);await visible();
 record.earAimY=await page.locator('#cursor').evaluate(e=>parseFloat(e.style.top));assert(record.earAimY>200);await snap('ear-edge');
 // Native lostpointercapture while still physically down must shut the tool off.
 const lastId=await page.locator('canvas').evaluate(el=>{for(let id=0;id<128;id++)if(el.hasPointerCapture(id))return id;throw Error('missing pointer capture')});
 await page.locator('canvas').evaluate((el,id)=>el.releasePointerCapture(id),lastId);
 await move(18,226,257);await page.locator('#cursor').waitFor({state:'hidden',timeout:3000});await end();record.captureLoss=true;
 record.drawingBuffer=await page.locator('canvas').evaluate(e=>[e.width,e.height]);
 assert.deepEqual(errors,[]);record.errors=errors;fs.writeFileSync(out+'/touch.json',JSON.stringify(record,null,2));console.log(record);
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
