// ==================== ENGINE: the same in every scene ====================
// Load it after the scene's settings, which must define:
//  DAY    seconds before everything repeats        LOOP  length of the film in seconds
//  CLK    [[second, clock hour, speed],...]: first and last point need a speed (hours per second)
//  WINTER true or false       HORIZON  y where the sky ends       size(y)  how big a person is at y
// The scene itself comes after the asset files and defines ST (palettes), KEYS ([second, palette]) and paint(T, add, sorted), then calls start().
// The world is 1920 x 1080. draw(T) depends only on T, and it goes from black to black over LOOP seconds,
// a still from any second and video rendering in parallel parts. So: no Math.random, no Date, no counters between frames.
const Q=new URLSearchParams(location.search),LIVE=!Q.has('scale'),fit=()=>LIVE?Math.min(2,Math.max(.5,Math.min(innerWidth/1920,innerHeight/1080)*(devicePixelRatio||1))):+Q.get('scale');let SC=fit();   // without ?scale= the page plays by itself
const cv=document.getElementById('c');cv.width=1920*SC;cv.height=1080*SC;const main=cv.getContext('2d',{alpha:false});let g=main;

// ---------- numbers ----------
const TAU=Math.PI*2,{sin,cos,abs,min,max,PI,hypot,floor,ceil,pow,round}=Math;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};              // soft step from 0 at a to 1 at b
const env=(t,a,b,f)=>ss(a,a+f,t)*(1-ss(b-f,b,t));                          // up at a, down at b, f seconds each way
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+rnd()*(b-a),pk=a=>a[floor(rnd()*a.length)];
const seeded=(n,f)=>{const keep=seed;seed=n;const r=f();seed=keep;return r};  // same "random" numbers every time; use it around everything that calls rnd, rr or pk

const noise=n=>{const v=sin(n*127.1+311.7)*43758.5453;return v-floor(v)};                                                   // the same "random" number for the same n

// ---------- time. Everything that repeats must fit a whole number of times in the loop ----------
const CLS=CLK.map((c,i)=>{if(c[2])return c[2];const s=j=>(CLK[j+1][1]-CLK[j][1])/(CLK[j+1][0]-CLK[j][0]),a=s(i-1),b=s(i);return 2*a*b/(a+b)});
const clockAt=T=>{let i=0;while(i<CLK.length-2&&CLK[i+1][0]<=T)i++;const [a,p]=CLK[i],[b,q]=CLK[i+1],d=b-a,u=(T-a)/d,v=u*u,w=v*u;return(2*w-3*v+1)*p+(w-2*v+u)*d*CLS[i]+(3*v-2*w)*q+(w-v)*d*CLS[i+1]};   // second to clock hour, may pass 24
const hr=h=>{const H=CLK[0][1],v=((h-H)%24+24)%24+H;let a=0,b=DAY;for(let i=0;i<48;i++){const m=(a+b)/2;clockAt(m)<v?a=m:b=m}return a};   // clock hour to second
const hour=T=>clockAt(((T%DAY)+DAY)%DAY)%24;                                               // second to clock hour
const since=(T,h)=>((T-hr(h))%DAY+DAY)%DAY;                             // seconds since the clock was h, also across the loop point
const span=(T,h0,h1,f)=>env(since(T,h0),0,((hr(h1)-hr(h0))%DAY+DAY)%DAY,f);   // 1 between two clock hours, fading f seconds
const wob=(T,w,p)=>sin(T*max(1,round(w*DAY/TAU))*TAU/DAY+(p||0));        // sine with speed w, adjusted to close the loop
const turns=(T,s)=>(((T%DAY)+DAY)%DAY)/DAY*max(1,round(DAY/s));                            // rounds made so far when one takes about s seconds

// ---------- light. Every '#rrggbb' colour is multiplied by the light of the moment; 'rgb(...)' colours are final ----------
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),out=a=>'rgb('+a.map(round).join()+')',fin=c=>out(hex(c));
let TN=[1,1,1],EM=0,tc=new Map();const setT=t=>{TN=t;tc.clear()};
const em=f=>{EM++;f();EM--};                                               // things that shine by themselves: colours as written
const tint=c=>hex(c).map((q,i)=>min(255,EM?q:q*TN[i]));
const col=c=>{if(EM||typeof c!=='string'||c[0]!=='#')return c;let v=tc.get(c);if(!v)tc.set(c,v=out(tint(c)));return v};
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return out(a.map((v,i)=>lerp(v,b[i],cl(t,0,1))))};
const day2lamp=(a,b,k)=>{const p=tint(a),q=hex(b);return out(p.map((v,i)=>lerp(v,q[i],k)))};   // a is lit by the sky, b by a lamp
let keys=null;const light=T=>{if(!keys)keys=[...KEYS.map(([s,n])=>[s,n]),[DAY,KEYS[0][1]]];let i=0;while(i<keys.length-2&&keys[i+1][0]<=T)i++;const a=keys[i],b=keys[i+1];return[a[1],b[1],a[1]===b[1]?0:cl((T-a[0])/(b[0]-a[0]),0,1)]};
let La,Lb,Lk=0,LT=0,Z;                                                     // palettes now and next, how far between them, strength of lamps, palette while a still layer is drawn
const pal=f=>{const a=f(ST[La]),b=f(ST[Lb]);return mix(a,b,Lk)};           // palette colour of the moment: pal(p=>p.sky[0])

