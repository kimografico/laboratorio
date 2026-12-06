// Estrellas de ocho puntas
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Estrellas de ocho puntas',desc:'Teselado de estrellas de ocho puntas (dos cuadrados girados 45°) al estilo de los zelliges. Cerca del puntero cada estrella gira hasta encajar de nuevo, con un leve desfase entre vecinas.',
params:[['sep','Separación',30,130,2,66],['size','Tamaño (%)',40,110,1,86,1],['reach','Alcance del puntero',60,400,10,200,1],['turn','Giro (°)',0,90,1,45,1],['ease','Suavizado',.02,.3,.01,.07,1],['alpha','Opacidad',.05,.9,.01,.45,1]],
init(S){const{W,H,P,st}=S;st.c=[];for(let y=P.sep/2;y<H+P.sep;y+=P.sep)for(let x=P.sep/2;x<W+P.sep;x+=P.sep)st.c.push({x,y,a:0});},
draw(S,t){const{ctx,P,st,m,ink}=S,R=P.sep*P.size/200*1.414;ctx.beginPath();
 for(const c of st.c){let tg=0;if(m.on){const d=Math.hypot(c.x-m.x,c.y-m.y),q=Math.max(0,1-d/P.reach);tg=q*q*(3-2*q)*P.turn*.01745*2;}
  c.a+=(tg-c.a)*P.ease;
  for(let s=0;s<2;s++)for(let l=0;l<2;l++){const sc=l?.55:1,ro=c.a*(l?-1:1)+s*.7854;
   for(let i=0;i<4;i++){const a=ro+.7854+i*1.5708,x=c.x+Math.cos(a)*R*sc,y=c.y+Math.sin(a)*R*sc;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}ctx.closePath();}}
 ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1;ctx.lineJoin='miter';ctx.stroke();}};
