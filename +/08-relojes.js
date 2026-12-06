// Relojes
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Relojes',desc:'Rejilla de relojes cuyas agujas dibujan una onda lenta (la horaria gira 12 veces más despacio que la minutera). Cerca del puntero apuntan hacia él, en ángulo recto una con otra.',
params:[['sep','Separación',36,120,2,66],['speed','Velocidad de onda',0,2,.05,.5,1],['reach','Alcance del puntero',100,500,10,240,1],['ease','Suavizado',.02,.3,.01,.08,1],['face','Esfera (0/1)',0,1,1,1,1],['alpha','Opacidad',.05,.9,.01,.4,1]],
init(S){const{W,H,P,st}=S;st.c=[];for(let y=P.sep/2;y<H+P.sep;y+=P.sep)for(let x=P.sep/2;x<W+P.sep;x+=P.sep)st.c.push({x,y,u:1,v:0,hu:1,hv:0});},
draw(S,t){const{ctx,P,st,m,ink}=S,R=P.sep*.4,tt=t*.0004*P.speed;ctx.beginPath();
 for(const c of st.c){let am=Math.sin(c.x*.006+tt)*3.1416+Math.cos(c.y*.008-tt*.8)*3.1416,ah=am/12,k=0;
  if(m.on){const dx=m.x-c.x,dy=m.y-c.y,d=Math.hypot(dx,dy);k=Math.max(0,1-d/P.reach);k=k*k*(3-2*k);if(k>0){const a=Math.atan2(dy,dx);am=a;ah=a+1.5708;}}
  const e=P.ease*(k>0?1.5:.5);
  c.u+=(Math.cos(am)-c.u)*e;c.v+=(Math.sin(am)-c.v)*e;c.hu+=(Math.cos(ah)-c.hu)*e;c.hv+=(Math.sin(ah)-c.hv)*e;
  const lm=Math.hypot(c.u,c.v)||1,lh=Math.hypot(c.hu,c.hv)||1;
  if(P.face){ctx.moveTo(c.x+R,c.y);ctx.arc(c.x,c.y,R,0,6.2832);}
  ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+c.u/lm*R*.85,c.y+c.v/lm*R*.85);
  ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+c.hu/lh*R*.55,c.y+c.hv/lh*R*.55);}
 ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1.2;ctx.lineCap='round';ctx.stroke();}};
