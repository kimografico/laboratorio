// Bokeh
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Bokeh',desc:'Discos desenfocados, con el borde más marcado como en una lente real, que flotan despacio. Puedes darles forma de diafragma (6-9 lados). El puntero genera paralaje según la profundidad de cada uno.',
params:[['count','Cantidad',6,80,1,34],['rmin','Radio mínimo',10,60,1,18],['rmax','Radio máximo',30,200,1,90],['sides','Lados (0 = círculo)',0,9,1,0,1],['parallax','Paralaje',0,200,5,80,1],['drift','Deriva',0,1,.02,.25,1],['alpha','Opacidad',.1,1,.01,.8,1]],
init(S){const{W,H,P,st}=S;st.o=Array.from({length:P.count},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,r:P.rmin+(P.rmax-P.rmin)*Math.pow(Math.random(),1.6),ph:Math.random()*6.28,rot:Math.random()*6.28};}).sort((a,b)=>a.z-b.z);st.mx=.5;st.my=.5;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S;
 if(m.on){st.mx+=(m.x/W-st.mx)*.04;st.my+=(m.y/H-st.my)*.04;}
 for(const o of st.o){o.y-=P.drift*(.3+o.z);o.x+=Math.sin(t*.0004+o.ph)*.15;if(o.y<-o.r*1.5){o.y=H+o.r*1.5;o.x=Math.random()*W;}
  const x=o.x+(st.mx-.5)*P.parallax*(o.z-.3)*2,y=o.y+(st.my-.5)*P.parallax*(o.z-.3)*2,a=P.alpha*(.55+.45*Math.sin(t*.0007+o.ph));
  ctx.beginPath();if(P.sides<3)ctx.arc(x,y,o.r,0,6.2832);else{for(let i=0;i<P.sides;i++){const q=o.rot*.2+i*6.2832/P.sides;if(i)ctx.lineTo(x+Math.cos(q)*o.r,y+Math.sin(q)*o.r);else ctx.moveTo(x+Math.cos(q)*o.r,y+Math.sin(q)*o.r);}ctx.closePath();}
  const g=ctx.createRadialGradient(x,y,0,x,y,o.r);g.addColorStop(0,`rgba(${ink},${a*.05})`);g.addColorStop(.75,`rgba(${ink},${a*.12})`);g.addColorStop(1,`rgba(${ink},${a*.26})`);
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=`rgba(${ink},${a*.22})`;ctx.lineWidth=1;ctx.stroke();}}};
