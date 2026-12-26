// ==================== ASSETS: trees, houses, lamps, fire, water. From New Year's Eve ====================
// Follows WINTER: snow on the roofs and bare trees, or tiles and leaves
// ---------- trees (x, foot, height) ----------
const LEAF=WINTER?['#1d4f4b','#e6f0fa']:['#1f5a48','#3f8a5c'];
function fir(x,b,h){const w=h*.42;rect(x-h*.03,b-h*.1,h*.06,h*.1,'#2a1c26');for(let i=0;i<5;i++){const u=i/5,y=b-h*.08-h*.86*u*.82,q=w*(1-u*.84)*.55,k=h*.34*(1-u*.35);
 poly([x-q,y,x-q*.55,y-k*.12,x-q*.2,y+k*.05,x+q*.25,y-k*.08,x+q*.62,y+k*.04,x+q,y,x,y-k],LEAF[0]);poly([x-q,y,x-q*.55,y-k*.12,x-q*.38,y-k*.2,x-q*.12,y-k*.5,x-q*.06,y-k*.82,x,y-k],LEAF[1])}}
function leafTree(x,b,h,c){poly([x-h*.035,b,x-h*.02,b-h*.5,x+h*.02,b-h*.5,x+h*.035,b],'#5a3f36');line([x,b-h*.32,x+h*.13,b-h*.5],'#5a3f36',h*.022);line([x,b-h*.38,x-h*.12,b-h*.52],'#5a3f36',h*.02);
 if(WINTER){for(let i=0;i<9;i++){const a=-PI*(.12+.76*i/8);line([x,b-h*.48,x+cos(a)*h*.3,b-h*.48+sin(a)*h*.45],'#5a3f36',h*.012)}return}
 const B=[[0,-.72,.24],[-.17,-.58,.17],[.17,-.6,.18],[-.08,-.52,.17],[.1,-.5,.15]];for(const [a,y,r] of B)ell(x+a*h,b+y*h,r*h,r*h*.86,c[0]);for(const [a,y,r] of B)ell(x+(a-.035)*h,b+(y-.035)*h,r*h*.74,r*h*.6,c[1]);seeded(round(x+h),()=>{for(let i=0;i<26;i++){const q=pk(B);ell(x+(q[0]+rr(-.7,.5)*q[2])*h,b+(q[1]+rr(-.7,.3)*q[2])*h,h*.022,h*.014,c[2])}})}

// ---------- houses. Draw them in a still layer; windows and chimneys then work by themselves ----------
const ROOF=WINTER?['#ffffff','#e6eef9','#c5d5ec']:['#a9584a','#93473f','#743640'];
function logs(x,y,w,h,a,b){rect(x,y,w,h,lg(0,y,0,y+h,[0,a,1,b]));fade(.26,()=>{for(let i=y+9;i<y+h-2;i+=9){rect(x,i,w,1.6,'#0a0714');rect(x,i+1.6,w,1,'#d09a78')}})}
function win(x,y,w,h,tag){rect(x-2.5,y-2.5,w+5,h+5,'#f2ead8');rect(x,y,w,h,day2lamp('#5f7f9f','#f0a04e',Z.lit));rect(x,y+h*.25,w,h*.6,day2lamp('#86a9c6','#ffd085',Z.lit));rect(x+w/2-1,y,2,h,'#f2ead8');rect(x,y+h*.46,w,2,'#f2ead8');rect(x-4,y+h+2,w+8,4,WINTER?'#ffffff':'#d9cfba');if(REC){const p=world(x,y);wins.push([p[0],p[1],w*p[2],h*p[2],tag||''])}}
function door(x,b,w,h,c,tag){rect(x-3,b-h-3,w+6,h+3,'#f2ead8');rect(x,b-h,w,h,c);rect(x+w*.2,b-h*.86,w*.6,h*.32,day2lamp('#86a9c6','#ffcf85',Z.lit));ell(x+w*.82,b-h*.42,1.3,1.3,'#ffd98a');if(REC){const p=world(x+w*.2,b-h*.86);wins.push([p[0],p[1],w*.6*p[2],h*.32*p[2],tag||'',1])}}
function sign(cx,y,t,fs){g.font=`bold ${fs}px Georgia,serif`;g.textAlign='center';const w=g.measureText(t).width+fs*1.3,h=fs*1.45;rect(cx-w/2-2,y-2,w+4,h+4,'#2b1a22');rect(cx-w/2,y,w,h,'#d9bd84');g.fillStyle=col('#2a1820');g.fillText(t,cx,y+fs*1.08)}
function icicles(x0,y0,x1,y1){if(!WINTER)return;seeded(round(abs(x0*31+y0*17+x1*7))+77,()=>{const L=abs(x1-x0),D=x1>x0?1:-1;for(let q=rr(1,5);q<L-1;q+=rr(3.2,8.5)){const x=x0+D*q,y=lerp(y0,y1,q/L),l=rnd()<.22?rr(12,20):rr(4,11),w=1+l*.075;poly([x-w,y,x+w,y,x+.2,y+l],'#e6f4ff')}})}
function chimney(x,y,w,h){rect(x,y-h,w,h,'#7d5a56');rect(x-2,y-h-3,w+4,5,'#5a3a40');if(WINTER)rect(x-3,y-h-7,w+6,5,'#ffffff');if(REC){const p=world(x+w/2,y-h-8);chims.push([p[0],p[1],w/12*p[2]])}}
function gable(x,b,w,h,rh,a,c){const o=w*.11,e=rh*o*2/w,t=WINTER?max(7,w*.075):6;logs(x,b-h,w,h,a,c);poly([x,b-h+1,x+w/2,b-h-rh,x+w,b-h+1],a);fade(.25,()=>{for(let i=1;i<8;i++){const u=i/8;line([x+w*u,b-h,x+w*u,b-h-rh*(1-abs(u-.5)*2)],'#0a0714',1.4)}});
 poly([x-o,b-h+e,x+w/2,b-h-rh,x+w+o,b-h+e,x+w+o+2,b-h+e-t,x+w/2+3,b-h-rh-t*1.35,x+w/2-3,b-h-rh-t*1.35,x-o-2,b-h+e-t],lg(x-o,0,x+w+o,0,[0,ROOF[0],.47,ROOF[1],.53,ROOF[2],1,ROOF[2]]));line([x-o,b-h+e+1,x+w/2,b-h-rh+1,x+w+o,b-h+e+1],'#2b1a22',2.5);icicles(x-o,b-h+e+2,x+w/2-4,b-h-rh+6);icicles(x+w+o,b-h+e+2,x+w/2+4,b-h-rh+6)}
