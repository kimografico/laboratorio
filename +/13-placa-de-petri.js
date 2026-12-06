// Placa de Petri
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Placa de Petri',desc:'Colonias de bacterias que crecen como discos con anillos de crecimiento y chocan marcando fronteras entre ellas. El clic inocula una colonia; al llenarse la placa, se reinicia.',
params:[['cell','Celda (px)',2,8,1,4],['speed','Velocidad (px/s)',20,240,5,70],['period','Periodo de anillo (ms)',300,3000,50,1200,1],['auto','Colonia nueva cada (s)',0,10,.5,2.5,1],['border','Fronteras',0,1,.05,.8,1],['alpha','Opacidad',.05,1,.01,.5,1]],
add(S,x,y){const{P,st}=S,{c,r,T,O}=st,sp=P.speed/1000,id=st.id++;let mx=0;
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const k=j*c+i,d=Math.hypot(i*P.cell-x,j*P.cell-y)/sp+st.now;if(d<T[k]){T[k]=d;O[k]=id;}if(T[k]>mx)mx=T[k];}st.maxT=mx;},
init(S){const{W,H,P,st}=S;st.c=Math.ceil(W/P.cell);st.r=Math.ceil(H/P.cell);const n=st.c*st.r;st.T=new Float32Array(n).fill(1e12);st.O=new Int16Array(n).fill(-1);st.now=0;st.id=0;st.next=0;st.last=0;st.maxT=0;
 st.off=document.createElement('canvas');st.off.width=st.c;st.off.height=st.r;st.octx=st.off.getContext('2d');st.img=st.octx.createImageData(st.c,st.r);
 for(let i=0;i<2;i++)this.add(S,Math.random()*W,Math.random()*H);},
click(S,x,y){this.add(S,x,y);},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S,{c,r,T,O,img}=st,px=img.data;st.now+=dt;
 if(P.auto>0){st.next-=dt;if(st.next<=0){this.add(S,Math.random()*W,Math.random()*H);st.next=P.auto*1000*(.5+Math.random());}}
 if(m.on&&Math.hypot(m.vx,m.vy)>3&&st.now-st.last>900){this.add(S,m.x,m.y);st.last=st.now;}
 if(st.now>st.maxT+3500){T.fill(1e12);O.fill(-1);st.now=0;st.maxT=0;this.add(S,Math.random()*W,Math.random()*H);this.add(S,Math.random()*W,Math.random()*H);}
 for(let j=0;j<r;j++)for(let i=0;i<c;i++){const k=j*c+i,age=st.now-T[k];let a=0;
  if(age>=0){a=((T[k]/P.period)%1<.5)?.5:.22;if(age<400)a+=.5*(1-age/400);
   if((i<c-1&&O[k]!==O[k+1])||(j<r-1&&O[k]!==O[k+c]))a=Math.max(a,P.border);}
  px[4*k+3]=Math.min(1,a)*255;}
 st.octx.putImageData(img,0,0);
 ctx.imageSmoothingEnabled=false;ctx.globalAlpha=P.alpha;ctx.drawImage(st.off,0,0,c,r,0,0,c*P.cell,r*P.cell);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-in';ctx.fillStyle=`rgb(${ink})`;ctx.fillRect(0,0,S.W,S.H);ctx.globalCompositeOperation='source-over';}};
