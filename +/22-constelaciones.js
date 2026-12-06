// Constelaciones
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Constelaciones',desc:'Estrellas que parpadean y derivan muy despacio, unidas por líneas finas cuando se acercan entre sí. El puntero se une a las estrellas cercanas y las atrae suavemente, como si dibujara una constelación.',
params:[['count','Estrellas',30,300,5,130],['link','Distancia de enlace',50,260,5,120,1],['speed','Deriva',0,1.5,.05,.35,1],['reach','Alcance del puntero',60,400,10,200,1],['pull','Atracción',0,1,.02,.25,1],['alpha','Opacidad',.05,1,.01,.6,1]],
init(S){const{W,H,P,st}=S;st.s=Array.from({length:P.count},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5),vy:(Math.random()-.5),r:.6+Math.random()*1.8,ph:Math.random()*6.28}));},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,s=st.s,n=s.length,D=P.link;
 for(const a of s){a.x+=a.vx*P.speed*.4;a.y+=a.vy*P.speed*.4;if(m.on){const dx=m.x-a.x,dy=m.y-a.y,d=Math.hypot(dx,dy);if(d<P.reach&&d>20){a.x+=dx/d*P.pull*(1-d/P.reach)*.8;a.y+=dy/d*P.pull*(1-d/P.reach)*.8;}}
  if(a.x<-10)a.x=W+10;if(a.x>W+10)a.x=-10;if(a.y<-10)a.y=H+10;if(a.y>H+10)a.y=-10;}
 ctx.lineWidth=.8;
 for(let i=0;i<n;i++){const a=s[i];for(let j=i+1;j<n;j++){const b=s[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<D*D){const q=1-Math.sqrt(d2)/D;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(${ink},${P.alpha*q*.55})`;ctx.stroke();}}
  if(m.on){const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy);if(d<P.reach){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(m.x,m.y);ctx.strokeStyle=`rgba(${ink},${P.alpha*(1-d/P.reach)*.8})`;ctx.stroke();}}}
 ctx.beginPath();for(const a of s){const r=a.r*(.75+.25*Math.sin(t*.002+a.ph));ctx.moveTo(a.x+r,a.y);ctx.arc(a.x,a.y,r,0,6.2832);}
 ctx.fillStyle=`rgba(${ink},${P.alpha})`;ctx.fill();}};
