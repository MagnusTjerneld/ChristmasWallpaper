// ==================== ASSETS: people in summer. Feet at 0,0, about 40 high. From the Grand Prix ====================
// k: c shirt, l legs, f skin, q hair, cap, helmet, shades, dress, long hair, phones (headset), suit (sleeves in the shirt's colour), beard, vest, santa, top (hat), poncho
// o: face 0 away from us, 1 towards us, 3 walking to the side; walk phase; bob; sit; tilt; arm up, wave, point, phone, clap, one, hug, play; r how far 0 to 1; hold a name in CARRY; T
const SHIRTS=['#e2342f','#1f6fd1','#ff8a1f','#0f8a5f','#2c3a66','#f4c81c','#f3f3f7','#f2609f','#7fcbec','#7a45c8','#c9ccd8','#3a3a48'],LEGS=['#3f5f92','#cdb58c','#2c2c3c','#e4dccb','#5a6a4a','#8a99b8'],TAN=['#efc09a','#d9a07a','#a8704e','#7d4f38','#f3cdaa'],MANE=['#4a2f28','#d9a75a','#2a2030','#a8502e','#8a6a4a','#d8d4d0'];
const someone=o=>Object.assign({c:pk(SHIRTS),l:pk(LEGS),f:pk(TAN),q:pk(MANE),cap:rnd()<.45?pk(SHIRTS):0,shades:rnd()<.35,long:rnd()<.4,dress:rnd()<.14,s:rr(.92,1.07),p:rr(0,6)},o);
const CARRY={
 umbrella:(k,T)=>{line([8,-16,8,-52],'#2c2c3c',1.2);poly([-12,-48,-4,-56,8,-60,20,-56,28,-48],k.u||k.c);poly([2,-49,5,-58,8,-60,11,-58,14,-49],'#ffffff')},
 icecream:()=>{poly([6.6,-25,10.4,-25,8.5,-18],'#d9a35a');ell(8.5,-26.6,2.5,2.5,'#ffd7e2')},
 cup:()=>rect(7,-19,3.6,4.6,'#ffffff'),
 flag:(k,T)=>waving(8,-15,k.fl||[k.c,'#ffffff'],T,k.p,1),
 gun:()=>{line([6,-9,18,-6],'#c9ccd8',3.6);line([7,-9,4,-4],'#2c2c3c',2.4)},
 tyre:(k)=>{ell(10,-8,7.4,8,'#1b1a24');ell(10.6,-8,4.6,5,k.t||'#ffd53b');ell(10.8,-8,3.6,4,'#4c4e5e')},
 broom:(k,T)=>{const s=sin(T*5+k.p)*5;line([6,-24,14+s,-2],'#8a5a3c',1.5);poly([10+s,-4,18+s,-4,20+s,1,8+s,1],'#d9b060')},
 camera:()=>{rect(3,-33,8,5.4,'#1c1b26');rect(11,-32,7,3.4,'#4c4e5e')},
 tvcamera:()=>{rect(-3,-37,14,7,'#1c1b26');rect(11,-36,5,5,'#4c4e5e');em(()=>ell(-1,-35,1,1,'#ff4040'))},
 mic:()=>{line([6,-20,14,-25],'#1c1b26',1.4);ell(14.6,-25.6,2,2,'#e2342f')},
 board:(k)=>{line([7,-14,7,-36],'#4c4e5e',1.4);rect(-3,-56,22,21,'#1c1b26');em(()=>{g.font='bold 9px Arial,sans-serif';g.textAlign='center';g.fillStyle='#ffe14a';const L=(k.say||'P1 GO').split(' ');L.forEach((t,i)=>g.fillText(t,8,-47+i*9))})},
 extinguisher:()=>{rect(5,-17,5,11,'#e2342f');line([7.5,-17,14,-19],'#1c1b26',1.4)},
 trophy:()=>{em(()=>{poly([-6,-46,6,-46,3.4,-36,-3.4,-36],'#ffd048');line([-6,-44,-9,-42,-5,-38],'#ffd048',1.3);line([6,-44,9,-42,5,-38],'#ffd048',1.3);rect(-1,-37,2,4,'#e0a92a');rect(-4,-34,8,2.4,'#e0a92a')})},
 bottle:()=>{poly([6,-24,10,-24,10,-34,9,-39,7,-39,6,-34],'#1f6a45');rect(6.6,-41,2.8,3,'#ffd048')},
 leash:()=>line([8,-14,26,-9],'#2a2140',.9),
 suitcase:()=>{rect(-15,-11,9,10,'#7a4636');line([-10.5,-11,-8,-14],'#2c2c3c',1)},
 horn:(k)=>{line([5,-25,15,-27],'#e0a92a',2.2);poly([14,-29.6,20,-32,20,-22,14,-25],'#ffd048')},
 drum:(k,T)=>{rect(-2,-19,15,9,'#e2342f');rect(-2,-20,15,1.8,'#ffffff');line([4,-24+2*sin(T*12),10,-19],'#d9b083',1.1)},
 box:()=>{rect(1,-24,15,11,'#c99a62');rect(7,-24,3,11,'#e4c493')},
 fork:()=>line([8,-10,8,-30],'#8a5a3c',1.4)};
