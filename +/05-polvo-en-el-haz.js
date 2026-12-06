// Polvo en el haz
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Polvo en el haz',desc:'Partículas de polvo flotando que solo se ven al cruzar un haz de luz oblicuo. El puntero orienta el haz con suavidad y remueve el polvo cercano.',
params:[['count','Partículas',100,1500,50,550],['width','Anchura del haz',80,600,10,260,1],['size','Tamaño',.6,3,.1,1.4,1],['drift','Deriva',0,1.5,.05,.5,1],['beam','Brillo del haz',0,.2,.005,.06,1],['alpha','Opacidad',.1,1,.01,.7,1]],
init(S){const{W,H,P,st}=S;st.p=Array.from({length:P.count},()=>({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,r:.5+Math.random(),ph:Math.random()*6.28}));st.tx=W*.3;st.ty=H;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S;
 if(m.on){st.tx+=(m.x-st.tx)*.03;st.ty+=(m.y-st.ty)*.03;}else{st.tx+=(W*.3+Math.sin(t*.0002)*W*.1-st.tx)*.01;st.ty+=(H-st.ty)*.01;}
 const ox=W*.85,oy=-40,ax=st.tx-ox,ay=st.ty-oy,L=Math.hypot(ax,ay),ux=ax/L,uy=ay/L,nx=-uy,ny=ux,w0=P.width*.12,w1=P.width,ext=Math.max(W,H)*1.6/L;
 const ex=ox+ax*ext,ey=oy+ay*ext,wf=w0+(w1-w0)*ext;
 if(P.beam>0){const g=ctx.createLinearGradient(ox,oy,ex,ey);g.addColorStop(0,`rgba(${ink},${P.beam})`);g.addColorStop(1,`rgba(${ink},0)`);
  ctx.beginPath();ctx.moveTo(ox+nx*w0/2,oy+ny*w0/2);ctx.lineTo(ex+nx*wf/2,ey+ny*wf/2);ctx.lineTo(ex-nx*wf/2,ey-ny*wf/2);ctx.lineTo(ox-nx*w0/2,oy-ny*w0/2);ctx.closePath();ctx.fillStyle=g;ctx.fill();}
 ctx.fillStyle=`rgb(${ink})`;
 for(const p of st.p){
  p.vx+=Math.sin(p.y*.008+t*.0004+p.ph)*.004*P.drift;p.vy+=Math.cos(p.x*.008+t*.0005+p.ph)*.004*P.drift-.0008*P.drift;
  if(m.on){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<120&&d>1){const f=(1-d/120)*.12;p.vx+=dx/d*f;p.vy+=dy/d*f;}}
  p.vx*=.97;p.vy*=.97;p.x+=p.vx;p.y+=p.vy;
  if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;if(p.y<-5)p.y=H+5;if(p.y>H+5)p.y=-5;
  const vx=p.x-ox,vy=p.y-oy,s=Math.max(0,(vx*ux+vy*uy)/L),perp=Math.abs(vx*nx+vy*ny),half=(w0+(w1-w0)*s)/2;
  const lit=Math.max(0,1-perp/half),tw=.75+.25*Math.sin(t*.002+p.ph);
  ctx.globalAlpha=P.alpha*(.06+.94*lit*lit)*tw*Math.max(0,1-s*.5);
  ctx.beginPath();ctx.arc(p.x,p.y,P.size*p.r*(.7+.5*lit),0,6.2832);ctx.fill();}}};