// lamps in windows: dark[tag]=[hour off, hour on]. Call right after put() of the house
function windows(T,dark){wins.forEach(([x,y,w,h,tag,plain],i)=>{const q=dark[tag],d=q?span(T,q[0]+i*.12,q[1]+i*.08,.8):0;fade(d*LT,()=>{rect(x,y,w,h,'rgb(27,33,62)');if(plain)return;rect(x+w/2-w*.05,y,w*.1,h,'#f2ead8');rect(x,y+h*.46,w,h*.1,'#f2ead8')});glow(x+w/2,y+h/2,w*2.2,'255,195,110',.34*LT*(1-d))})}
function smoke(T,a){for(const c of chims)for(let i=0;i<9;i++){const t=(i/9+turns(T,12)+c[0]*.013)%1,r=(4+t*21)*c[2];fade(a*.34*ss(0,.12,t)*(1-t),()=>ell(c[0]+t*t*46*c[2]+sin(t*5+i)*3*c[2],c[1]-t*88*c[2],r,r*.85,'#f3eef0'))}}

// ---------- outdoor things: add(y, ...) them, so people pass behind and in front ----------
function lampPost(x,y){at(x,y,size(y),1,()=>{ell(0,0,6,1.6,'rgba(20,24,60,.25)');rect(-1.3,-54,2.6,54,'#2a2140');rect(-5,-64,10,2.2,'#2a2140');rect(-3.6,-62,7.2,9,day2lamp('#a9b9cc','#ffe2a0',LT));rect(-4.4,-66,8.8,2.4,WINTER?'#ffffff':'#2a2140')});const s=size(y);glow(x,y-58*s,40*s,'255,205,130',.6*LT);pool(x,y,85*s,'255,190,110',.3*LT)}
function fire(T,x,y,s,a){at(x,y,s,1,()=>{ell(0,0,17,4.5,'rgba(20,24,60,.3)');for(const q of[-13,-7,0,7,13])ell(q,2+1.6*cos(q*.12),4,2.8,'#8d8a96');line([-10,-2,9,-6],'#5a3a30',4);line([10,-2,-9,-6],'#6f4a3a',4);
  if(a>0)em(()=>fade(a,()=>{for(const [w,h,c,p] of[[9,27,'#f2662a',0],[6.5,20,'#ffa733',2],[3.6,12,'#ffe58a',4]]){const k=wob(T,7,p),j=wob(T,11,p+1);poly([-w,-3,-w*.8,-h*.4,-w*.25+k*2,-h*.62,k*3,-h*(1+.12*j),w*.35+k,-h*.55,w*.85,-h*.36,w,-3],c)}}))});
 if(a>0){const k=a*(1-ss(.5,1,TN[1])*.7);pool(x,y,190*s,'255,130,60',.6*k);glow(x,y-10*s,70*s,'255,140,60',.5*k);for(let i=0;i<7;i++){const t=(turns(T,2.6)+i/7)%1;fade(a*(1-t),()=>ell(x+(sin(i*5)*9+wob(T,3,i)*4)*s*t,y-(12+t*52)*s,1.1*s,1.1*s,'rgb(255,190,90)'))}}}
function logSeat(x,y,w){const s=size(y);ell(x,y+1,w*.55,4*s,'rgba(20,24,60,.25)');rect(x-w/2,y-9*s,w,9*s,lg(0,y-9*s,0,y,[0,WINTER?'#ffffff':'#a47654',.3,'#8a5c42',1,'#5f3d34']));ell(x+w/2,y-4.5*s,2.4*s,4.5*s,'#d9b083')}
function water(T,x0,y0,x1,y1,n,glint){seeded(12,()=>{for(let i=0;i<n;i++){const v=rnd(),y=lerp(y0,y1,v*v*.8+v*.2),x=rr(x0,x1),w=rr(16,60)*lerp(.5,1.5,v),q=.5+.5*wob(T,rr(.5,1.4),i),k=glint?pow(max(0,1-abs(x-glint[0])/130),2):0;fade((.1+.75*k)*q,()=>line([x-w/2,y,x+w/2,y],k>.05?glint[1]:pal(p=>p.sky[4]),lerp(1.2,2.6,v)))}})}
