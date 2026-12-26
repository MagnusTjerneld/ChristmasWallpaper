// ==================== ASSETS: people in winter clothes, dog and moose. From the ski resort and New Year's Eve ====================
// ACTORS.person(k,{walk,cheer,sit,hold:'cup'|'box'|'rod'|'stick',T})   ACTORS.dog(k,{walk,T})   ACTORS.moose(k,{walk,T})   k=look() gives somebody new
// ---------- people and animals. Feet at 0,0, facing right, a person is about 40 high ----------
const COAT=['#d8433b','#2f86c9','#f2b134','#3f9e6b','#8a4fb0','#e8703a','#22b0b0'],HAT=['#f4d35e','#d8433b','#ffffff','#2f86c9','#3a2f4d'],SKIN=['#efc09a','#d9a07a','#a8704e','#7d4f38'],HAIR=['#4a2f28','#d9a75a','#2a2030','#a8502e'];
seed=1234;const look=o=>Object.assign({kind:'person',c:pk(COAT),h:pk(HAT),f:pk(SKIN),q:pk(HAIR),s:rr(.95,1.05),p:rr(0,6)},o);   // c jacket, h hat, f skin, q hair, s size, p phase
const ACTORS={
 person(k,o){const w=o.walk!=null?sin(o.walk):0,bob=o.walk!=null?-abs(cos(o.walk))*1.2:0,ch=o.cheer||0;ell(1,0,9,2.4,'rgba(20,24,60,.28)');g.save();g.translate(0,bob);
  if(o.sit)line([-1,-10,7,-9,7,-1],'#2b2f4a',4);else{line([-1,-11,-2.5+w*4,-bob],'#2b2f4a',4);line([1,-11,3-w*4,-bob],'#2b2f4a',4)}
  g.lineCap='round';g.beginPath();g.moveTo(-6,-9);g.lineTo(-5,-23);g.quadraticCurveTo(0,-27,5,-23);g.lineTo(6,-9);g.closePath();g.fillStyle=col(k.c);g.fill();
  if(ch>.02){line([4,-22,8,-22-13*ch],k.c,3.4);line([-4,-22,-8,-22-13*ch],k.c,3.4)}else line([4,-21,o.hold?9:7-w*3,o.hold?-17:-12],k.c,3.4);
  if(o.hold==='cup')rect(8.5,-21,4,4.5,'#f3ead8');if(o.hold==='box'){rect(7,-20,13,8,'#8a5c42');for(const i of[0,4,8])ell(9+i,-20.5,2,2,'#d9b083')}
  if(o.hold==='rod'){const j=wob(o.T,.8,k.p);line([7,-14,36,-42+j],'#4a2c26',1.4);line([36,-42+j,39,8],'rgba(240,244,255,.7)',.6);ell(39,8,1.5,1.5,'#d8433b')}
  if(o.hold==='stick'){line([8,-16,28,-12],'#6f4a3a',1.3);line([25,-12.6,33,-11],'#b8502e',3.4)}
  ell(0,-29,4.4,4.8,k.f);g.beginPath();g.arc(0,-30,4.9,PI,TAU);g.closePath();g.fillStyle=col(WINTER||k.hat?k.h:k.q);g.fill();if(WINTER)ell(0,-36,1.7,1.7,'#ffffff');else if(!k.hat)line([-4.2,-30,-4.2,k.long?-22:-27],k.q,2.4);g.lineCap='butt';g.restore()},
 dog(k,o){const s=o.walk!=null?sin(o.walk*1.3)*4:0,W='#f3ece4',B='#a8623c';ell(0,0,15,2.6,'rgba(20,24,60,.28)');for(const [x,j] of[[-9,s],[8,-s],[-6,-s],[11,s]])line([x,-9,x+j,0],'#e9e2dc',3.4);ell(0,-13,14,6.5,B);ell(3,-11,8,5,W);line([-13,-15,-20,-21+wob(o.T,6,k.p)*2],B,4);ell(14,-20,6.5,6,W);ell(12,-22,4.5,4.5,B);ell(9.5,-19,2.4,4.6,'#7a4128');ell(19.5,-19,2,1.6,'#23182a');ell(15.5,-21.5,1,1.1,'#14162c')},
 moose(k,o){const D='#5a4038',L='#6f5044',s=o.walk!=null?sin(o.walk)*7:0,dn=o.walk!=null?0:.5+.5*wob(o.T,.5,k.p);ell(0,1,34,5,'rgba(20,24,60,.28)');for(const [x,j,c] of[[-19,s,D],[17,-s,D],[-14,-s,L],[21,s,L]])line([x,-30,x+j*.5,-15,x+j,0],c,5);ell(0,-40,28,14,L);ell(14,-46,15,13,L);line([-27,-44,-31,-36],D,4);
  g.save();g.translate(22,-48);g.rotate(dn*1.1);g.translate(-22,48);line([22,-50,36,-62],L,12);ell(43,-64,13,6.5,L,.35);ell(52,-59,5,5,D);ell(39,-52,3,6,D);ell(41,-67,1.6,1.8,'#14162c');for(const q of[-1,1]){line([33,-68,33+q*8,-80,33+q*20,-84],'#cdb58c',3.6);line([33+q*8,-80,33+q*9,-91],'#cdb58c',3);line([33+q*14,-82,33+q*17,-93],'#cdb58c',3)}g.restore()}
};
