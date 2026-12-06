// Cometas
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Cometas',desc:'Cometas de papel (de las de cola y lazos) atadas desde abajo: el viento las hace subir, bajar y escorarse, con el hilo curvado y la cola flotando. El puntero sopla y las empuja.',
params:[['count','Cometas',1,8,1,3],['size','Tamaño',16,70,1,34],['tail','Cola (lazos)',4,26,1,14],['wind','Viento',0,1.5,.05,.7,1],['push','Empuje del puntero',0,3,.05,1.2,1],['alpha','Opacidad',.05,.9,.01,.5,1]],
init(S){const{W,H,P,st}=S;st.k=Array.from({length:P.count},(_,i)=>{const ax=W*(i+.5)/P.count,x=ax+(Math.random()-.5)*60,y=H*.4;return{ax,x,y,vx:0,vy:0,ph:Math.random()*6.28,f:.6+Math.random()*.8,rot:0,tp:Array.from({length:30},()=>[x,y])};});},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,s=P.size;ctx.lineJoin='round';ctx.lineCap='round';const col=`rgba(${ink},${P.alpha})`;
 for(const k of st.k){const tx=k.ax+Math.sin(t*.0004*k.f+k.ph)*W*.14*P.wind,ty=H*(.28+.16*Math.sin(t*.0006*k.f+k.ph*1.7)*P.wind+.1);
  let fx=(tx-k.x)*.0009,fy=(ty-k.y)*.0009;
  if(m.on){const dx=k.x-m.x,dy=k.y-m.y,d=Math.hypot(dx,dy);if(d<200){const q=(1-d/200);fx+=(dx/(d||1))*q*.05*P.push+m.vx*.004*P.push*q;fy+=(dy/(d||1))*q*.03*P.push;}}
  k.vx=(k.vx+fx)*.96;k.vy=(k.vy+fy)*.96;k.x+=k.vx;k.y+=k.vy;
  const L=Math.hypot(k.x-k.ax,k.y-(H+10)),Lm=H*.95;if(L>Lm){k.x=k.ax+(k.x-k.ax)*Lm/L;k.y=H+10+(k.y-H-10)*Lm/L;}
  k.rot+=(Math.max(-.7,Math.min(.7,k.vx*.9+Math.sin(t*.0011+k.ph)*.08))-k.rot)*.08;
  const bx=k.x+Math.sin(k.rot)*s*1.0,by=k.y+Math.cos(k.rot)*s*1.0,tp=k.tp;tp[0][0]=bx;tp[0][1]=by;const sp=s*.45;
  for(let i=1;i<P.tail;i++){const a=tp[i-1],b=tp[i];let dx=b[0]-a[0]+Math.sin(t*.004+i*.7+k.ph)*.9,dy=b[1]-a[1]+.5;const d=Math.hypot(dx,dy)||1;b[0]=a[0]+dx/d*sp;b[1]=a[1]+dy/d*sp;}
  ctx.beginPath();ctx.moveTo(k.ax,H+10);ctx.quadraticCurveTo((k.ax+k.x)/2+Math.sign(k.vx||1)*0,(H+10+k.y)/2+Math.min(60,L*.12),k.x,k.y);ctx.strokeStyle=`rgba(${ink},${P.alpha*.5})`;ctx.lineWidth=.8;ctx.stroke();
  ctx.beginPath();ctx.moveTo(tp[0][0],tp[0][1]);for(let i=1;i<P.tail;i++)ctx.lineTo(tp[i][0],tp[i][1]);ctx.lineWidth=.8;ctx.stroke();
  ctx.beginPath();for(let i=2;i<P.tail;i+=2){const a=tp[i],b=tp[i-1],nx=-(a[1]-b[1]),ny=a[0]-b[0],nl=Math.hypot(nx,ny)||1,w=s*.2;ctx.moveTo(a[0]-nx/nl*w,a[1]-ny/nl*w);ctx.lineTo(a[0]+nx/nl*w,a[1]+ny/nl*w);ctx.lineTo(a[0]+(b[0]-a[0])*.0,a[1]+s*.18);ctx.closePath();}
  ctx.fillStyle=`rgba(${ink},${P.alpha*.4})`;ctx.fill();
  ctx.save();ctx.translate(k.x,k.y);ctx.rotate(-k.rot);ctx.beginPath();ctx.moveTo(0,-s*1.1);ctx.lineTo(s*.7,-s*.2);ctx.lineTo(0,s);ctx.lineTo(-s*.7,-s*.2);ctx.closePath();ctx.fillStyle=`rgba(${ink},${P.alpha*.15})`;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-s*1.1);ctx.lineTo(0,s);ctx.moveTo(-s*.7,-s*.2);ctx.lineTo(s*.7,-s*.2);ctx.lineWidth=.7;ctx.stroke();ctx.restore();}}};