function waving(x,y,c,T,p,s){line([x,y,x,y-36*s],'#d8d8e2',1.1*s);const n=c.length,w=24*s,h=15*s,Y=u=>sin(T*6+(p||0)-u*4.4)*2.4*s*u;for(let j=0;j<n;j++){const P=[],B=[];for(let i=0;i<=5;i++){const u=i/5;P.push(x+u*w,y-36*s+h*j/n+Y(u));B.unshift(x+u*w,y-36*s+h*(j+1)/n+Y(u))}for(let i=0;i<B.length;i+=2)[B[i],B[i+1]]=[B[i],B[i+1]];const Q=[];for(let i=0;i<=5;i++)Q.push(x+(1-i/5)*w,y-36*s+h*(j+1)/n+Y(1-i/5));poly([...P,...Q],c[j])}}
function chequered(x,y,T,s,a){g.save();g.translate(x,y);g.rotate(a||0);line([0,0,0,-34*s],'#d8d8e2',1.4*s);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const X=i*4.6*s,Y=-34*s+j*4.4*s+sin(T*9-i*.8)*1.5*s*(i/5);rect(X,Y,4.8*s,4.6*s,(i+j)%2?'#ffffff':'#15141c')}g.restore()}
function man(k,o){const w=o.walk!=null?sin(o.walk):0,T=o.T||0,F=o.face==null?1:o.face,a=o.arm,R=o.r==null?1:o.r,sx=F===3?1.7:0;if(!o.noshadow)ell(1,0,8.6,2.2,'rgba(14,16,44,.28)');g.save();g.translate(0,-(o.bob||0)-(o.walk!=null?abs(cos(o.walk))*1.1:0));if(o.tilt)g.rotate(o.tilt);g.lineCap='round';
 const leg=k.dress?k.f:k.l,sleeve=k.suit||k.poncho?k.c:k.f;
 if(o.sit){line([-2,-10,6,-9.4,7,-2],leg,4)}else if(o.kneel){line([-2.4,-11,-6,-1],leg,4);line([2.4,-9,8,-8,8,-1],leg,4)}else{line([-2.3,-12,-2.6+w*4,-1],leg,3.8);line([2.3,-12,2.6-w*4,-1],leg,3.8)}
 const lo=k.dress||k.poncho?-6:-10,wi=k.dress||k.poncho?8.4:5.8;g.beginPath();g.moveTo(-wi,lo);g.quadraticCurveTo(-6.4,-20,-5.2,-23.4);g.quadraticCurveTo(0,-26.4,5.2,-23.4);g.quadraticCurveTo(6.4,-20,wi,lo);g.closePath();g.fillStyle=col(k.c);g.fill();if(k.b)rect(-5.6,-17.5,11.2,3,k.b);if(k.vest){rect(-5.6,-22,11.2,11,'#ff7a1f');rect(-5.8,-16.6,11.6,1.8,'#fff6c8')}
 const arm=(s,x,y)=>{x=lerp(s*7.2,x,R);y=lerp(-12,y,R);line([s*4.8,-22,x,y],sleeve,3.1);if(!k.suit&&!k.poncho)line([s*4.8,-22,lerp(s*4.8,x,.38),lerp(-22,y,.38)],k.vest?'#ff7a1f':k.c,3.9);ell(x,y,1.7,1.7,k.glove||k.f);return[x,y]};
 const j=wob(T,3,k.p)*2*R;let late=null;
 if(o.hold&&!a){if(/umbrella|cup|flag|gun|mic|bottle|leash|board|extinguisher|broom|fork|icecream/.test(o.hold)){arm(-1,-7-w,-12);arm(1,8,/icecream/.test(o.hold)?-19:-15)}else if(o.hold==='trophy'){arm(-1,-4,-37);arm(1,4,-37)}else if(/camera|horn/.test(o.hold)){arm(-1,3,-27);arm(1,8,-28)}else if(/tyre|box|drum/.test(o.hold)){arm(-1,2,-16);arm(1,9,-16)}else{arm(-1,-7.4-w,-12);arm(1,7.4-w,-12)}}
 else if(a==='up'){arm(-1,-8.6,-36-j);arm(1,8.6,-36+j)}else if(a==='wave'){arm(-1,-7,-12);arm(1,9+wob(T,5,k.p)*2.4,-35)}else if(a==='one'){arm(-1,-7,-12);late=arm(1,7,-37-j)}else if(a==='point'){arm(-1,-7,-12);arm(1,14,-24)}
 else if(a==='clap'){const q=2.5+2.5*abs(sin(T*7+k.p));arm(-1,-q,-19);arm(1,q,-19)}else if(a==='phone'){arm(-1,-3,-33);arm(1,3.4,-33);if(R>.4){rect(-4,-38,8,5,'#1a1830');em(()=>rect(-3.4,-37.4,6.8,3.8,'#bcd6ff'))}}
 else if(a==='hug'){arm(-1,-6,-14);arm(1,11,-20)}else if(a==='play'){arm(-1,5,-15);arm(1,10,-19)}else{arm(-1,-7.2-w*1.4,-12);arm(1,7.2-w*1.4,-12)}
 if(late)line([late[0],late[1],late[0],late[1]-3.4],k.f,1.3);
 if(k.helmet){ell(0,-30.5,5.4,5.8,k.helmet);if(F){rect(sx-3.8,-32.4,7.6,3.6,'#1a1a26');rect(sx-3,-32,3,1,'#9fc4e8')}if(k.b)rect(-1.2,-36.2,2.4,3.6,k.b)}
 else{if(k.long)poly(F?[-5.2,-31,5.2,-31,5.4,-22,3,-23.4,-3,-23.4,-5.4,-22]:[-4.8,-31,4.8,-31,5,-22,-5,-22],k.q);
  if(F){ell(0,-29.6,4.4,4.8,k.f);if(k.beard)ell(0,-27.2,4,3.3,k.beard);if(k.shades){rect(sx-3.6,-31.2,3.1,2.2,'#14121e');rect(sx+.4,-31.2,3.1,2.2,'#14121e');line([sx-3.6,-30.8,sx+3.4,-30.8],'#14121e',.8)}else{ell(sx-1.6,-29.8,.6,.8,'#2a1828');ell(sx+1.6,-29.8,.6,.8,'#2a1828')}if(!k.beard){if(o.sing)ell(sx,-26.9,1,1.3,'#7a2f34');else{g.beginPath();g.arc(sx,-28.2,1.7,.15,PI-.15);g.strokeStyle=col('#7a2f34');g.lineWidth=.9;g.stroke()}}}
  else ell(0,-29.8,4.6,5,k.q);
  if(k.santa){poly([-5,-33,1,-45,8,-37,5,-33],'#d8433b');ell(8.4,-36.6,2,2,'#ffffff');rect(-5.2,-34.4,10.4,2.8,'#ffffff')}else if(k.top){rect(-7,-34.6,14,2,k.top);rect(-4.4,-41,8.8,7,k.top)}else if(k.cap){g.beginPath();g.ellipse(0,-31,4.9,5,0,PI,TAU);g.closePath();g.fillStyle=col(k.cap);g.fill();if(F)rect(sx?sx:-4.8,-32,sx?7.4:9.6,1.7,shadeCap(k.cap));}else if(F){g.beginPath();g.ellipse(0,-31.2,4.7,4.4,0,PI,TAU);g.closePath();g.fillStyle=col(k.q);g.fill()}
  if(k.phones){line([-4.7,-30,-3.6,-34.6,0,-35.8,3.6,-34.6,4.7,-30],'#1c1b26',1.3);ell(-4.7,-29.6,1.5,2.2,'#1c1b26');ell(4.7,-29.6,1.5,2.2,'#1c1b26')}if(k.poncho){g.beginPath();g.ellipse(0,-30.6,5.7,6.2,0,PI,TAU);g.lineTo(5.4,-26);g.lineTo(-5.4,-26);g.closePath();g.fillStyle=col(k.c);if(F){g.save();g.globalAlpha*=.6;g.fill();g.restore()}else g.fill()}}
 if(o.hold)CARRY[o.hold](k,T,o);g.lineCap='butt';g.restore()}
const capShade=new Map(),shadeCap=c=>{let v=capShade.get(c);if(!v)capShade.set(c,v='#'+hex(c).map(q=>round(q*.72).toString(16).padStart(2,'0')).join(''));return v};
