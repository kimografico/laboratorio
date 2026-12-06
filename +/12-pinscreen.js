// Pinscreen
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Pinscreen',desc:'Pantalla de pines como el juguete de moldear la mano: el puntero empuja los pines hacia arriba y deja su huella en relieve, que se alisa poco a poco.',
params:[['sep','Separación',9,40,1,18],['radius','Radio de presión',30,200,5,90,1],['relax','Relajación',.002,.05,.002,.012,1],['lift','Altura',4,40,1,16,1],['amb','Onda ambiente',0,1,.05,.25,1],['alpha','Opacidad',.1,1,.01,.55,1]],
init(S){const{W,H,P,st}=S;st.c=Math.ceil(W/P.sep)+1;st.r=Math.ceil(H/P.sep)+1;st.h=new Float32Array(st.c*st.r);},
click(S,x,y){const{P,st}=S;for(let j=0;j<st.r;j++)for(let i=0;i<st.c;i++){const d=Math.hypot(i*P.sep-x,j*P.sep-y)/(P.radius*1.8);if(d<1)st.h[j*st.c+i]=Math.max(st.h[j*st.c+i],1-d*d);}},
draw(S,t){const{ctx,P,st,m,ink}=S,{c,r,h}=st,sep=P.sep,B=[new Path2D(),new Path2D(),new Path2D(),new Path2D()],ln=new Path2D(),pr=P.radius;
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const k=j*c+i,x=i*sep,y=j*sep;
  if(m.on){const d=Math.hypot(x-m.x,y-m.y);if(d<pr){const q=1-d/pr,v=q*q*(3-2*q);if(v>h[k])h[k]+=(v-h[k])*.35;}}
  h[k]*=1-P.relax;
  const a=P.amb*.12*(1+Math.sin(x*.012+y*.009+t*.0008)),v=Math.min(1,h[k]+a),H=v*P.lift,ox=x-H*.7,oy=y-H*.9,rr=sep*(.16+.1*v);
  ln.moveTo(x,y);ln.lineTo(ox,oy);const b=B[Math.min(3,Math.floor(v*4))];b.moveTo(ox+rr,oy);b.arc(ox,oy,rr,0,6.2832);}
 ctx.strokeStyle=`rgba(${ink},${P.alpha*.25})`;ctx.lineWidth=1;ctx.stroke(ln);
 for(let q=0;q<4;q++){ctx.fillStyle=`rgba(${ink},${P.alpha*(.25+.25*q)})`;ctx.fill(B[q]);}}};
