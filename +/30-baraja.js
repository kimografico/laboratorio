// Baraja
// Formato: objeto con name, desc, params, init(S), draw(S,t,dt) y (opcional) click(S,x,y).
// params: [clave, etiqueta, min, max, paso, valor, vivo] · 'bool' o 'text' en lugar de min/max para casilla o texto.
// S = {ctx, W, H, P (parámetros), st (estado), m (puntero), ink}. Ver README.md.
export default {name:'Baraja',desc:'Abanico de cartas cuyas figuras escribes tú como texto unicode (por ejemplo ♦ ♣ ♥ ♠ ☀ ☾ ✿ 🐟; se reparten por orden y se repiten). La posición horizontal del puntero cierra o abre el abanico, y la carta que está debajo se levanta con suavidad.',
params:[['symbols','Figuras (texto unicode)','text',null,null,'♦ ♣ ♥ ♠',1],['cards','Cartas',5,24,1,13],['spread','Apertura máxima (°)',30,170,1,100,1],['size','Tamaño',.5,1.6,.02,1,1],['lift','Elevación',0,.6,.01,.28,1],['ease','Suavizado',.02,.3,.01,.1,1],['alpha','Opacidad',.05,1,.01,.6,1]],
init(S){const{P,st}=S;st.k=.6;st.c=Array.from({length:P.cards},()=>({l:0}));st.txt=null;},
draw(S,t){const{ctx,W,H,P,st,m,ink}=S,bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),n=P.cards,ch=Math.min(H*.42,W*.36)*P.size,cw=ch*.7,R=ch*.55,px=W/2,py=H+ch*.15;
 if(st.txt!==P.symbols){st.txt=P.symbols;const raw=String(P.symbols||'');st.sy=(typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter().segment(raw)].map(x=>x.segment):Array.from(raw)).filter(x=>x.trim()!=='');if(!st.sy.length)st.sy=['?'];}
 const kt=m.on?Math.min(1,Math.max(0,m.x/W)):.6+Math.sin(t*.0005)*.12;st.k+=(kt-st.k)*.06;
 const tot=P.spread*.01745*(.25+.75*st.k),step=n>1?tot/(n-1):0;
 let hov=-1;if(m.on){for(let i=n-1;i>=0;i--){const a=(i-(n-1)/2)*step,dx=m.x-px,dy=m.y-py,c=Math.cos(-a),s=Math.sin(-a),lx=dx*c-dy*s,ly=dx*s+dy*c+R;if(Math.abs(lx)<cw/2&&ly<0&&ly>-ch){hov=i;break;}}}
 const fam='system-ui,"Segoe UI Symbol","Apple Symbols","Noto Sans Symbols",sans-serif';
 for(let i=0;i<n;i++){const q=st.c[i];q.l+=((i===hov?1:0)-q.l)*P.ease;const a=(i-(n-1)/2)*step+Math.sin(t*.0008+i*.5)*.004,sym=st.sy[i%st.sy.length];
  ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.translate(0,-R-q.l*ch*P.lift);
  ctx.beginPath();ctx.roundRect(-cw/2,-ch,cw,ch,cw*.08);ctx.fillStyle=bg;ctx.fill();ctx.fillStyle=`rgba(${ink},${P.alpha*.06})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},${P.alpha})`;ctx.lineWidth=1.2;ctx.stroke();
  ctx.beginPath();ctx.roundRect(-cw/2+cw*.08,-ch+cw*.08,cw*.84,ch-cw*.16,cw*.05);ctx.lineWidth=.6;ctx.strokeStyle=`rgba(${ink},${P.alpha*.3})`;ctx.stroke();
  ctx.fillStyle=`rgba(${ink},${P.alpha*.85})`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=`${cw*.5}px ${fam}`;ctx.fillText(sym,0,-ch/2);
  ctx.font=`${cw*.17}px ${fam}`;ctx.fillText(sym,-cw/2+cw*.17,-ch+cw*.22);
  ctx.save();ctx.translate(cw/2-cw*.17,-cw*.22);ctx.rotate(Math.PI);ctx.fillText(sym,0,0);ctx.restore();ctx.restore();}}};
