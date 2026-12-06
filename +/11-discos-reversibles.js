// Discos reversibles
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Discos reversibles',desc:'Panel de discos que giran sobre su eje mostrando una cara llena y otra hueca, como un display electromecánico. Una onda lenta los voltea y el puntero los deja llenos a su paso.',
params:[['sep','Separación',16,70,1,34],['size','Diámetro (%)',30,100,1,78],['speed','Velocidad de onda',0,2,.05,.5,1],['reach','Alcance del puntero',40,300,5,120,1],['ease','Giro (suavizado)',.02,.3,.01,.09,1],['alpha','Opacidad',.05,1,.01,.5,1]],
init(S){const{W,H,P,st}=S;st.d=[];for(let y=P.sep/2;y<H+P.sep;y+=P.sep)for(let x=P.sep/2;x<W+P.sep;x+=P.sep)st.d.push({x,y,f:1});},
draw(S,t){const{ctx,P,st,m,ink}=S,R=P.sep*P.size/200,tt=t*.0003*P.speed;ctx.beginPath();const ring=new Path2D();
 for(const d of st.d){let T=(Math.sin(d.x*.007+tt)+Math.sin(d.y*.009-tt*1.3)+Math.sin((d.x+d.y)*.005+tt*.7))>1.1?0:1;
  if(m.on&&Math.hypot(d.x-m.x,d.y-m.y)<P.reach)T=0;
  d.f+=(T-d.f)*P.ease;const w=Math.max(.04,Math.abs(Math.cos(d.f*3.1416)))*R;
  if(d.f<.5){ctx.moveTo(d.x+w,d.y);ctx.ellipse(d.x,d.y,w,R,0,0,6.2832);}else{ring.moveTo(d.x+w,d.y);ring.ellipse(d.x,d.y,w,R,0,0,6.2832);}}
 ctx.fillStyle=`rgba(${ink},${P.alpha})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1;ctx.stroke(ring);}};
