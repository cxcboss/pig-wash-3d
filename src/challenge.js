// Each towel order has a guest, target regions, mud density, seconds and optional supplies.
// Region indices: face, ears, belly, back, rump. null means a whole-body wash.
const orders=[
 ['初见小满','pig',[0],.44,100],
 ['兔耳沾泥','rabbit',[1,0],.46,115],
 ['芝麻点点','dumpling',[0,3],.48,130],
 ['小爪温泉','bear',[2,0],.50,150],
 ['初试奶泡','lamb',[0,3],.50,150,'foam'],
 ['姜糖水花','ginger',[0,4],.58,160,'jet'],
 ['清泉小桶','capybara',[0,3,4],.62,170,'',65],
 ['羊毛搓搓','lamb',[1,2,3],.65,175,'foam',0,22],
 ['环尾落叶','panda',[0,3,4],.68,180],
 ['背背冲浪','pig',[2,3,4],.71,185,'jet',75],
 ['柚香泡浴','rabbit',null,.74,190,'foam',0,24],
 ['整身焕新','bear',null,.78,195],
 ['草莓耳尖','ginger',[0,1,3],.78,195,'foam',0,24],
 ['松林水花','panda',null,.78,195,'',80],
 ['芝麻慢洗','dumpling',[2,3,4],.78,195,'jet'],
 ['午睡水豚','capybara',null,.78,195,'foam'],
 ['白云毛衣','lamb',[1,2,3],.78,195,'',80],
 ['桂花泡泡','pig',null,.78,195,'foam',0,24],
 ['环尾漂漂','panda',[0,2,4],.78,195,'jet',80],
 ['汤屋团圆','dumpling',null,.78,195,'foam']
];
export const LEVELS=orders.map(([name,guest,parts,density,seconds,task='',water=0,foam=0],i)=>({id:i+1,name,guest,parts,density,seconds,task,water,foam}));
const KEY='bath-orders-v1', by=id=>document.getElementById(id);
const clock=n=>Math.floor(Math.ceil(n)/60)+':'+String(Math.ceil(n)%60).padStart(2,'0');
export function challengeBook({start,free,onFail,onMenu}){
 let records={},index=0,state='free',time=0,water=0,foam=0,goal=false,last=0,using=null,paused=document.hidden;
 try{const stored=JSON.parse(localStorage.getItem(KEY)||'{}');for(const l of LEVELS)if(Number.isFinite(stored?.[l.id])&&stored[l.id]>0)records[l.id]=stored[l.id]}catch{}
 const highest=()=>Math.min(20,LEVELS.find(l=>!records[l.id])?.id||20);
 const map=by('order-map'),book=by('orders'),badge=by('order-badge'),hud=by('order-hud'),loss=by('order-loss');
 function draw(){
  const level=LEVELS[index];hud.hidden=state==='free';
  by('free-goal').hidden=state!=='free';badge.textContent=state==='free'?'闯关挑战 ›':'切换模式 / 选关';
  loss.hidden=state!=='lost';
  by('order-name').textContent='第 '+level.id+' 关 · '+level.name;
  by('order-clock').textContent=clock(Math.max(0,time));
  const task=level.task==='foam'?'搓泡再冲':level.task==='jet'?'高压冲洗':'';
  by('order-goal').dataset.taskDone=String(goal);
  by('order-goal').textContent=(task&&!goal?(level.task==='foam'?'先打泡，再用水冲开':'用高压水柱冲泥'):'洗净'+(level.parts?level.parts.map(i=>['脸','耳朵','肚子','背','尾部'][i]).join('、'):'全身'))+' · 达到 100%';
  for(const [id,left,max] of [['water',water,level.water],['foam',foam,level.foam]]){
   const el=by('supply-'+id);el.hidden=!max;if(max){el.querySelector('meter').value=Math.max(0,left/max);el.querySelector('b').textContent=Math.ceil(Math.max(0,left))}
  }
 }
 function menu(open){
  if(open && state==='loading')return;
  if(open!==!book.hidden){if(open){step(performance.now(),null);onMenu()}last=performance.now();using=null}
  book.hidden=!open;badge.setAttribute('aria-expanded',String(open));if(!open)return;
  map.replaceChildren();for(const l of LEVELS){const b=document.createElement('button');b.type='button';b.dataset.level=l.id;b.disabled=l.id>highest();
   b.textContent=l.id;b.setAttribute('aria-label',l.id+' '+l.name+(records[l.id]?' 最佳 '+records[l.id]+'秒':''));
   if(records[l.id])b.className='stamped';if(l.id===highest())b.classList.add('current');
   b.onclick=()=>state==='playing' && l.id===index+1?menu(false):launch(l.id);map.append(b)}
  const count=Object.keys(records).length;
  by('order-record').textContent='已通关 '+count+' / 20';
  const play=by('play-order');play.textContent=state==='playing'?'继续第 '+(index+1)+' 关':count===20?'重玩第 20 关':(count?'继续':'开始')+'第 '+highest()+' 关';
  play.onclick=state==='playing'?()=>menu(false):()=>launch(highest());
  by('orders-free').textContent=state==='free'?'继续自由洗澡':'返回自由洗澡';
 }
 async function launch(id){
  if(id<1||id>highest()||state==='loading')return;index=id-1;const l=LEVELS[index];state='loading';menu(false);loss.hidden=true;
  time=l.seconds;water=l.water;foam=l.foam;goal=!l.task;using=null;draw();
  await start(l);state='playing';last=performance.now();draw();
 }
 function leave(){if(state==='loading')return;if(state==='free'){menu(false);return}state='free';using=null;menu(false);draw();free()}
 function step(now,tool){
  if(state!=='playing'||paused||!book.hidden)return;
  const delta=Math.max(0,(now-last)/1000);last=now;time-=delta;
  const l=LEVELS[index];if(using==='foam'&&l.foam)foam-=delta;
  if((using==='jet'||using==='shower')&&l.water)water-=delta*(using==='jet'?1.5:1);
  using=tool;
  if(time<=0||(l.water&&water<=0)||(l.foam&&foam<=0)){
   state='lost';using=null;by('loss-name').textContent=time<=0?'时间到了':l.water&&water<=0?'水用完了':'泡泡用完了';onFail();draw();
  }else if(Math.floor((now-delta*1000)/200)!==Math.floor(now/200))draw();
 }
 function complete(){
  if(state!=='playing')return;state='won';using=null;const l=LEVELS[index],used=Math.max(1,Math.ceil(l.seconds-time));
  records[l.id]=Math.min(records[l.id]||Infinity,used);try{localStorage.setItem(KEY,JSON.stringify(records))}catch{}
  draw();by('order-goal').textContent='用时 '+used+' 秒 · 最佳 '+records[l.id]+' 秒';return '用时 '+used+' 秒 · 最佳 '+records[l.id]+' 秒';
 }
 badge.onclick=()=>menu(book.hidden);by('orders-close').onclick=()=>menu(false);by('orders-free').onclick=leave;
 by('order-retry').onclick=()=>launch(index+1);by('loss-free').onclick=leave;
 function pause(){if(paused)return;step(performance.now(),null);paused=true;using=null;}
 function resume(){if(!paused||document.hidden)return;paused=false;last=performance.now();using=null;}
 document.addEventListener('freeze',pause);document.addEventListener('resume',resume);
 window.addEventListener('pagehide',pause);window.addEventListener('pageshow',resume);
 window.addEventListener('blur',pause);window.addEventListener('focus',resume);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 return {step,complete,menu,leave,retry:()=>launch(index+1),next:()=>index<19?launch(index+2):menu(true),
   get level(){return state==='free'?null:LEVELS[index]},get failed(){return (paused&&state==='playing')||!book.hidden||state==='lost'||state==='loading'},get ready(){return goal},
   mark(task){if(state==='playing'&&!goal&&task===LEVELS[index].task){goal=true;draw()}},
   freeze(){if(state==='playing'){using=null;state='settling'}},award(){if(state==='settling')state='playing';return complete()}
 };
}