// ---------- shapes ----------
const poly=(p,f)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=col(f);g.fill()};
const line=(p,c,w)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=col(c);g.lineWidth=w;g.stroke()};
const rect=(x,y,w,h,f)=>{g.fillStyle=col(f);g.fillRect(x,y,w,h)};
const ell=(x,y,a,b,f,r)=>{g.beginPath();g.ellipse(x,y,max(0,a),max(0,b),r||0,0,TAU);g.fillStyle=col(f);g.fill()};
const lg=(x0,y0,x1,y1,s)=>{const G=g.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<s.length;i+=2)G.addColorStop(s[i],col(s[i+1]));return G};
const glow=(x,y,r,c,a)=>{if(a<=.004)return;const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.3,`rgba(${c},${a*.35})`);G.addColorStop(1,`rgba(${c},0)`);const o=g.globalCompositeOperation;g.globalCompositeOperation='lighter';g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation=o};
const pool=(x,y,r,c,a)=>{g.save();g.translate(x,y);g.scale(1,.24);glow(0,0,r,c,a);g.restore()};   // light on the ground
const at=(x,y,s,d,f)=>{g.save();g.translate(x,y);g.scale(s*(d||1),s);f();g.restore()};             // draw f at x,y in size s; d=-1 mirrors it
const fade=(a,f)=>{if(a<=.003)return;const o=g.globalAlpha;g.globalAlpha=o*a;f();g.globalAlpha=o};
const cat=(p,t)=>{const n=p.length-1,k=cl(t,0,.99999)*n,i=floor(k),u=k-i,a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(n,i+2)];return b.map((_,o)=>.5*(2*b[o]+(c[o]-a[o])*u+(2*a[o]-5*b[o]+4*c[o]-d[o])*u*u+(3*b[o]-a[o]-3*c[o]+d[o])*u*u*u))};   // soft curve through points
const soft=(p,n)=>{const o=[];for(let i=0;i<=n;i++)o.push(...cat(p,i/n));return o};
const plen=P=>{let d=0;for(let i=1;i<P.length;i++)d+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return d};
const pat=(P,d)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b[0]-a[0],b[1]-a[1]);if(d<=l||i===P.length-1){const k=l?cl(d/l,0,1):0;return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),b[0]-a[0]]}d-=l}return[P[0][0],P[0][1],0]};   // point d along a path

// ---------- still layers: drawn once per palette and then cross-faded, so detail in them costs nothing ----------
const LAY={},cache=new Map(),seen={},still=(n,x,y,w,h,f)=>{LAY[n]=[x,y,w,h,f]};
let OX=0,OY=0,REC=0;const wins=[],chims=[];                                // windows and chimneys are noted with their place in the world the first time a layer is drawn
const world=(x,y)=>{const m=g.getTransform();return[(m.a*x+m.e)/SC+OX,(m.d*y+m.f)/SC+OY,abs(m.a)/SC]};
function layer(n,st){const k=n+'|'+st;let c=cache.get(k);if(c)return c;const [x,y,w,h,f]=LAY[n];c=document.createElement('canvas');c.width=ceil(w*SC);c.height=ceil(h*SC);
 const og=g,ot=TN,oz=Z;g=c.getContext('2d');OX=x;OY=y;REC=!seen[n];seen[n]=1;g.setTransform(SC,0,0,SC,-x*SC,-y*SC);Z=ST[st];setT(Z.t);f();g=og;Z=oz;setT(ot);REC=0;cache.set(k,c);return c}
function put(n){const [x,y]=LAY[n],o=g.globalAlpha,one=(st,a)=>{const c=layer(n,st);g.globalAlpha=o*a;g.drawImage(c,x,y,c.width/SC,c.height/SC)};one(La,1);if(Lk>0)one(Lb,Lk);g.globalAlpha=o}

function ahead(T){let i=0;while(i<keys.length-2&&keys[i+1][0]<=T)i++;const keep=[La,Lb,keys[(i+2)%keys.length][1],KEYS[0][1]];for(const [k,c] of cache)if(!keep.includes(k.split('|')[1])){c.width=0;cache.delete(k)}
 for(const st of keep.slice(1,3))for(const n in LAY)if(!cache.has(n+'|'+st)){layer(n,st);return}}   // memory stays small, and no palette arrives as a surprise

