// Rutas aéreas
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Rutas aéreas',desc:'Mapa de rutas: arcos entre ciudades con un avión que los recorre dejando estela. Los arcos se desvanecen al llegar. La ciudad más cercana al puntero se convierte en nodo y sale más tráfico de ella; el clic añade una ciudad.',
params:[['cities','Ciudades',5,40,1,16],['flights','Vuelos simultáneos',2,40,1,12],['arc','Curvatura',0,.6,.02,.28,1],['speed','Velocidad',.05,1,.01,.25,1],['trail','Estela',.05,.8,.01,.3,1],['alpha','Opacidad',.05,.9,.01,.55,1]],
newF(S,i){const{P,st,m}=S,c=st.c;let a=Math.floor(Math.random()*c.length);
 if(m.on&&Math.random()<.5){let best=1e9;c.forEach((q,k)=>{const d=Math.hypot(q.x-m.x,q.y-m.y);if(d<best){best=d;a=k;}});st.hub=a;}
 let b=Math.floor(Math.random()*c.length);if(b===a)b=(b+1)%c.length;return{a,b,s:Math.random()<.5?1:-1,p:0,v:.6+Math.random()*.8,f:1};},
init(S){const{W,H,P,st}=S;st.c=Array.from({length:P.cities},()=>({x:W*(.06+.88*Math.random()),y:H*(.08+.84*Math.random()),ph:Math.random()*6.28}));st.hub=-1;st.f=[];for(let i=0;i<P.flights;i++){const f=this.newF(S);f.p=Math.random();st.f.push(f);}},
click(S,x,y){S.st.c.push({x,y,ph:0});},
draw(S,t,dt){const{ctx,P,st,m,ink}=S,c=st.c;while(st.f.length<P.flights)st.f.push(this.newF(S));st.f.length=Math.min(st.f.length,P.flights);
 for(let i=0;i<st.f.length;i++){let f=st.f[i];f.p+=dt/1000*P.speed*f.v;if(f.p>=1)f.f-=dt/900;if(f.f<=0){st.f[i]=f=this.newF(S);}
  const A=c[f.a],B=c[f.b],mx=(A.x+B.x)/2,my=(A.y+B.y)/2,dx=B.x-A.x,dy=B.y-A.y,len=Math.hypot(dx,dy)||1,cx=mx-dy/len*len*P.arc*f.s,cy=my+dx/len*len*P.arc*f.s,pp=Math.min(1,f.p);
  const pt=u=>[(1-u)*(1-u)*A.x+2*u*(1-u)*cx+u*u*B.x,(1-u)*(1-u)*A.y+2*u*(1-u)*cy+u*u*B.y];
  ctx.beginPath();let q=pt(0);ctx.moveTo(q[0],q[1]);for(let k=1;k<=28;k++){q=pt(k/28);ctx.lineTo(q[0],q[1]);}ctx.setLineDash([2,5]);ctx.strokeStyle=`rgba(${ink},${P.alpha*.3*Math.max(0,f.f)})`;ctx.lineWidth=1;ctx.stroke();ctx.setLineDash([]);
  const t0=Math.max(0,pp-P.trail);ctx.beginPath();q=pt(t0);ctx.moveTo(q[0],q[1]);for(let k=1;k<=12;k++){q=pt(t0+(pp-t0)*k/12);ctx.lineTo(q[0],q[1]);}ctx.strokeStyle=`rgba(${ink},${P.alpha*Math.max(0,f.f)})`;ctx.lineWidth=1.8;ctx.stroke();
  ctx.beginPath();ctx.arc(q[0],q[1],2.6,0,6.2832);ctx.fillStyle=`rgba(${ink},${P.alpha*Math.max(0,f.f)})`;ctx.fill();}
 ctx.beginPath();for(let k=0;k<c.length;k++){const q=c[k],hub=k===st.hub&&m.on,r=hub?5:3;ctx.moveTo(q.x+r,q.y);ctx.arc(q.x,q.y,r,0,6.2832);}
 ctx.fillStyle=`rgba(${ink},${P.alpha})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha*.5})`;ctx.stroke();
 if(m.on&&st.hub>=0&&c[st.hub]){const q=c[st.hub],pr=(t*.0012)%1;ctx.beginPath();ctx.arc(q.x,q.y,8+pr*18,0,6.2832);ctx.strokeStyle=`rgba(${ink},${P.alpha*(1-pr)})`;ctx.stroke();}}};
