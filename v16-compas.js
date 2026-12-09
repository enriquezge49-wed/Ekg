/* EKG · versión 1.6 (parte 3): compás para medir sobre cualquier trazo.
   Se arrastran las dos puntas (o el arco de arriba para mover las dos juntas). Mide R–R, PR, QRS, QT y voltaje, interpreta cada medida,
   calcula el QT corregido y «camina» la distancia a lo largo del trazo para ver si el ritmo es regular.
   En papel 1 unidad del dibujo = 1 milímetro = 40 milisegundos. En el monitor la escala se calcula con el ancho de la pantalla.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const Compas=(()=>{
const NS='http://www.w3.org/2000/svg';
I.compas='<circle cx="12" cy="4.6" r="2.1"/><path d="M11 6.6 5.5 20.5M13 6.6l5.5 13.9M8.2 14.4c2.4 1.5 5.2 1.5 7.6 0"/>';
const MODOS=[['rr','R–R','De la punta de una R a la siguiente'],['pr','PR','Del inicio de la P al inicio del QRS'],['qrs','QRS','Del inicio al final del QRS'],['qt','QT','Del inicio del QRS al final de la T'],['mv','Voltaje','De la línea de base a la punta de la onda']];
const INI={rr:20,pr:4,qrs:2.5,qt:10,mv:10};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let S=null;                                                // compás abierto

/* ---------- Interpretación ---------- */
const fri=(qt,rr)=>Math.round(qt/Math.cbrt(rr/1000)),baz=(qt,rr)=>Math.round(qt/Math.sqrt(rr/1000));
function lee(m,val,todas){
 if(m==='rr'){const f=Math.round(60000/val);return f<60?['warn',`${f} por minuto: lenta (menos de 60)`]:f>100?['warn',`${f} por minuto: rápida (más de 100)`]:['ok',`${f} por minuto: normal (60 a 100)`]}
 if(m==='pr')return val<120?['warn','Corto (menos de 120): piensa en preexcitación o ritmo de la unión']:val<=200?['ok','Normal (120 a 200)']:['warn','Largo (más de 200): bloqueo auriculoventricular de primer grado si es constante'];
 if(m==='qrs')return val<=100?['ok','Normal (hasta 100)']:val<120?['warn','Limítrofe (101 a 119): bloqueo de rama incompleto o retraso inespecífico']:['bad','Ancho (120 o más): bloqueo de rama, origen ventricular, marcapasos, fármacos o potasio alto'];
 if(m==='qt'){const rr=todas.rr;if(!rr)return['info','Mide también el R–R y te calculo el QT corregido'];const c=fri(val,rr),b=baz(val,rr),t=`Corregido: ${c} (Fridericia) y ${b} (Bazett)`;
  return c>=500?['bad',t+'. Riesgo alto de torsade de pointes']:c>460?['warn',t+'. Largo en ambos sexos']:c>450?['warn',t+'. Largo en hombres; normal en mujeres']:c<340?['warn',t+'. Corto']:['ok',t+'. Normal']}
 return['info',`${(val/10).toFixed(2)} milivoltios`]}
function valor(m,s=S){const v=s.v[m];if(!v)return null;const d=Math.abs(v[1]-v[0]);return m==='mv'?Math.round(d*s.mm*10)/10:Math.round(d*s.ms/10)*10}

/* ---------- Dibujo ---------- */
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const caja=svg=>{const b=svg.viewBox.baseVal;return{W:b.width,H:b.height}};
function unidad(){const w=S.svg.getBoundingClientRect().width;return w?caja(S.svg).W/w:1}      // unidades del dibujo por pixel
function centro(){const{W,H}=caja(S.svg),u=unidad(),sc=S.scroll;let x=W/2;if(sc&&sc.scrollWidth>sc.clientWidth+4)x=(sc.scrollLeft+sc.clientWidth/2)*u;return[clamp(x,16,W-16),S.mon?H*.6:H>60?20:19]}
function inicia(m){if(S.v[m])return;const[x,y]=centro(),k=m==='mv'?INI.mv/S.mm:(S.ciego?{rr:10,pr:11,qrs:8,qt:4}:INI)[m]*40/S.ms,{W}=caja(S.svg);
 if(m==='mv')S.v.mv=[y,Math.max(1,y-k)];else{const a=clamp(x-k/2,S.x0,W-k-1);S.v[m]=[a,a+k]}}
