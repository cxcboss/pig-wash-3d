import * as T from 'three';
export function soundscape(){
 let ctx,master,jet,filter,active=false,enabled=true,last=0;
 function init(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=enabled?.32:0;master.connect(ctx.destination);
 const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),arr=buffer.getChannelData(0);let brown=0;
 for(let i=0;i<arr.length;i++){brown=.84*brown+.16*(Math.random()*2-1);arr[i]=brown*2.8}
 const src=ctx.createBufferSource();src.buffer=buffer;src.loop=true;filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=2300;jet=ctx.createGain();jet.gain.value=0;src.connect(filter);filter.connect(jet);jet.connect(master);src.start()}
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});}
 function note(f,end,dur,delay=0,vol=.16,shape='sine'){if(!ctx||!enabled)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=shape;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.onended=()=>{o.disconnect();g.disconnect()};o.stop(t+dur+.01)}
 function voice(kind,part,tap){
  const jitter=.91+Math.random()*.17;
  const base=(kind==='bear'?168:kind==='rabbit'?630:283)*jitter;
  const face=part==='face',high=face?1.35:1.13;
  note(base,base*high,tap?.105:.15,0,kind==='rabbit'?.095:.16,kind==='bear'?'sine':'triangle');
  if(face||Math.random()>.42)note(base*high,base*(face?.89:1.29),.12,.09,.10);
 }
 return {init,voice,impact(kind){if(!ctx||ctx.currentTime-last<.24)return;last=ctx.currentTime;
  note(kind==='pool'?640:kind==='body'?370:790,kind==='pool'?254:kind==='body'?266:490,.061,0,.043);
 },water(on){if(active===on)return;active=on;if(jet)jet.gain.setTargetAtTime(on?.52:0,ctx.currentTime,on?.045:.015)},pop(){if(!ctx||ctx.currentTime-last<.35)return;last=ctx.currentTime;note(540+Math.random()*170,320,.075,0,.045)},happy(){note(310,486,.19,0,.17,'triangle');note(386,558,.18,.15,.14,'triangle')},win(){[523,659,784,1046].forEach((n,i)=>note(n,n*1.009,.45,i*.115,.18))},toggle(){init();enabled=!enabled;if(master)master.gain.setTargetAtTime(enabled?.32:0,ctx.currentTime,.02);return enabled}};
}
