// Ábaco
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Ábaco',desc:'Varillas con cuentas que chocan entre sí y se deslizan. El puntero las empuja al pasar por encima de una varilla, como al hacer correr un ábaco; el clic las sacude.',
params:[['rows','Varillas',3,30,1,13],['r','Radio de cuenta',5,22,1,11],['fill','Ocupación',.15,.9,.05,.5],['push','Empuje del puntero',.1,2,.05,.7,1],['damp','Rozamiento',.8,.99,.01,.93,1],['alpha','Opacidad',.05,.9,.01,.5,1]],
init(S){const{W,H,P,st}=S;st.b=[];const n=Math.floor(W/(2*P.r)*P.fill);
 for(let k=0;k<P.rows;k++){const row={y:H*(k+.5)/P.rows,x:[],v:[]};for(let i=0;i<n;i++){row.x.push(Math.random()*W);row.v.push(0);}row.x.sort((a,b)=>a-b);st.b.push(row);}},
click(S){for(const row of S.st.b)for(let i=0;i<row.v.length;i++)row.v[i]+=(Math.random()-.5)*8;},
draw(S,t){const{ctx,W,P,st,m,ink}=S,r=P.r,reach=Math.max(40,S.H/P.rows*1.2);
 ctx.beginPath();for(const row of st.b){ctx.moveTo(0,row.y);ctx.lineTo(W,row.y);}ctx.strokeStyle=`rgba(${ink},${P.alpha*.35})`;ctx.lineWidth=1;ctx.stroke();
 ctx.beginPath();
 for(const row of st.b){const x=row.x,v=row.v,n=x.length;
  for(let i=0;i<n;i++){if(m.on){const dy=Math.abs(m.y-row.y);if(dy<reach&&Math.abs(x[i]-m.x)<120)v[i]+=m.vx*P.push*.15*(1-dy/reach);}v[i]*=P.damp;x[i]+=v[i];}
  for(let it=0;it<2;it++){for(let i=0;i<n;i++){const lo=i?x[i-1]+2*r:r;if(x[i]<lo){x[i]=lo;if(v[i]<0)v[i]=i?v[i-1]:0;}}
   for(let i=n-1;i>=0;i--){const hi=i<n-1?x[i+1]-2*r:W-r;if(x[i]>hi){x[i]=hi;if(v[i]>0)v[i]=i<n-1?v[i+1]:0;}}}
  for(let i=0;i<n;i++){ctx.moveTo(x[i]+r,row.y);ctx.arc(x[i],row.y,r,0,6.2832);}}
 ctx.fillStyle=`rgba(${ink},${P.alpha*.2})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.stroke();}};
