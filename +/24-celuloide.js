// Celuloide
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Celuloide',desc:'Película antigua: arañazos verticales, polvo y pelos que aparecen unos fotogramas, parpadeo del proyector y fugas de luz que derivan. El puntero atrae el polvo y los arañazos.',
params:[['scratch','Arañazos por segundo',0,30,1,7,1],['dust','Polvo por segundo',0,300,5,90,1],['flicker','Parpadeo',0,1,.05,.4,1],['leak','Fugas de luz',0,1,.05,.5,1],['life','Duración (fotogramas)',1,12,1,4,1],['alpha','Opacidad',.05,1,.01,.6,1]],
init(S){S.st.it=[];S.st.acc=[0,0];S.st.fl=1;},
spawn(S,kind){const{W,H,st,m}=S;let x=Math.random()*W,y=Math.random()*H;if(m.on&&Math.random()<.5){x=m.x+(Math.random()-.5)*160;y=m.y+(Math.random()-.5)*160;}
 st.it.push(kind?{k:1,x,y,r:Math.random()<.2?3:1+Math.random()*1.6,a:Math.random()*6.28,l:S.P.life*(.5+Math.random())}:{k:0,x,y:Math.random()*H*.4,h:H*(.2+.6*Math.random()),w:Math.random()<.2?1.6:.8,l:S.P.life*(.5+Math.random()*1.5),ph:Math.random()*6.28});},
draw(S,t,dt){const{ctx,W,H,P,st,ink}=S,s=dt/1000;
 st.acc[0]+=P.scratch*s;st.acc[1]+=P.dust*s;while(st.acc[0]>=1){this.spawn(S,0);st.acc[0]--;}while(st.acc[1]>=1){this.spawn(S,1);st.acc[1]--;}
 const fk=1-P.flicker*.5*Math.random()*(Math.random()<.3?1:.2);
 if(P.leak>0){for(let i=0;i<3;i++){const x=((Math.sin(t*.00007*(i+1)+i*2.1)*.5+.5)*1.2-.1)*W,w=W*(.12+.08*i),g=ctx.createLinearGradient(x-w,0,x+w,0),a=P.alpha*P.leak*.1*fk;g.addColorStop(0,`rgba(${ink},0)`);g.addColorStop(.5,`rgba(${ink},${a})`);g.addColorStop(1,`rgba(${ink},0)`);ctx.fillStyle=g;ctx.fillRect(x-w,0,w*2,H);}}
 ctx.lineCap='round';
 st.it=st.it.filter(o=>(o.l-=1)>0);
 for(const o of st.it){const a=P.alpha*fk*(.5+.5*Math.min(1,o.l/2));
  if(o.k===0){const jx=Math.sin(o.ph+o.l)*.8;ctx.beginPath();ctx.moveTo(o.x+jx,o.y);ctx.bezierCurveTo(o.x+jx+1.5,o.y+o.h*.3,o.x+jx-1.5,o.y+o.h*.7,o.x+jx,o.y+o.h);ctx.strokeStyle=`rgba(${ink},${a*.7})`;ctx.lineWidth=o.w;ctx.stroke();}
  else if(o.r>2.6){ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.quadraticCurveTo(o.x+Math.cos(o.a)*10,o.y+Math.sin(o.a)*14,o.x+Math.cos(o.a+1)*18,o.y+Math.sin(o.a+1)*8);ctx.strokeStyle=`rgba(${ink},${a*.7})`;ctx.lineWidth=.9;ctx.stroke();}
  else{ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.2832);ctx.fillStyle=`rgba(${ink},${a*.8})`;ctx.fill();}}}};
