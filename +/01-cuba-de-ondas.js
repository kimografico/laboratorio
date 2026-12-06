// Cuba de ondas
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Cuba de ondas',desc:'Cuba de ondas de puntos: la altura de la superficie se ve como punto lleno (cresta) o anillo (valle). El puntero agita el agua y el clic suelta una gota grande.',
params:[['sep','Separación',6,26,1,12],['c2','Velocidad de onda',.05,.6,.01,.35,1],['damp','Amortiguación',.95,.999,.001,.985,1],['drops','Gotas por segundo',0,3,.1,.3,1],['push','Fuerza del puntero',.5,8,.1,3,1],['alpha','Opacidad',.05,.8,.01,.4,1]],
init(S){const{W,H,P,st}=S;st.c=Math.ceil(W/P.sep)+1;st.r=Math.ceil(H/P.sep)+1;const n=st.c*st.r;st.h=new Float32Array(n);st.p=new Float32Array(n);st.n=new Float32Array(n);},
bump(S,x,y,a){const{P,st}=S,ci=Math.round(x/P.sep),cj=Math.round(y/P.sep);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=ci+i,Y=cj+j;if(X<0||Y<0||X>=st.c||Y>=st.r)continue;st.h[Y*st.c+X]+=a*Math.exp(-(i*i+j*j)/2);}},
click(S,x,y){this.bump(S,x,y,-4);},
draw(S,t,dt){const{ctx,P,st,m,ink}=S,{c,r,h,p,n}=st;
 if(Math.random()<P.drops*dt/1000)this.bump(S,Math.random()*S.W,Math.random()*S.H,2.5);
 if(m.on)this.bump(S,m.x,m.y,P.push*.12*(.3+Math.min(1,Math.hypot(m.vx,m.vy)/20)));
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const k=j*c+i,v=h[k];
  const l=h[j*c+Math.max(i-1,0)],rr=h[j*c+Math.min(i+1,c-1)],u=h[Math.max(j-1,0)*c+i],d=h[Math.min(j+1,r-1)*c+i];
  n[k]=(2*v-p[k]+P.c2*(l+rr+u+d-4*v))*P.damp;}
 st.p=h;st.h=n;st.n=p;
 const H2=st.h;ctx.beginPath();const ring=new Path2D();
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const v=H2[j*c+i],R=P.sep*.5*Math.min(1,.1+Math.abs(v)*.9),x=i*P.sep,y=j*P.sep;
  if(v>=0){ctx.moveTo(x+R,y);ctx.arc(x,y,R,0,6.2832);}else{ring.moveTo(x+R,y);ring.arc(x,y,R,0,6.2832);}}
 const col=`rgba(${ink},${P.alpha})`;ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1;ctx.stroke(ring);}};
