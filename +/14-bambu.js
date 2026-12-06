// Bambú
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Bambú',desc:'Cañas de bambú segmentadas, con nudos, que se mecen con el viento en dos profundidades. El puntero las dobla al pasar y vuelven con un rebote suave.',
params:[['count','Cañas',6,40,1,18],['height','Altura (%)',40,100,1,85],['width','Grosor',3,22,1,10],['wind','Viento',0,.6,.01,.2,1],['push','Empuje del puntero',0,1.2,.05,.6,1],['alpha','Opacidad',.05,.9,.01,.45,1]],
init(S){const{W,H,P,st}=S;st.s=Array.from({length:P.count},()=>{const z=.5+.5*Math.random();return{x:Math.random()*W,z,h:H*P.height/100*(.55+.45*Math.random()),n:7+Math.floor(Math.random()*6),a:0,v:0,ph:Math.random()*6.28,lean:(Math.random()-.5)*.05};}).sort((a,b)=>a.z-b.z);},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S;ctx.lineCap='round';
 for(const b of st.s){const w=P.width*b.z;let tg=Math.sin(t*.0006+b.ph+b.x*.004)*P.wind+Math.sin(t*.0017+b.ph)*P.wind*.3;
  if(m.on&&m.y>H-b.h*1.05){const dx=b.x-m.x,g=Math.exp(-dx*dx/(2*110*110));tg+=Math.sign(dx||1)*P.push*g;}
  b.v+=(tg-b.a)*.03;b.v*=.9;b.a+=b.v;
  const pts=[[b.x,H+4]];let x=b.x,y=H+4,ang=-1.5708+b.lean;const L=b.h/b.n;
  for(let j=1;j<=b.n;j++){ang=-1.5708+b.lean+b.a*Math.pow(j/b.n,1.6);x+=Math.cos(ang)*L;y+=Math.sin(ang)*L;pts.push([x,y,ang]);}
  const l=[],rr=[];for(let j=0;j<pts.length;j++){const a=j?pts[j][2]:-1.5708+b.lean,nx=-Math.sin(a),ny=Math.cos(a),ww=w/2*(1-.35*j/pts.length);l.push([pts[j][0]+nx*ww,pts[j][1]+ny*ww]);rr.push([pts[j][0]-nx*ww,pts[j][1]-ny*ww]);}
  ctx.beginPath();ctx.moveTo(l[0][0],l[0][1]);for(const q of l)ctx.lineTo(q[0],q[1]);for(let j=rr.length-1;j>=0;j--)ctx.lineTo(rr[j][0],rr[j][1]);ctx.closePath();
  ctx.fillStyle=`rgba(${ink},${P.alpha*.15*b.z})`;ctx.fill();
  ctx.beginPath();ctx.moveTo(l[0][0],l[0][1]);for(const q of l)ctx.lineTo(q[0],q[1]);ctx.moveTo(rr[0][0],rr[0][1]);for(const q of rr)ctx.lineTo(q[0],q[1]);
  for(let j=1;j<pts.length;j++){const o=w*.12;ctx.moveTo(l[j][0]+(l[j][0]-rr[j][0])*.12,l[j][1]+(l[j][1]-rr[j][1])*.12);ctx.lineTo(rr[j][0]-(l[j][0]-rr[j][0])*.12,rr[j][1]-(l[j][1]-rr[j][1])*.12);void o;}
  ctx.strokeStyle=`rgba(${ink},${P.alpha*(.4+.6*b.z)})`;ctx.lineWidth=1;ctx.stroke();}}};
