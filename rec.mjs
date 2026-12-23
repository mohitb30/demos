// node rec.mjs <demo> [preview] records the real page in Chrome, one frame at a time
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';import fs from 'node:fs';import {demos} from './storyboards.mjs';
const [name,mode]=process.argv.slice(2),o=demos[name],FPS=30,prev=mode=='preview';
const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:prev?1:1.5,acceptDownloads:true}),p=await ctx.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));p.on('download',async d=>{const f='out/'+d.suggestedFilename();await d.saveAs(f);console.log('downloaded',f)});
await p.goto('http://127.0.0.1:8801/stage.html');
const S=o.phone?o.s:1;await p.evaluate(o=>init(o),{...o,run:undefined,s:S});await p.evaluate(()=>document.fonts.ready);
const s={z:S,tx:0,ty:0,cx:o.cur?.[0]??900,cy:o.cur?.[1]??430,co:1};let n=0,cues=[],marks={};
fs.mkdirSync('out/p',{recursive:true});let ff;
if(!prev){ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS+'','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','21','-profile:v','high','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',`out/${name}.tmp.mp4`],{stdio:['pipe','inherit','inherit']})}
async function frame(){await p.evaluate(([d,s])=>step(d,s),[1000/FPS,s]);if(!prev){const j=await p.screenshot({type:'jpeg',quality:92,animations:'allow',caret:'initial'});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}n++}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const T={
 async hold(sec){for(let i=0,k=Math.round(sec*FPS);i<k;i++)await frame()},
 async say(t){if(cues.length&&cues.at(-1).end==null)cues.at(-1).end=n/FPS;cues.push({start:n/FPS,end:null,t});await p.evaluate(t=>say(t),t);if(!n){await p.evaluate(s=>step(0,s),s);await p.evaluate(s=>step(600,s),s)}},
 async rect(q){return p.evaluate(q=>rect(q),q)},
 async tween(sec,f){const k=Math.max(1,Math.round(sec*FPS));for(let i=1;i<=k;i++){await f(ease(i/k));await frame()}},
 // camera: zoom z on the centre of a selector (z=1 shows the whole page)
 async cam(z,q,sec=.9,ax=.5,ay=.5){const zz=z*S,vw=o.vw*S,vh=o.vh*S;let tx=0,ty=0;if(q){const r=await T.rect(q);const px=r.x+r.w*ax,py=r.y+r.h*ay;tx=Math.min(0,Math.max(vw-o.vw*zz,vw/2-px*zz));ty=Math.min(0,Math.max(vh-o.vh*zz,vh/2-py*zz))}
  const a={...s};await T.tween(sec,e=>{s.z=a.z+(zz-a.z)*e;s.tx=a.tx+(tx-a.tx)*e;s.ty=a.ty+(ty-a.ty)*e})},
 async pt(q,fx=.5,fy=.5){const r=await T.rect(q);return[r.vx+s.tx+(r.x+r.w*fx)*s.z,r.vy+s.ty+(r.y+r.h*fy)*s.z]},
 async to(x,y,sec=.7){const a=[s.cx,s.cy];await T.tween(sec,async e=>{s.cx=a[0]+(x-a[0])*e;s.cy=a[1]+(y-a[1])*e;await p.mouse.move(s.cx,s.cy)})},
 async move(q,sec,fx,fy){const[x,y]=await T.pt(q,fx,fy);await T.to(x,y,sec)},
 async click(q,sec=.7,fx,fy){await T.move(q,sec,fx,fy);const hit=await p.evaluate(([q,x,y])=>{const v=document.getElementById('view').getBoundingClientRect();if(x<v.x||x>v.right||y<v.y||y>v.bottom)return false;const m=new DOMMatrix(getComputedStyle(app).transform),e=app.contentDocument.elementFromPoint((x-v.x-m.e)/m.a,(y-v.y-m.f)/m.a),t=app.contentDocument.querySelector(q);return !!e&&(t.contains(e)||e.contains(t))},[q,s.cx,s.cy]);if(!hit)throw Error('click would miss '+q);await T.hold(.12);await p.evaluate(([x,y])=>ripple(x,y),[s.cx,s.cy]);await p.mouse.down();await frame();await frame();await p.mouse.up();await frame()},
 async ring(q,sec){const r=await T.rect(q);await p.evaluate(b=>{const e=document.getElementById('ring');Object.assign(e.style,{left:b[0]+'px',top:b[1]+'px',width:b[2]+'px',height:b[3]+'px'});e.className='on'},[r.vx+s.tx+r.x*s.z-3,r.vy+s.ty+r.y*s.z-3,r.w*s.z+6,r.h*s.z+6]);await T.hold(sec);await p.evaluate(()=>{document.getElementById('ring').className=''})},
 async drag(q,from,to,min,max,thumb,sec){const fx=async v=>{const r=await T.rect(q);return r.vx+s.tx+(r.x+thumb/2+(r.w-thumb)*(v-min)/(max-min))*s.z};const y=(await T.pt(q))[1];await T.to(await fx(from),y,.7);await T.hold(.15);await p.mouse.down();await T.to(await fx(to),y,sec);await p.mouse.up();await T.hold(.1)},
 async scroll(dy,sec,sel){const g=()=>p.evaluate(q=>{const e=q?app.contentDocument.querySelector(q):app.contentWindow;return q?e.scrollTop:e.scrollY},sel);const a=await g();await T.tween(sec,e=>p.evaluate(([y,q])=>{q?app.contentDocument.querySelector(q).scrollTop=y:app.contentWindow.scrollTo(0,y)},[a+dy*e,sel]))},
 async snap(l){marks[l]=n/FPS;if(prev)await p.screenshot({path:`out/p/${name}-${String(n).padStart(4,'0')}-${l}.jpg`,type:'jpeg',quality:80})},
 async end(sec=5){cues.at(-1).end=n/FPS;cues.push({start:n/FPS,end:n/FPS+sec,t:o.ask+' Just reply to my email.'});await p.evaluate(()=>{document.getElementById('end').className='on'});s.co=0;await T.hold(sec)}
};
if(o.cur)await p.mouse.move(...o.cur);
await o.run(T);await T.snap('end');
if(!prev){ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code)process.exit(1);fs.renameSync(`out/${name}.tmp.mp4`,`out/${name}.mp4`)}
fs.writeFileSync(`out/${name}.json`,JSON.stringify({duration:n/FPS,cues,marks},null,1));console.log(name,'seconds',n/FPS);await b.close();
