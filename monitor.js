/* Monitor de signos vitales · prototipo 1
   Diseño completo con botones; los 36 trazos, la respuesta del paciente y el sonido llegan en el prototipo 2.
   Las curvas que corren aquí son solo una demostración de ritmo sinusal. */
'use strict';
const Monitor=(()=>{
const MI={
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 prev:'<path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/>',next:'<path d="M5 6l6 6-6 6M13 6l6 6-6 6"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 8-7 8-3 0-4.5-1.5-6-4l-1.6-2.8a1.5 1.5 0 0 1 2.6-1.5L8 15"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
 reset:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
 log:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
 max:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 ecg:'<path d="M2 13h5l2-5 3 10 3-13 2 8h5"/>',
 syringe:'<path d="M18 2l4 4M16 4l4 4M19 5l-9.5 9.5M14 6l4 4M11 9l4 4M6.5 13.5l4 4L6 22l-4-4z"/>',
 img:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 audio:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
 video:'<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10l6-3.5v11l-6-3.5"/>',
 cpr:'<path d="M12 20s-7-4.3-9-8.7C1.6 8.2 3.6 4.6 7 4.6c2 0 3.4 1.1 5 2.8 1.6-1.7 3-2.8 5-2.8 3.4 0 5.4 3.6 4 6.7"/><path d="M14 14h7M17.5 10.5v7"/>',
 power:'<path d="M12 3v8M6.3 6.3a8 8 0 1 0 11.4 0"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
 nibp:'<path d="M3 12h4l2-3 3 6 2-3h7"/><circle cx="12" cy="12" r="10"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M3 12a9 9 0 0 1 3-6.7M21 12a9 9 0 0 1-3 6.7"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24">${MI[k]}</svg>`;
const btn=(id,k,t,cls='')=>`<button class="mb ${cls}" id="${id}" aria-label="${t}" title="${t}">${ic(k)}<span>${t}</span></button>`;

const MEDS=[
 ['Reanimación',['Adrenalina','Amiodarona','Lidocaína','Sulfato de magnesio']],
 ['Ritmo y frecuencia',['Adenosina','Atropina','Diltiazem','Metoprolol','Dopamina','Digoxina']],
 ['Electrolitos y metabólicos',['Gluconato de calcio','Cloruro de calcio','Bicarbonato de sodio','Insulina con glucosa','Glucosa al 10 %','Glucosa al 50 %']],
 ['Otros',['Ácido acetilsalicílico','Heparina','Fibrinolítico','Salbutamol','Hidrocortisona','Naloxona','Flumazenil','Solución Hartmann','Solución salina al 0.9 %']]
];
const ESCENARIOS=[
 ['Paro en fibrilación ventricular','Ritmo desfibrilable: descargas, compresiones, adrenalina y amiodarona.'],
 ['Paro en asistolia','Ritmo no desfibrilable: compresiones, adrenalina y causas reversibles.'],
 ['Actividad eléctrica sin pulso','El monitor muestra ritmo, pero no hay pulso.'],
 ['Bradicardia inestable','Atropina, marcapasos transcutáneo e infusiones.'],
 ['Taquicardia supraventricular estable','Maniobras vagales y adenosina.'],
 ['Taquicardia supraventricular inestable','Cardioversión sincronizada.'],
 ['Taquicardia ventricular con pulso','Antiarrítmico o cardioversión sincronizada.'],
 ['Torsade de pointes','Sulfato de magnesio y desfibrilación si pierde el pulso.'],
 ['Hiperpotasemia','Estabilizar la membrana, meter y sacar el potasio.']
];
const ENERGIAS=[50,70,100,120,150,170,200,300,360];

let S,raf=0,el,timers=[];
const fresh=()=>({paused:false,t:6,last:0,rhythm:0,showDx:store.get('monShowDx',true),mode:store.get('monMode','libro'),
 v:{fc:72,pas:118,pad:76,sat:98,co2:38,fr:14,temp:36.8},hid:{},sync:false,
 pace:{on:false,rate:70,ma:0,paused:false},energy:6,shocks:0,charged:false,charging:false,
 code:0,codeOn:false,cpr:false,cprT:120,log:[],nibp:false});

function markup(){const v=S.v;return`
<div class="mon" id="mon">
 <div class="rot" id="rot">${ic('phone')}<span>Gira tu teléfono: el monitor se ve mejor en horizontal.</span><button id="rotOk">Entendido</button></div>
 <div class="mtop">
  ${btn('mHome','home','Inicio')}
  ${btn('mSet','gear','Ajustes')}
  <div class="pn mclock" id="mClock" title="Mantén presionado 2 segundos para abrir el panel de instructor"><span id="mClockT">--:--:--</span><i class="ring"></i></div>
  ${btn('mPrev','prev','Anterior')}
  ${btn('mNext','next','Siguiente')}
  ${btn('mManual','hand','Manual')}
  ${btn('mPause','pause','Pausar','g')}
  ${btn('mReset','reset','Reiniciar','r')}
  ${btn('mLog','log','Hoja de código')}
  ${btn('mHelp','help','Ayuda')}
  ${btn('mFull','max','Pantalla completa')}
  ${btn('ctlBtn','sliders','Controles')}
 </div>
 <div class="mmid">
  <div class="chs">
   ${chan('ecg','ecg',`Frecuencia<br>cardiaca`,`<span id="nFC">${v.fc}</span>`,`<button class="leadb" id="mLead">DII</button><svg class="heart" id="mHeart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>`,`<span id="rName"></span><em>SINC</em>`)}
   ${chan('pa','pa',`Presión<br>arterial`,`<span id="nPA">${v.pas}/${v.pad}</span><small id="nPAM">(${pam()})</small>`,'','Presión arterial')}
   ${chan('sat','sat',`Saturación<br>de oxígeno`,`<span id="nSat">${v.sat}</span>`,'','Pletismografía')}
   ${chan('co2','co2',`Dióxido de<br>carbono (mmHg)`,`<span id="nCO2">${v.co2}</span>`,'','Capnografía')}
  </div>
  <div class="mside">
   <div class="pn box alarm" id="mAlarm"><span class="ttl">Alarmas</span><span class="t" id="mCode">00:00</span><button class="mb row" id="mNibp">${ic('nibp')}<span>Medir presión</span></button></div>
   <div class="pn box">
    <button class="mb row" id="m12">${ic('ecg')}<span>12 derivaciones</span></button>
    <button class="mb row" id="mMeds">${ic('syringe')}<span>Medicamentos</span></button>
    <div class="media3"><button class="mb" id="mImg" title="Imagen">${ic('img')}</button><button class="mb" id="mAud" title="Audio">${ic('audio')}</button><button class="mb" id="mVid" title="Video">${ic('video')}</button><button class="mb" id="mCase" title="Presentación del caso">${ic('log')}</button></div>
    <span style="text-align:center;font-size:11.5px;color:#8e8e93">Multimedia del caso</span>
   </div>
   <div class="pn box cpr"><button class="mb row" id="mCpr" style="--c:#ff9f0a">${ic('cpr')}<span>Reanimación</span></button><span class="t" id="mCprT">2:00</span><span style="text-align:center;font-size:11.5px;color:#8e8e93" id="mCprL">Ciclo de compresiones</span></div>
  </div>
 </div>
 <div class="mbot">
  <div class="pn"><div class="hide-list">
   <button class="mb" data-hide="ecg">Ocultar frecuencia</button><button class="mb" data-hide="pa">Ocultar presión</button><button class="mb" data-hide="sat">Ocultar saturación</button><button class="mb" data-hide="co2">Ocultar dióxido de carbono</button><button class="mb" id="mHideCtl">Ocultar controles</button>
  </div></div>
  <div class="pn prog"><button class="mb run" id="mRun">Iniciar escenario</button><button class="mb" id="mScen">Escenarios</button><button class="mb" id="mKeys">Teclado de ritmos</button><button class="mb" id="mPres">Presentación del caso</button></div>
  <div class="pn pace"><h4>Marcapasos</h4><div class="big off" id="pRate">70<small>por minuto</small></div><div class="big off" id="pMa">0<small>miliamperios</small></div></div>
  <div class="pn pace"><button class="mb row" id="pOn" style="--c:#30d158">${ic('power')}<span>Marcapasos</span></button>
   <div class="step"><button class="mb" id="pR-" aria-label="Bajar frecuencia">${ic('down')}</button><span>Frecuencia</span><button class="mb" id="pR+" aria-label="Subir frecuencia">${ic('up')}</button></div>
   <div class="step"><button class="mb" id="pM-" aria-label="Bajar miliamperios">${ic('down')}</button><span>Miliamperios</span><button class="mb" id="pM+" aria-label="Subir miliamperios">${ic('up')}</button></div>
   <button class="mb row" id="pPause">${ic('timer')}<span>Pausa</span></button></div>
  <div class="pn"><div class="tr"><div><small class="tt">Temperatura</small><b class="tt" id="nT">${v.temp.toFixed(1)}</b><small class="tt">°C</small></div><div><small class="rr">Respiración</small><b class="rr" id="nFR">${v.fr}</b><small class="rr">por minuto</small></div></div>
   <button class="mb row" id="mSync" style="--c:#ffb020">${ic('power')}<span>Sincronizar</span></button></div>
  <div class="pn defi"><h4>Desfibrilador automático</h4><button class="mb row" id="dAnalyze" style="color:#ffb020">${ic('power')}<span>Analizar</span></button>
   <div class="step"><button class="mb" id="dE-" aria-label="Bajar energía">${ic('down')}</button><span>Energía</span><button class="mb" id="dE+" aria-label="Subir energía">${ic('up')}</button></div>
   <button class="mb row charge" id="dCharge">${ic('warn')}<span>Cargar</span></button><button class="mb row shock" id="dShock" disabled>${ic('bolt')}<span>Descargar</span></button></div>
  <div class="pn energy"><h4>Energía seleccionada</h4><div class="j" id="dJ">200 J</div><div class="n" id="dN">Descargas: 0</div><button class="mb dis" id="dDisarm">Desarmar</button></div>
 </div>
 <button class="mb row showctl" id="mShowCtl">${ic('sliders')}<span>Mostrar controles</span></button>
 <div class="flash" id="mFlash"></div>
 <div class="mod-wrap" id="mWin"><div class="mwin" id="mWinBox"><div class="mhead"><span style="width:36px"></span><h3 id="mWinT"></h3><button class="x" id="mWinX" aria-label="Cerrar">${ic('x').replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"')}</button></div><div class="mbody" id="mWinB"></div><div class="mfoot" id="mWinF"></div></div></div>
 <aside class="instr" id="mInstr" aria-label="Panel de instructor"></aside>
</div>`;}
function chan(k,cls,lb,num,side,tag){return`<div class="pn ch ${cls}" data-ch="${k}"><div class="wv"><span class="tag">${tag}</span>${side?`<span class="side2">${side}</span>`:''}<canvas id="cv_${k}"></canvas></div><div class="val"><span class="lb">${lb}</span><span class="num">${num}</span></div></div>`}
const pam=()=>Math.round((S.v.pas+2*S.v.pad)/3);

/* ---------- Curvas de demostración (ritmo sinusal) ---------- */
const gs=(x,m,s,a)=>a*Math.exp(-((x-m)**2)/(2*s*s));
function beatPhase(t){const rr=60/S.v.fc;return[(t%rr),rr]}
const W_ECG=t=>{const[x]=beatPhase(t);return gs(x,.1,.025,.12)+gs(x,.235,.008,-.1)+gs(x,.26,.011,1)+gs(x,.285,.01,-.25)+gs(x,.52,.05,.28)};
const W_PA=t=>{const[x]=beatPhase(t);const y=x-.36;if(y<0)return 0;return gs(y,.12,y<.12?.05:.16,1)+gs(y,.38,.05,.22)};
const W_SAT=t=>{const[x]=beatPhase(t);const y=x-.45;if(y<0)return 0;return gs(y,.16,y<.16?.07:.2,1)+gs(y,.42,.06,.15)};
const W_CO2=t=>{const per=60/S.v.fr,p=(t%per)/per;if(p<.45)return 0;if(p<.5)return(p-.45)/.05*.85;if(p<.93)return .85+(p-.5)*.33;if(p<.97)return(1-(p-.93)/.04)*.99;return 0};
const CH=[
 {k:'ecg',f:W_ECG,col:'#30d158',base:.62,amp:.5},
 {k:'pa',f:W_PA,col:'#ff453a',base:.85,amp:.62},
 {k:'sat',f:W_SAT,col:'#40e0ff',base:.85,amp:.62},
 {k:'co2',f:W_CO2,col:'#d4f05a',base:.82,amp:.6}
];
let cvs=[];
function sizeCanvases(){cvs=CH.map(c=>{const cv=document.getElementById('cv_'+c.k);if(!cv)return null;const r=cv.parentElement.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,r.width*d);cv.height=Math.max(1,r.height*d);const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return{cv,x,w:r.width,h:r.height,c}})}
const WIN=6;
function draw(){
 cvs.forEach(o=>{if(!o)return;const{x,w,h,c}=o;x.clearRect(0,0,w,h);const pps=w/WIN,T=S.t,cur=(T%WIN)*pps,gap=14,sw=T-cur/pps;
  const Y=t=>h*c.base-c.f(t)*h*c.amp;x.strokeStyle=c.col;x.lineWidth=2;x.lineJoin='round';x.beginPath();
  const seg=(t0,t1,o0)=>{let first=true;for(let px=Math.max(0,(t0-o0)*pps);px<=(t1-o0)*pps;px+=1.5){const t=o0+px/pps,y=Y(t);first?(x.moveTo(px,y),first=false):x.lineTo(px,y)}};
  seg(sw,T,sw);seg(sw-WIN+(cur+gap)/pps,sw,sw-WIN);x.stroke();
  x.fillStyle=c.col;x.beginPath();x.arc(cur,Y(T),2.6,0,6.283);x.fill();});
}
let lastBeat=-1,lastNum=0;
function frame(now){raf=requestAnimationFrame(frame);
 const dt=Math.min(.1,(now-(S.last||now))/1000);S.last=now;
 if(!S.paused){S.t+=dt;const b=Math.floor((S.t-.26)/(60/S.v.fc));if(b!==lastBeat){lastBeat=b;const h=document.getElementById('mHeart');if(h){h.classList.add('on');setTimeout(()=>h.classList.remove('on'),120)}}
  if(S.codeOn){S.code+=dt;setTxt('mCode',fmt(S.code))}
  if(S.cpr){S.cprT-=dt;if(S.cprT<=0){S.cprT=120;addLog('Fin del ciclo de 2 minutos: revisa el ritmo');toast('Fin del ciclo de 2 minutos: revisa el ritmo')}setTxt('mCprT',fmtc(S.cprT))}
  if(now-lastNum>1600){lastNum=now;nums()}}
 draw();
 const c=new Date();setTxt('mClockT',hh(c.getHours())+':'+hh(c.getMinutes())+':'+hh(c.getSeconds()));
}
const setTxt=(id,t)=>{const e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t};
const fmt=s=>hh(Math.floor(s/60))+':'+hh(Math.floor(s%60));
const fmtc=s=>{const c=Math.ceil(s);return Math.floor(c/60)+':'+hh(c%60)};
function nums(){const v=S.v,H=S.hid;
 setTxt('nFC',H.ecg?'– –':String(Math.round(v.fc+(Math.random()*2-1))));
 setTxt('nPA',H.pa?'– –':v.pas+'/'+v.pad);setTxt('nPAM',H.pa?'':'('+pam()+')');
 setTxt('nSat',H.sat?'– –':String(v.sat));setTxt('nCO2',H.co2?'– –':String(v.co2));
 setTxt('nFR',String(v.fr));setTxt('nT',v.temp.toFixed(1));
 setTxt('rName',S.showDx?'DII · '+RITMOS_PLANO[S.rhythm].n+' (demostración)':'DII');}

/* ---------- Registro del código ---------- */
function addLog(t){const c=new Date();S.log.push({h:hh(c.getHours())+':'+hh(c.getMinutes())+':'+hh(c.getSeconds()),t})}

/* ---------- Ventanas ---------- */
function win(title,body,foot='',wide=false){$('#mWinT').textContent=title;$('#mWinB').innerHTML=body;$('#mWinF').innerHTML=foot+`<button class="mb" data-close>Cerrar</button>`;$('#mWinBox').classList.toggle('wide',wide);$('#mWin').classList.add('on');$$('[data-close]',$('#mWin')).forEach(b=>b.onclick=closeWin)}
function closeWin(){$('#mWin').classList.remove('on')}
const pend=t=>`<p class="note"><b>Prototipo 1:</b> ${t}</p>`;
function wMeds(){const own=store.get('ownMeds',[]);const all=own.length?[...MEDS,['Agregados por ti',own]]:MEDS;
 win('Medicamentos',all.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>`<button class="mb" data-med="${n}">${n}</button>`).join('')}</div>`).join('')+pend('al tocar un medicamento se anota en la hoja de código. La dosis, la vía y su efecto en el monitor llegan en el prototipo 2.'),`<button class="mb" id="mAddMed">Agregar</button><button class="mb" id="mLog2">Hoja de código</button>`);
 $$('[data-med]').forEach(b=>b.onclick=()=>{addLog('Medicamento: '+b.dataset.med);toast(b.dataset.med+' anotado en la hoja de código');b.classList.add('on');setTimeout(()=>b.classList.remove('on'),700)});
 $('#mAddMed').onclick=()=>{const n=(prompt('Nombre del medicamento que quieres agregar:')||'').trim();if(!n)return;const o=store.get('ownMeds',[]);if(!o.includes(n)){o.push(n);store.set('ownMeds',o)}wMeds()};
 $('#mLog2').onclick=wLog;}
function wLog(){win('Hoja de código',S.log.length?`<ul class="loglist">${S.log.slice().reverse().map(l=>`<li><time>${l.h}</time><span>${l.t}</span></li>`).join('')}</ul>`:`<p class="note">Todavía no hay acciones. Cada descarga, medicamento, ciclo de compresiones y cambio de ritmo se anota aquí con su hora.</p>`+pend('al terminar un escenario, esta hoja mostrará tus tiempos, tus errores y un puntaje.'))}
function wScen(){win('Escenarios',ESCENARIOS.map(([t,d],i)=>`<button class="mb row" data-sc="${i}" style="justify-content:flex-start;text-align:left;width:100%;margin-bottom:8px;padding:12px 14px"><span><b style="display:block;font-size:15px">${i+1}. ${t}</b><span style="color:#8e8e93;font-size:13px">${d}</span></span></button>`).join('')+pend('los escenarios, con su presentación del caso y su evolución, llegan en el prototipo 2.'));
 $$('[data-sc]').forEach(b=>b.onclick=()=>{addLog('Escenario elegido: '+ESCENARIOS[+b.dataset.sc][0]);toast('Escenario «'+ESCENARIOS[+b.dataset.sc][0]+'»: llega en el prototipo 2');closeWin()})}
function wKeys(){win('Teclado de ritmos',RITMOS.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>{const i=RITMOS_PLANO.findIndex(r=>r.n===n);return`<button class="mb ${i===S.rhythm?'on':''}" data-r="${i}">${i+1}. ${n}</button>`}).join('')}</div>`).join('')+pend('por ahora el trazo siempre es sinusal; los 36 trazos llegan en el prototipo 2.'),'',true);
 $$('[data-r]').forEach(b=>b.onclick=()=>{setRhythm(+b.dataset.r);closeWin()})}
function paper12(){const rows=[['DI','aVR','V1','V4'],['DII','aVL','V2','V5'],['DIII','aVF','V3','V6']];let s='';
 rows.forEach((r,ri)=>r.forEach((l,ci)=>{s+=`<text x="${12+ci*62.5}" y="${12+ri*30}" font-size="3.6" font-weight="600" fill="#333">${l}</text><path d="M${10+ci*62.5} ${22+ri*30}h60" stroke="#222" stroke-width=".35"/>`}));
 s+=`<text x="12" y="102" font-size="3.6" font-weight="600" fill="#333">DII largo</text><path d="M10 112h250" stroke="#222" stroke-width=".35"/>`;
 return`<div class="paper12"><svg viewBox="0 0 264 124"><defs><pattern id="m1" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#f3caca" stroke-width=".07"/></pattern><pattern id="m5" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#m1)"/><path d="M5 0H0V5" fill="none" stroke="#e79a9a" stroke-width=".18"/></pattern></defs><rect width="264" height="124" fill="url(#m5)"/>${s}</svg></div>`}
function w12(){win('12 derivaciones',paper12()+pend('aquí aparecerá el trazo completo del ritmo que esté corriendo en el monitor.'),`<button class="mb" id="mTx">Transmitir al hospital</button>`,true);$('#mTx').onclick=wTx}
function wTx(){win('Transmitir el electrocardiograma',`<p style="margin:0;color:#b9b9c0">Datos del paciente (ficticio, solo para práctica).</p><div class="frm"><label>Nombre<input id="txN" placeholder="Paciente simulado"></label><label>Edad<input id="txE" inputmode="numeric" placeholder="58"></label><label>Sexo<select id="txS"><option>Hombre</option><option>Mujer</option></select></label><label>Hospital<select id="txH"><option>Hospital General</option><option>Hospital de Especialidades</option><option>Unidad de Hemodinamia</option></select></label></div>`+pend('el envío es simulado; el botón real de «Compartir» queda para una actualización.'),`<button class="mb" id="txGo">Enviar</button>`);
 $('#txGo').onclick=()=>{const h=$('#txH').value;addLog('Electrocardiograma transmitido a '+h);toast('Electrocardiograma transmitido a '+h+' (simulado)');closeWin()}}
function scene(){return`<div class="scene"><svg viewBox="0 0 320 160"><rect width="320" height="160" fill="none"/><rect x="20" y="96" width="280" height="14" rx="4" fill="#5b6b8c"/><rect x="40" y="110" width="8" height="34" fill="#4a5875"/><rect x="272" y="110" width="8" height="34" fill="#4a5875"/><ellipse cx="96" cy="88" rx="22" ry="12" fill="#f0d9c4"/><rect x="112" y="78" width="140" height="20" rx="10" fill="#7fa6d9"/><rect x="230" y="30" width="62" height="44" rx="6" fill="#0f1114" stroke="#3a3f48"/><path d="M234 56h10l4-8 5 14 4-10 4 4h21" fill="none" stroke="#30d158" stroke-width="2"/></svg></div>`}
function wCase(){win('Presentación del caso',scene()+pend('cada escenario empezará con una escena ilustrada y la narración del caso con la voz del dispositivo.'),`<button class="mb" disabled>Reproducir narración</button>`)}
function wMedia(k){const n={img:'Imagen',aud:'Audio',vid:'Video'}[k];win('Multimedia: '+n,`<p class="grp">Disponible en cada escenario</p><div class="chipset"><button class="mb">Electrocardiograma previo</button><button class="mb">Laboratorios</button><button class="mb">Radiografía</button></div>`+pend('las imágenes de laboratorio e ilustraciones llegan en el prototipo 2; agregar tus propios videos, audios e imágenes queda para una actualización.'))}
function wHelp(){win('Ayuda',`<ul class="loglist">
 <li><time>Reloj</time><span>Mantenlo presionado 2 segundos para abrir el panel de instructor oculto.</span></li>
 <li><time>Ritmo</time><span>Anterior y Siguiente recorren los 36 ritmos; el teclado de ritmos los muestra todos.</span></li>
 <li><time>Ocultar</time><span>Oculta un canal para practicar sin ver el número.</span></li>
 <li><time>Desfib.</time><span>Elige energía, carga y descarga. Con «Sincronizar» la descarga es una cardioversión.</span></li>
 <li><time>Marcap.</time><span>Enciende, ajusta frecuencia y miliamperios hasta lograr captura.</span></li>
 <li><time>Código</time><span>Todo lo que haces queda en la hoja de código.</span></li></ul>`)}
function wSet(){win('Ajustes',`<label class="sw"><span>Sonido del monitor</span><input type="checkbox" disabled><i></i></label><label class="sw"><span>Avisos hablados del desfibrilador</span><input type="checkbox" disabled><i></i></label>`+pend('el sonido y los avisos hablados llegan en el prototipo 2.'))}

/* ---------- Panel de instructor ---------- */
function instrHTML(){const v=S.v,r=(k,l,mi,ma,st=1)=>`<div class="irow"><span>${l}</span><input type="range" min="${mi}" max="${ma}" step="${st}" value="${v[k]}" data-v="${k}"><b id="iv_${k}">${k==='temp'?v[k].toFixed(1):v[k]}</b></div>`;
 return`<h3>Panel de instructor</h3><p class="sub2">Solo tú lo ves. Cambia el caso sin que se note en el monitor.</p>
 <p class="grp">Modo de respuesta del paciente</p><div class="seg2" id="iMode"><button data-m="libro" class="${S.mode==='libro'?'on':''}">De libro</button><button data-m="real" class="${S.mode==='real'?'on':''}">Realista</button></div>
 <label class="sw"><span>Mostrar el nombre del ritmo en el monitor</span><input type="checkbox" id="iDx" ${S.showDx?'checked':''}><i></i></label>
 <p class="grp">Ritmo actual</p><select id="iR">${RITMOS.map(([g,l])=>`<optgroup label="${g}">${l.map(n=>{const i=RITMOS_PLANO.findIndex(x=>x.n===n);return`<option value="${i}" ${i===S.rhythm?'selected':''}>${n}</option>`}).join('')}</optgroup>`).join('')}</select>
 <div class="seg2" id="iTr" style="margin-top:8px"><button class="on">Cambio inmediato</button><button>Cambio gradual</button></div>
 <p class="grp">Signos vitales</p>${r('fc','Frecuencia',20,220)}${r('pas','Sistólica',40,240)}${r('pad','Diastólica',20,140)}${r('sat','Saturación',50,100)}${r('co2','Dióxido de carbono',0,80)}${r('fr','Respiración',0,40)}${r('temp','Temperatura',33,42,.1)}
 <p class="grp">Línea de tiempo</p><button class="mb row" id="iTl" style="width:100%">Agregar evento (por ejemplo, «a los 2 minutos pasa a fibrilación ventricular»)</button>
 ${pend('la línea de tiempo y el cambio gradual llegan en el prototipo 2. Los signos vitales ya cambian el monitor.')}
 <button class="mb" id="iClose" style="width:100%;margin-top:14px;color:#4aa0ff">Cerrar panel</button>`}
function openInstr(){const p=$('#mInstr');p.innerHTML=instrHTML();p.classList.add('on');
 $$('#iMode button').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;store.set('monMode',S.mode);$$('#iMode button').forEach(x=>x.classList.toggle('on',x===b));addLog('Modo '+(S.mode==='libro'?'de libro':'realista'))});
 $('#iDx').onchange=e=>{S.showDx=e.target.checked;store.set('monShowDx',S.showDx);nums()};
 $('#iR').onchange=e=>setRhythm(+e.target.value);
 $$('#iTr button').forEach(b=>b.onclick=()=>$$('#iTr button').forEach(x=>x.classList.toggle('on',x===b)));
 $$('[data-v]',p).forEach(i=>i.oninput=()=>{const k=i.dataset.v;S.v[k]=+i.value;setTxt('iv_'+k,k==='temp'?S.v[k].toFixed(1):String(S.v[k]));nums()});
 $('#iTl').onclick=()=>toast('La línea de tiempo llega en el prototipo 2');
 $('#iClose').onclick=()=>p.classList.remove('on');}

