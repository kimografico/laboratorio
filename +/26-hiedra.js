// Hiedra
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Hiedra',desc:'Enredaderas que brotan desde abajo, trepan con giros suaves y echan hojas alternas que crecen con el tiempo. La punta busca el puntero; al terminar, se desvanecen y vuelven a brotar. El clic planta otra.',
params:[['vines','Enredaderas',1,10,1,4],['speed','Velocidad de crecimiento',.2,3,.05,1,1],['leaf','Tamaño de hoja',8,40,1,18,1],['gap','Separación de hojas',10,50,1,22,1],['pull','Atracción del puntero',0,1,.02,.3,1],['maxlen','Longitud máxima',200,2000,50,900,1],['alpha','Opacidad',.05,.9,.01,.55,1]],
mk(S,x){const{W,H}=S;return{pts:[[x??Math.random()*W,H+6]],a:-1.5708,len:0,since:0,side:1,leaves:[],done:false,hold:0,f:1,ph:Math.random()*6.28,k:.6+Math.random()*.8};},
init(S){S.st.v=Array.from({length:S.P.vines},()=>this.mk(S));},
click(S,x){S.st.v[Math.floor(Math.random()*S.st.v.length)]=this.mk(S,x);},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S;ctx.lineCap='round';ctx.lineJoin='round';
 for(let vi=0;vi<st.v.length;vi++){let v=st.v[vi];
  if(!v.done){let adv=P.speed*dt*.05;while(adv>0){const st2=Math.min(adv,2.5);adv-=st2;const p=v.pts[v.pts.length-1];
    v.a+=Math.sin(t*.0017*v.k+v.ph)*.012+(Math.random()-.5)*.03+(-1.5708-v.a)*.006;
    if(m.on){const dx=m.x-p[0],dy=m.y-p[1],d=Math.hypot(dx,dy);if(d<420){const want=Math.atan2(dy,dx),df=Math.atan2(Math.sin(want-v.a),Math.cos(want-v.a));v.a+=df*P.pull*.03;}}
    if(p[0]<30)v.a+=(0-v.a)*.03;if(p[0]>W-30)v.a+=(3.1416-v.a)*.03*Math.sign(Math.sin(v.a)||1)*0+((-2.6-v.a)*.03);
    const nx=p[0]+Math.cos(v.a)*st2,ny=p[1]+Math.sin(v.a)*st2;v.len+=st2;v.since+=st2;v.pts.push([nx,ny]);
    if(v.since>=P.gap){v.since=0;v.side*=-1;v.leaves.push({x:nx,y:ny,a:v.a+v.side*(.9+Math.random()*.5),s:P.leaf*(.7+.6*Math.random()),b:t,side:v.side});}
    if(v.len>P.maxlen||ny<-20){v.done=true;break;}}}
  else{v.hold+=dt/1000;if(v.hold>5){v.f-=dt/2000;if(v.f<=0){st.v[vi]=v=this.mk(S);}}}
  const al=P.alpha*Math.max(0,v.f);
  ctx.beginPath();ctx.moveTo(v.pts[0][0],v.pts[0][1]);for(let i=1;i<v.pts.length;i++)ctx.lineTo(v.pts[i][0],v.pts[i][1]);ctx.strokeStyle=`rgba(${ink},${al})`;ctx.lineWidth=1.6;ctx.stroke();
  ctx.beginPath();for(const l of v.leaves){const g=Math.min(1,(t-l.b)/1800),s=l.s*g,c=Math.cos(l.a),sn=Math.sin(l.a),nx=-sn,ny=c,w=s*.42;
   ctx.moveTo(l.x,l.y);ctx.quadraticCurveTo(l.x+c*s*.5+nx*w*1.3,l.y+sn*s*.5+ny*w*1.3,l.x+c*s,l.y+sn*s);ctx.quadraticCurveTo(l.x+c*s*.5-nx*w*1.3,l.y+sn*s*.5-ny*w*1.3,l.x,l.y);
   ctx.moveTo(l.x,l.y);ctx.lineTo(l.x+c*s*.8,l.y+sn*s*.8);}
  ctx.fillStyle=`rgba(${ink},${al*.22})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${al*.8})`;ctx.lineWidth=.9;ctx.stroke();}}};
