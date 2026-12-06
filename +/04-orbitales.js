// Orbitales
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Orbitales',desc:'Nubes de probabilidad de orbitales atómicos muestreadas con Monte Carlo (0 = 2p, 1 = 3d z², 2 = 3d xy, 3 = 4f). Giran solas; el puntero las inclina y las hace virar.',
params:[['orb','Orbital',0,3,1,1],['points','Puntos',500,6000,100,2800],['scale','Tamaño',.2,.6,.01,.34,1],['spin','Giro',0,2,.05,.5,1],['dot','Punto (px)',.6,2.5,.1,1.2,1],['alpha','Opacidad',.1,1,.01,.5,1]],
init(S){const{P,st}=S,o=P.orb;
 const f=[(x,y,z)=>{const r=Math.hypot(x,y,z);return r*r*Math.exp(-r)*(z*z)/(r*r+1e-9)},
 (x,y,z)=>{const r=Math.hypot(x,y,z),c=z/(r+1e-9);return r**4*Math.exp(-2*r/3)*(3*c*c-1)**2},
 (x,y,z)=>{const r=Math.hypot(x,y,z);return r**4*Math.exp(-2*r/3)*(x*y/(r*r+1e-9))**2},
 (x,y,z)=>{const r=Math.hypot(x,y,z),c=z/(r+1e-9);return r**6*Math.exp(-r/2)*(5*c**3-3*c)**2}][o],L=[10,18,18,30][o];
 let mx=0;for(let i=0;i<40000;i++)mx=Math.max(mx,f((Math.random()*2-1)*L,(Math.random()*2-1)*L,(Math.random()*2-1)*L));mx*=1.15;
 st.pt=[];st.L=L;let tries=0;
 while(st.pt.length<P.points&&tries<1500000){tries++;const x=(Math.random()*2-1)*L,y=(Math.random()*2-1)*L,z=(Math.random()*2-1)*L;
  if(Math.random()*mx<f(x,y,z))st.pt.push({x:x/L,y:y/L,z:z/L,ph:Math.random()*6.28});}
 st.yaw=0;st.pitch=.3;},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S;
 const ty=m.on?(m.y/H-.5)*2.2:.3,tx=m.on?(m.x/W-.5)*2:0;
 st.pitch+=(ty-st.pitch)*.04;st.yaw+=dt*.0004*P.spin+(tx*.01)*(m.on?1:0);
 const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),R=Math.min(W,H)*P.scale*2,cx=W/2,cyy=H/2;
 const B=[[],[],[]];
 for(const p of st.pt){const j=Math.sin(t*.001+p.ph)*.004;let x=p.x+j,y=p.y+j,z=p.z;
  const x1=x*cy-z*sy,z1=x*sy+z*cy,y2=y*cp-z1*sp,z2=y*sp+z1*cp,k=1/(1.8-z2*.6);
  const d=Math.min(2,Math.max(0,Math.floor((z2+1)*1.5)));B[d].push(cx+x1*R*k,cyy+y2*R*k);}
 const s=P.dot;for(let d=0;d<3;d++){ctx.beginPath();const a=B[d];for(let i=0;i<a.length;i+=2)ctx.rect(a[i],a[i+1],s*(.7+.3*d),s*(.7+.3*d));
  ctx.fillStyle=`rgba(${ink},${P.alpha*(.35+.325*d)})`;ctx.fill();}}};