function pinta(){if(!S)return;const{W,H}=caja(S.svg),u=unidad(),m=S.m,hz=m==='mv';inicia(m);const[a,b]=S.v[m],lo=Math.min(a,b),hi=Math.max(a,b);
 let g=S.g;if(!g||g.parentNode!==S.svg||S.gm!==m){if(g)g.remove();g=S.g=el('g',{class:'cp',tabindex:-1},S.svg);S.gm=m;
  S.p={band:el('rect',{class:'cp-band'},g),march:el('g',{class:'cp-march'},g),l:[0,1].map(()=>el('line',{class:'cp-l'},g)),arc:el('path',{class:'cp-arc',fill:'none'},g),hin:el('circle',{class:'cp-hin'},g),h:[0,1].map(i=>el('circle',{class:'cp-h',tabindex:0,role:'slider','aria-label':'Punta '+(i+1)+' del compás'},g)),
   hm:el('rect',{class:'cp-hit mv'},g),hit:[0,1].map(()=>el('rect',{class:'cp-hit'},g))};
  arrastra(S.p.hit[0],0);arrastra(S.p.hit[1],1);arrastra(S.p.hm,2);S.p.h.forEach((h,i)=>h.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];if(k){e.preventDefault();e.stopPropagation();S.sel=i;empuja(k)}}))}
 const P=S.p,r=8*u,sw=2*u,t=20*u;
 const at=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
 if(!hz){const top=10*u,hy=H-11*u,mid=(a+b)/2;
  at(P.band,{x:lo,y:0,width:hi-lo,height:H});[a,b].forEach((x,i)=>{at(P.l[i],{x1:x,x2:x,y1:top,y2:H,'stroke-width':sw});at(P.h[i],{cx:x,cy:hy,r:S.sel===i?r*1.15:r,'stroke-width':sw});at(P.hit[i],{x:x-t,y:0,width:2*t,height:H})});
  const ang=Math.min(16*u,Math.max(6*u,(hi-lo)*.2));at(P.arc,{d:`M${lo} ${top+ang}L${mid} ${top}L${hi} ${top+ang}`,'stroke-width':sw*1.3});at(P.hin,{cx:mid,cy:top,r:r*.62,'stroke-width':sw});
  const hw=Math.max(hi-lo-2*t,0);at(P.hm,{x:hw?lo+t:mid-10*u,y:hw?0:-2*u,width:hw||20*u,height:hw?H:34*u});
  if(S.camina){const d=hi-lo;let h='',n=0;if(d>3*u*4)for(let k=1;k<60;k++){const R=hi+d*k,L=lo-d*k;if(R>W&&L<S.x0)break;if(R<=W){h+=`<line x1="${R}" x2="${R}" y1="0" y2="${H}" style="--d:${n*45}ms" stroke-width="${sw*.8}" stroke-dasharray="${4*u} ${3*u}"/>`;n++}if(L>=S.x0){h+=`<line x1="${L}" x2="${L}" y1="0" y2="${H}" style="--d:${n*45}ms" stroke-width="${sw*.8}" stroke-dasharray="${4*u} ${3*u}"/>`;n++}}
   P.march.innerHTML=h;P.march.classList.toggle('in',!!S.nuevo);S.nuevo=0}else P.march.innerHTML=''}
 else{const x0=S.mon?0:Math.max(0,(S.scroll?S.scroll.scrollLeft*u:0)),x1=S.mon?W:Math.min(W,x0+(S.scroll?S.scroll.clientWidth*u:W)),hx=(x0+x1)/2;
  at(P.band,{x:x0,y:lo,width:x1-x0,height:Math.max(.01,hi-lo)});[a,b].forEach((y,i)=>{at(P.l[i],{x1:x0,x2:x1,y1:y,y2:y,'stroke-width':sw});const cx=hx+(i?34:-34)*u;at(P.h[i],{cx,cy:y,r:S.sel===i?r*1.15:r,'stroke-width':sw});at(P.hit[i],{x:i?hx:x0,y:y-t,width:i?x1-hx:hx-x0,height:2*t})});
  at(P.arc,{d:''});at(P.hin,{r:0});at(P.hm,{x:0,y:0,width:0,height:0});P.march.innerHTML=''}
 lectura()}
