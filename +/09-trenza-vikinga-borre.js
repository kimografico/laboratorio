// Trenza vikinga (Borre)
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Trenza vikinga (Borre)',desc:'Aproximación a la cadena de anillos del estilo Borre: dos bandas que se trenzan y en cada cruce un anillo entrelazado, con el efecto de por encima y por debajo. El puntero separa las bandas.',
params:[['rows','Filas',1,5,1,2],['amp','Amplitud',10,70,1,30,1],['wl','Longitud de onda',120,420,5,220,1],['width','Grosor de banda',3,14,1,7,1],['ring','Radio del anillo',10,60,1,24,1],['speed','Velocidad',0,2,.05,.35,1],['push','Separación del puntero',0,160,1,70,1],['alpha','Opacidad',.05,1,.01,.6,1]],
init(S){const{P,st}=S;st.ph=Array.from({length:P.rows},()=>Math.random()*6.28);st.px=-9999;st.py=-9999;st.k=0;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),sx=5,nx=Math.ceil(W/sx)+2,w2=P.width,R=Math.min(P.ring,P.wl/2-2),Ri=Math.max(1,R-w2),edge=`rgba(${ink},${P.alpha})`;
 if(m.on){if(st.px<-999){st.px=m.x;st.py=m.y;}st.px+=(m.x-st.px)*.1;st.py+=(m.y-st.py)*.1;}st.k+=((m.on?1:0)-st.k)*.05;
 const disp=(x,y)=>{const dx=(x-st.px)/140,dy=(y-st.py)/(H*.2);return y+Math.sign(y-st.py||1)*P.push*st.k*Math.exp(-dx*dx/2-dy*dy/2)*Math.min(1,Math.abs(y-st.py)/40);};
 ctx.lineJoin='round';ctx.lineWidth=1;
 const seg=(x0,y0,x1,y1)=>{const w=w2/2;ctx.beginPath();ctx.moveTo(x0,y0-w);ctx.lineTo(x1,y1-w);ctx.lineTo(x1,y1+w);ctx.lineTo(x0,y0+w);ctx.closePath();ctx.fillStyle=bg;ctx.fill();
  ctx.beginPath();ctx.moveTo(x0,y0-w);ctx.lineTo(x1,y1-w);ctx.moveTo(x0,y0+w);ctx.lineTo(x1,y1+w);ctx.strokeStyle=edge;ctx.stroke();};
 const ring=(xc,yc,half)=>{ctx.beginPath();if(half){ctx.arc(xc,yc,R,-1.5708,1.5708);ctx.arc(xc,yc,Ri,1.5708,-1.5708,true);ctx.closePath();}else{ctx.arc(xc,yc,R,0,6.2832);ctx.moveTo(xc+Ri,yc);ctx.arc(xc,yc,Ri,0,6.2832,true);}
  ctx.fillStyle=bg;ctx.fill('evenodd');ctx.beginPath();if(half){ctx.arc(xc,yc,R,-1.5708,1.5708);ctx.moveTo(xc,yc+Ri);ctx.arc(xc,yc,Ri,1.5708,-1.5708,true);}else{ctx.arc(xc,yc,R,0,6.2832);ctx.moveTo(xc+Ri,yc);ctx.arc(xc,yc,Ri,0,6.2832);}ctx.strokeStyle=edge;ctx.stroke();};
 for(let r=0;r<P.rows;r++){const cy=H*(r+.5)/P.rows,f=st.ph[r]+t*.0006*P.speed,Y=[new Float32Array(nx),new Float32Array(nx)],Z=[new Float32Array(nx),new Float32Array(nx)];
  for(let k=0;k<nx;k++){const x=k*sx,a=x/P.wl*6.2832+f,s=Math.sin(a)*P.amp,c=Math.cos(a);Y[0][k]=disp(x,cy+s);Y[1][k]=disp(x,cy-s);Z[0][k]=c;Z[1][k]=-c;}
  const run=(pass,lo,hi,xc)=>{for(let j=0;j<2;j++)for(let k=0;k<nx-1;k++){const x0=k*sx;if(lo!==null&&(x0<xc+lo||x0+sx>xc+hi))continue;if((Z[j][k]+Z[j][k+1]<0)!==(pass===0))continue;seg(x0,Y[j][k],x0+sx,Y[j][k+1]);}};
  const xs=[];for(let n=Math.floor(f/3.1416)-1;;n++){const xc=(n*3.1416-f)*P.wl/6.2832;if(xc<-R)continue;if(xc>W+R)break;xs.push(xc);}
  run(0,null);
  for(const xc of xs)ring(xc,disp(xc,cy),false);
  for(const xc of xs){const yc=disp(xc,cy);void yc;}
  run(1,null);
  for(const xc of xs)ring(xc,disp(xc,cy),true);
  for(const xc of xs)run(0,w2*1.2,R+w2,xc);}}};
