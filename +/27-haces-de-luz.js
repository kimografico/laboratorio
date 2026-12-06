// Haces de luz
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Haces de luz',desc:'Dos haces de luz que salen desde abajo, con la separación ajustable hasta las esquinas. Siguen al puntero mientras se mueve; si se queda quieto un rato, siguen barriendo la pantalla con velocidades suaves y algo aleatorias, distintas en cada haz. La niebla solo se ve al ser iluminada.',
params:[['sep','Separación entre haces',0,1,.01,.3,1],['spread','Anchura del haz (°)',2,24,.5,7,1],['sweep','Amplitud del barrido (°)',15,88,1,60,1],['speed','Velocidad media',.1,3,.05,1,1],['idle','Espera antes de barrer (s)',.3,10,.1,2,1],['mist','Motas de niebla',0,600,10,260],['alpha','Opacidad',.05,1,.01,.7,1]],
init(S){const{W,H,P,st}=S;st.m=Array.from({length:P.mist},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.7,ph:Math.random()*6.28}));
 st.b=[0,1].map(i=>({ph:Math.random()*100,a:-1.5708,mf:.00011*(1+i*.43)+Math.random()*.00004,mp:Math.random()*6.28,k:i?1.137:.941,c:Math.random()*6.28}));st.blend=1;st.last=-1e9;},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S,hf=P.spread*.01745/2,sw=P.sweep*.01745;
 if(m.on&&Math.hypot(m.vx,m.vy)>.6)st.last=t;
 const idle=!m.on||t-st.last>P.idle*1000;st.blend+=((idle?1:0)-st.blend)*(idle?.012:.05);
 const ox=[W/2-P.sep*W/2,W/2+P.sep*W/2],oy=H+4,beams=[];
 for(let i=0;i<2;i++){const b=st.b[i];
  b.ph+=dt*.001*P.speed*b.k*(1+.35*Math.sin(t*b.mf+b.mp)+.2*Math.sin(t*b.mf*2.3+b.c));
  const f=.75*Math.sin(b.ph)+.25*Math.sin(b.ph*1.618+b.c),sweepA=-1.5708+f*sw,follow=m.on?Math.atan2(m.y-oy,m.x-ox[i]):sweepA;
  b.a+=(follow*(1-st.blend)+sweepA*st.blend-b.a)*.1;beams.push({x:ox[i],a:b.a});}
 const L=Math.hypot(W,H)*1.15;
 for(const q of beams){const g=ctx.createLinearGradient(q.x,oy,q.x+Math.cos(q.a)*L,oy+Math.sin(q.a)*L);g.addColorStop(0,`rgba(${ink},${P.alpha*.4})`);g.addColorStop(1,`rgba(${ink},0)`);
  ctx.beginPath();ctx.moveTo(q.x,oy);ctx.lineTo(q.x+Math.cos(q.a-hf)*L,oy+Math.sin(q.a-hf)*L);ctx.lineTo(q.x+Math.cos(q.a+hf)*L,oy+Math.sin(q.a+hf)*L);ctx.closePath();ctx.fillStyle=g;ctx.fill();}
 for(const p of st.m){p.x+=Math.sin(t*.0003+p.ph)*.2;p.y+=Math.cos(t*.0004+p.ph)*.12;if(p.x>W+5)p.x=-5;if(p.x<-5)p.x=W+5;if(p.y>H+5)p.y=-5;if(p.y<-5)p.y=H+5;
  let lit=0;for(const q of beams){const a=Math.atan2(p.y-oy,p.x-q.x),d=Math.abs(Math.atan2(Math.sin(a-q.a),Math.cos(a-q.a)));if(d<hf)lit=Math.max(lit,1-d/hf);}
  ctx.fillStyle=`rgba(${ink},${P.alpha*(.08+.9*lit)})`;ctx.fillRect(p.x,p.y,p.r,p.r);}}};
