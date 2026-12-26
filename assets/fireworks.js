// ==================== ASSETS: fireworks. From New Year's Eve ====================
// shell(second, x, y, reach, kind, colour, colour 2)   kinds: the names in KINDS, colours: the names in FCOL
// fan(second, x, y, comets, spread, height, colour, {gap})   mine(second, x, y, height, colour)   fall(second, seconds, x0, x1, y, height)
// Call SHELLS.sort((a,b)=>a.t-b.t) when all are added, then fireworks(T) and curtain(T) in every frame. flash = the light they throw, [r,g,b]
// ---------- fireworks: every shell is known from the start, so any second can be drawn ----------
const FCOL={gold:'255,185,80',red:'255,48,48',green:'50,235,115',blue:'60,115,255',violet:'175,75,255',white:'225,232,255',pink:'255,85,165',cyan:'45,210,245',amber:'255,120,25',lemon:'255,225,70'};
const hot=(c,k)=>c.split(',').map(v=>round(lerp(+v,255,k))).join();
const dir3=(flat)=>{const a=rnd()*TAU,z=rnd()*2-1,h=Math.sqrt(1-z*z);return[cos(a)*h,sin(a)*h]};
// a star flies out from the middle, slows down in the air and sinks. o: n stars, r reach, drag, grav, tail seconds, w width, c colour, life, tw blink
const fly=(s,v,o)=>q=>{const d=1-Math.exp(-o.drag*q);return[s.x+v[0]*s.r*d,s.y+v[1]*s.r*d+o.grav*q*q]};
const ball=(s,n,o)=>Array.from({length:n},(_,i)=>{const d=dir3(),k=(o.r||1)*rr(.95,1.04);return{p:fly(s,[d[0]*k,d[1]*k],o),life:o.life*rr(.74,1),...o,life:o.life*rr(.74,1),i}});
const shape=(s,pts,o)=>pts.map(([x,y,c],i)=>({...o,p:fly(s,[x,y],o),life:o.life*rr(.88,1),c:c||o.c,i}));
const ringPts=(n,flat,rot,R)=>Array.from({length:n},(_,i)=>{const a=i/n*TAU,x=cos(a)*R,y=sin(a)*R*flat;return[x*cos(rot)-y*sin(rot),x*sin(rot)+y*cos(rot)]});
const KINDS={
 peony:[3,s=>ball(s,210,{drag:2.6,grav:7,tail:.24,w:2.8,c:s.c,life:3})],
 'two colours':[3.1,s=>[...ball(s,160,{drag:2.6,grav:7,tail:.26,w:2.7,c:s.c,life:3.1}),...ball(s,75,{r:.48,drag:2.6,grav:7,tail:.12,w:2.6,c:s.c2,life:2.7})]],
 chrysanthemum:[3.9,s=>ball(s,150,{drag:2,grav:8,tail:.8,w:2.3,m:11,c:s.c,c2:s.c2,life:3.9})],
 dahlia:[2.9,s=>ball(s,42,{drag:2.4,grav:8,tail:.34,w:6,m:6,c:s.c,life:2.9})],
 willow:[6,s=>ball(s,85,{r:.95,drag:1.45,grav:13,tail:1.7,w:1.9,m:16,c:FCOL.gold,life:6,tw:.7})],
 palm:[4,s=>Array.from({length:13},(_,i)=>{const a=i/13*TAU+rr(-.12,.12),o={drag:1.9,grav:12,tail:1,w:5,m:14,c:s.c,c2:FCOL.amber};return{...o,p:fly(s,[cos(a)*rr(.9,1.05),sin(a)*rr(.85,1)-.12],o),life:rr(3.3,4),i}})],
 spider:[2.3,s=>ball(s,84,{r:1.15,drag:4.6,grav:4,tail:1.2,w:1.6,m:8,c:s.c,life:2.3})],
 ring:[3,s=>shape(s,ringPts(52,.4,(s.id%5-2)*.22,1),{drag:2.6,grav:7,tail:.16,w:3,c:s.c,life:3})],
 planet:[3.2,s=>[...ball(s,95,{r:.52,drag:2.6,grav:7,tail:.12,w:2.6,c:s.c,life:3.1}),...shape(s,ringPts(64,.26,(s.id%2?-.35:.35),1.15),{drag:2.6,grav:7,tail:.12,w:2.7,c:s.c2,life:3.2})]],
 crossette:[3.1,s=>{const L=[];for(let i=0;i<17;i++){const a=i?i/16*TAU+(i%2)*.1:0,R=i?(i%2?.62:.98)*rr(.95,1.05):0,o={drag:2.2,grav:7,tail:.4,w:3,m:6,c:s.c},P=fly(s,[cos(a)*R,sin(a)*R],o);L.push({...o,p:P,life:1.05,i,hard:1});const q0=P(1.05);for(let j=0;j<4;j++){const b=j*PI/2+PI/4;L.push({t0:1.05,p:q=>{const d=(1-Math.exp(-3*q))*s.r*.3;return[q0[0]+cos(b)*d,q0[1]+sin(b)*d+9*q*q+12*q]},life:rr(1.6,2),tail:.45,w:2.5,m:7,c:s.c2,i})}}return L}],
 crackle:[3.8,s=>ball(s,120,{drag:2.4,grav:9,tail:.25,w:1.5,c:FCOL.gold,life:3.8,pop:1})],
 strobe:[4.4,s=>ball(s,110,{drag:2.6,grav:4,tail:0,w:2.7,c:s.c,life:4.4,blink:1})],
 bees:[3.2,s=>ball(s,42,{r:.8,drag:2.1,grav:5,tail:.5,w:2.4,m:12,c:s.c,life:3.2}).map((p,i)=>{const f=p.p,a=rr(0,9),w=rr(7,12);return{...p,p:q=>{const b=f(q),k=ss(.3,1.2,q)*s.r*.16;return[b[0]+cos(q*w+a)*k,b[1]+sin(q*w*(i%2?1.1:-1.1)+a*2.3)*k]}}})],
 'small ones':[4,s=>{const L=ball(s,26,{drag:2.6,grav:7,tail:.3,w:2.2,c:FCOL.gold,life:1});const cs=Object.values(FCOL);for(let i=0;i<13;i++){const a=i*2.399,R=.25+.75*Math.sqrt(i/13),x=s.x+cos(a)*R*s.r,y=s.y+sin(a)*R*s.r*.9+8,c=cs[(i*3+s.id)%cs.length],u={x,y,r:s.r*.3};for(const p of ball(u,30,{drag:3,grav:7,tail:.18,w:2,c,life:1.9}))L.push({...p,t0:.8+i*.1})}return L}],
 heart:[3.6,s=>shape(s,Array.from({length:58},(_,i)=>{const a=i/58*TAU;return[pow(sin(a),3)*.95,-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/17]}),{drag:2.6,grav:5,tail:.12,w:3.2,c:s.c,life:3.6})],
 snowflake:[3.8,s=>{const P=[];for(let k=0;k<6;k++){const a=k*PI/3-PI/2,X=(u,v)=>[cos(a)*u-sin(a)*v,sin(a)*u+cos(a)*v];for(let i=1;i<=11;i++)P.push(X(i/11,0));for(const u of[.45,.7])for(let i=1;i<=4;i++)for(const q of[-1,1])P.push(X(u+i*.052,q*i*.058*(u>.6?.8:1)))}return shape(s,P,{drag:2.6,grav:5,tail:.05,w:2.8,c:s.c,life:3.8})}],
 star:[3.4,s=>shape(s,Array.from({length:60},(_,i)=>{const k=i/6,j=floor(k),u=k-j,P=j=>{const a=j/10*TAU-PI/2,r=j%2?.42:1;return[cos(a)*r,sin(a)*r]},a=P(j),b=P(j+1);return[lerp(a[0],b[0],u),lerp(a[1],b[1],u)]}),{drag:2.6,grav:5,tail:.1,w:3,c:s.c,life:3.4})],
 crown:[5.4,s=>ball(s,190,{r:1.1,drag:1.7,grav:12,tail:1.15,w:1.7,m:12,c:FCOL.gold,c2:FCOL.white,life:5.4,tw:.55,pop:.5})]};
