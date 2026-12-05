// Send hardware-style input through each engine's input protocol, observe visible UI and trusted events.
const {createServer}=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const pw=require('playwright');
process.env.PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1';
(async()=>{
 const engine=process.argv[2],dir=process.cwd(),out='evidence/v2/'+engine;fs.mkdirSync(out,{recursive:true});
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

 const wait=ms=>page.waitForTimeout(ms),picture=label=>page.screenshot({path:out+'/'+label+'.png'}),ring=()=>page.locator('#cursor').isVisible();
 await page.waitForFunction(()=>document.getElementById('lesson').hidden);
 const touch=(type,pts)=>send(type,pts);
 // Simultaneous arrival keeps orbit and pinch quiet.
 await touch('touchStart',[[1,120,350],[2,256,350]]);await wait(390);
 await touch('touchMove',[[1,126,353],[2,283,350]]);await touch('touchEnd',[]);
 assert.equal(await score(),0);assert(!await page.evaluate(()=>window.audioTargets.includes(.52)));
 // First fix the shower on a point, then steer with a second finger at the opposite edge.
 const target=[3,122,389];await touch('touchStart',[target]);await wait(1150);assert(await ring());await picture('wide-shower');
 const startScore=await score();assert(startScore>0);
 await touch('touchStart',engine==='webkit'?[[4,50,532]]:[target,[4,50,532]]);await wait(180);
 assert(await ring(),JSON.stringify(await page.evaluate(()=>window.eventsSeen)));
 for(let i=1;i<=16;i++){await touch('touchMove',[target,[4,50+14*i,532-i*2]]);await wait(70)}
 await wait(420);const endScore=await score();assert(endScore>startScore,[startScore,endScore]);
 assert(await ring());await picture('wash-while-turning');
 await touch('touchEnd',[]);await wait(260);assert(!await ring());
 const released=await score();await wait(240);assert.equal(await score(),released);
 // Turn-pad first, shower finger second. The on-screen tool has its own pointer capture.
 const box=await page.locator('#rotate').boundingBox(),pad=[5,box.x+box.width/2,box.y+box.height/2];
 await touch('touchStart',[pad]);await wait(90);await touch('touchStart',engine==='webkit'?[[6,220,435]]:[pad,[6,220,435]]);await page.locator('#cursor').waitFor({state:'visible',timeout:7000});assert(await ring());
 for(let i=1;i<=6;i++){await touch('touchMove',[[5,pad[1]-i*15,pad[2]-i*7],[6,220,435]]);await wait(55)}
 assert(await ring());await touch('touchEnd',[]);await wait(250);
 assert.equal(await page.locator('#wash').getAttribute('aria-pressed'),'true');
 await page.locator('#guests').tap();await picture('guest-menu');await page.locator('[data-animal=rabbit]').tap();
 await wait(540);assert.equal(await score(),0);await picture('rabbit');
 await page.touchscreen.tap(212,344);await wait(100);const pat=await page.locator('#mood').innerText();assert(pat.includes('兔'),pat);
 await page.locator('#guests').tap();await page.locator('[data-animal=bear]').tap();await wait(420);assert.equal(await score(),0);await picture('bear');
 await touch('touchStart',[[7,255,393]]);await wait(750);await picture('face-spray');await touch('touchEnd',[]);
 const face=await page.locator('#mood').innerText();
 const prior=await score();await touch('touchStart',[[8,318,597]]);await wait(1600);await picture('pool-impact');await touch('touchEnd',[]);await wait(110);
 assert.equal(await score(),prior);await picture('pool-ripples');
 const trusted=await page.evaluate(()=>window.eventsSeen.filter(a=>a[0]==='pointerdown'&&a[2]===true).length);assert(trusted>=6);assert.deepEqual(errors,[]);
 const result={engine,version:b.version(),simultaneousOrbitProgress:0,stationaryAim:startScore,whileOtherFingerRotated:endScore,released,turnPadFirst:true,rabbitPat:pat,bearReaction:face,poolProgressBefore:prior,poolProgressAfter:await score(),trusted,errors};
 fs.writeFileSync(out+'/hand-play.json',JSON.stringify(result,null,2));console.log(result);
 const video=page.video();await ctx.close();if(video)await video.saveAs('test-results/v2-hands.webm');
 }finally{await b.close();http.close()}
})().catch(e=>{console.error(e);process.exit(1)});