/* ---------- Acciones ---------- */
function setRhythm(i){S.rhythm=(i+RITMOS_PLANO.length)%RITMOS_PLANO.length;addLog('Cambio de ritmo: '+RITMOS_PLANO[S.rhythm].n);nums();toast((S.showDx?RITMOS_PLANO[S.rhythm].n:'Ritmo '+(S.rhythm+1))+': el trazo llega en el prototipo 2')}
function paceUI(){const p=S.pace;$('#pRate').innerHTML=p.rate+'<small>por minuto</small>';$('#pMa').innerHTML=p.ma+'<small>miliamperios</small>';$('#pRate').classList.toggle('off',!p.on);$('#pMa').classList.toggle('off',!p.on);$('#pOn').classList.toggle('on',p.on);$('#pPause').classList.toggle('on',p.paused)}
function energyUI(){setTxt('dJ',ENERGIAS[S.energy]+' J');setTxt('dN','Descargas: '+S.shocks)}
function disarm(msg){S.charged=false;S.charging=false;$('#dCharge').classList.remove('ing');$('#dShock').classList.remove('ready');$('#dShock').disabled=true;if(msg)toast(msg)}
function wire(){
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('mHome',()=>{location.hash='#inicio'});
 on('mSet',wSet);on('mHelp',wHelp);on('mLog',wLog);on('mFull',toggleFull);
 on('mPrev',()=>setRhythm(S.rhythm-1));on('mNext',()=>setRhythm(S.rhythm+1));
 on('mManual',()=>{$('#mManual').classList.toggle('on');toast($('#mManual').classList.contains('on')?'Modo manual: tú cambias el ritmo con el teclado de ritmos':'Modo manual apagado')});
 on('mPause',()=>{S.paused=!S.paused;const b=$('#mPause');b.innerHTML=ic(S.paused?'play':'pause')+`<span>${S.paused?'Continuar':'Pausar'}</span>`;b.classList.toggle('g',!S.paused);b.classList.toggle('b',S.paused)});
 on('mReset',()=>{if(!confirm('¿Reiniciar el monitor? Se borra la hoja de código.'))return;const keep={showDx:S.showDx,mode:S.mode};unmount();Object.assign(S=fresh(),keep);mountInto(el);toast('Monitor reiniciado')});
 on('m12',w12);on('mMeds',wMeds);on('mCase',wCase);on('mPres',wCase);
 ['mImg','mAud','mVid'].forEach(id=>on(id,()=>wMedia(id.slice(1).toLowerCase())));
 on('mScen',wScen);on('mKeys',wKeys);
 on('mRun',()=>{S.codeOn=!S.codeOn;const b=$('#mRun');b.textContent=S.codeOn?'Detener escenario':'Iniciar escenario';addLog(S.codeOn?'Inicio del cronómetro del código':'Cronómetro detenido');$('#mAlarm').classList.toggle('l2',S.codeOn)});
 on('mNibp',()=>{if(S.nibp)return;S.nibp=true;const b=$('#mNibp span');b.textContent='Midiendo…';setTxt('nPA','– – –');timers.push(setTimeout(()=>{S.nibp=false;b.textContent='Medir presión';addLog('Presión arterial medida: '+S.v.pas+'/'+S.v.pad);nums()},3000))});
 on('mCpr',()=>{S.cpr=!S.cpr;$('#mCpr').classList.toggle('on',S.cpr);setTxt('mCprL',S.cpr?'Compresiones en curso':'Ciclo de compresiones');addLog(S.cpr?'Inicio de compresiones':'Pausa de compresiones');if(!S.cpr){S.cprT=120;setTxt('mCprT','2:00')}});
 $$('[data-hide]').forEach(b=>b.onclick=()=>{const k=b.dataset.hide;S.hid[k]=!S.hid[k];b.classList.toggle('on',!!S.hid[k]);b.textContent=(S.hid[k]?'Mostrar ':'Ocultar ')+{ecg:'frecuencia',pa:'presión',sat:'saturación',co2:'dióxido de carbono'}[k];$(`[data-ch="${k}"]`).classList.toggle('hid',!!S.hid[k]);nums()});
 on('mHideCtl',()=>{$('#mon').classList.add('noctl');setTimeout(sizeCanvases,30)});
 on('mShowCtl',()=>{$('#mon').classList.remove('noctl');setTimeout(sizeCanvases,30)});
 on('ctlBtn',()=>{$('#mon').classList.toggle('ctl-open');$('#ctlBtn').classList.toggle('on')});
 on('pOn',()=>{S.pace.on=!S.pace.on;addLog(S.pace.on?'Marcapasos encendido a '+S.pace.rate+' por minuto':'Marcapasos apagado');paceUI()});
 on('pR-',()=>{S.pace.rate=Math.max(30,S.pace.rate-5);paceUI()});on('pR+',()=>{S.pace.rate=Math.min(180,S.pace.rate+5);paceUI()});
 on('pM-',()=>{S.pace.ma=Math.max(0,S.pace.ma-5);paceUI()});on('pM+',()=>{S.pace.ma=Math.min(200,S.pace.ma+5);if(S.pace.on)addLog('Marcapasos a '+S.pace.ma+' miliamperios');paceUI()});
 on('pPause',()=>{S.pace.paused=!S.pace.paused;paceUI();toast(S.pace.paused?'Marcapasos en pausa: ves el ritmo propio del paciente':'Marcapasos reanudado')});
 on('mSync',()=>{S.sync=!S.sync;$('#mSync').classList.toggle('on',S.sync);$('#mon').classList.toggle('sinc',S.sync);addLog(S.sync?'Modo sincronizado activado':'Modo sincronizado apagado');if(S.charged)disarm('Carga anulada al cambiar el modo')});
 on('dAnalyze',()=>{const b=$('#dAnalyze span');b.textContent='Analizando…';$('#dAnalyze').classList.add('on');addLog('Análisis del ritmo');toast('Analizando ritmo. No toque al paciente.');timers.push(setTimeout(()=>{b.textContent='Analizar';$('#dAnalyze').classList.remove('on');toast('Resultado del análisis: llega en el prototipo 2')},3500))});
 on('dE-',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.max(0,S.energy-1);energyUI()});
 on('dE+',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.min(ENERGIAS.length-1,S.energy+1);energyUI()});
 on('dCharge',()=>{if(S.charging||S.charged)return;S.charging=true;$('#dCharge').classList.add('ing');$('#dCharge span').textContent='Cargando…';addLog('Carga a '+ENERGIAS[S.energy]+' J');
  timers.push(setTimeout(()=>{if(!S.charging)return;S.charging=false;S.charged=true;$('#dCharge').classList.remove('ing');$('#dCharge span').textContent='Cargado';$('#dShock').disabled=false;$('#dShock').classList.add('ready');toast('Cargado. Aléjense del paciente.')},2600))});
 on('dShock',()=>{if(!S.charged)return;S.shocks++;addLog((S.sync?'Cardioversión sincronizada':'Descarga')+' de '+ENERGIAS[S.energy]+' J (número '+S.shocks+')');const f=$('#mFlash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');disarm();$('#dCharge span').textContent='Cargar';energyUI();toast((S.sync?'Cardioversión sincronizada':'Descarga')+' aplicada. La respuesta del paciente llega en el prototipo 2.')});
 on('dDisarm',()=>{if(S.charged||S.charging){disarm('Desfibrilador desarmado');$('#dCharge span').textContent='Cargar';addLog('Desfibrilador desarmado')}});
 on('mLead',()=>toast('Cambiar de derivación llega en el prototipo 2'));
 on('mWinX',closeWin);$('#mWin').onclick=e=>{if(e.target.id==='mWin')closeWin()};
 on('rotOk',()=>$('#mon').classList.add('rot-ok'));
 // Panel de instructor: mantener presionado el reloj 2 segundos
 const ck=$('#mClock');let pt=null;
 const start=e=>{e.preventDefault();ck.classList.add('press');pt=setTimeout(()=>{ck.classList.remove('press');openInstr();if(navigator.vibrate)navigator.vibrate(30)},2000)};
 const stop=()=>{clearTimeout(pt);ck.classList.remove('press')};
 ck.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel'].forEach(ev=>ck.addEventListener(ev,stop));
 ck.addEventListener('contextmenu',e=>e.preventDefault());
}
function onKey(e){if(e.key==='Escape'){closeWin();$('#mInstr')&&$('#mInstr').classList.remove('on')}}
let ro;
function mountInto(target){el=target;el.innerHTML=markup();wire();paceUI();energyUI();nums();
 if(sessionStorage.getItem('ekg_rot'))$('#mon').classList.add('rot-ok');
 $('#rotOk').addEventListener('click',()=>sessionStorage.setItem('ekg_rot','1'));
 sizeCanvases();ro=window.ResizeObserver?new ResizeObserver(()=>sizeCanvases()):null;ro&&$$('.wv').forEach(w=>ro.observe(w));
 addEventListener('resize',sizeCanvases);addEventListener('keydown',onKey);
 S.last=0;raf=requestAnimationFrame(frame);}
function mount(target){S=S||fresh();mountInto(target)}
function unmount(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];ro&&ro.disconnect();removeEventListener('resize',sizeCanvases);removeEventListener('keydown',onKey);if(el)el.innerHTML='';document.body.classList.remove('mon-on')}
return{mount,unmount};
})();
