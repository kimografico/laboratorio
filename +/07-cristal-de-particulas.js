// Cristal de partículas
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Cristal de partículas',desc:'Partículas con repulsión a corta distancia y cohesión débil que se empaquetan en cristales hexagonales. Sube la temperatura para fundirlos; el puntero los empuja y los desordena.',
params:[['count','Partículas',60,400,10,220],['gap','Distancia ideal',14,50,1,26],['cohesion','Cohesión',0,.1,.002,.03,1],['temp','Temperatura',0,.5,.01,.06,1],['grav','Gravedad',0,.06,.002,0,1],['radius','Radio del puntero',40,300,10,140,1],['alpha','Opacidad',.1,.9,.01,.5,1]],
init(S){const{W,H,P,st}=S;st.p=Array.from({length:P.count},()=>({x:W*.2+Math.random()*W*.6,y:H*.2+Math.random()*H*.6,vx:0,vy:0}));},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,p=st.p,n=p.length,d0=P.gap,rc=d0*2.2,r0=d0*.36;
 for(let i=0;i<n;i++){const a=p[i];let fx=0,fy=P.grav;
  for(let j=0;j<n;j++){if(i===j)continue;const b=p[j],dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2>rc*rc||d2<1e-6)continue;
   const d=Math.sqrt(d2),f=d<d0?(d-d0)*.05:P.cohesion*Math.sin(3.1416*(d-d0)/(rc-d0));fx+=f*dx/d;fy+=f*dy/d;}
  if(m.on){const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy);if(d<P.radius&&d>1){const f=(1-d/P.radius)*1.2;fx+=dx/d*f;fy+=dy/d*f;}}
  a.vx=(a.vx+fx+(Math.random()-.5)*P.temp)*.9;a.vy=(a.vy+fy+(Math.random()-.5)*P.temp)*.9;}
 ctx.beginPath();
 for(const a of p){a.x+=a.vx;a.y+=a.vy;
  if(a.x<r0){a.x=r0;a.vx*=-.5;}if(a.x>W-r0){a.x=W-r0;a.vx*=-.5;}if(a.y<r0){a.y=r0;a.vy*=-.5;}if(a.y>H-r0){a.y=H-r0;a.vy*=-.5;}
  ctx.moveTo(a.x+r0,a.y);ctx.arc(a.x,a.y,r0,0,6.2832);}
 ctx.fillStyle=`rgba(${ink},${P.alpha*.25})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1;ctx.stroke();}};
