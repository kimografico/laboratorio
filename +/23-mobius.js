// Möbius
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Möbius',desc:'Cinta de Möbius en alambre, con líneas longitudinales y peldaños transversales, que gira sobre sí misma. El puntero la inclina y cambia la velocidad; el volumen se lee por la transparencia.',
params:[['lines','Líneas longitudinales',3,15,1,7],['rungs','Travesaños',20,160,2,70],['scale','Tamaño',.2,.6,.01,.36,1],['width','Ancho de cinta',.2,.9,.02,.5],['spin','Giro',0,2,.05,.5,1],['alpha','Opacidad',.1,1,.01,.7,1]],
init(S){S.st.yaw=0;S.st.pitch=.9;S.st.roll=0;},
draw(S,t,dt){const{ctx,W,H,P,st,m,ink}=S,N=180,L=P.lines,wv=P.width;
 const ty=m.on?.4+(m.y/H)*1.4:.9,tx=m.on?(m.x/W-.5)*2:0;st.pitch+=(ty-st.pitch)*.04;st.yaw+=dt*.0005*P.spin*(1+Math.abs(tx));st.roll+=(tx*.6-st.roll)*.04;
 const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),cr=Math.cos(st.roll),sr=Math.sin(st.roll),R=Math.min(W,H)*P.scale;
 const proj=(x,y,z)=>{const x1=x*cy-y*sy,y1=x*sy+y*cy,y2=y1*cp-z*sp,z2=y1*sp+z*cp,x3=x1*cr-y2*sr,y3=x1*sr+y2*cr,k=1/(2.6-z2*.5);return[W/2+x3*R*k*1.7,H/2+y3*R*k*1.7,z2];};
 const pt=(u,v)=>{const c=1+v*Math.cos(u/2)*.5;return proj(c*Math.cos(u),c*Math.sin(u),v*Math.sin(u/2)*.5);};
 const B=[new Path2D(),new Path2D(),new Path2D()],add=(a,b)=>{const d=Math.min(2,Math.max(0,Math.floor(((a[2]+b[2])/2+1.2)*1.25)));B[d].moveTo(a[0],a[1]);B[d].lineTo(b[0],b[1]);};
 for(let l=0;l<L;l++){const v=wv*(-1+2*l/(L-1));let prev=pt(0,v);for(let i=1;i<=N;i++){const cur=pt(i/N*6.2832,v);add(prev,cur);prev=cur;}}
 for(let i=0;i<P.rungs;i++){const u=i/P.rungs*6.2832;let prev=pt(u,-wv);for(let j=1;j<=6;j++){const cur=pt(u,-wv+2*wv*j/6);add(prev,cur);prev=cur;}}
 ctx.lineWidth=1;ctx.lineCap='round';for(let d=0;d<3;d++){ctx.strokeStyle=`rgba(${ink},${P.alpha*(.25+.375*d)})`;ctx.stroke(B[d]);}}};
