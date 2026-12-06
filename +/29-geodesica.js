// Geodésica
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Geodésica',desc:'Esfera geodésica en alambre (icosaedro subdividido) que gira lentamente. Las caras que toca el puntero se iluminan y se van apagando; al hacer clic se iluminan también los triángulos adyacentes (los que comparten un vértice); con la casilla marcada, se ilumina también la cara contraria. El puntero también la inclina.',
params:[['level','Subdivisión',0,3,1,2],['size','Tamaño',.15,.5,.01,.3,1],['spin','Giro',0,2,.05,.4,1],['fade','Desvanecimiento del brillo',.005,.12,.005,.03,1],['opp','Iluminar también la cara contraria','bool',null,null,false,1],['dots','Puntos en los vértices','bool',null,null,true,1],['dot','Tamaño del punto',1,12,.5,2.5,1],['alpha','Opacidad',.1,1,.01,.7,1]],
init(S){const{P,st}=S,tt=(1+Math.sqrt(5))/2;let v=[[-1,tt,0],[1,tt,0],[-1,-tt,0],[1,-tt,0],[0,-1,tt],[0,1,tt],[0,-1,-tt],[0,1,-tt],[tt,0,-1],[tt,0,1],[-tt,0,-1],[-tt,0,1]];
 let f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 const nz=a=>{const l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l];};v=v.map(nz);
 for(let l=0;l<P.level;l++){const c={},mid=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(c[k]===undefined){v.push(nz([(v[a][0]+v[b][0])/2,(v[a][1]+v[b][1])/2,(v[a][2]+v[b][2])/2]));c[k]=v.length-1;}return c[k];};
  const nf=[];for(const q of f){const a=mid(q[0],q[1]),b=mid(q[1],q[2]),d=mid(q[2],q[0]);nf.push([q[0],a,d],[q[1],b,a],[q[2],d,b],[a,b,d]);}f=nf;}
 const es=new Set(),e=[];for(const q of f)for(let i=0;i<3;i++){const a=q[i],b=q[(i+1)%3],k=a<b?a*100000+b:b*100000+a;if(!es.has(k)){es.add(k);e.push([a,b]);}}
 const cen=f.map(q=>nz([(v[q[0]][0]+v[q[1]][0]+v[q[2]][0])/3,(v[q[0]][1]+v[q[1]][1]+v[q[2]][1])/3,(v[q[0]][2]+v[q[1]][2]+v[q[2]][2])/3])),opp=cen.map((c,i)=>{let b=0,bd=9;for(let j=0;j<cen.length;j++){const d=Math.hypot(c[0]+cen[j][0],c[1]+cen[j][1],c[2]+cen[j][2]);if(d<bd){bd=d;b=j;}}return b;});
 const vf={};f.forEach((q,i)=>q.forEach(vi=>(vf[vi]=vf[vi]||[]).push(i)));const adj=f.map(q=>{const a=new Set();q.forEach(vi=>vf[vi].forEach(j=>a.add(j)));return[...a];});st.v=v;st.e=e;st.f=f;st.opp=opp;st.adj=adj;st.best=-1;st.lit=new Float32Array(f.length);st.yaw=0;st.pitch=.4;st.roll=0;},
click(S){const st=S.st,P=S.P;if(!st.f||st.best<0)return;const go=b=>{st.lit[b]=1;for(const j of st.adj[b])st.lit[j]=Math.max(st.lit[j],.75);};go(st.best);if(P.opp)go(st.opp[st.best]);},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S;
 const ty=m.on?(m.y/H-.5)*1.6+.3:.4,tx=m.on?(m.x/W-.5)*1.2:0;st.pitch+=(ty-st.pitch)*.04;st.roll+=(tx-st.roll)*.04;st.yaw+=dt*.0005*P.spin;
 const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),cr=Math.cos(st.roll),sr=Math.sin(st.roll),R=Math.min(W,H)*P.size*2;
 const pr=st.v.map(p=>{const x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y2=p[1]*cp-z*sp,z2=p[1]*sp+z*cp,x3=x*cr-y2*sr,y3=x*sr+y2*cr,k=1/(3-z2*.7)*3;return[W/2+x3*R*k,H/2+y3*R*k,z2];});
 const F=st.f,lit=st.lit;
 if(m.on){let best=-1,bz=-9;for(let i=0;i<F.length;i++){const a=pr[F[i][0]],b=pr[F[i][1]],c=pr[F[i][2]],zc=(a[2]+b[2]+c[2])/3;if(zc<=0.02||zc<=bz)continue;
   const d1=(m.x-b[0])*(a[1]-b[1])-(a[0]-b[0])*(m.y-b[1]),d2=(m.x-c[0])*(b[1]-c[1])-(b[0]-c[0])*(m.y-c[1]),d3=(m.x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(m.y-a[1]);
   if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))){best=i;bz=zc;}}
  st.best=best;if(best>=0){lit[best]=1;if(P.opp)lit[st.opp[best]]=1;}}else st.best=-1;
 for(let i=0;i<F.length;i++){if(lit[i]<.02){lit[i]=0;continue;}const a=pr[F[i][0]],b=pr[F[i][1]],c=pr[F[i][2]];ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.fillStyle=`rgba(${ink},${P.alpha*.6*lit[i]})`;ctx.fill();lit[i]*=1-P.fade;}
 const B=[new Path2D(),new Path2D(),new Path2D()];for(const[a,b]of st.e){const A=pr[a],Bq=pr[b],d=Math.min(2,Math.max(0,Math.floor(((A[2]+Bq[2])/2+1)*1.5)));B[d].moveTo(A[0],A[1]);B[d].lineTo(Bq[0],Bq[1]);}
 ctx.lineWidth=1;for(let d=0;d<3;d++){ctx.strokeStyle=`rgba(${ink},${P.alpha*(.18+.41*d)})`;ctx.stroke(B[d]);}
 if(P.dots){ctx.beginPath();for(const p of pr){if(p[2]<0)continue;ctx.moveTo(p[0]+P.dot,p[1]);ctx.arc(p[0],p[1],P.dot,0,6.2832);}ctx.fillStyle=`rgba(${ink},${P.alpha})`;ctx.fill();}}};
