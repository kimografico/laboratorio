// Radiolarios
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Radiolarios',desc:'Plancton microscópico de simetría radial que deriva despacio en dos profundidades; el puntero los aparta y los hace girar un poco más rápido.',
params:[['count','Cantidad',3,40,1,14],['size','Tamaño',16,80,1,40],['spikes','Espinas',6,24,1,12],['spin','Giro',0,3,.05,1,1],['drift','Caída',0,.6,.01,.12,1],['alpha','Opacidad',.05,.8,.01,.4,1]],
init(S){const{W,H,P,st}=S;st.o=Array.from({length:P.count},()=>{const z=.45+.55*Math.random();return{x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,a:Math.random()*6.28,w:(Math.random()-.5)*.0012,n:Math.max(5,Math.round(P.spikes*(.6+.8*Math.random()))),z,ph:Math.random()*6.28,b:0};}).sort((a,b)=>a.z-b.z);},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S;ctx.lineCap='round';
 for(const o of st.o){const R=P.size*o.z;
  if(m.on){const dx=o.x-m.x,dy=o.y-m.y,d=Math.hypot(dx,dy);if(d<200&&d>1){const f=(1-d/200)*.05;o.vx+=dx/d*f;o.vy+=dy/d*f;o.b+=(1-d/200)*.004;}}
  o.vx*=.97;o.vy*=.97;o.b*=.97;
  o.x+=o.vx+Math.cos(t*.0003+o.ph)*.12*o.z;o.y+=o.vy+P.drift*o.z;o.a+=(o.w*P.spin+o.b)*dt*.06;
  if(o.y>H+R){o.y=-R;o.x=Math.random()*W;}if(o.x>W+R)o.x=-R;if(o.x<-R)o.x=W+R;
  ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a);ctx.beginPath();
  ctx.moveTo(R*.3,0);ctx.arc(0,0,R*.3,0,6.2832);ctx.moveTo(R*.14,0);ctx.arc(0,0,R*.14,0,6.2832);
  for(let i=0;i<o.n;i++){const a=i*6.2832/o.n,c=Math.cos(a),s=Math.sin(a);
   ctx.moveTo(c*R*.3,s*R*.3);ctx.lineTo(c*R*.92,s*R*.92);ctx.moveTo(c*R+R*.05,s*R);ctx.arc(c*R,s*R,R*.05,0,6.2832);
   const a2=a+3.1416/o.n,c2=Math.cos(a2),s2=Math.sin(a2);
   ctx.moveTo(c*R*.6,s*R*.6);ctx.lineTo(c2*R*.52,s2*R*.52);ctx.lineTo(Math.cos(a+6.2832/o.n)*R*.6,Math.sin(a+6.2832/o.n)*R*.6);}
  ctx.strokeStyle=`rgba(${ink},${P.alpha*(.4+.6*o.z)})`;ctx.lineWidth=1;ctx.stroke();ctx.restore();}}};