function lectura(){const m=S.m,v=valor(m),D={};MODOS.forEach(([k])=>{const x=valor(k);if(x!=null&&S.tocado[k])D[k]=x});S.todas=D;if(S.on)S.on(m,v);const p=S.panel;if(!p)return;
 const[cl,tx]=lee(m,v,m==='qt'?D:{});$('.cp-n b',p).textContent=m==='mv'?v.toFixed(1):String(v);
 $('.cp-u',p).textContent=m==='mv'?'milímetros':'milisegundos';
 const c=v/40;$('.cp-c',p).textContent=m==='mv'?`${(v/10).toFixed(2)} milivoltios`:`${c.toFixed(1)} cuadritos${c>=5?` · ${(c/5).toFixed(1)} cuadros grandes`:''}`;
 const r=$('.cp-r',p);if(!S.ciego){r.className='cp-r '+cl;r.textContent=tx}
 const L=Object.entries(D),ul=$('.cp-todas',p);if(ul)ul.innerHTML=L.length>1?L.map(([k,x])=>`<span class="${k===m?'on':''}"><b>${MODOS.find(q=>q[0]===k)[1]}</b> ${k==='mv'?x.toFixed(1)+' milímetros':x+' milisegundos'}</span>`).join(''):'';}

/* ---------- Arrastrar ---------- */
function punto(e){const r=S.svg.getBoundingClientRect(),{W,H}=caja(S.svg);return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
const red=x=>S.mon?x:Math.round(x*4)/4;                     // en papel se ajusta cada 10 milisegundos
function pon(i,val){const v=S.v[S.m],{W,H}=caja(S.svg);v[i]=S.m==='mv'?clamp(S.mon?val:Math.round(val*10)/10,0,H):clamp(red(val),S.mon?0:1,W);S.tocado[S.m]=1}
function arrastra(h,i){h.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 h.addEventListener('pointerdown',e=>{if(!S)return;e.preventDefault();e.stopPropagation();try{h.setPointerCapture(e.pointerId)}catch(x){}
  const q=S.m==='mv'?1:0,p0=punto(e)[q],v0=S.v[S.m].slice();if(i<2)S.sel=i;S.svg.classList.add('cp-mueve');lupa(e,i);
  const mv=ev=>{const d=punto(ev)[q]-p0;if(i<2)pon(i,v0[i]+d);else{const{W}=caja(S.svg),an=Math.max(...v0)-Math.min(...v0),mn=clamp(Math.min(...v0)+d,S.mon?0:1,W-an),k=red(mn)-Math.min(...v0);S.v[S.m]=v0.map(x=>x+k);S.tocado[S.m]=1}pinta();lupa(ev,i)};
  const fin=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',fin);h.removeEventListener('pointercancel',fin);if(S)S.svg.classList.remove('cp-mueve');lupa(null);if(navigator.vibrate)try{navigator.vibrate(6)}catch(x){}};
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',fin);h.addEventListener('pointercancel',fin);pinta()})}
function empuja(k){const i=S.sel||0,p=S.m==='mv'?(S.mon?.5:.1):S.mon?10/S.ms:.25;S.v[S.m][i]+=0;pon(i,S.v[S.m][i]+k*p);pinta()}

/* ---------- Lupa: agranda lo que queda debajo del dedo ---------- */
let lup=null;
function lupa(e,i){if(!e||i>1||!S){if(lup){const l=lup;lup=null;l.classList.remove('on');setTimeout(()=>l.remove(),220)}return}
 const T=118,z=S.mon?2.4:3.2;
 if(!lup){lup=document.createElement('div');lup.className='cp-lupa';
  if(S.mon){const c=document.createElement('canvas');c.width=c.height=T*2;lup.appendChild(c)}
  else{const s=document.createElementNS(NS,'svg');s.innerHTML=S.svg.innerHTML;const g=$('.cp',s);if(g)g.remove();lup.appendChild(s)}
  lup.insertAdjacentHTML('beforeend',`<i class="${S.m==='mv'?'h':''}"></i>`);document.body.appendChild(lup);requestAnimationFrame(()=>lup&&lup.classList.add('on'))}
 const[px,py]=punto(e),c=S.v[S.m][i],cx=S.m==='mv'?px:c,cy=S.m==='mv'?c:py,u=unidad(),w=T*u/z;
 if(S.mon){const cv=S.mon.canvas,k=cv.width/caja(S.svg).W,x=lup.firstChild.getContext('2d');x.fillStyle='#0b0c0e';x.fillRect(0,0,T*2,T*2);x.drawImage(cv,(cx-w/2)*k,(cy-w/2)*k,w*k,w*k,0,0,T*2,T*2)}
 else lup.firstChild.setAttribute('viewBox',`${cx-w/2} ${cy-w/2} ${w} ${w}`);
 const ar=e.clientY>T+60;lup.style.left=clamp(e.clientX-T/2,8,innerWidth-T-8)+'px';lup.style.top=(ar?e.clientY-T-46:e.clientY+46)+'px'}

/* ---------- Panel de lectura ---------- */
function panel(){const p=document.createElement('div');p.className='cp-panel'+(S.mon?' cp-enmon':'');
 const ms=S.solo?MODOS.filter(x=>x[0]===S.solo):MODOS;
 p.innerHTML=`${S.solo?'':`<div class="cp-modos" role="tablist"><i class="cp-pas"></i>${ms.map(([k,t])=>`<button data-m="${k}" role="tab">${t}</button>`).join('')}</div>`}
 <div class="cp-fila"><div class="cp-val"><span class="cp-n"><b></b><small class="cp-u"></small></span><span class="cp-c"></span></div>
 <div class="cp-acc"><button class="cp-b" data-e="-1" aria-label="Mover la punta un poco a la izquierda o arriba">‹</button><button class="cp-b" data-e="1" aria-label="Mover la punta un poco a la derecha o abajo">›</button><button class="cp-b tx" data-camina>Caminar</button>${S.fijo?'':`<button class="cp-b tx" data-x>${S.mon?'Continuar':'Cerrar'}</button>`}</div></div>
 <p class="cp-r"></p><div class="cp-todas"></div><p class="cp-ay"></p>`;
 $$('[data-m]',p).forEach(b=>b.onclick=()=>modo(b.dataset.m));
 $$('[data-e]',p).forEach(b=>{let t;const go=()=>empuja(+b.dataset.e);b.onpointerdown=e=>{e.preventDefault();go();t=setTimeout(function r(){go();t=setTimeout(r,70)},380)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearTimeout(t);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});
 $('[data-camina]',p).onclick=()=>{S.camina=!S.camina;S.nuevo=1;$('[data-camina]',p).classList.toggle('on',S.camina);pinta();if(S.camina)ayuda('Si las líneas punteadas caen en cada onda, el ritmo es regular.')};
 const x=$('[data-x]',p);if(x)x.onclick=cerrar;return p}
function ayuda(t){const a=S&&S.panel&&$('.cp-ay',S.panel);if(!a)return;a.textContent=t;a.classList.remove('in');void a.offsetWidth;a.classList.add('in')}
function modo(m){S.m=m;S.sel=0;inicia(m);const p=S.panel;if(p){$$('[data-m]',p).forEach(b=>{const on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});pastilla();$('[data-camina]',p).hidden=m==='mv';
 ayuda(MODOS.find(x=>x[0]===m)[2]+(S.mon?'. El corte negro es donde iba el barrido: no midas a través de él.':'.'))}pinta()}
function pastilla(){const p=S&&S.panel,i=p&&$('.cp-pas',p),b=p&&$('[data-m].on',p);if(i&&b){i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft}px)`}}

/* ---------- Abrir y cerrar ---------- */
function abrir(box,o={}){cerrar();const svg=$('svg',box);if(!svg)return null;
 S={box,svg,scroll:box,m:o.solo||o.modo||'rr',v:{},tocado:{},ms:40,mm:1,x0:10,sel:0,solo:o.solo||null,ciego:!!o.ciego,fijo:!!o.fijo,on:o.on||null,btn:o.btn||null};
 S.panel=panel();(o.tras||box).insertAdjacentElement('afterend',S.panel);box.classList.add('cp-on');if(S.btn)S.btn.classList.add('primary');
 modo(S.m);S.tocado={};requestAnimationFrame(()=>{if(S&&S.panel){S.panel.classList.add('on');pastilla()}});
 S.mo=new MutationObserver(()=>{if(!S)return;const n=$('svg',S.box);if(!document.contains(S.box)){cerrar();return}if(n&&n!==S.svg){S.svg=n;S.g=null;S.v={};S.tocado={};pinta()}});S.mo.observe(box,{childList:true});
 return S}
function cerrar(){if(!S)return;const s=S;S=null;lupa(null);if(s.mo)s.mo.disconnect();if(s.g)s.g.remove();if(s.btn)s.btn.classList.remove('primary');if(s.box)s.box.classList.remove('cp-on');
 if(s.panel){const p=s.panel;p.classList.remove('on');setTimeout(()=>p.remove(),260)}if(s.alCerrar)s.alCerrar()}
addEventListener('resize',()=>{if(S){if(S.mon){monitorCierra();return}pinta();pastilla()}});
addEventListener('hashchange',cerrar);

/* Botones «Compás» junto a cada trazo que se puede ampliar */
const BTN=`${svgI('compas',17)}Compás`;
function botones(){$$('.lec [data-zoom]').forEach(z=>{if(z.dataset.cp)return;z.dataset.cp=1;const b=document.createElement('button');b.className='btn small cp-btn';b.dataset.compas=z.dataset.zoom;b.innerHTML=BTN;
 if(z.parentNode.classList.contains('ecg-tools')){const w=document.createElement('div');w.className='cp-par';z.before(w);w.append(b,z)}else z.before(b)})}
{let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;botones()})}).observe($('#app'),{childList:true,subtree:true})}
function alterna(b){const box=$(b.dataset.compas);if(!box)return;if(S&&S.box===box){cerrar();return}abrir(box,{btn:b})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-compas]');if(b)alterna(b)});

/* ---------- Monitor: se pausa todo y se mide sobre la pantalla ---------- */
let reanuda=false;
function monitorAbre(){if(typeof Monitor==='undefined'||!Monitor.medidas)return;if(S&&S.mon){monitorCierra();return}cerrar();
 const M=Monitor.medidas();if(!M)return;reanuda=Monitor.pausa(true);const wv=M.canvas.parentElement,svg=document.createElementNS(NS,'svg');svg.setAttribute('class','cp-mon');svg.setAttribute('viewBox',`0 0 ${M.w} ${M.h}`);wv.appendChild(svg);
 S={box:wv,svg,scroll:null,mon:M,m:'rr',v:{},tocado:{},ms:M.seg*1000/M.w,mm:10/(M.h*.34),x0:0,sel:0,btn:$('#mCmp')};S.alCerrar=()=>{svg.remove();document.body.classList.remove('cp-midiendo');if(reanuda)Monitor.pausa(false);reanuda=false};
 S.panel=panel();$('#mon').appendChild(S.panel);document.body.classList.add('cp-midiendo');if(S.btn)S.btn.classList.add('on');modo('rr');S.tocado={};requestAnimationFrame(()=>{if(S&&S.panel){S.panel.classList.add('on');pastilla()}})}
function monitorCierra(){const b=$('#mCmp');if(b)b.classList.remove('on');cerrar()}
return{abrir,cerrar,monitorAbre,monitorCierra,enMonitor:()=>!!(S&&S.mon),valor:m=>S?valor(m||S.m):null,activo:()=>S,marcar:(a,b)=>{if(S){S.v[S.m]=[a,b];pinta()}},BTN}})();
window.Compas=Compas;
