// Capas de papel
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Capas de papel',desc:'Montañas de papel recortado en tonos planos apilados, con paralaje: las capas cercanas se desplazan más que las lejanas al mover el puntero, y derivan despacio.',
params:[['layers','Capas',3,12,1,6],['height','Altura de relieve',40,300,5,150],['rough','Detalle',.5,3,.1,1.2],['curv','Curvatura de las montañas',0,1,.01,1,1],['facet','Longitud de arista',40,300,5,110,1],['parallax','Paralaje',0,300,5,120,1],['drift','Deriva',0,2,.05,.3,1],['alpha','Opacidad',.1,1,.01,.6,1]],
init(S){const{P,st}=S;st.l=Array.from({length:P.layers},()=>({p:[Math.random()*6.28,Math.random()*6.28,Math.random()*6.28]}));st.mx=.5;st.my=.5;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),L=P.layers,step=6;
 if(m.on){st.mx+=(m.x/W-st.mx)*.05;st.my+=(m.y/H-st.my)*.05;}
 for(let i=0;i<L;i++){const q=(i+1)/L,ly=st.l[i],base=H*(.34+.62*q)+(st.my-.5)*40*q,amp=P.height*(1.1-.6*q),sh=(st.mx-.5)*P.parallax*q+t*.02*P.drift*q,fr=P.rough*(.6+q);
  const vs=P.facet,hs=(a,b)=>{const z=Math.sin(a*127.1+b*311.7)*43758.5453;return z-Math.floor(z);},fy=xf=>{const u=xf*.003*fr,n=.5*Math.sin(u+ly.p[0])+.3*Math.sin(u*2.3+ly.p[1])+.2*Math.sin(u*5.1+ly.p[2]);return base-amp*(.5+n)*.9;},k0=Math.floor((-sh-vs)/vs),k1=Math.ceil((W-sh+vs)/vs);
  ctx.beginPath();ctx.moveTo(k0*vs+sh,H+2);ctx.lineTo(k0*vs+sh,fy(k0*vs));
  for(let k=k0;k<k1;k++){const x0=k*vs,x1=x0+vs;if(hs(i,k)<P.curv){for(let xs=x0+step;xs<x1;xs+=step)ctx.lineTo(xs+sh,fy(xs));}ctx.lineTo(x1+sh,fy(x1));}
  ctx.lineTo(k1*vs+sh,H+2);ctx.closePath();ctx.fillStyle=bg;ctx.fill();ctx.fillStyle=`rgba(${ink},${P.alpha*(.05+.42*q*q)})`;ctx.fill();}}};
