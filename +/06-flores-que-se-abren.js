// Flores que se abren
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Flores que se abren',desc:'Rejilla de capullos que se abren como flores de pétalos al acercarse el puntero, girando un poco, y se cierran despacio al alejarse.',
params:[['sep','Separación',40,130,2,72],['petals','Pétalos',3,12,1,6],['reach','Alcance del puntero',80,400,10,200,1],['ease','Suavizado',.01,.2,.005,.05,1],['spin','Giro al abrir',0,2,.05,.6,1],['alpha','Opacidad',.05,.8,.01,.45,1]],
init(S){const{W,H,P,st}=S;st.f=[];for(let y=P.sep/2;y<H+P.sep;y+=P.sep)for(let x=P.sep/2;x<W+P.sep;x+=P.sep)st.f.push({x,y,o:0,a:Math.random()*6.28,ph:Math.random()*6.28});},
draw(S,t){const{ctx,P,st,m,ink}=S,R0=P.sep*.46,n=P.petals;ctx.lineJoin='round';ctx.beginPath();
 for(const f of st.f){let tg=.12+.05*Math.sin(t*.0008+f.ph);
  if(m.on){const d=Math.hypot(f.x-m.x,f.y-m.y),q=Math.max(0,1-d/P.reach);tg=Math.max(tg,q*q*(3-2*q));}
  f.o+=(tg-f.o)*P.ease;const R=R0*(.12+.88*f.o),rot=f.a+f.o*P.spin*2;
  for(let i=0;i<=48;i++){const th=i/48*6.2832,r=R*(.2+.8*Math.pow(Math.abs(Math.cos(n*th/2)),1.4)),x=f.x+Math.cos(th+rot)*r,y=f.y+Math.sin(th+rot)*r;
   if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
  ctx.closePath();}
 ctx.fillStyle=`rgba(${ink},${P.alpha*.2})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1;ctx.stroke();}};
