// Punto de jersey
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Punto de jersey',desc:'Tejido de punto liso: filas de puntos en V que se hinchan y se estiran alrededor del puntero, como una lana estirada con el dedo, con un leve ondular ambiental.',
params:[['sw','Ancho de punto',8,34,1,16],['ratio','Proporción alto/ancho',.6,1.6,.05,.95],['bulge','Hinchado',0,70,1,26,1],['radius','Radio',60,320,5,150,1],['wave','Ondulación',0,4,.1,1.2,1],['alpha','Opacidad',.05,.9,.01,.4,1]],
init(S){const{W,H,P,st}=S;st.px=-9999;st.py=-9999;st.k=0;st.c=Math.ceil(W/P.sw)+2;st.r=Math.ceil(H/(P.sw*P.ratio))+2;},
draw(S,t){const{ctx,P,st,m,ink}=S,sw=P.sw,sh=sw*P.ratio,R=P.radius;
 if(m.on){if(st.px<-999){st.px=m.x;st.py=m.y;}st.px+=(m.x-st.px)*.1;st.py+=(m.y-st.py)*.1;}st.k+=((m.on?1:0)-st.k)*.06;
 const tt=t*.0006,f=(x,y)=>{const dx=x-st.px,dy=y-st.py,d=Math.hypot(dx,dy),g=d<R*2.2?Math.exp(-d*d/(2*R*R/2.2))*P.bulge*st.k:0,ux=d>1?dx/d:0,uy=d>1?dy/d:0;
  return[x+ux*g+Math.sin(y*.02+tt)*P.wave,y+uy*g+Math.cos(x*.02-tt)*P.wave];};
 ctx.beginPath();
 for(let j=-1;j<st.r;j++)for(let i=-1;i<st.c;i++){const x=i*sw,y=j*sh,a=f(x-sw*.5,y-sh*.5),b=f(x-sw*.46,y+sh*.1),c=f(x,y+sh*.5),d=f(x+sw*.46,y+sh*.1),e=f(x+sw*.5,y-sh*.5);
  ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]);ctx.moveTo(e[0],e[1]);ctx.quadraticCurveTo(d[0],d[1],c[0],c[1]);}
 ctx.lineCap='round';ctx.lineWidth=sw*.3;ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.stroke();}};
