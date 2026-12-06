// Gorgonias
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Gorgonias',desc:'Abanicos de mar (gorgonias) que se ramifican en un plano y se unen en una fina red en las puntas. Se mecen con la corriente y se inclinan al acercarse el puntero.',
params:[['count','Abanicos',1,8,1,4],['depth','Ramificación',4,9,1,7],['spread','Apertura',.3,1.1,.02,.62],['sway','Oleaje',0,3,.05,1,1],['reach','Alcance del puntero',60,400,10,200,1],['mesh','Red de puntas',0,1,.05,.6,1],['alpha','Opacidad',.05,.9,.01,.5,1]],
init(S){const{W,H,P,st}=S;st.f=Array.from({length:P.count},(_,i)=>({x:W*(i+.5)/P.count+(Math.random()-.5)*W/P.count*.4,h:H*(.4+.3*Math.random()),ph:Math.random()*6.28,seed:Math.random()*1000}));},
draw(S,t){const{ctx,H,P,st,m,ink}=S,D=P.depth;ctx.lineCap='round';
 const hash=(n)=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
 for(const f of st.f){const paths=Array.from({length:D+1},()=>new Path2D()),tips=[];
  const go=(x,y,ang,len,d,idx)=>{ang+=Math.sin(t*.0008*P.sway+d*.5+f.ph)*P.sway*.018*d;
   if(m.on){const dx=x-m.x,dy=y-m.y,dd=Math.hypot(dx,dy);if(dd<P.reach)ang+=Math.sign(dx)*(1-dd/P.reach)*.09*(d/D);}
   const nx=x+Math.cos(ang)*len,ny=y+Math.sin(ang)*len;paths[d].moveTo(x,y);paths[d].lineTo(nx,ny);
   if(d>=D){tips.push([nx,ny]);return;}
   const r=hash(f.seed+idx),sp=P.spread*(.55+.5*r);go(nx,ny,ang-sp*.5,len*(.7+.1*hash(idx+7+f.seed)),d+1,idx*2+1);go(nx,ny,ang+sp*.5,len*(.7+.1*hash(idx+3+f.seed)),d+1,idx*2+2);};
  go(f.x,H+4,-1.5708,f.h*.2,0,1);
  for(let d=0;d<=D;d++){ctx.strokeStyle=`rgba(${ink},${P.alpha*(.5+.5*(1-d/D))})`;ctx.lineWidth=Math.max(.6,2.4*(1-d/(D+1)));ctx.stroke(paths[d]);}
  if(P.mesh>0){ctx.beginPath();ctx.moveTo(tips[0][0],tips[0][1]);for(let i=1;i<tips.length;i++)ctx.lineTo(tips[i][0],tips[i][1]);ctx.strokeStyle=`rgba(${ink},${P.alpha*P.mesh*.5})`;ctx.lineWidth=.7;ctx.stroke();}}}};
