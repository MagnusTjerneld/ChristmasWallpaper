// ==================== ASSETS: the North Pole. From the first scene, index.html ====================
// NORTH_POLE.santa(T, x, y, size, facing, options): feet at x,y, facing 1 right or -1 left. {still:1} stands, otherwise they walk; arm = angle of the arm.
// elf {coat, hat, arm, lantern, gift, bucket, beard, gown, crown, candle}   santa {sit}   mrsClaus {tray}   reindeer {fly, head 0-1, bell, red}   sleigh {full 0-1, santa}
// team {fly, full, santa}: the sleigh with five reindeer   penguin {carry: 'scarf', 'bag' or 'sign'}   fox {sit}   snowman {built 0-1, alive 0-1}   goat {burnt}
const NORTH_POLE=((glow0,seed0)=>{
 let T=0,DX=0,V=0,FL=1;                                                    // the moment, metres driven (turns the wheels), speed, and which way it faces
 const place=(f,x0,y0,turn)=>(t,x,y,s,d,o)=>{o=o||{};T=t;DX=o.dx||0;V=o.v||0;FL=(d||1)*(turn||1);at(x||0,y||0,s||1,FL,()=>{g.translate(-(x0||0)-DX,-(y0||0));f(t,o)})};
 const words=(s,x,y)=>{g.save();g.translate(x,y);g.scale(FL,1);g.fillText(s,0,0);g.restore()};            // letters that read the right way in both directions
 const own=(f,x,y)=>place((t,o)=>{const k=TN;setT(k.map(v=>v*1.22));f(t,o);setT(k)},x,y);                   // the village is painted for the dark, so it takes a little more light elsewhere
 const GLOWS={warm:'255,170,80',gold:'255,214,130',red:'255,70,60',green:'90,255,150',blue:'110,170,255',white:'225,235,255'},glow=(x,y,r,c,a)=>glow0(x,y,r,GLOWS[c]||c,a);
 const SN=['#a9b9e6','#5b6da6'],power=1,pools={push:([x,y,r,a])=>glow(x,y,r,'warm',a*.7*LT)};
 const cap=(a,b,y,h)=>{g.beginPath();g.moveTo(a,y+1);for(let i=0;i<=8;i++)g.quadraticCurveTo(lerp(a,b,(i-.5)/8),y-h*(1+.2*sin(i*2)),lerp(a,b,i/8),y-h*(i%8?.8:.2));g.lineTo(b,y+1);g.closePath();g.fillStyle=col('#cfdaf6');g.fill()};
 const train=(t,n)=>{for(let i=0;i<14;i++){const u=(turns(t,3.2)+i/14)%1;fade(.5*(1-u),()=>ell(8-u*60*(V?1.6:.5),-44-u*46,4+u*13,3+u*11,'#aab2d6'))}
  for(let i=n;i>0;i--){const cx=-i*52-16;rect(cx,-25,46,20,i%2?'#8f3034':'#2f6a50');rect(cx,-11,46,2,'#d8b05a');rect(cx-1,-28,48,4,SN[0]);rect(cx+46,-8,6,2,'#0d0f20');for(let j=0;j<4;j++)em(()=>rect(cx+5+j*10,-21,7,8,'#ffd188'));ell(cx+10,-3,4,4,'#0d0f20');ell(cx+36,-3,4,4,'#0d0f20')}
  rect(-34,-32,20,27,'#8f3034');em(()=>rect(-30,-27,11,10,'#ffd188'));rect(-37,-35,26,4,SN[0]);rect(-14,-23,30,17,'#4b568c');rect(-14,-23,30,3,'#7d8bc4');ell(16,-14.5,5,8.5,'#5d6aa3');rect(5,-37,7,15,'#4b568c');rect(3,-39,11,4,'#caa860');rect(-6,-28,6,6,'#caa860');for(let j=0;j<4;j++)ell(-28+j*13,-4,5,5,'#0d0f20');poly([16,-7,27,1,16,1],'#caa860');
  glow(22,-15,60,'gold',.3+.7*LT);for(let i=1;i<=n;i++)glow(-(i*52-7),-17,46,'warm',.5*LT)};
 const narwhal=t=>{at(0,sin(t*2)*3,1.05,1,()=>{g.save();g.beginPath();g.rect(-90,-160,200,160-sin(t*2)*3);g.clip();g.rotate(.12+sin(t*1.4)*.05);line([10,-66,34,-132],'#e6dcc4',4);line([15,-80,19,-78],'#a99b7c',1.5);line([20,-94,24,-92],'#a99b7c',1.5);ell(0,-28,21,48,'#7485ad');ell(8,-20,12,40,'#aab7d6');for(let i=0;i<9;i++)ell(-14+(i*7)%16,-60+i*8,1.8,1.4,'#4e5d88');ell(8,-54,2.2,2.4,'#111111');ell(-20,-12,6,14,'#66779f',.6);g.restore()})};
 function fir(x,b,h,c1,c2,snow,n){
 const w=h*.4;n=n||7;rect(x-h*.025,b-h*.08,h*.05,h*.09,'#120d16');
 for(let i=0;i<n;i++){
  const k=i/n,yb=b-h*.05-h*.86*k,ww=w*(1-k*.86),yt=yb-h*(.3-.06*k),m=Math.max(4,Math.round(9-k*5)),p=[x,yt],lo=[];
  for(let j=0;j<=m;j++){const u=j/m*2-1,xx=x+u*ww,yy=yb-abs(u)*-h*.012+rr(-1,1)*h*.012;p.push(xx,yy+h*.018);lo.push([xx,yy]);if(j<m)p.push(xx+ww/m,yy-h*.02)}
  poly(p,lg(x-ww,0,x+ww,0,[0,c1,.6,c2,1,c1]));
  if(snow){g.fillStyle=col(snow);for(let j=0;j<lo.length;j++){if(rnd()<.8){const u=j/m*2-1,sw=ww/m*rr(.6,1.05);g.beginPath();g.moveTo(lo[j][0]-sw*.6,lo[j][1]+h*.004);g.quadraticCurveTo(lerp(lo[j][0],x,.22),lo[j][1]-h*rr(.05,.09),lerp(lo[j][0],x,.12)+sw*.5,lo[j][1]-h*.012);g.quadraticCurveTo(lo[j][0],lo[j][1]-h*.014,lo[j][0]-sw*.6,lo[j][1]+h*.004);g.fill()}}}
 }
 if(snow){const k=(n-1)/n,yt=b-h*.05-h*.86*k-h*(.3-.06*k);poly([x,yt,x-h*.012,yt+h*.05,x+h*.012,yt+h*.05],snow)}
}
 function lampSnow(x,y){g.beginPath();g.moveTo(x-13,y);g.quadraticCurveTo(x-11,y-7,x-4,y-11);g.quadraticCurveTo(x-1,y-17,x+3,y-13);g.quadraticCurveTo(x+10,y-8,x+13,y);g.quadraticCurveTo(x+10,y+2,x+8,y-3);g.quadraticCurveTo(x+4,y+1,x+2,y-4);g.quadraticCurveTo(x-2,y,x-4,y-4);g.quadraticCurveTo(x-8,y+3,x-9,y-2);g.quadraticCurveTo(x-11,y+1,x-13,y);g.closePath();g.fillStyle=lg(x-12,0,x+12,0,[0,'#8a9bd0',.6,'#b4c2ec',1,'#a0b0de']);g.fill()}
 function lamp(x,b,h){rect(x-2.5,b-h,5,h,'#171322');rect(x-8,b-4,16,5,'#171322');poly([x-10,b-h,x+10,b-h,x+7,b-h-20,x-7,b-h-20],'#ffc878');poly([x-12,b-h-20,x+12,b-h-20,x,b-h-31],'#171322');lampSnow(x,b-h-20);line([x-3,b-h,x-3,b-h-20],'#171322',1.5);line([x+3,b-h,x+3,b-h-20],'#171322',1.5);pools.push([x,b-h-10,120,.75]);pools.push([x,b+4,130,.34,.28])}
 const COATS=['#a8322f','#2f7a4c','#3a5f9e','#a7782c','#7a3f7c','#2c7f80'];
 const HATS=['#c23b36','#378a57','#b8862f','#c23b36','#4a6fb0'];
 function elf(p,o){o=o||{};const walk=o.still?0:1,s1=sin(p*9)*walk,b=abs(cos(p*9))*2*walk+(o.still?sin(p*1.7)*.6:0),c=o.coat||COATS[0];
 g.lineCap='round';ell(0,1,13,3.2,'rgba(8,12,36,.45)');
 const leg=k=>{const x=s1*k*6;line([k*2.5,-14,x+k*2,-3],'#2a2036',5);ell(x+k*2+2.5,-2,5.5,2.8,'#171020')};
 if(o.gown){poly([-6,-32-b,6,-32-b,12,-1,-12,-1],'#b9c0dc');if(o.sash)rect(-8,-20-b,16,3.5,'#c33a38')}
 else{leg(-1);leg(1);poly([-6,-33-b,6,-33-b,10,-11-b,-10,-11-b],c);rect(-9,-19-b,18,3,'#1d1420');rect(-1,-20-b,3.5,5,'#e0b65c');rect(-10,-13-b,20,2.6,'#dfe2f2')}
 const ay=-28-b;
 if(o.arm!==undefined)line([3,ay,3+cos(o.arm)*13,ay+sin(o.arm)*13],o.gown?'#cdd1e6':c,5);
 else if(o.gift||o.push)line([2,ay,13,ay+5],c,5);
 else line([2,ay,2+s1*5+(o.lantern?8:0),ay+11],o.gown?'#cdd1e6':c,5);
 if(o.gift){at(17,ay+9,1,1,()=>gift(o.gift,15))}
 const hx=3+cos(o.arm||0)*15,hy=ay+sin(o.arm||0)*15;
 if(o.bucket){poly([hx-5,hy,hx+7,hy,hx+5,hy+10,hx-3,hy+10],'#7d88ad');rect(hx-5,hy-1,12,2.4,'#dfe7ff')}
 if(o.straw){for(let i=-2;i<3;i++)line([hx-9,hy+i*1.6,hx+12,hy+i*2.6],i%2?'#d9b45c':'#b8924a',2);rect(hx-1,hy-4,3,8,'#a8322f')}
 ell(1,-38-b,6.6,6.6,'#d9a27e');ell(-5,-38-b,2.4,3.4,'#c98f6d',-.5);ell(7.6,-37.5-b,2,1.7,'#e08a70');ell(4,-39.5-b,1,1.2,'#1a1020');
 if(o.beard)poly([-3,-36-b,7,-36-b,6,-28-b,2,-24-b,-2,-29-b],'#cfd4e6');
 if(o.crown){rect(-6,-46-b,13,3,'#2f6b45');for(let i=-1;i<2;i++){rect(i*5-.6,-53-b,2.4,7,'#f2ead8');ell(i*5+.6,-55-b,1.5,2.8,'#ffd98a')}}
 else if(o.cone)poly([-6,-43-b,7,-43-b,.5,-66-b],'#dfe2f2');
 else{const h=o.hat||HATS[0],sw=sin(p*4.5)*2;g.beginPath();g.moveTo(-7,-42-b);g.quadraticCurveTo(-3,-60-b,-13+sw,-58-b);g.quadraticCurveTo(0,-66-b,8,-42-b);g.closePath();g.fillStyle=col(h);g.fill();rect(-7.5,-44-b,16,4,'#dfe2f2');ell(-13+sw,-57-b,3,3,'#eef0fa')}
 if(o.scarf!==0&&!o.gown){rect(-5,-33.5-b,11,3.5,'#d8c07a')}
 if(o.candle){rect(12,ay+2,2.4,9,'#f2ead8');ell(13.2,ay-1,1.7,3,'#ffd98a')}
 if(o.lantern){line([10,ay+11,10,ay+15],'#171020',1.5);rect(6.5,ay+15,7,9,'#ffce80');rect(5.5,ay+14,9,2,'#171020');rect(5.5,ay+24,9,2,'#171020')}
}
 const GC=[['#a8322f','#e6c36a'],['#2f7a4c','#e8e2d0'],['#3a5f9e','#e6c36a'],['#7a3f7c','#e8e2d0'],['#b8862f','#a8322f']];
 function gift(k,s){const c=GC[k%5];rect(-s/2,-s,s,s,c[0]);rect(-s*.09,-s,s*.18,s,c[1]);rect(-s/2,-s*.6,s,s*.16,c[1]);ell(-s*.16,-s*1.07,s*.17,s*.1,c[1],.5);ell(s*.16,-s*1.07,s*.17,s*.1,c[1],-.5)}
 function santa(p,o){o=o||{};const st=o.still?0:1,s1=sin(p*7)*st,b=abs(cos(p*7))*2*st+(o.still?sin(p*1.6)*.7:0);g.lineCap='round';
 if(!o.sit){ell(0,1,18,4,'rgba(8,12,36,.45)');for(const k of[-1,1]){line([k*4,-18,s1*k*7+k*3,-5],'#8f2526',8);ell(s1*k*7+k*3+3,-3,8,4,'#171020')}}
 ell(0,-30-b,16,18,'#b02e2d');rect(-15,-25-b,30,4.5,'#171020');rect(-3,-26-b,7,6.5,'#e0b65c');rect(-15,-16-b,30,4.5,'#e4e7f5');
 const a=o.arm===undefined?1.2+s1*.4:o.arm;line([3,-40-b,3+cos(a)*18,-40-b+sin(a)*18],'#9c2829',8);ell(3+cos(a)*20,-40-b+sin(a)*20,4,4,'#2a2036');
 ell(2,-54-b,9,9,'#d9a27e');g.beginPath();g.ellipse(4,-46-b,10,11,0,0,TAU);g.fillStyle=col('#e4e7f5');g.fill();ell(11,-53-b,2.6,2.2,'#dd7f68');ell(6.5,-56-b,1.2,1.4,'#1a1020');
 g.beginPath();g.moveTo(-9,-59-b);g.quadraticCurveTo(-4,-78-b,-17,-72-b);g.quadraticCurveTo(2,-84-b,12,-59-b);g.closePath();g.fillStyle=col('#b02e2d');g.fill();rect(-9,-62-b,21,5.5,'#e4e7f5');ell(-17,-70-b,4,4,'#eef0fa')}
 function mor(p,o){o=o||{};const st=o.still?0:1,b=abs(cos(p*6))*1.6*st+(o.still?sin(p*1.6)*.6:0),sw=sin(p*6)*2.5*st;g.lineCap='round';ell(0,1,18,4,'rgba(8,12,36,.45)');
 ell(-5+sw,-2,6,3,'#171020');ell(6-sw,-2,6,3,'#171020');
 g.beginPath();g.moveTo(-8,-42-b);g.quadraticCurveTo(-19,-20,-18+sw,-3);g.lineTo(18+sw,-3);g.quadraticCurveTo(17,-22,8,-42-b);g.closePath();g.fillStyle=col('#a82c33');g.fill();line([-17+sw,-5,17+sw,-5],'#d5daec',4);
 g.beginPath();g.moveTo(1,-34-b);g.quadraticCurveTo(-2,-18,1+sw,-9);g.lineTo(15+sw,-9);g.quadraticCurveTo(14,-22,9,-34-b);g.closePath();g.fillStyle=col('#d5daec');g.fill();
 const a=o.arm===undefined?.9:o.arm;line([3,-37-b,3+cos(a)*16,-37-b+sin(a)*16],'#a82c33',6.5);ell(3+cos(a)*18,-37-b+sin(a)*18,3.2,3.2,'#d9a27e');
 poly([-10,-43-b,10,-43-b,13,-31-b,1,-27-b,-13,-31-b],'#2f6b4c');ell(5,-41-b,2.4,2.4,'#e0b65c');
 ell(-7,-54-b,5.5,5.5,'#c9cede');ell(1,-52-b,8.4,8.6,'#d9a27e');g.beginPath();g.arc(0,-54-b,9,PI*.95,TAU*.97);g.closePath();g.fillStyle=col('#dadff0');g.fill();
 g.beginPath();g.arc(-1,-57-b,9.5,PI,TAU);g.closePath();g.fillStyle=col('#b8343a');g.fill();rect(-11,-58-b,21,4,'#e4e7f5');ell(-1,-67-b,3,3,'#e4e7f5');
 ell(9.4,-51-b,2,1.8,'#dd8a72');g.beginPath();g.arc(5.4,-52-b,2.7,0,TAU);g.strokeStyle=col('#e0b65c');g.lineWidth=1;g.stroke();ell(5.6,-52-b,1,1.1,'#1a1020');ell(4,-47.5-b,2.2,1.4,'#e08a70');
 if(o.tray){const tx=20,ty=-24-b;line([tx-12,ty,tx+13,ty],'#d8b05a',3);for(let i=0;i<5;i++)ell(tx-9+i*4.7,ty-3.4,2.5,2.5,'#a5642e');for(let i=0;i<3;i++)ell(tx-6+i*5,ty-7,2.5,2.5,'#b8743a')}
}
 function deer(p,o){o=o||{};const m=o.m===undefined?1:o.m,gal=o.fly?1.25:.75,h=o.head||0,c=o.c||'#7a5642',c2='#543a30';g.lineCap='round';g.lineJoin='round';
 const leg=(x,ph,col)=>{const a=sin(p*8+ph)*gal*m,k=max(0,cos(p*8+ph))*.9*m+(o.fly?.5:0),kx=x+sin(a)*13,ky=-26+cos(a)*13;line([x,-28,kx,ky,kx+sin(a-k)*13,ky+cos(a-k)*13],col,4)};
 if(!o.fly)ell(0,1,24,4,'rgba(8,12,36,.4)');
 leg(-14,1.6,c2);leg(13,4.4,c2);ell(0,-34,21,10.5,c);ell(-2,-29,16,5,'#a88a74');ell(-21,-37,5,3.6,'#e0dcea',.6);leg(-16,0,c);leg(15,3,c);
 const hx=lerp(29,33,h),hy=lerp(-58,-12,h);poly([12,-42,20,-28,hx+1,hy+6,hx-7,hy],c);ell(16,-34,6,9,'#cbbfc4',.5);ell(hx+2,hy,9,5.4,c,.35);ell(hx-6,hy-4,5,2.2,c2,-.5);ell(hx+3,hy-2,1.2,1.3,'#120a12');ell(hx+10,hy+3,o.red?3.4:2.2,o.red?3.4:2,o.red?'#ff4a3d':'#1a1018');
 if(o.antl!==0){for(const k of[0,5])line([hx-3+k*.6,hy-4,hx-10+k,hy-14,hx-8+k*1.4,hy-26],k?'#c0a184':'#8f745e',2.3);line([hx-9,hy-13,hx-2,hy-20],'#c0a184',2);line([hx-7,hy-19,hx-15,hy-25],'#c0a184',2)}
 if(o.bell){line([13,-41,20,-29],'#b8322f',4);ell(20,-28,2.6,2.6,'#e8c25e')}
 if(o.red)glow(hx+10,hy+3,o.red===2?46:24,'red',(o.red===2?.65+.35*sin(p*9):.75))}
 function sleigh(n,p,sa){ // n 0..1 how full
 g.lineCap='round';g.strokeStyle=col('#d8b05a');g.lineWidth=4;g.beginPath();g.moveTo(-48,-3);g.lineTo(42,-3);g.quadraticCurveTo(62,-4,58,-22);g.stroke();line([-28,-3,-24,-16],'#d8b05a',3);line([26,-3,22,-16],'#d8b05a',3);
 if(n>0){const k=Math.sqrt(n);ell(-24,-34-22*k,24*k+4,30*k,'#6b4a35');ell(-30,-36-24*k,14*k,22*k,'#7d583f');for(let i=0;i<7;i++)if(i/7<n)at(-42+i*8,-36-20*k-((i*7)%11)*k*2,1,1,()=>gift(i,14))}
 if(sa)at(12,-6,1.05,1,()=>santa(p,{still:1,sit:1,arm:.1+.12*sin(p*5)}));
 g.beginPath();g.moveTo(-54,-54);g.quadraticCurveTo(-50,-14,-20,-14);g.lineTo(26,-14);g.quadraticCurveTo(46,-16,46,-44);g.quadraticCurveTo(38,-30,20,-32);g.quadraticCurveTo(-26,-32,-36,-46);g.quadraticCurveTo(-46,-60,-54,-54);g.closePath();g.fillStyle=col('#96292c');g.fill();g.strokeStyle=col('#d8b05a');g.lineWidth=2.5;g.stroke();
 g.beginPath();g.arc(-6,-22,4,0,TAU);g.moveTo(12,-22);g.arc(8,-22,4,0,TAU);g.stroke()}
 function rig(p,o){ // sleigh plus five reindeer, facing right
 const F=o.f||null,air=i=>F?F(100+i*60).air:o.fly,bob=i=>(F?F(100+i*60).y:0)+(air(i)?sin(p*3-i*.8)*6*(F?F(100+i*60).k:1):0);
 const rn=[40,-36];for(let i=0;i<5;i++)rn.push(100+i*60-10,-35+bob(i));line(rn,'#c29a4e',1.8);
 for(let i=4;i>=0;i--)at(100+i*60,bob(i),.98,1,()=>{if(F)g.rotate(F(100+i*60).r);deer(p+i*.31,{fly:air(i),m:o.m,bell:1,red:i===4?1:0,head:o.m?0:max(0,sin(T*.23+i*2.1)-.55)*1.7,c:i%2?'#7f5a45':'#6d4b3b'})});
 if(F)g.rotate(F(0).r);
 sleigh(o.n,p,o.santa)}
 function bear(p,s){const m=sin(p*5);ell(0,1,30,4,'rgba(8,12,36,.35)');for(const a of[[-18,0],[14,2]])line([a[0],-16,a[0]+sin(p*5+a[1]+2)*7,-2],'#7a84ae',9);ell(-2,-25,28,14,'#aab3d4');for(const a of[[-14,1],[18,3]])line([a[0],-16,a[0]+sin(p*5+a[1]+2)*7,-2],'#98a2c8',9);ell(30,-31+m,10,8,'#b9c1de');ell(39,-29+m,5,4,'#a5aed0');ell(43,-30+m,1.8,1.5,'#141020');ell(26,-38+m,3,3,'#98a2c8');ell(33,-33+m,1.1,1.1,'#141020')}
 function penguin(p,o,f){f=f||1;g.save();g.rotate(sin(p*8)*.12);ell(0,-15,9,15,'#1a1c33');ell(3,-14,6.5,12,'#dfe3f3');ell(1,-32,7,7,'#1a1c33');ell(4,-31,3.4,3.4,'#dfe3f3');ell(4.5,-32,1,1,'#111111');poly([7,-32,13,-30,7,-29],'#e39a3b');ell(3,0,5,2,'#e39a3b');line([-5,-22,-9,-10+sin(p*8)*2],'#1a1c33',4);
 if(o==='bag'){rect(-20,-13,12,10,'#7a4e35');rect(-16,-16,4,3,'#7a4e35');rect(-20,-9,12,1.5,'#d8b05a')}
 if(o==='sign'){line([8,-10,8,-54],'#5a3a2c',4);poly([-64,-92,60,-92,78,-73,60,-54,-64,-54],'#2b1a22');poly([-61,-89,58,-89,73,-73,58,-57,-61,-57],'#d9bd84');g.scale(FL,1);g.fillStyle=col('#2a1820');g.font='bold 21px Georgia,serif';g.textAlign='center';g.fillText('SOUTH POLE?',0,-66,106)}
 if(o==='scarf')rect(-6,-27,14,4,'#b8322f');g.restore()}
 function fox(p,o){const r=o==='sit'?0:1,c='#b3552b';if(!r){ell(0,-10,9,11,c);ell(8,-24,8,6,c);poly([3,-28,5,-37,9,-29],c);poly([9,-29,13,-36,13,-27],c);poly([13,-26,21,-22,13,-20],'#e6d9d4');ell(-12,-5,13,5,c,.2);ell(-22,-7,5,3.5,'#e6d9d4');ell(10,-25,1.2,1.2,'#111111');return}
 for(const a of[[-9,0],[-6,1],[10,3],[13,4]])line([a[0],-9,a[0]+sin(p*13+a[1])*8,0],'#4a2a22',3);ell(0,-13,15,6.5,c);ell(17,-19,7,5,c);poly([13,-22,14,-30,18,-23],c);poly([22,-20,30,-17,22,-15],'#e6d9d4');ell(19,-20,1,1,'#111111');ell(-22,-14+sin(p*13)*2,13,4.5,c,-.12);ell(-33,-13+sin(p*13)*2,5,3.2,'#e6d9d4')}
 function hare(p){const u=(p*1.7)%1,y=-sin(u*PI)*17;ell(0,1,10,2.5,'rgba(8,12,36,.35)');g.save();g.translate(0,y);g.rotate((u-.5)*.5);ell(0,-9,11,7,'#cfd5ea');ell(10,-15,6,5,'#dbe0f1');ell(6,-24,2.2,7,'#dbe0f1',-.4);ell(9,-24,2.2,7,'#cfd5ea',-.1);ell(12,-16,1,1,'#111111');ell(-11,-10,3.5,3.5,'#eef1fb');line([-6,-4,-12+u*8,1],'#cfd5ea',3.5);g.restore()}
 function snowman(k,al){ // k 0..1 how finished, al 0..1 alive
 const w=al*sin(T*6)*.1;g.save();g.rotate(w);ell(0,1,24,4,'rgba(8,12,36,.4)');const b=(y,r,q)=>{if(q>0){r*=q;ell(0,y,r,r*.94,'#8c9ccd');ell(r*.12,y-r*.1,r*.84,r*.8,'#c3ceee')}};
 b(-20,23,cl(k*3.4,0,1));b(-52,17,cl(k*3.4-1,0,1));b(-78,12,cl(k*3.4-2,0,1));
 if(k>.88){for(let i=0;i<3;i++)ell(3,-58+i*8,1.9,1.9,'#171020');ell(-2,-81,1.6,1.8,'#171020');ell(6,-81,1.6,1.8,'#171020');poly([2,-78,17,-75,2,-74],'#d07a35')}
 if(k>.92){const a=al*(1+sin(T*7))*.6;line([-14,-54,-32,-64-a*18],'#3d2a26',3);line([14,-54,32,-62-a*22],'#3d2a26',3);rect(-11,-69,23,5,'#a8322f');rect(6,-68,5,17,'#a8322f')}
 if(k>.96){const y=-al*abs(sin(T*3))*13;rect(-13,-90+y,26,3.5,'#1b1626');rect(-9,-108+y,18,19,'#1b1626');rect(-9,-94+y,18,3.5,'#a8322f')}g.restore()}
 function goat(burnt){ // julbock in straw
 const c=burnt?'#2b2020':'#b8924a',d=burnt?'#171011':'#8a6a34',r=burnt?'#43211f':'#a8322f';g.lineCap='round';ell(0,2,58,7,'rgba(8,12,36,.45)');
 for(const x of[-38,-24,26,40]){line([x*.92,-52,x,0],x%4?c:d,10);line([x-5,-8,x+5,-8],r,4);line([x*.95-5,-30,x*.95+5,-30],r,4)}
 ell(0,-66,50,19,c);for(let i=-3;i<4;i++)line([i*13,-83+abs(i)*1.2,i*13,-49-abs(i)],i%2?d:r,i%2?2:5);
 line([38,-72,56,-108],c,17);line([42,-92,58,-86],r,5);line([54,-110,78,-102],c,14);poly([70,-98,78,-98,72,-78],d);ell(64,-110,2,2,'#171020');line([-48,-72,-60,-90],c,8);
 g.strokeStyle=col(c);g.lineWidth=6;for(const k of[0,8]){g.beginPath();g.moveTo(52+k,-114);g.bezierCurveTo(48+k,-152,8+k,-158,4+k,-124);g.stroke()}line([44,-141,52,-137],r,4);line([20,-148,24,-141],r,4)}
 function pole(){ell(800,906,42,7,'rgba(8,12,36,.4)');const cane=(w,c,d)=>{g.beginPath();g.moveTo(800,888);g.lineTo(800,712);g.arc(772,712,28,0,-PI,true);g.lineTo(744,724);g.lineCap=d?'butt':'round';g.setLineDash(d||[]);g.lineWidth=w;g.strokeStyle=col(c);g.stroke();g.setLineDash([])};
 cane(22,'#1a1f45');cane(18,'#dfe3f2');cane(18,'#bd2f31',[15,16]);g.globalAlpha=.55;g.save();g.translate(-4,0);cane(2.5,'#ffffff');g.restore();g.globalAlpha=1;{const n=9,A=-2.55,B=-.72,q=[];for(let i=0;i<=n;i++){const u=i/n,a=lerp(A,B,u),R1=36+8.5*Math.pow(sin(PI*u),.6)*(.82+.2*sin(i*2.3+1));q.push([772+cos(a)*R1,712+sin(a)*R1])}
 g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let i=1;i<n;i++)g.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);g.lineTo(q[n][0],q[n][1]);
 for(let i=n;i>0;i--){const a=lerp(A,B,(i-.5)/n),b=lerp(A,B,(i-1)/n),R2=i%3===1?27:31;g.quadraticCurveTo(772+cos(a)*R2,712+sin(a)*R2,772+cos(b)*(i===1?36:34),712+sin(b)*(i===1?36:34))}
 g.closePath();g.fillStyle=lg(0,668,0,692,[0,'#c3cff2',1,'#8b9bd0']);g.fill()};glow(790,775,90,'gold',.14*power);
 poly([700,776,900,776,900,822,700,822],'#2b1a22');poly([704,780,896,780,896,818,704,818],'#7a5238');cap(698,902,778,9,{step:15});g.fillStyle=col('#ffe9bd');g.font='bold 27px Georgia,serif';g.textAlign='center';words('NORTH POLE',800,808);g.beginPath();g.moveTo(758,907);g.quadraticCurveTo(766,899,778,899);g.quadraticCurveTo(786,888,799,889);g.quadraticCurveTo(811,887,818,896);g.quadraticCurveTo(833,897,844,907);g.quadraticCurveTo(826,912,803,911);g.quadraticCurveTo(774,913,758,907);g.closePath();g.fillStyle=lg(0,888,0,912,[0,'#a9b8e6',.5,'#7f91ca',1,'#4b5b98']);g.fill();
 g.beginPath();g.moveTo(777,901);g.quadraticCurveTo(787,890,799,891);g.quadraticCurveTo(808,890,813,896);g.quadraticCurveTo(800,896,794,901);g.quadraticCurveTo(786,900,777,901);g.closePath();g.fillStyle=col('rgba(205,216,246,.6)');g.fill()}
 seed=seed0;
 return{
  elf:own((t,o)=>elf(t,o)),santa:own((t,o)=>santa(t,o)),mrsClaus:own((t,o)=>mor(t,o)),
  reindeer:own((t,o)=>deer(t,{m:o.still?0:1,...o})),sleigh:own((t,o)=>sleigh(o.full==null?1:o.full,t,o.santa)),team:own((t,o)=>rig(t,{fly:o.fly,m:o.still?0:1,n:o.full==null?1:o.full,santa:o.santa})),
  polarBear:own(t=>bear(t*.8)),penguin:own((t,o)=>penguin(t,o.carry)),fox:own((t,o)=>fox(t,o.sit?'sit':'')),hare:own(t=>hare(t)),
  snowman:own((t,o)=>snowman(o.built==null?1:o.built,o.alive||0)),goat:own((t,o)=>goat(o.burnt)),gift:own((t,o)=>gift(o.kind||0,o.big||16)),
  fir:own((t,o)=>seeded(o.seed||3,()=>fir(0,0,o.h||120,o.c||'#1d4a4c',o.c2||'#123238',1))),signpost:own(()=>pole(),800,906),lamp:own(()=>lamp(0,0,86)),
  train:own((t,o)=>train(t,o.cars||4)),narwhal:own(t=>narwhal(t))
 }})(glow,seed);
