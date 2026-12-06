// Cubos imposibles
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Cubos imposibles',desc:'Mosaico de cubos isométricos (tumbling blocks) en tres tonos planos. Una onda lenta rota qué cara es la superior en cada cubo, así que el relieve parece cambiar; el puntero acelera el giro de los cercanos.',
params:[['r','Tamaño de cubo',14,70,1,30],['wave','Onda ambiente',0,3,.1,1,1],['speed','Velocidad',0,2,.05,.4,1],['reach','Alcance del puntero',60,400,10,180,1],['edge','Líneas',0,1,.05,.5,1],['alpha','Opacidad',.05,1,.01,.7,1]],
init(S){S.st.px=-9999;S.st.py=-9999;S.st.k=0;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,R=P.r,w=R*1.7320508,tones=[.04,.2,.42],tt=t*.0003*P.speed;
 if(m.on){if(st.px<-999){st.px=m.x;st.py=m.y;}st.px+=(m.x-st.px)*.12;st.py+=(m.y-st.py)*.12;}st.k+=((m.on?1:0)-st.k)*.06;
 const ang=[-1.5708,-.5236,.5236,1.5708,2.618,3.665],ln=new Path2D();ctx.lineJoin='round';
 for(let j=-1;j*R*1.5<H+R*2;j++)for(let i=-1;i*w<W+w;i++){const cx=i*w+(j&1?w/2:0),cy=j*R*1.5;
  let s=(Math.sin(cx*.004+tt*3)+Math.sin(cy*.006-tt*2)+Math.sin((cx+cy)*.003+tt))*P.wave;
  if(st.k>.01){const d=Math.hypot(cx-st.px,cy-st.py);s+=Math.max(0,1-d/P.reach)*st.k*2.2;}
  s=((s%3)+3)%3;const v=ang.map(a=>[cx+Math.cos(a)*R,cy+Math.sin(a)*R]),faces=[[v[5],v[0],v[1]],[v[1],v[2],v[3]],[v[3],v[4],v[5]]];
  for(let f=0;f<3;f++){const q=f+s,lo=Math.floor(q)%3,fr=q-Math.floor(q),a=tones[lo]*(1-fr)+tones[(lo+1)%3]*fr,F=faces[f];
   ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(F[0][0],F[0][1]);ctx.lineTo(F[1][0],F[1][1]);ctx.lineTo(F[2][0],F[2][1]);ctx.closePath();
   ctx.fillStyle=`rgba(${ink},${a*P.alpha})`;ctx.fill();ln.moveTo(cx,cy);ln.lineTo(F[0][0],F[0][1]);ln.lineTo(F[1][0],F[1][1]);ln.lineTo(F[2][0],F[2][1]);ln.closePath();}}
 if(P.edge>0){ctx.strokeStyle=`rgba(${ink},${P.alpha*P.edge*.35})`;ctx.lineWidth=1;ctx.stroke(ln);}}};
