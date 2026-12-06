// Sifonóforos
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Sifonóforos',desc:'Colonias de zooides en cadena, como los sifonóforos de aguas profundas: una cabeza serpentea, el resto la sigue y una onda de latido recorre la cadena. Evitan al puntero.',
params:[['chains','Colonias',1,8,1,3],['len','Zooides por colonia',20,100,1,55],['gap','Separación',5,20,1,10],['speed','Velocidad',.1,2,.05,.6,1],['wave','Latido',0,3,.1,1,1],['alpha','Opacidad',.05,.8,.01,.45,1]],
init(S){const{W,H,P,st}=S;st.c=Array.from({length:P.chains},(_,k)=>{const z=.55+.45*Math.random(),x=Math.random()*W,y=Math.random()*H,th=Math.random()*6.28;
 return{z,th,ph:Math.random()*6.28,k:.5+Math.random(),p:Array.from({length:P.len},(_,i)=>({x:x-Math.cos(th)*i*P.gap*z,y:y-Math.sin(th)*i*P.gap*z}))};});},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S;ctx.lineCap='round';ctx.lineJoin='round';
 for(const c of st.c){const h=c.p[0],g=P.gap*c.z;
  c.th+=Math.sin(t*.0006*c.k+c.ph)*.02;
  if(m.on){const dx=h.x-m.x,dy=h.y-m.y,d=Math.hypot(dx,dy);if(d<220){const want=Math.atan2(dy,dx);let df=Math.atan2(Math.sin(want-c.th),Math.cos(want-c.th));c.th+=df*(1-d/220)*.06;}}
  const mg=60;if(h.x<mg||h.x>W-mg||h.y<mg||h.y>H-mg){const want=Math.atan2(H/2-h.y,W/2-h.x);c.th+=Math.atan2(Math.sin(want-c.th),Math.cos(want-c.th))*.03;}
  h.x+=Math.cos(c.th)*P.speed*c.z;h.y+=Math.sin(c.th)*P.speed*c.z;
  for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy)||1;b.x=a.x+dx/d*g;b.y=a.y+dy/d*g;}
  const col=`rgba(${ink},${P.alpha*(.5+.5*c.z)})`;
  ctx.beginPath();ctx.moveTo(h.x,h.y);for(let i=1;i<c.p.length;i++)ctx.lineTo(c.p[i].x,c.p[i].y);
  ctx.strokeStyle=col;ctx.lineWidth=.8;ctx.stroke();
  ctx.beginPath();const n=c.p.length;
  for(let i=0;i<n;i++){const q=c.p[i],f=i/n,base=i<7?g*(.9-i*.08):g*(.5-.25*f),r=Math.max(.8,base*(.75+.25*Math.sin(i*.55-t*.004*P.wave)));ctx.moveTo(q.x+r,q.y);ctx.arc(q.x,q.y,r,0,6.2832);}
  ctx.stroke();ctx.fillStyle=`rgba(${ink},${P.alpha*.18*c.z})`;ctx.fill();}}};
