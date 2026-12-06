const {chromium}=require('playwright');
const {buildSync}=require('esbuild');
const {mkdirSync,writeFileSync,existsSync}=require('node:fs');
(async()=>{
 const js=buildSync({entryPoints:['qa/jet-geometry.js'],bundle:true,write:false}).outputFiles[0].text;
 const browser=await chromium.launch({executablePath:process.env.PIG_CHROMIUM||(existsSync('/tmp/chromium')?'/tmp/chromium':undefined),args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.route("http://bath.test/**", route=>{const name=new URL(route.request().url()).pathname; return name==="/"?route.fulfill({contentType:"text/html",body:"<html></html>"}):route.fulfill({path:"."+name});});
  await page.goto("http://bath.test/");await page.addScriptTag({content:js});
  const report=await page.evaluate(()=>window.checkJetGeometry());
  if(report.penetrations||report.profiles.some(x=>x.body===0||x.pool===0))throw Error(JSON.stringify(report));
  mkdirSync('test-results/2.0',{recursive:true});writeFileSync('test-results/2.0/jet-collisions.json',JSON.stringify(report,null,2));console.log(report);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
