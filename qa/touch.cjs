// Send hardware-style input through each engine's input protocol, observe visible UI and trusted events.
const {createServer}=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const pw=require('playwright');
process.env.PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1';
(async()=>{
 const engine=process.argv[2],dir=process.cwd();
 const http=createServer((req,res)=>{const url=new URL(req.url,'http://localhost');const f=path.join(dir,url.pathname==='/'?'index.html':url.pathname.slice(1));res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).on('error',()=>{res.statusCode=404;res.end()}).pipe(res)});
 await new Promise(r=>http.listen(0,'127.0.0.1',r));
 const b=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.PIG_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']}:{});
 try{
 const ctx=await b.newContext({viewport:{width:390,height:720},hasTouch:true,isMobile:true,deviceScaleFactor:1,recordVideo:engine==='chromium'?{dir:'test-results/video',size:{width:390,height:720}}:undefined});
 const page=await ctx.newPage();await page.addInitScript(()=>{window.audioTargets=[];const original=AudioParam.prototype.setTargetAtTime;AudioParam.prototype.setTargetAtTime=function(value,...rest){window.audioTargets.push(value);return original.call(this,value,...rest)}});await page.goto('http://127.0.0.1:'+http.address().port);await page.waitForTimeout(750);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const channel=engine==='chromium'?await ctx.newCDPSession(page):pw._connection.toImpl(page).delegate._pageProxySession;
 let lastPoints=[];const send=(type,points)=>{if(type==='touchEnd'&&engine==='webkit'&&!points.length)points=lastPoints;if(type!=='touchEnd')lastPoints=points;return channel.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([id,x,y])=>({id,x:Math.round(x),y:Math.round(y)}))})};
 const score=async()=>Number(await page.locator('.track').getAttribute('aria-valuenow'));
 const val=await page.locator('canvas').boundingBox();const x=Math.round(val.x+val.width*.5),y=Math.round(val.y+val.height*.53+Math.min(39,val.height*.065));
 await page.evaluate(()=>{window.eventsSeen=[];for(const t of ['pointerdown','pointerup','pointercancel','gotpointercapture'])document.querySelector('canvas').addEventListener(t,e=>window.eventsSeen.push([e.type,e.pointerType,e.isTrusted,e.pointerId]));});
 await send('touchStart',[[1,x-34,y],[2,x+34,y]]);await page.waitForTimeout(500);
 for(let k=1;k<=5;k++){await send('touchMove',[[1,x-34-k*3+k*6,y+k],[2,x+34+k*3+k*6,y+k]]);await page.waitForTimeout(45)}
 await page.waitForTimeout(450);assert.equal(await score(),0);assert.equal(await page.evaluate(()=>window.audioTargets.includes(.52)),false);
 await send('touchEnd',[]);await page.waitForTimeout(500);assert.equal(await score(),0);assert.equal(await page.locator('#cursor').isVisible(),false);
 await page.screenshot({path:'evidence/'+engine+'-gesture.png'});
 await send('touchStart',[[3,x-30,y]]);await page.waitForTimeout(1250);
 const ring=await page.locator('#cursor').boundingBox();if(!ring)console.log('Touch events at hold',await page.evaluate(()=>window.eventsSeen));assert(ring && Math.abs(ring.y+ring.height/2-(y-Math.min(39,val.height*.065)))<2);
 const afterHold=await score();assert(afterHold>0);assert.equal(await page.evaluate(()=>window.audioTargets.includes(.52)),true);await send('touchMove',[[3,x+8,y-28]]);await page.waitForTimeout(450);
 await send('touchEnd',[]);await page.waitForTimeout(250);const released=await score();await page.waitForTimeout(450);assert.equal(await score(),released);assert.equal(await page.locator('#cursor').isVisible(),false);
 const events=await page.evaluate(()=>window.eventsSeen);assert(events.filter(e=>e[0]==='pointerdown'&&e[1]==='touch'&&e[2]).length>=3);
 await page.locator('#rotate').tap();await send('touchStart',[[4,x-50,y-35]]);for(let k=0;k<=8;k++){await send('touchMove',[[4,x-50+12*k,y-35-5*k]]);await page.waitForTimeout(45)}await send('touchEnd',[]);await page.waitForTimeout(500);assert.equal(await score(),released);
 const result={engine,version:b.version(),twoFingerProgress:0,twoFingerJetGainStarted:false,singleFingerJetGainStarted:true,afterHold,released,offsetPixels:Math.round(Math.min(39,val.height*.065)),trustedTouchEvents:events,pageErrors:errors};assert.equal(errors.length,0);
 fs.writeFileSync('evidence/'+engine+'-touch.json',JSON.stringify(result,null,2));console.log(result);
 const video=page.video();await ctx.close();if(video)await video.saveAs('test-results/gesture-wash.webm');
 }finally{await b.close();http.close()}
})().catch(e=>{console.error(e);process.exit(1)});