// ---------- people: a list of segments per person ----------
const SEG=[],LATE=[];
// who(w, second, x, y) starts somebody's evening; every step begins where the last one ended, so nobody can jump.
//  .go([[x,y],...],o) walks. o.v speed, o.in fades in (out of a door), o.out fades out, o.front walks in front of the quay
//  .until(second,o) stays there. o.f=(t,T)=>pose     .at(second) is away until then     .meet(P,second,o) waits and then walks so as to be there in time
function who(w,t,x,y){const d={t,x,y,w,
  len(P,o){P=[[d.x,d.y],...P];return plen(P)/((o&&o.v||34)*size(P.reduce((s,p)=>s+p[1],0)/P.length))},
  go(P,o){o=o||{};P=[[d.x,d.y],...P];const L=plen(P),v=(o.v||34)*size(P.reduce((s,p)=>s+p[1],0)/P.length);if(L>.01)SEG.push({...o,k:'walk',w,t0:d.t,t1:d.t+L/v,P,v,speed:o.v||34});d.t+=L/v;[d.x,d.y]=P[P.length-1];return d},
  until(t,o){if(t<d.t-.05)LATE.push((w.name||w.kind)+' should be done at '+t.toFixed(0)+' but arrives '+(d.t-t).toFixed(1)+' s late');if(t>d.t)SEG.push({k:'stand',w,t0:d.t,t1:t,x:d.x,y:d.y,...o});d.t=max(d.t,t);return d},
  stay(s,o){return d.until(d.t+s,o)},
  meet(P,t,o,p){return d.until(t-d.len(P,o),p).go(P,o)},
  at(t){d.t=max(d.t,t);return d}};return d}
const where=(s,t)=>s.k==='walk'?pat(s.P,t*s.v):[s.x,s.y,s.dir||1];          // t = seconds into the segment

// ---------- playing ----------
function draw(T){T=((T%LOOP)+LOOP)%LOOP;[La,Lb,Lk]=light(T);LT=lerp(ST[La].lit,ST[Lb].lit,Lk);const A=ST[La].t,B=ST[Lb].t;setT(A.map((v,i)=>lerp(v,B[i],Lk)));
 g=main;g.setTransform(SC,0,0,SC,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.lineCap='butt';rect(0,0,1920,1080,'rgb(0,0,0)');
 const L=[];paint(T,(y,f)=>L.push([y,f]),()=>{L.sort((a,b)=>a[0]-b[0]);for(const o of L)o[1]();L.length=0});
 const dark=max(1-ss(0,1.6,T),ss(LOOP-5,LOOP-.4,T));if(dark>0){g.globalAlpha=dark;rect(0,0,1920,1080,'rgb(0,0,0)');g.globalAlpha=1}}
// ?t=85 starts at a given second and shows the time, ?speed=4 plays faster. Arrow keys jump, space pauses, T shows the time, click, Enter or F is full screen
function start(){for(const n in LAY)layer(n,KEYS[0][1]);let t=+(Q.get('t')||0);
 window.X={draw,LOOP,DAY,SEG,LATE,where,blocked:typeof blocked==='undefined'?null:blocked,size,hr,hour,cv};draw(t);if(!LIVE)return;
 let last=0,run=1,shown='';const sp=+(Q.get('speed')||1),clock=document.getElementById('clock'),JUMP=LOOP/86;clock.hidden=!Q.has('t');
 const two=v=>String(floor(v)).padStart(2,'0');
 const step=n=>{const d=min(.1,(n-(last||n))/1000);last=n;if(run)t+=d*sp;draw(t);ahead(((t%LOOP)+LOOP)%LOOP);const u=((t%LOOP)+LOOP)%LOOP,h=hour(u),m=two(h)+':'+two(h%1*60)+'  t='+floor(u)+(run?'':' paused');if(m!==shown)clock.textContent=shown=m;requestAnimationFrame(step)};requestAnimationFrame(step);
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowright')t+=JUMP;else if(k==='arrowleft')t+=LOOP-JUMP;else if(k===' ')run=!run;else if(k==='t')clock.hidden=!clock.hidden;else if(k==='enter'||k==='f'){if(!e.repeat){full();wake()}}else return;e.preventDefault()});
 let rs;const resize=()=>{const n=fit();if(abs(n-SC)<.001)return;SC=n;for(const c of cache.values())c.width=0;cache.clear();cv.width=1920*SC;cv.height=1080*SC;draw(t)};addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(resize,200)});   // no reload: that would leave full screen
 const full=()=>{const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const p=(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>{})}}catch(x){}};
 const wake=()=>{try{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(()=>{},()=>{})}catch(x){}};wake();document.addEventListener('visibilitychange',wake);
 document.getElementById('hint').hidden=false;let idle;const poke=()=>{document.body.classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>document.body.classList.add('idle'),5000)};poke();
 addEventListener('mousemove',poke);addEventListener('click',()=>{full();wake()})}