Object.assign(KINDS,{'small peony':[2.1,s=>ball(s,44,{drag:3,grav:7,tail:.22,w:1.7,c:s.c,life:2.1})],'small ring':[2,s=>shape(s,ringPts(22,.45,(s.id%5-2)*.25,1),{drag:3,grav:7,tail:.16,w:1.9,c:s.c,life:2})],'small gold':[2.6,s=>ball(s,40,{drag:2.4,grav:10,tail:.5,w:1.3,m:6,c:FCOL.gold,life:2.6,pop:1})],'small palm':[2.4,s=>Array.from({length:9},(_,i)=>{const a=i/9*TAU+rr(-.15,.15),o={drag:2.2,grav:11,tail:.6,w:2.4,m:8,c:s.c};return{...o,p:fly(s,[cos(a),sin(a)*.95-.1],o),life:rr(1.9,2.4),i}})]});
const SHELLS=[],GROUND=[],GROUND_Y=700;                                 // GROUND_Y: where rockets are lit
const shell=(t,x,y,r,kind,c,c2)=>SHELLS.push({t,x,y,r,kind,c:FCOL[c||'gold'],c2:FCOL[c2||c||'gold'],id:SHELLS.length+1,rise:1.5});
const fan=(t,x,y,n,spread,h,c,o)=>GROUND.push({t,x,y,n,spread,h,c:FCOL[c],id:GROUND.length+1,kind:'fan',gap:0,...o});          // comets in a fan, together or one after the other
const mine=(t,x,y,h,c)=>GROUND.push({t,x,y,h,c:FCOL[c],id:GROUND.length+1,kind:'mine'});                                        // a burst straight up from a roof
const fall=(t,d,x0,x1,y,h)=>GROUND.push({t,d,x0,x1,y,h,id:GROUND.length+1,kind:'fall'});                                          // a curtain of sparks
const flash=[0,0,0];                                                       // light from the fireworks on the city, updated each frame
let FW=null,FWs=0;
const seg=(a,b,c,w,o)=>{if(o<=.01)return;g.strokeStyle=`rgba(${c},${min(1,o)})`;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
const dot=(x,y,r,c,o)=>{g.fillStyle=`rgba(${c},${min(1,o)})`;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function sparks(P,t,T){for(const p of P){const q=t-(p.t0||0);if(q<0||q>p.life)continue;const k=q/p.life;let o=(p.hard?1:pow(1-k,.75))*(p.t0?1:ss(-.05,.3,t));if(p.tw&&k>p.tw)o*=noise(p.i+floor(T*18))>.45?1:.25;
  if(p.blink){const b=(q*2.6+noise(p.i)*7)%1;o=k<.12?1:b<.28?1:.06}
  const a=p.p(q),m=p.m||4,w=p.w*(1-.4*k)*(p.t0?1:ss(-.12,.45,q)),q0=max(0,q-p.tail*(1-.25*k)),h=max(0,.8-q*1.3),cc=j=>p.c2&&k<.5?hot(p.c,h*(1-j/m)):hot(p.c2&&k>.5?p.c2:p.c,h*(1-j/m));
  if(p.tail){let b=a;for(let j=1;j<=m;j++){const n=p.p(lerp(q,q0,j/m));seg(b,n,cc(j),w*(1-.75*j/m),o*pow(1-(j-1)/m,1.25));b=n}}
  dot(a[0],a[1],w*(p.blink?1:.85),hot(p.c2&&k>.5?p.c2:p.c,max(p.blink?.6:.16,.75-q*1.3)),o);if(p.blink&&o>.5)glow(a[0],a[1],w*5,p.c,.5);
  if(p.pop&&k>.35*p.pop+.1){const n=floor(T*16);for(let j=0;j<3;j++){const z=noise(p.i*7.7+j+n*1.3);if(z>.7){const x=a[0]+(noise(p.i+j*3+n)-.5)*24,y=a[1]+(noise(p.i*3+j+n)-.5)*24;dot(x,y,1.5,'255,246,220',(1-k)*1.4);if(z>.9)glow(x,y,9,'255,230,170',.7)}}}}}
function rocket(s,t){if(s.own)return;const u=1+t/s.rise,x0=s.x+(noise(s.id)-.5)*90,py=v=>lerp(GROUND_Y,s.y,1-pow(1-v,2)),px=v=>lerp(x0,s.x,v);for(let i=0;i<18;i++){const a=max(0,u-i*.013),b=max(0,u-(i+1)*.013);seg([px(a)+(noise(i+s.id)-.5)*i*.4,py(a)],[px(b)+(noise(i+1+s.id)-.5)*i*.4,py(b)],'255,205,130',2.8-i*.13,(1-i/18)*(1-.4*u))}}
const light1=(c,k)=>{const q=c.split(',');for(let i=0;i<3;i++)flash[i]+=q[i]/255*k};
function ground(s,T){const t=T-s.t;if(t<0)return;
 if(s.kind==='fan'){if(t>3.2+s.gap*s.n)return;if(!s.P)s.P=Array.from({length:s.n},(_,i)=>{const a=(s.n>1?i/(s.n-1)-.5:0)*s.spread,v=s.h*1.75;return{t0:i*s.gap,p:q=>[s.x+sin(a)*v*q*.95/(1+.22*q),s.y-cos(a)*v*q+s.h*.76*q*q],life:1.75,tail:.55,w:4,m:12,c:s.c,i,pop:.6}});sparks(s.P,t,T);if(t<1.6)light1(s.c,.25*(1-t/1.6))}
 if(s.kind==='mine'){if(t>2.2)return;if(!s.P)s.P=seeded(s.id*53,()=>Array.from({length:46},(_,i)=>{const a=rr(-.33,.33),v=s.h*rr(1.1,2.2);return{p:q=>[s.x+sin(a)*v*q,s.y-cos(a)*v*q+s.h*.95*q*q],life:rr(1.1,2),tail:.22,w:2.6,c:i%4?s.c:FCOL.white,i}}));sparks(s.P,t,T);glow(s.x,s.y,110,s.c,.8*max(0,1-t*2))}}
function curtain(T){for(const s of GROUND){if(s.kind!=='fall')continue;const t=T-s.t;if(t<0||t>s.d+2)continue;const on=ss(0,1.2,t)*(1-ss(s.d,s.d+2,t));g.save();g.globalCompositeOperation='lighter';g.lineCap='round';light1(FCOL.gold,.5*on);seeded(s.id*17,()=>{for(let i=0;i<640;i++){const x=rr(s.x0,s.x1),v=rr(1.1,1.9),u=(T/v+rnd())%1,h=s.h*rr(.6,1),y=s.y+h*(u*.45+u*u*.55),l=5+20*u;const dx=(noise(i)-.5)*20*u;seg([x+dx,y],[x+dx*.85,max(s.y,y-l)],u<.3?'255,240,205':'255,190,95',1.5,(1-u)*on*.95)}});for(let x=s.x0+15;x<s.x1;x+=30)glow(x,s.y+18,52,'255,200,110',.3*on);g.restore()}}
function fireworks(T){flash[0]=flash[1]=flash[2]=0;const live=SHELLS.filter(s=>T>s.t-s.rise&&T<s.t+9),gr=GROUND.filter(s=>s.kind!=='fall'&&T>s.t&&T<s.t+5);if(!live.length&&!gr.length)return;
 // smoke, lit from inside at first
 for(const s of live){const t=T-s.t;if(t<.15)continue;const a=ss(.15,1.2,t)*(1-ss(4,9,t))*.085,lt=pow(max(0,1-t/2.8),1.5);seeded(s.id*31,()=>{for(let i=0;i<10;i++){const q=i/10*TAU+rr(-.3,.3),d=s.r*rr(.3,.6),x=s.x+cos(q)*d+t*9,y=s.y+sin(q)*d*.85+t*4,r=s.r*rr(.35,.6)*(1+t*.09),G=g.createRadialGradient(x,y,0,x,y,r),c=s.c.split(',').map((v,j)=>round(lerp([80,86,130][j],v,.2+.6*lt)));G.addColorStop(0,`rgba(${c},${a*(1+lt)})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2)}})}
 if(!FW)FW=document.createElement('canvas');if(FWs!==SC){FW.width=1920*SC;FW.height=780*SC;FWs=SC}
 const og=g;g=FW.getContext('2d');g.setTransform(SC,0,0,SC,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,1920,780);g.globalCompositeOperation='lighter';g.lineCap='round';
 for(const s of live){const t=T-s.t,L=KINDS[s.kind][0];if(t<0){rocket(s,t);continue}if(t>L){s.P=null;continue}if(!s.P)s.P=seeded(s.id*97+3,()=>KINDS[s.kind][1](s));
  light1(s.c,(s.r/200)*(pow(1-t/L,1.6)*.5+pow(max(0,1-t/1.3),2)*.35)*ss(0,.4,t));if(t<.7)glow(s.x,s.y,s.r*1.1,hot(s.c,.45),.34*(1-t/.7)*ss(0,.12,t));glow(s.x,s.y,s.r*1.7,s.c,.16*pow(1-t/L,1.2));sparks(s.P,t,T)}
 for(const s of gr)ground(s,T);
 g=og;g.save();g.globalCompositeOperation='lighter';for(const [b,a] of[[22,.9],[5,.95]]){g.filter=`blur(${b*SC}px)`;g.globalAlpha=a;g.drawImage(FW,0,0,1920,780)}g.filter='none';g.globalAlpha=1;g.drawImage(FW,0,0,1920,780);g.restore()}
