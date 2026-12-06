// Orilla
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Orilla',desc:'Vista aérea de la orilla: el agua sube y baja por la arena dejando bandas de arena mojada que se van secando. La línea de la orilla es una franja blanca gruesa de anchura irregular. El puntero atrae el agua hacia sí al pasar.',
params:[['lines','Líneas de agua',3,14,1,7],['swash','Alcance de la ola',40,300,5,140,1],['speed','Velocidad',.1,2,.05,.6,1],['wobble','Irregularidad de la línea',0,60,1,24,1],['thick','Grosor de la orilla',3,40,1,14,1],['irr','Irregularidad del grosor',0,1,.05,.7,1],['pull','Atracción del puntero',0,160,2,70,1],['alpha','Opacidad',.05,.9,.01,.5,1]],
init(S){S.st.k=0;S.st.px=S.W/2;S.st.py=S.H/2;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,step=8,n=Math.ceil(W/step)+1,N=P.lines,base=H*.42;
 if(m.on){st.px+=(m.x-st.px)*.1;st.py+=(m.y-st.py)*.1;}st.k+=((m.on?1:0)-st.k)*.05;
 const ph=t*.0007*P.speed;
 for(let k=0;k<N;k++){const lag=k*.55,wv=Math.sin(ph-lag),amp=P.swash*(1-k*.045),off=k*H*.035,pts=new Float32Array(n);
  for(let i=0;i<n;i++){const x=i*step;let y=base+off+amp*(.5+.5*wv)+Math.sin(x*.011+k*1.3+ph*.6)*P.wobble*.6+Math.sin(x*.029-k+ph)*P.wobble*.3;
   const dx=(x-st.px)/260,dy=(y-st.py)/(H*.3);y+=(st.py-y)*Math.min(.9,P.pull/110)*st.k*Math.exp(-dx*dx/2-dy*dy/2);pts[i]=y;}
  for(let it=0;it<3;it++)for(let i=1;i<n-1;i++)pts[i]=(pts[i-1]+2*pts[i]+pts[i+1])/4;
  ctx.beginPath();ctx.moveTo(0,0);for(let i=0;i<n;i++)ctx.lineTo(i*step,pts[i]);ctx.lineTo(W,0);ctx.closePath();
  ctx.fillStyle=`rgba(${ink},${P.alpha*(k?.035:.07)})`;ctx.fill();
  if(k>0){ctx.beginPath();for(let i=0;i<n;i++){if(i)ctx.lineTo(i*step,pts[i]);else ctx.moveTo(0,pts[i]);}
   ctx.strokeStyle=`rgba(${ink},${P.alpha*.5*(1-k/N)*(wv>0?1:.75)})`;ctx.lineWidth=1;ctx.stroke();}
  else{const top=[],bot=[];for(let i=0;i<n;i++){const x=i*step,u=.5+.5*(.6*Math.sin(x*.017+ph*.5)+.4*Math.sin(x*.047-ph*1.1)),w=Math.max(.5,P.thick*(1-P.irr*(1-u)));top.push([x,pts[i]-w/2]);bot.push([x,pts[i]+w/2]);}
   ctx.beginPath();ctx.moveTo(top[0][0],top[0][1]);for(const q of top)ctx.lineTo(q[0],q[1]);for(let i=n-1;i>=0;i--)ctx.lineTo(bot[i][0],bot[i][1]);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.95)';ctx.fill();}}}};
