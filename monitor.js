/* Monitor de signos vitales: 36 ritmos con trazo real, respuesta del paciente (de libro o realista),
   desfibrilador, marcapasos, medicamentos, compresiones, escenarios con evaluación y panel de instructor.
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
 phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M3 12a9 9 0 0 1 3-6.7M21 12a9 9 0 0 1-3 6.7"/>',
 lungs:'<path d="M12 4v8M12 12c-1.5 0-3-1.2-4.5-1.2C5 10.8 4 14 4 17c0 2 1 3 2.5 3S10 19 11 17.5c.7-1 1-2.6 1-5.5zM12 12c1.5 0 3-1.2 4.5-1.2 2.5 0 3.5 3.2 3.5 6.2 0 2-1 3-2.5 3S14 19 13 17.5c-.7-1-1-2.6-1-5.5z"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
 pump:'<rect x="4" y="3" width="16" height="18" rx="3"/><rect x="7" y="6" width="10" height="5" rx="1"/><path d="M8 15h2M14 15h2M8 18h8"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 pdf:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 back:'<path d="M15 18l-6-6 6-6"/>',
 team:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c.5-4 2.8-6 5.5-6s5 2 5.5 6M13.5 15.5c1-1.2 2.2-1.8 3.5-1.8 2.3 0 4 1.8 4.5 5.3"/>',
 hosp:'<path d="M4 21V5l8-3 8 3v16z"/><path d="M12 7v6M9 10h6M9 21v-4h6v4"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24">${MI[k]}</svg>`;
const btn=(id,k,t,cls='')=>`<button class="mb ${cls}" id="${id}" aria-label="${t}" title="${t}">${ic(k)}<span>${t}</span></button>`;

const MEDS=[
 ['Reanimación',['Adrenalina','Amiodarona','Lidocaína','Sulfato de magnesio']],
 ['Ritmo y frecuencia',['Adenosina','Atropina','Diltiazem','Metoprolol','Procainamida','Digoxina']],
 ['Infusiones (bomba)',['Adrenalina en infusión','Dopamina','Norepinefrina','Amiodarona en infusión','Lidocaína en infusión']],
 ['Electrolitos y metabólicos',['Gluconato de calcio','Cloruro de calcio','Bicarbonato de sodio','Insulina con glucosa','Glucosa al 10 %','Glucosa al 50 %']],
 ['Síndrome coronario agudo',['Ácido acetilsalicílico','Ticagrelor','Clopidogrel','Heparina','Nitroglicerina','Fibrinolítico']],
 ['Otros',['Salbutamol','Hidrocortisona','Naloxona','Flumazenil','Solución Hartmann','Solución salina al 0.9 %']]
];

const ENERGIAS=[2,5,10,15,20,30,50,70,100,120,150,170,200,300,360];

let S,SQ=0,raf=0,el,timers=[];
const fresh=()=>({paused:false,t:60,last:0,rhythm:0,showDx:store.get('monShowDx',true),mode:store.get('monMode','libro'),
 v:{...RDEF['Ritmo sinusal normal'].v},hid:{},sync:false,lead:1,sound:store.get('monSound',false),mystery:false,silenceUntil:0,
 gen:null,t0:0,n:0,vi:0,trimT:0,hr:75,al:null,extra:null,capture:false,sc:null,ev:[],sched:[],voz:store.get('monVoz',true),thr:60,gradual:false,oldGen:null,oldT0:0,tl:[],tlStart:null,paceT0:0,analyzing:false,
 shockN:0,arrestShocks:0,adr:0,amio:false,amio2:false,lido:false,mgG:false,atrop:0,aden:0,sedado:false,airway:false,fibrino:false,infusion:false,cyclesAfterAdr:0,libroShocks:0,libroAnti:false,paceErr:0,offT:0,offErr:false,kReal:0,kSafe:0,roscAt:null,lastScen:0,
 pace:{on:false,rate:70,ma:0,paused:false},energy:ENERGIAS.indexOf(200),shocks:0,charged:false,charging:false,
 peso:70,ped:false,pump:[0,1,2].map(()=>({d:-1,rate:0,vtbi:250,inf:0,on:false,al:''})),pumpT:0,esoph:false,vent:false,o2:0,adv:false,labs:{},trend:[],trendT:0,lastAdr:null,adrWarn:0,metro:store.get('monMetro',true),dfxSnd:store.get('monDfx',true),shockAt:null,adrHigh:0,causas:new Set(),atropMg:0,hipo:false,cycleWarn:false,metroT:0,fluid:0,
 jobs:[],ords:false,ordG:store.get('monOrdG','rcp'),ordM:0,avisos:store.get('monAvisos',true),cpap:false,paceAuto:0,transito:0,rv:null,seed:0,
 code:0,codeOn:false,cpr:false,cprT:120,log:[],nibp:false,back:null,backL:'',stress:store.get('monStress',true),amb:store.get('monAmb',false),lastAct:0,plT:0,dt1:0,cprN:0,cprS:0,said:{},famT:0,idleN:0,txData:null});

function markup(){const v=S.v;return`
<div class="mon" id="mon">
 <div class="rot" id="rot">${ic('phone')}<span>Gira tu teléfono: el monitor se ve mejor en horizontal.</span><button id="rotOk">Entendido</button></div>
 <div class="mtop">
  ${S.back?btn('mHome','back',S.backL||'Regresar','b'):btn('mHome','home','Inicio')}
  ${btn('mSet','gear','Ajustes')}
  <div class="pn mclock" id="mClock" title="Mantén presionado 2 segundos para abrir el panel de instructor"><span id="mClockT">--:--:--</span><i class="ring"></i><button class="itag" id="mInstrB" aria-label="Abrir el panel de instructor">${ic('sliders')}<span>Instructor</span></button></div>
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
   ${chan('ecg','ecg',`Frecuencia<br>cardiaca`,`<span id="nFC">${v.fc}</span>`,`<button class="leadb" id="mSnd" aria-label="Sonido" title="Sonido">${S.sound?'🔊':'🔇'}</button><button class="leadb" id="mLead" title="Cambiar derivación">DII</button><button class="leadb cmpb" id="mCmp" aria-label="Compás para medir" title="Compás: pausa el monitor y mide">${svgI('compas',16)}</button><svg class="heart" id="mHeart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>`,`<span id="rName"></span><em>SINC</em><button class="reveal" id="mReveal" hidden>Revelar</button>`)}
   ${chan('pa','pa',`Presión<br>arterial`,`<span id="nPA">---</span><small id="nPAM"></small>`,'','Presión arterial')}
   ${chan('sat','sat',`Saturación<br>de oxígeno`,`<span id="nSat">${v.sat}</span>`,'','Pletismografía')}
   ${chan('co2','co2',`Dióxido de<br>carbono (mmHg)`,`<span id="nCO2">${v.co2}</span>`,'','Capnografía')}
   <div class="cprfx" id="cprFx" aria-hidden="true"></div><div class="staff" id="mStaff" aria-live="polite"></div>
  </div>
  <div class="mside">
   <div class="pn box alarm" id="mAlarm"><button class="ttl" id="mSil" title="Silenciar alarmas 2 minutos">Alarmas</button><span class="amsg" id="mMsg">Sin alarmas</span><small class="lim" id="mCodeL" hidden>Tiempo restante</small><span class="t" id="mCode">00:00</span></div>
   <div class="pn box">
    <div class="duo"><button class="mb" id="m12">${ic('ecg')}<span>12 derivaciones</span></button><button class="mb" id="mNibp">${ic('nibp')}<span>Medir presión</span></button></div>
    <button class="mb row" id="mMeds">${ic('syringe')}<span>Medicamentos</span></button>
    <div class="duo"><button class="mb" id="mVA">${ic('lungs')}<span>Vía aérea</span></button><button class="mb" id="mLab">${ic('flask')}<span>Laboratorios</span></button></div>
   </div>
   <div class="pn box cpr"><button class="mb row" id="mCpr" style="--c:#ff9f0a">${ic('cpr')}<span>Reanimación</span></button><div class="cprrow"><i class="metro" id="mMetro"></i><span class="t" id="mCprT">2:00</span><span class="adrt" id="mAdrT">Adrenalina: sin dosis</span></div><span style="text-align:center;font-size:11.5px;color:#8e8e93" id="mCprL">Ciclo de compresiones</span></div>
   <div class="pn box pumpbox" id="mPump" role="button" tabindex="0" aria-label="Bomba de infusión"><span class="pttl">${ic('pump')}Bomba de infusión</span>${[0,1,2].map(i=>`<div class="pch" id="pc${i}"><b>${'ABC'[i]}</b><span class="pdn">Libre</span><span class="pdr"></span><i class="drp"></i></div>`).join('')}</div>
   ${codeBoxHTML()}
  </div>
  ${ordHTML()}
 </div>
 <div class="mbot">
  <div class="pn"><div class="hide-list">
   <button class="mb" data-hide="ecg">Ocultar frecuencia</button><button class="mb" data-hide="pa">Ocultar presión</button><button class="mb" data-hide="sat">Ocultar saturación</button><button class="mb" data-hide="co2">Ocultar dióxido de carbono</button><button class="mb" id="mHideCtl">Ocultar controles</button>
  </div></div>
  <div class="pn prog"><button class="mb run" id="mRun">Iniciar escenario</button><div class="duo"><button class="mb" id="mScen">Escenarios</button><button class="mb" id="mRand">Caso aleatorio</button></div><button class="mb" id="mKeys">Teclado de ritmos</button><button class="mb" id="mPres">Presentación del caso</button></div>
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
 <div class="dfx" id="dfx" aria-live="polite"><div class="dfx-in"><svg class="torso" viewBox="0 0 120 120"><path class="tb" d="M30 112V60c0-18 12-30 30-30s30 12 30 30v52"/><circle class="hd" cx="60" cy="18" r="12"/><rect class="pad p1" x="40" y="44" width="16" height="22" rx="4"/><rect class="pad p2" x="68" y="64" width="16" height="22" rx="4"/><path class="arc" d="M50 56l8 6-5 3 10 8"/></svg><div class="dfx-tx"><p class="dfx-s" id="dfxS">Cargando</p><p class="dfx-j"><b id="dfxJ">0</b> J</p><div class="dfx-bar"><i id="dfxBar"></i></div><p class="dfx-m" id="dfxM"></p></div></div></div>
 <div class="mod-wrap" id="mWin"><div class="mwin" id="mWinBox"><div class="mhead"><button class="wbk" id="mWinBk" hidden aria-label="Regresar a la ventana anterior">${ic('back')}<span>Atrás</span></button><span class="wbk-ph" id="mWinPh"></span><h3 id="mWinT"></h3><button class="x" id="mWinX" aria-label="Cerrar">${ic('x').replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"')}</button></div><div class="mbody" id="mWinB"></div><div class="mfoot" id="mWinF"></div></div></div>
 <div class="instr-bg" id="mInstrBg"></div><aside class="instr" id="mInstr" aria-label="Panel de instructor"></aside>
 <div class="pfx" id="pfx" aria-live="polite"></div><div class="clearx" id="mClear">¡Todos fuera!</div><div class="outc" id="mOut" role="dialog"></div>
</div>`;}
function chan(k,cls,lb,num,side,tag){return`<div class="pn ch ${cls}" data-ch="${k}"><div class="wv"><span class="tag">${tag}</span>${side?`<span class="side2">${side}</span>`:''}<canvas id="cv_${k}"></canvas></div><div class="val"><span class="lb">${lb}</span><span class="num">${num}</span></div></div>`}
const pam=()=>S.v.pas==null?null:Math.round((S.v.pas+2*S.v.pad)/3);

/* ---------- Motor del monitor: trazo real, pulso, presión, saturación y capnografía ---------- */
const FS=250,WIN=6,NS=WIN*FS,LBL=['DI','DII','DIII','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const BUF=new Float32Array(12);
const R=()=>S.extra?{n:S.extra.n,g:''}:RITMOS_PLANO[S.rhythm],RD0=()=>S.extra||(S.rv&&S.rv.n===R().n?S.rv:RDEF[R().n]),RD=()=>S.capture?{def:{id:'mp_vvi'},p:{},v:{...S.v},pulso:.9}:RD0();
let ring=null,cvs=[];
function newRings(){ring={ecg:new Float32Array(NS),pa:new Float32Array(NS),sat:new Float32Array(NS),co2:new Float32Array(NS)}}
function makeGen(i){const d=RDEF[RITMOS_PLANO[i].n];return new ECGM.Gen(d.def,d.p,1000+i*7+Math.floor(Math.random()*500))}
// Amplitud del pulso de cada latido: depende del tiempo de llenado (R–R previo) y del tipo de latido
function pulseAmp(e){if(e._a!=null)return e._a;const d=RD(),base=d.pulso;if(!base)return e._a=0;
 const mean=60/(d.v.fc||75);let a=Math.pow(Math.min(1.15,Math.max(0.12,(e.rr||mean)/mean)),1.4);
 if(e.k==='pvc'||e.k==='pvc2')a*=d.def.id==='ev'?0.55:1;return e._a=Math.min(1.1,a*base)}
const gs=(x,m,s)=>Math.exp(-((x-m)**2)/(2*s*s));
function pulseAt(tl,delay,wide){const Vn=S.gen.Vn;let y=0;for(let i=ECGM.Gen.lb(Vn,tl-1.3);i<Vn.length&&Vn[i].t<=tl;i++){const e=Vn[i],a=pulseAmp(e);if(!a)continue;const d=tl-e.t-delay;if(d<0)continue;
  y+=a*(wide?gs(d,.16,d<.16?.07:.2)+.15*gs(d,.42,.06):gs(d,.12,d<.12?.05:.16)+.22*gs(d,.38,.05))}return y}
function co2At(ts){if(S.esoph)return 0;const fr=S.cpr&&pulseless()?(S.ped?24:10):S.v.fr;if(!fr)return 0;const tgt=S.cpr&&pulseless()?(S.adr?18:14):S.v.co2;const per=60/fr,p=(ts%per)/per;let y;if(p<.45)y=0;else if(p<.5)y=(p-.45)/.05*.85;else if(p<.93)y=.85+(p-.5)*.33;else if(p<.97)y=(1-(p-.93)/.04)*.99;else y=0;return y*(tgt||0)/40}
function sample(k){const ts=k/FS,tl=ts-S.t0,j=k%NS;
 if(tl<0){ring.ecg[j]=0;ring.pa[j]=0;ring.sat[j]=0;ring.co2[j]=0;return}
 S.gen.value(tl,BUF);
 let e1=BUF[S.lead];if(S.oldGen&&tl<5){const w=tl/5,b2=new Float32Array(12);S.oldGen.value(ts-S.oldT0,b2);e1=e1*w+b2[S.lead]*(1-w)}else if(S.oldGen&&tl>=5)S.oldGen=null;
 ring.ecg[j]=e1+0.012*(Math.random()-.5)+0.02*Math.sin(ts*1.7);
 ring.pa[j]=pulseAt(tl,0.1,false);ring.sat[j]=pulseAt(tl,0.26,true)+0.01*(Math.random()-.5);ring.co2[j]=co2At(ts)+0.006*(Math.random()-.5);
 if(S.pace.on&&!S.pace.paused&&!S.capture){const per=60/S.pace.rate,ph=(ts-S.paceT0+per*100)%per;if(ph<.012)ring.ecg[j]+=1.7*(1-ph/.012)}
 if(S.shockAt!=null){const d=ts-S.shockAt;if(d>=0&&d<2.2)ring.ecg[j]+=d<.03?3.2*(1-d/.03)-1.6:-1.25*Math.exp(-d/.45)*(1+.25*Math.sin(d*22))}
 if(S.cpr){const ph=(ts*1.85)%1;ring.ecg[j]+=.55*Math.sin(6.283*ph)+.25*Math.sin(12.566*ph+1);ring.pa[j]=Math.max(ring.pa[j],.55*gs(ph,.3,.09));ring.sat[j]=.25*gs(ph,.45,.12)+.05*Math.random()}}
function sizeCanvases(){cvs=['ecg','pa','sat','co2'].map(k=>{const cv=document.getElementById('cv_'+k);if(!cv)return null;const r=cv.parentElement.getBoundingClientRect(),d=Math.min(r.width>700?1.5:2,devicePixelRatio||1);cv.width=Math.max(1,r.width*d);cv.height=Math.max(1,r.height*d);const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return{k,x,w:r.width,h:r.height}})}
const COL={ecg:'#30d158',pa:'#ff453a',sat:'#40e0ff',co2:'#d4f05a'};
function yMap(k,v,h){if(k==='ecg')return h*.6-v*h*.34;if(k==='pa'){const top=h*.14,bot=h*.88,hasP=RD().pulso>0;const pas=S.v.pas||0,pad=S.v.pad||0;const mm=hasP?pad+(pas-pad)*Math.min(1.2,v):S.cpr?25+v*80:30+v*4;return bot-((mm-30)/130)*(bot-top)}
 if(k==='sat')return h*.86-v*h*.62;return h*.84-v*h*.6}
/* Versión 2.0: barrido como en un monitor real. Cada cuadro solo se borra y se dibuja la franja nueva del trazo,
   en lugar de repintar los cuatro canales completos 60 veces por segundo (era la causa de que el monitor se trabara). */
function trazoCompleto(o,N,s0=0){const{k,x,w,h}=o;const a=ring[k],pps=w/WIN,gap=Math.round(.25*FS);
  if(k==='pa'){x.strokeStyle='rgba(255,69,58,.18)';x.setLineDash([3,5]);x.lineWidth=1;[120,80].forEach(m=>{const y=h*.88-((m-30)/130)*(h*.74);x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()});x.setLineDash([])}
  x.strokeStyle=COL[k];x.lineWidth=k==='ecg'?2:1.8;x.lineJoin='round';x.beginPath();let px=-1;
  for(let s=Math.max(0,s0,N-NS+gap);s<N;s++){const xx=((s/FS)%WIN)*pps,yy=Math.max(2,Math.min(h-2,yMap(k,a[s%NS],h)));if(xx<px)x.moveTo(xx,yy);else if(px<0)x.moveTo(xx,yy);else x.lineTo(xx,yy);px=xx}
  x.stroke();if(N>0){const yy=Math.max(2,Math.min(h-2,yMap(k,a[(N-1)%NS],h)));x.fillStyle=COL[k];x.beginPath();x.arc(px,yy,2.6,0,6.283);x.fill()}
  // Modo sincronizado: una marca sobre cada onda R detectada, como en un desfibrilador real
  if(k==='ecg'&&S.sync&&S.gen&&!C_SINQRS.has(NOM())){const Vn=S.gen.Vn,t1=S.t-S.t0,t0=t1-WIN+.25;x.fillStyle='#ffb020';
   for(let i=ECGM.Gen.lb(Vn,t0);i<Vn.length&&Vn[i].t<=t1;i++){const xx=(((Vn[i].t+S.t0)%WIN)+WIN)%WIN*pps;x.beginPath();x.moveTo(xx-5,h*.08);x.lineTo(xx+5,h*.08);x.lineTo(xx,h*.08+8);x.closePath();x.fill()}}}
function draw(){const N=S.n,todo=S.redraw;S.redraw=false;cvs.forEach(o=>{if(!o)return;const{k,x,w,h}=o,pps=w/WIN,gap=Math.round(.25*FS);
  if(S.hid[k]){if(!o.hid){x.clearRect(0,0,w,h);o.hid=true}o.last=N;return}
  if(todo||o.hid||o.last==null||N<o.last||N-o.last>FS*2){o.hid=false;x.clearRect(0,0,w,h);trazoCompleto(o,N);o.last=N;return}
  if(N===o.last)return;
  const X=s=>s/FS*pps,xa=X(o.last-1)-4,xb=X(N+gap)+1;if(xb-xa>=w){x.clearRect(0,0,w,h);trazoCompleto(o,N);o.last=N;return}
  const a0=((xa%w)+w)%w,ln=xb-xa;x.save();x.beginPath();if(a0+ln<=w)x.rect(a0,0,ln,h);else{x.rect(a0,0,w-a0,h);x.rect(0,0,a0+ln-w,h)}x.clip();
  x.clearRect(0,0,w,h);trazoCompleto(o,N,o.last-24);x.restore();o.last=N})}
/* ---------- Sonido (Web Audio): pitido con cada QRS y alarmas ---------- */
let AC=null;
function audio(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC}
function tone(f,dur,delay=0,vol=.07,type='sine'){const a=audio();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.setValueAtTime(vol,t+Math.max(.01,dur-.02));g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.03)}
function beat(){const h=document.getElementById('mHeart');if(h){h.classList.add('on');setTimeout(()=>h.classList.remove('on'),120)}
 if(S.sound){const s=RD().pulso>0?S.v.sat:null;tone(s==null?600:880*Math.pow(2,(Math.min(100,s)-100)/12),.07,0,.06)}}

/* ---------- Frecuencia calculada y alarmas ---------- */
function hrNow(){const tl=S.t-S.t0,Vn=S.gen.Vn,ev=[];for(let i=ECGM.Gen.lb(Vn,tl-6);i<Vn.length&&Vn[i].t<=tl;i++)ev.push(Vn[i].t);
 if(ev.length>=2)return Math.round(60*(ev.length-1)/(ev[ev.length-1]-ev[0]));
 if(RD().v.fc===null)return null;if(ev.length===0&&tl>2.5)return 0;return RD().v.fc}
function alarms(){const d=RD(),v=S.v,hr=S.hr,m=[];let lvl=0;const f={};
 if(d.letal){lvl=2;m.push(d.pulso?'Arritmia grave':'Sin pulso detectado: revisa al paciente')}
 else if(d.alta){lvl=2;m.push('Arritmia grave')}
 const hLo=S.ped?60:50,hHi=S.ped?(S.peso<12?190:150):120,pLo=S.ped?70:90;
 if(hr!=null&&hr>0&&(hr<hLo||hr>hHi)){m.push(hr<hLo?'Frecuencia cardiaca baja':'Frecuencia cardiaca alta');f.fc=1;lvl=Math.max(lvl,1)}
 if(hr===0||hr==null)f.fc=1;
 if(d.pulso&&v.pas!=null&&v.pas<pLo){m.push('Presión arterial baja');f.pa=1;lvl=Math.max(lvl,1)}
 if(!d.pulso)f.pa=f.sat=1;
 if(d.pulso&&v.sat!=null&&v.sat<90){m.push('Saturación baja');f.sat=1;lvl=Math.max(lvl,1)}
 if(!v.fr){m.push('Apnea');f.co2=1;lvl=Math.max(lvl,1)}
 return{lvl,m,f}}
let lastNum=0,lastMsg=0,msgI=0,nextAlarm=0;
function nums(){const v=S.v,H=S.hid,d=RD();S.hr=hrNow();
 setTxt('nFC',H.ecg?'– –':S.hr==null?'---':String(S.hr));
 const pas=d.pulso?S.v.pas:null;setTxt('nPA',H.pa?'– –':pas==null?'---/---':pas+'/'+S.v.pad);setTxt('nPAM',H.pa||pas==null?'':'('+pam()+')');
 setTxt('nSat',H.sat?'– –':!d.pulso||v.sat==null?'---':String(Math.min(100,v.sat+(Math.random()<.25?(Math.random()<.5?-1:1):0))));
 setTxt('nCO2',H.co2?'– –':String(S.cpr&&!d.pulso?(S.adr?18:14):v.fr?Math.round(v.co2||0):0));setTxt('nFR',String(S.cpr&&!d.pulso?10:v.fr||0));setTxt('nT',(v.temp||0).toFixed(1));
 const nm=S.capture&&!S.mystery?'Ritmo de marcapasos con captura':S.showDx&&!S.mystery?R().n:S.mystery?'Ritmo oculto':'';setTxt('rName',LBL[S.lead]+(nm?' · '+nm:''));
 const rv=document.getElementById('mReveal');if(rv)rv.hidden=!S.mystery||oculto();
 S.al=alarms();[['nFC','fc'],['nPA','pa'],['nSat','sat'],['nCO2','co2']].forEach(([id,k])=>{const e=document.getElementById(id);if(e)e.closest('.ch').classList.toggle('alarm',!!S.al.f[k]&&!H[k])});
 const box=document.getElementById('mAlarm');if(box){box.classList.toggle('l1',S.al.lvl===1);box.classList.toggle('l2',S.al.lvl===2);box.classList.toggle('mute',S.t<S.silenceUntil)}}

/* ---------- Ciclo de animación ---------- */
function frame(now){raf=requestAnimationFrame(frame);
 const dt=Math.min(.1,(now-(S.last||now))/1000);S.last=now;
 if(!S.paused&&S.gen){S.t+=dt;const N=Math.floor(S.t*FS);for(let k=S.n;k<N;k++)sample(k);S.n=N;
  const Vn=S.gen.Vn,tl=S.t-S.t0;while(S.vi<Vn.length&&Vn[S.vi].t+.04<=tl){beat();S.vi++}
  if(S.codeOn){S.code+=dt;relojUI();if(S.sc&&!S.sc.done){const m=S.met||(S.met={arr:0,cpr:0,t0:null});if(pulseless()){if(m.t0==null)m.t0=S.code;m.arr+=dt;if(S.cpr)m.cpr+=dt}}}
  if(S.cpr){S.cprT-=dt;
   if(S.cprT<=10&&!S.cycleWarn){S.cycleWarn=true;if(!S.examen){toast('Faltan 10 segundos: prepárense para revisar el ritmo y cambiar de compresor',3000);speak('Prepárense para revisar el ritmo')}}
   if(S.cprT<=0){S.cprT=120;S.cycleWarn=false;addLog('Fin del ciclo de 2 minutos: revisión del ritmo y cambio de compresor');if(S.examen)toast('Fin del ciclo de 2 minutos',2200);else{toast('Fin del ciclo: revisa el ritmo en menos de 10 segundos y cambia de compresor',3600);speak('Revise el ritmo y cambie de compresor')}onCycle()}setTxt('mCprT',fmtc(S.cprT));
   // Metrónomo a 110 compresiones por minuto
   S.metroT-=dt;if(S.metroT<=0){S.metroT+=60/110;if(S.metroT<0)S.metroT=60/110;const m=document.getElementById('mMetro');if(m){m.classList.remove('on');void m.offsetWidth;m.classList.add('on')}if(S.metro)click()}}
  extrasTick(dt,now);
  if(S.tlStart!=null&&S.tl.some(x=>!x.done)){const el2=S.t-S.tlStart;S.tl.forEach(x=>{if(!x.done&&el2>=x.at){x.done=true;S.mystery=false;setRhythm(x.r,true);addLog('Línea de tiempo: cambio de ritmo')}});const p=document.getElementById('tlNow');if(p)p.textContent=fmt(el2)}
  if(S.sched.length&&!S.espera){const due=S.sched.filter(x=>S.t>=x.t);S.sched=S.sched.filter(x=>S.t<x.t);due.forEach(x=>{try{x.fn()}catch(e){console.warn(e)}})}
  if(S.codeOn&&pulseless()&&!S.cpr){S.offT+=dt;if(S.offT>10&&!S.offErr){S.offErr=true;err('Pausa de compresiones mayor de 10 segundos')}}else{S.offT=0;S.offErr=false}
  if(S.sc&&!S.espera&&now-S.lastScen>500){S.lastScen=now;scenTick();const E=S.sc&&ESC.find(x=>x.id===S.sc.id);if(E&&E.id==='torsade'&&S.roscAt!=null&&!S.mgG&&!S.sc.rec&&S.code-S.roscAt>25){S.sc.rec=1;goTo('Torsade de pointes');toast('Recurrió la torsade de pointes: ¿qué falta?',3200)}}
  if(now-lastNum>1500){lastNum=now;nums()}
  if(S.al&&S.al.lvl&&now-lastMsg>2200){lastMsg=now;setTxt('mMsg',S.al.m[msgI++%S.al.m.length]||'')}else if(S.al&&!S.al.lvl)setTxt('mMsg','Sin alarmas');
  if(S.sound&&S.al&&S.al.lvl&&S.t>=nextAlarm&&S.t>=S.silenceUntil){nextAlarm=S.t+(S.al.lvl===2?3.5:7);if(S.al.lvl===2)[0,.13,.26,.62,.75].forEach(d=>tone(988,.1,d,.07,'triangle'));else[0,.22,.44].forEach(d=>tone(659,.14,d,.06,'triangle'))}
  if(S.t-S.trimT>30){S.trimT=S.t;const cut=tl-15,g=S.gen;const ia=ECGM.Gen.lb(g.A,cut),iv=ECGM.Gen.lb(g.Vn,cut);if(ia>0)g.A.splice(0,ia);if(iv>0){g.Vn.splice(0,iv);S.vi=Math.max(0,S.vi-iv)}}}
 draw();const c=new Date();setTxt('mClockT',hh(c.getHours())+':'+hh(c.getMinutes())+':'+hh(c.getSeconds()))}
const setTxt=(id,t)=>{const e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t};
const fmt=s=>hh(Math.floor(s/60))+':'+hh(Math.floor(s%60));
const fmtc=s=>{const c=Math.ceil(s);return Math.floor(c/60)+':'+hh(c%60)};

/* ---------- Registro del código ---------- */
function addLog(t){const c=new Date();S.log.push({h:hh(c.getHours())+':'+hh(c.getMinutes())+':'+hh(c.getSeconds()),t})}

/* ---------- Ventanas ---------- */
function win(title,body,foot='',wide=false){stopMedia();hPush();{const bk=$('#mWinBk'),ph=$('#mWinPh');if(bk){bk.hidden=!WST.length;bk.onclick=atrasW;ph.hidden=!!WST.length}}$('#mWinT').textContent=title;$('#mWinB').innerHTML=body;$('#mWinF').innerHTML=foot+`<button class="mb" data-close>Cerrar</button>`;$('#mWinBox').classList.toggle('wide',wide);$('#mWin').classList.add('on');$$('[data-close]',$('#mWin')).forEach(b=>b.onclick=closeWin)}
function closeWin(){WST=[];WCUR=null;stopMedia();$('#mWin').classList.remove('on');setTimeout(hSync,0)}
const pend=t=>`<p class="note"><b>Nota:</b> ${t}</p>`;
function wMeds(){const own=store.get('ownMeds',[]);const all=[...MEDS,['Procedimientos',['Maniobra vagal','Sedación y analgesia','Vía aérea avanzada','Pericardiocentesis','Descompresión con aguja','Recalentamiento activo']],...(own.length?[['Agregados por ti',own]]:[])];
 win('Medicamentos',`<p class="note" style="margin:0 0 4px">Paciente ${S.ped?'pediátrico':'adulto'} de <b>${S.peso} kilogramos</b> (cámbialo en el panel de instructor).</p>`+all.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>`<button class="mb" data-med="${n}">${n}</button>`).join('')}</div>`).join('')+`<p class="note">Toca un medicamento: verás la dosis sugerida por la guía y podrás escribir la cantidad que quieras. Todo queda en la hoja de código. Dosis de las guías 2025 de la Asociación Americana del Corazón; verifica siempre con el protocolo de tu institución.</p>`,`<button class="mb" id="mAddMed">Agregar</button><button class="mb" id="mPumpB">Bomba de infusión</button>`);
 $$('[data-med]').forEach(b=>b.onclick=()=>b.dataset.med==='Vía aérea avanzada'?wVA():wMed(b.dataset.med));
 $('#mAddMed').onclick=()=>{const n=(prompt('Nombre del medicamento que quieres agregar:')||'').trim();if(!n)return;const o=store.get('ownMeds',[]);if(!o.includes(n)){o.push(n);store.set('ownMeds',o)}wMeds()};
 $('#mPumpB').onclick=()=>wPump();}
function wMed(n){const ds=DOSIS[n]||[['otro','Administrar','Dosis según indicación y protocolo institucional.']];
 win(n,`<p class="note" style="margin:0 0 10px">Paciente ${S.ped?'pediátrico':'adulto'} de <b>${S.peso} kilogramos</b>${S.mode==='real'?' · Modo realista: el paciente responde según la dosis que pongas':''}.</p>`+ds.map((d,i)=>{const k=d[0],di=doseInfo(k),inf=k in INF;
  const ov=curE()&&curE().dosis&&curE().dosis[k],pt=S.ped&&PED_TXT[k],txt=S.examen?'Modo examen: escribe la dosis y la vía que indicarías.':pt?`<b>Pediátrico:</b> ${PED_TXT[k]}`:d[2],ttl=S.examen?(d[1].includes(':')?d[1].split(':')[0]:({aden6:'Primera dosis',aden12:'Segunda dosis'}[k]||'Dosis')):ov&&ov.t?ov.t:pt?(d[1].includes(':')?d[1].split(':')[0]+': dosis por peso':({aden6:'Primera dosis',aden12:'Segunda dosis'}[k]||'Dosis por peso')):d[1];
  return`<div class="dose" data-k="${k}"><p class="grp" style="margin-top:${i?16:0}px">${ttl}</p><p>${txt}</p>${inf?`<button class="mb row give" data-inf="${INF[k]}">${ic('pump')}<span>Programar en la bomba de infusión</span></button>`:di?`
  <div class="sug">Sugerida por la guía: <b>${fmtD(di.sug)} ${di.u}</b>${di.kg?` <span>(${fmtD(di.base)} ${di.u} por kilogramo × ${S.peso})</span>`:''}</div>
  <div class="amt"><button class="mb" data-st="-1" aria-label="Menos">−</button><input type="number" inputmode="decimal" step="any" min="0" value="${S.examen?'':fmtD(di.sug)}" aria-label="Cantidad en ${di.u}"><span class="un">${di.u}</span><button class="mb" data-st="1" aria-label="Más">+</button></div>
  <div class="via"><span>Vía</span><select>${di.v.map(v=>`<option>${v}</option>`).join('')}</select><button class="mb sugb">Usar la sugerida</button></div>
  <p class="dlvl g">Dentro del rango recomendado</p>
  <button class="mb row give" data-l="${n} · ${ttl}">Administrar</button>`:`<button class="mb row give" data-l="${n} · ${d[1]}">${k==='iot'?'Abrir vía aérea':'Realizar'}</button>`}</div>`}).join(''),`<button class="mb" id="mBack">Volver a la lista</button>`);
 $$('.dose').forEach(box=>{const k=box.dataset.k,di=doseInfo(k),inp=$('input',box),lv=$('.dlvl',box),vs=$('.via select',box),dv=()=>porVia(di,vs&&vs.value);
  const upd=()=>{if(!inp||!lv)return;const v=parseFloat(inp.value),l=isNaN(v)?null:doseLevel(dv(),v);lv.className='dlvl '+(l?LVL_TX[l][0]:'');lv.textContent=l?LVL_TX[l][1]:'Escribe la cantidad'};
  if(inp){inp.oninput=upd;$$('[data-st]',box).forEach(b=>b.onclick=()=>{const v=Math.max(0,(parseFloat(inp.value)||0)+(+b.dataset.st)*di.st);inp.value=fmtD(v);upd()});$('.sugb',box).onclick=()=>{inp.value=fmtD(dv().sug);upd()};if(di.vx)vs.onchange=()=>{const q=dv();inp.value=fmtD(q.sug);$('.sug b',box).textContent=fmtD(q.sug)+' '+q.u;upd()};upd()}
  const g=$('.give',box);g.onclick=()=>{if(g.dataset.inf!=null){wPump(+g.dataset.inf);return}if(k==='iot'){wVA();return}
   if(!di){closeWin();onMed(k,g.dataset.l,undefined,undefined,{n});return}
   const amt=parseFloat(inp.value);if(!(amt>0)){toast('Escribe la cantidad',1600);return}const via=vs.value,lvl=doseLevel(porVia(di,via),amt);
   closeWin();onMed(k,n+' '+fmtD(amt)+' '+di.u+' · '+via.toLowerCase(),amt,lvl,{n,u:di.u,via})}});
 $('#mBack').onclick=wMeds}
function wLog(){const ch=S.trend.length>=3?`<p class="grp">Evolución</p>${chartSVG()}`:'';
 win('Hoja de código',(oculto()?'<p class="note">Caso aleatorio en curso: la lista de cotejo, el puntaje y el diagnóstico aparecen al terminar.</p>':S.sc&&S.sc.exam&&!S.sc.done?'<p class="note">Modo examen en curso: la lista de cotejo, el puntaje y el repaso aparecen al terminar el escenario.</p>':S.sc?scoreHTML():'')+ch+(S.sc||ch?'<p class="grp">Registro</p>':'')+(S.log.length?`<ul class="loglist">${S.log.slice().reverse().map(l=>`<li><time>${l.h}</time><span>${l.t}</span></li>`).join('')}</ul>`:`<p class="note">Todavía no hay acciones. Cada descarga, medicamento, laboratorio, ciclo de compresiones y cambio de ritmo se anota aquí con su hora.</p>`),(S.sc&&S.sc.done?'<button class="mb" id="mRepaso" style="color:#ffd60a">Repaso del escenario</button>':'')+`<button class="mb" id="mPdf">Descargar en PDF</button>`,!!S.sc||!!ch);
 $('#mPdf').onclick=printCode;{const r=$('#mRepaso');if(r)r.onclick=wRepaso}}
function wRand(){win('Caso aleatorio',randCard()+`<p class="note">La cuenta regresiva corre desde que empieza el caso y se detiene si pausas el monitor. Si se acaba, el paciente fallece. Al terminar verás el diagnóstico, tu puntaje y lo que faltó. Modo actual: <b>${S.mode==='libro'?'de libro':'realista'}</b>.</p>`);randWire()}
function randWire(){$$('#rTipo button').forEach(b=>b.onclick=()=>{store.set('monRand',b.dataset.rt);$$('#rTipo button').forEach(x=>x.classList.toggle('on',x===b))});const g=$('#rGo');if(g)g.onclick=()=>aleatorio()}
function wScen(){win('Escenarios',`<label class="sw rp-exsw"><span><b>Modo examen</b><small>Sin ayudas: la enfermera no avisa ni orienta, no hay dosis sugeridas ni pistas, y el puntaje y el repaso aparecen al terminar.</small></span><input type="checkbox" id="mExam" ${store.get('monExamen',false)?'checked':''}><i></i></label>`+randCard()+`<p class="note" style="margin:0 0 12px">Modo actual: <b>${S.mode==='libro'?'de libro':'realista'}</b> (cámbialo en el panel de instructor). Al iniciar se borra la hoja de código y empieza el cronómetro.</p>`+ESC.map((e,i)=>(i===0?'<p class="grp">Adultos</p>':e.ped&&!ESC[i-1].ped?'<p class="grp">Pediátricos</p>':'')+`<button class="mb row" data-sc="${i}" style="justify-content:flex-start;text-align:left;width:100%;margin-bottom:8px;padding:12px 14px"><span><b style="display:block;font-size:15px">${i+1}. ${e.t}</b><span style="color:#8e8e93;font-size:13px">${e.d}</span></span></button>`).join(''));
 $$('[data-sc]').forEach(b=>b.onclick=()=>startScen(+b.dataset.sc));randWire();{const x=$('#mExam');if(x)x.onchange=e=>{store.set('monExamen',e.target.checked);toast(e.target.checked?'Modo examen: el siguiente escenario será sin ayudas':'Modo examen apagado',2400)}}}
function wKeys(){win('Teclado de ritmos',`<button class="mb row" id="kRand" style="width:100%;margin-bottom:6px;color:#64b5ff;min-height:48px">${ic('help')}<span>Ritmo al azar con el nombre oculto (para adivinar)</span></button>`+RITMOS.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>{const i=RITMOS_PLANO.findIndex(r=>r.n===n);return`<button class="mb ${i===S.rhythm?'on':''}" data-r="${i}">${i+1}. ${n}</button>`}).join('')}</div>`).join('')+(window.MP_RITMOS?`<p class="grp">Marcapasos definitivo</p><div class="chipset">${MP_RITMOS.map((x,j)=>`<button class="mb ${S.extra&&S.extra.n===x.n?'on':''}" data-mp="${j}">${x.n}</button>`).join('')}</div>`:'')+`<p class="note">Para que el ritmo nuevo aparezca poco a poco, elige «Cambio gradual» en el panel de instructor (mantén presionado el reloj).</p>`,'',true);
 $$('[data-r]').forEach(b=>b.onclick=()=>{S.mystery=false;setRhythm(+b.dataset.r);closeWin()});
 $$('[data-mp]').forEach(b=>b.onclick=()=>{const x=MP_RITMOS[+b.dataset.mp];S.mystery=false;goTo(null,{...x.v},{...x,p:{...x.p},v:{...x.v}});closeWin()});
 $('#kRand').onclick=()=>{let i;do{i=Math.floor(Math.random()*RITMOS_PLANO.length)}while(i===S.rhythm);S.mystery=true;setRhythm(i,true);closeWin()}}
function paper12(real){const d=RD(),g=new ECGM.Gen(d.def,{...d.p,...(S.gen?S.gen.p:{})},!S.capture&&S.seed||4242),N=2500,L=Array.from({length:12},()=>new Float32Array(N)),b=new Float32Array(12);
 for(let i=0;i<N;i++){g.value(i/250,b);for(let j=0;j<12;j++)L[j][i]=b[j]}
 const path=(a,i0,i1,x0,y0)=>{let p='';for(let i=i0;i<i1;i++)p+=(i===i0?'M':'L')+(x0+(i-i0)/10).toFixed(2)+' '+(y0-Math.max(-13,Math.min(13,a[i]*10))).toFixed(2);return p};
 const rows=[[0,3,6,9],[1,4,7,10],[2,5,8,11]];let s='';const cal=y=>`<path d="M2 ${y}H3V${y-10}H8V${y}H10" fill="none" stroke="#1d1d1f" stroke-width=".3"/>`;
 rows.forEach((r,ri)=>{const y=20+ri*30;s+=cal(y);r.forEach((l,ci)=>{const x0=10+ci*62.5,i0=ci*625;s+=`<path d="${path(L[l],i0,Math.min(N,i0+626),x0,y)}" fill="none" stroke="#1d1d1f" stroke-width=".3" stroke-linejoin="round"/><text x="${x0+1.3}" y="${y-10.6}" font-size="3.3" font-weight="600" fill="#1d1d1f">${LBL[l]}</text>`;if(ci)s+=`<path d="M${x0} ${y-3}V${y+3}" stroke="#1d1d1f" stroke-width=".3"/>`})});
 s+=cal(110)+`<path d="${path(L[1],0,N,10,110)}" fill="none" stroke="#1d1d1f" stroke-width=".3"/><text x="11.3" y="99.4" font-size="3.3" font-weight="600" fill="#1d1d1f">DII largo (tira de ritmo)</text>`;
 const defs=`<defs><pattern id="m1" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#f3caca" stroke-width=".07"/></pattern><pattern id="m5" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#m1)"/><path d="M5 0H0V5" fill="none" stroke="#e79a9a" stroke-width=".18"/></pattern></defs>`;
 if(!real)return`<div class="paper12"><svg viewBox="0 0 264 126">${defs}<rect width="264" height="126" fill="#fffafa"/><rect width="264" height="126" fill="url(#m5)"/>${s}</svg></div>`;
 return`<div class="paper12 real"><svg viewBox="0 0 264 164">${defs}<rect width="264" height="164" fill="#fffafa"/>${ecgHead(measure12(g,L))}<g transform="translate(0 28)"><rect width="264" height="126" fill="url(#m5)"/>${s}</g>${ecgFoot()}</svg></div>`}
function w12(){ev('doce');win('Electrocardiograma de 12 derivaciones',paper12(true)+`<p class="note">Como el que imprime un electrocardiógrafo: datos del paciente, mediciones automáticas, interpretación sin confirmar, las 12 derivaciones y la tira de ritmo. Desliza o amplía con dos dedos. Es el mismo ritmo que corre en el monitor.</p>`,`<button class="mb" id="mDer">Derivaciones derechas</button><button class="mb" id="mSh">Compartir</button><button class="mb" id="mTx">Transmitir al hospital</button>`,true);$('#mTx').onclick=wTx;$('#mDer').onclick=wDer;$('#mSh').onclick=share12}
function wTx(){win('Transmitir el electrocardiograma',`<p style="margin:0;color:#b9b9c0">Datos del paciente (ficticio, solo para práctica).</p><div class="frm"><label>Nombre<input id="txN" placeholder="Paciente simulado"></label><label>Edad<input id="txE" inputmode="numeric" placeholder="58"></label><label>Sexo<select id="txS"><option>Hombre</option><option>Mujer</option></select></label><label>Hospital<select id="txH"><option>Hospital General</option><option>Hospital de Especialidades</option><option>Unidad de Hemodinamia</option></select></label></div>`+`<p class="note">El envío es simulado y queda en la hoja de código. Para mandar la imagen real por mensaje o correo usa <b>Compartir</b> en la ventana de 12 derivaciones.</p>`,`<button class="mb" id="txGo">Enviar</button>`);
 $('#txGo').onclick=()=>{const h=$('#txH').value;S.txData={n:$('#txN').value.trim(),e:$('#txE').value.trim(),s:$('#txS').value};ev('tx',{h});addLog('Electrocardiograma transmitido a '+h);toast('Electrocardiograma transmitido a '+h+' (simulado)');closeWin()}}
function wCase(){const E=S.sc&&ESC.find(x=>x.id===S.sc.id);
 win('Presentación del caso',scene()+`<div class="chipset" style="margin-top:10px"><button class="mb" data-mm="img">${ic('img')}<span>Imagen</span></button><button class="mb" data-mm="aud">${ic('audio')}<span>Audio</span></button><button class="mb" data-mm="vid">${ic('video')}<span>Video</span></button><button class="mb" data-mm="lab">${ic('flask')}<span>Laboratorios</span></button></div>`+(E?`<h3 style="margin:14px 0 6px;font-size:20px">${titulo(E)}</h3><p style="margin:0;font-size:16px;line-height:1.5">${pacTx(E)}</p>${oculto()?'<p class="note">Tienes <b>20 minutos</b>. Explora, pide estudios y trata: la enfermera te dirá si el paciente mejora o empeora.</p>':''}`:`<p class="note">Elige un escenario para ver aquí la presentación del caso.</p>`),(E?`<button class="mb" id="mNarr">Reproducir narración</button>`:`<button class="mb" id="mGoScen">Escenarios</button>`)+(S.espera?`<button class="mb ini-go" id="mIniW">${ic('play')}<span>Iniciar el caso</span></button>`:''));const iw=$('#mIniW');if(iw)iw.onclick=()=>{closeWin();iniciarCaso()};
 $$('[data-mm]').forEach(b=>b.onclick=()=>b.dataset.mm==='lab'?wLab():wMedia(b.dataset.mm));const nb=$('#mNarr');if(nb)nb.onclick=()=>{const v=S.voz;S.voz=true;speak(pacTx(E));S.voz=v};const g=$('#mGoScen');if(g)g.onclick=wScen}
function wHelp(){win('Ayuda',`<ul class="loglist">
 <li><time>Instructor</time><span>Toca «Instructor» en el reloj o mantenlo presionado 2 segundos. Se cierra con Volver, la X, tocando fuera o con el botón atrás.</span></li>
 <li><time>Equipo</time><span>«Órdenes al equipo» abre un panel junto al trazo con cinco grupos: código, vía aérea, descarga, fármacos y estudios. La enfermera avisa al empezar y al terminar cada cosa, y te dice si el paciente mejora o empeora. Los avisos y la urgencia real se apagan en Ajustes.</span></li>
 <li><time>Iniciar</time><span>Al elegir un escenario, el monitor espera: lee la presentación y toca «Iniciar el caso» cuando estés listo.</span></li>
 <li><time>Aplicar</time><span>En el panel de instructor nada cambia hasta que tocas «Aplicar cambios»; luego hay una cuenta de 3 segundos.</span></li>
 <li><time>Atrás</time><span>Si una ventana abre otra, «Atrás» regresa a la anterior. La X cierra todas.</span></li>
 <li><time>Al azar</time><span>«Caso aleatorio» oculta el diagnóstico y te da 20 minutos para resolverlo. Al terminar ves el diagnóstico y lo que faltó.</span></li>
 <li><time>Ritmo</time><span>Anterior y Siguiente recorren los 36 ritmos. El teclado de ritmos los muestra todos y tiene «Ritmo al azar» para adivinar.</span></li>
 <li><time>Derivación</time><span>Toca el botón DII del trazo para cambiar de derivación.</span></li>
 <li><time>Sonido</time><span>Toca la bocina del trazo. En iPhone, quita el modo silencio.</span></li>
 <li><time>Alarmas</time><span>Toca «Alarmas» para silenciarlas 2 minutos.</span></li>
 <li><time>Código</time><span>Todo lo que haces queda en la hoja de código.</span></li></ul>`,`<button class="mb" id="hOrd">Guía de órdenes</button><button class="mb" id="hTour">Ver el recorrido</button><button class="mb" id="hGuide">Abrir el instructivo completo</button><button class="mb" id="hSug">Enviar sugerencia</button>`);{const g=$('#hSug');if(g)g.onclick=()=>{if(typeof Sugerencias==='undefined')return;const sc=S&&S.sc&&ESC[S.sc.i];closeWin();const pz=pausa(true);if(pz)toast('Caso en pausa mientras escribes');Sugerencias.abrir({sec:sc?'Monitor: escenarios':'Monitor',det:sc?(S.sc.rand?'Caso aleatorio':sc.t):''},()=>{if(pz)pausa(false)})}}$('#hGuide').onclick=()=>{closeWin();location.hash='#instructivo'};$('#hOrd').onclick=()=>wGuiaOrd();$('#hTour').onclick=()=>{closeWin();window.tour&&tour('monitor',MON_TOUR,true)}}
const MON_TOUR=[
 {t:'Bienvenido al monitor',d:'Funciona como un monitor desfibrilador real. Te enseño cada zona en un minuto; puedes saltarlo y verlo después en <b>Ayuda</b>.'},
 {sel:'.chs',t:'Los cuatro canales',d:'Electrocardiograma (verde), presión arterial (rojo), pletismografía de la saturación (azul) y capnografía (amarillo). El número grande de cada canal está a la derecha. Toca <b>DII</b> para cambiar de derivación.'},
 {sel:'.mtop',t:'Barra superior',d:'Inicio, ajustes, ritmo anterior y siguiente, modo manual, pausa, reiniciar, hoja de código, ayuda y pantalla completa. Toca <b>Instructor</b> en el reloj (o mantenlo presionado 2 segundos) para abrir el panel de instructor; se cierra con Volver, la X o el botón atrás.'},
 {sel:'.alarm',t:'Alarmas y cronómetro',d:'Las alarmas suenan y parpadean según el paciente. Debajo corre el cronómetro del código.'},
 {sel:'.mside .box:nth-child(2)',t:'Acciones del caso',d:'Electrocardiograma de 12 derivaciones (con derivaciones derechas y compartir), medir la presión, medicamentos con dosis libre, vía aérea y laboratorios.'},
 {sel:'.cpr',t:'Reanimación',d:'Inicia el ciclo de compresiones de 2 minutos con metrónomo a 110 por minuto. Debajo ves cuánto tiempo pasó desde la última adrenalina.'},
 {sel:'#mPump',alt:'#mMeds',t:'Bomba de infusión',d:'Tres canales para infusiones: eliges el medicamento, la velocidad y el volumen. La bomba calcula la dosis y el paciente responde poco a poco.'},
 {sel:'#mRun',alt:'#ctlBtn',t:'Escenarios',d:'Inicia uno de los 18 escenarios. En la presentación del caso tienes la imagen, el audio con auscultación y el video de la llegada del paciente.'},
 {sel:'.defi',alt:'#ctlBtn',t:'Desfibrilador',d:'Elige la energía, carga y descarga. <b>Sincronizar</b> marca cada onda R para la cardioversión. <b>Analizar</b> funciona como desfibrilador automático.'},
 {sel:'#pOn',alt:'#ctlBtn',t:'Marcapasos',d:'Enciéndelo, ajusta la frecuencia y sube los miliamperios hasta lograr la captura eléctrica y mecánica.'},
 {sel:'#mCodeBox',alt:'#mLog',t:'Código y equipo',d:'Ciclos, descargas y adrenalina de un vistazo, las últimas acciones y <b>Órdenes al equipo</b>: se abre junto al trazo, por grupos, y la enfermera avisa en voz alta lo que va haciendo. Aquí también enciendes el sonido de hospital.'},
 {sel:'#mLog',t:'Hoja de código',d:'Todo queda anotado con su hora. Al terminar un escenario verás tu puntaje, la gráfica de evolución y podrás descargarla en PDF.'}];
function wSet(){win('Ajustes',`${typeof Arte!=='undefined'?Arte.fig('ajustes','osc ajustes-arte'):''}<label class="sw"><span>Sonido del monitor (pitido y alarmas)</span><input type="checkbox" id="setSnd" ${S.sound?'checked':''}><i></i></label><label class="sw"><span>Sonidos del desfibrilador (carga, listo y descarga)</span><input type="checkbox" id="setDfx" ${S.dfxSnd?'checked':''}><i></i></label><label class="sw"><span>Metrónomo de compresiones (110 por minuto)</span><input type="checkbox" id="setMet" ${S.metro?'checked':''}><i></i></label><label class="sw"><span>Avisos hablados (desfibrilador y escenarios)</span><input type="checkbox" id="setVoz" ${S.voz?'checked':''}><i></i></label><label class="sw"><span>La enfermera y el equipo avisan cada procedimiento y cómo va el paciente</span><input type="checkbox" id="setAvi" ${S.avisos?'checked':''}><i></i></label><label class="sw"><span>Urgencia real: la enfermera y el familiar te presionan, el paciente empeora si no actúas y puede fallecer</span><input type="checkbox" id="setStr" ${S.stress?'checked':''}><i></i></label><label class="sw"><span>Sonido de ambiente de hospital</span><input type="checkbox" id="setAmb" ${S.amb?'checked':''}><i></i></label><label class="sw"><span>Modo ahorro (sin fondo animado e ilustraciones quietas, para celulares sencillos; el vidrio se queda)</span><input type="checkbox" id="setAh" ${window.getAhorro&&getAhorro()?'checked':''}><i></i></label><p class="note">Los avisos hablados usan la voz en español de tu dispositivo. El tono del pitido baja conforme baja la saturación, como en los monitores reales.</p>`);$('#setSnd').onchange=e=>setSound(e.target.checked);$('#setAvi').onchange=e=>{S.avisos=e.target.checked;store.set('monAvisos',S.avisos)};$('#setStr').onchange=e=>setStress(e.target.checked);$('#setAmb').onchange=e=>setAmb(e.target.checked);{const ah=$('#setAh');if(ah)ah.onchange=e=>window.setAhorro&&setAhorro(e.target.checked)}$('#setDfx').onchange=e=>{S.dfxSnd=e.target.checked;store.set('monDfx',S.dfxSnd)};$('#setMet').onchange=e=>{S.metro=e.target.checked;store.set('monMetro',S.metro);if(S.metro)audio()};$('#setVoz').onchange=e=>{S.voz=e.target.checked;store.set('monVoz',S.voz);if(S.voz)speak('Avisos hablados activados')}}
function setSound(on){S.sound=on;store.set('monSound',on);if(on)audio();const b=document.getElementById('mSnd');if(b)b.textContent=on?'🔊':'🔇';nextAlarm=S.t+.5;toast(on?'Sonido encendido':'Sonido apagado',1400)}

/* ---------- Panel de instructor ---------- */
function instrHTML(){const v=S.v,r=(k,l,mi,ma,st=1)=>{const x=v[k]==null?mi:v[k];return`<div class="irow"><span>${l}</span><input type="range" min="${mi}" max="${ma}" step="${st}" value="${x}" data-v="${k}"><b id="iv_${k}">${v[k]==null?'---':k==='temp'?(+x).toFixed(1):x}</b></div>`};
 return`<div class="ihead"><button class="mb row" data-iclose aria-label="Volver al monitor">${ic('back')}<span>Volver</span></button><h3>Panel de instructor</h3><button class="x" data-iclose aria-label="Cerrar el panel">${ic('x')}</button></div><p class="sub2">Solo tú ves este panel. Los cambios llegan al monitor cuando tocas <b>Aplicar cambios</b>, después de una cuenta de 3 segundos. Para cerrarlo usa <b>Volver</b>, la <b>X</b>, toca fuera del panel o el botón atrás de tu teléfono.</p>
 <p class="grp">Modo de respuesta del paciente</p><div class="seg2" id="iMode"><button data-m="libro" class="${S.mode==='libro'?'on':''}">De libro</button><button data-m="real" class="${S.mode==='real'?'on':''}">Realista</button></div>
 <label class="sw"><span>Mostrar el nombre del ritmo en el monitor</span><input type="checkbox" id="iDx" ${S.showDx?'checked':''}><i></i></label>
 <p class="grp">Paciente</p><label class="sw"><span>Paciente pediátrico (dosis y energías por kilogramo)</span><input type="checkbox" id="iPed" ${S.ped?'checked':''}><i></i></label>
 <div class="irow"><span>Peso en kilogramos</span><input type="range" min="3" max="120" step="1" value="${S.peso}" id="iPeso"><b id="ivPeso">${S.peso}</b></div>
 <p class="grp">Ritmo actual</p><select id="iR">${RITMOS.map(([g,l])=>`<optgroup label="${g}">${l.map(n=>{const i=RITMOS_PLANO.findIndex(x=>x.n===n);return`<option value="${i}" ${i===S.rhythm?'selected':''}>${n}</option>`}).join('')}</optgroup>`).join('')}</select>
 <div class="seg2" id="iTr" style="margin-top:8px"><button data-g="0" class="${S.gradual?'':'on'}">Cambio inmediato</button><button data-g="1" class="${S.gradual?'on':''}">Cambio gradual</button></div>
 <p class="grp">Signos vitales</p>${r('fc','Frecuencia',20,220)}${r('pas','Sistólica',40,240)}${r('pad','Diastólica',20,140)}${r('sat','Saturación',50,100)}${r('co2','Dióxido de carbono',0,80)}${r('fr','Respiración',0,40)}${r('temp','Temperatura',33,42,.1)}
 <p class="grp">Línea de tiempo</p><p class="sub2" style="margin:0 0 8px">Programa cambios de ritmo, por ejemplo: «a los 2 minutos pasa a fibrilación ventricular».</p>
 <select id="tlR">${RITMOS_PLANO.map((r,i)=>`<option value="${i}">${r.n}</option>`).join('')}</select>
 <div class="irow" style="grid-template-columns:auto 1fr auto"><span>A los</span><span style="display:flex;gap:6px;align-items:center"><input id="tlM" type="number" min="0" max="59" value="2" style="width:60px;padding:8px;border-radius:10px;background:#0f1114;border:1px solid #333944;color:#e8e8ed"> min <input id="tlS" type="number" min="0" max="59" value="0" style="width:60px;padding:8px;border-radius:10px;background:#0f1114;border:1px solid #333944;color:#e8e8ed"> s</span><button class="mb" id="tlAdd" style="min-height:38px;padding:6px 12px">Agregar</button></div>
 <ul class="loglist" id="tlList"></ul>
 <div style="display:flex;gap:8px;margin-top:8px"><button class="mb row" id="tlGo" style="flex:1;color:#30d158">${S.tlStart!=null?'Reiniciar':'Iniciar'} línea de tiempo</button><button class="mb row" id="tlClr" style="flex:1">Borrar todo</button></div>
 <p class="sub2" style="margin:8px 0 0">Tiempo transcurrido: <b id="tlNow">${S.tlStart!=null?fmt(S.t-S.tlStart):'00:00'}</b></p>
 <p class="note">De libro: el tratamiento correcto funciona a la primera. Realista: hay probabilidades, como en la vida real, y el umbral de captura del marcapasos cambia en cada sesión. Cambio gradual: el trazo nuevo aparece poco a poco en 5 segundos.</p>
 <button class="mb" id="iClose" style="width:100%;margin-top:14px;color:#4aa0ff">Cerrar panel</button>`}
function openInstr(){const p=$('#mInstr');IP={v:{}};p.innerHTML=instrHTML()+`<div class="iapl"><button class="mb row" id="iApply" disabled>${ic('play')}<span>Aplicar cambios</span></button><p class="sub2" id="iApplyN">Mueve lo que quieras: nada cambia en el monitor hasta que toques «Aplicar cambios». Después hay una cuenta de 3 segundos.</p></div>`;p.classList.add('on');$('#mInstrBg').classList.add('on');hPush();$('#iApply').onclick=aplicarIP;
 $$('[data-iclose]',p).forEach(b=>b.onclick=closeInstr);
 $$('#iMode button').forEach(b=>b.onclick=()=>{IP.mode=b.dataset.m;$$('#iMode button').forEach(x=>x.classList.toggle('on',x===b));ipUI()});
 $('#iDx').onchange=e=>{IP.showDx=e.target.checked;ipUI()};
 $('#iPed').onchange=e=>{IP.ped=e.target.checked;const pe=IP.peso!=null?IP.peso:S.peso;if(IP.ped&&pe>50){IP.peso=20;$('#iPeso').value=20;setTxt('ivPeso','20')}if(!IP.ped&&pe<35){IP.peso=70;$('#iPeso').value=70;setTxt('ivPeso','70')}ipUI()};
 $('#iPeso').oninput=e=>{IP.peso=+e.target.value;setTxt('ivPeso',String(IP.peso));ipUI()};
 $('#iR').onchange=e=>{IP.r=+e.target.value;ipUI()};
 $$('#iTr button').forEach(b=>b.onclick=()=>{IP.gradual=b.dataset.g==='1';$$('#iTr button').forEach(x=>x.classList.toggle('on',x===b));ipUI()});
 const tlDraw=()=>{const l=$('#tlList');if(!l)return;const ord=S.tl.slice().sort((a,b)=>a.at-b.at);l.innerHTML=ord.length?ord.map(x=>`<li style="align-items:center"><time>${fmt(x.at)}</time><span style="flex:1;${x.done?'opacity:.5;text-decoration:line-through':''}">${RITMOS_PLANO[x.r].n}</span><button class="mb" data-tl="${S.tl.indexOf(x)}" style="min-height:30px;padding:4px 10px" aria-label="Quitar">✕</button></li>`).join(''):'<li><span class="sub2" style="margin:0">Sin eventos programados.</span></li>';
  $$('[data-tl]',l).forEach(b=>b.onclick=()=>{S.tl.splice(+b.dataset.tl,1);tlDraw()})};
 $('#tlAdd').onclick=()=>{const at=(+$('#tlM').value||0)*60+(+$('#tlS').value||0);S.tl.push({at,r:+$('#tlR').value,done:false});if(S.tlStart!=null&&at<=S.t-S.tlStart)S.tl[S.tl.length-1].done=true;tlDraw();toast('Evento agregado a los '+fmt(at),1500)};
 $('#tlGo').onclick=()=>{if(!S.tl.length){toast('Agrega al menos un evento',1600);return}S.tlStart=S.t;S.tl.forEach(x=>x.done=false);$('#tlGo').innerHTML='<span>Reiniciar línea de tiempo</span>';addLog('Inicio de la línea de tiempo');tlDraw();toast('Línea de tiempo en marcha',1500)};
 $('#tlClr').onclick=()=>{S.tl=[];S.tlStart=null;tlDraw()};tlDraw();
 $$('[data-v]',p).forEach(i=>i.oninput=()=>{const k=i.dataset.v,v=+i.value;IP.v[k]=v;setTxt('iv_'+k,k==='temp'?v.toFixed(1):String(v));ipUI()});
 $('#iClose').onclick=closeInstr;}

/* ---------- Respuesta del paciente (de libro o realista) ----------
   Dosis y energías: guías 2025 de la Asociación Americana del Corazón (soporte vital avanzado del adulto y sus algoritmos);
   control de frecuencia: guía 2024 de fibrilación auricular de la Sociedad Europea de Cardiología. */
const DOSIS={
 'Adrenalina':[['adr1','Paro: 1 miligramo en bolo','1 miligramo intravenoso o intraóseo cada 3 a 5 minutos. Ritmo no desfibrilable: lo antes posible. Ritmo desfibrilable: después de que fallen las primeras descargas.'],['adrInf','Infusión','2 a 10 microgramos por minuto, ajustando según la respuesta (bradicardia con compromiso hemodinámico).']],
 'Amiodarona':[['amio300','Paro: 300 miligramos','300 miligramos en bolo; segunda dosis de 150 miligramos. Para fibrilación ventricular o taquicardia ventricular sin pulso que no responde a las descargas.'],['amio150','Con pulso: 150 miligramos','150 miligramos en 10 minutos, luego infusión de 1 miligramo por minuto por 6 horas (taquicardia de QRS ancho estable).']],
 'Lidocaína':[['lido','1 a 1.5 miligramos por kilogramo','1 a 1.5 miligramos por kilogramo; segunda dosis de 0.5 a 0.75 miligramos por kilogramo. Alternativa a la amiodarona en el paro.']],
 'Sulfato de magnesio':[['mg','1 a 2 gramos','1 a 2 gramos intravenoso. Indicado en torsade de pointes; no se recomienda de rutina con QT normal.']],
 'Adenosina':[['aden6','6 miligramos','6 miligramos intravenoso en bolo rápido, seguido de un bolo de solución salina. Solo si el ritmo es regular (y monomórfico si el QRS es ancho). Contraindicada en asma.'],['aden12','12 miligramos','Segunda dosis de 12 miligramos si la primera no funcionó.']],
 'Atropina':[['atrop','1 miligramo','1 miligramo intravenoso cada 3 a 5 minutos, máximo 3 miligramos. Suele no funcionar en bloqueos por debajo del nodo (Mobitz II, completo con QRS ancho).']],
 'Diltiazem':[['dilt','0.25 miligramos por kilogramo','0.25 miligramos por kilogramo (unos 15 a 20 miligramos) intravenoso en 2 minutos. No en QRS ancho ni en insuficiencia cardiaca con fracción de expulsión reducida.']],
 'Metoprolol':[['meto','2.5 a 5 miligramos','2.5 a 5 miligramos intravenoso en 2 minutos; puede repetirse hasta 15 miligramos.']],
 'Dopamina':[['dopa','Infusión','5 a 20 microgramos por kilogramo por minuto, ajustando según la respuesta (bradicardia con compromiso hemodinámico).']],
 'Adrenalina en infusión':[['adrInf','Infusión','2 a 10 microgramos por minuto en la bradicardia con compromiso hemodinámico; en el niño, 0.1 a 1 microgramo por kilogramo por minuto.']],
 'Norepinefrina':[['norepi','Infusión','Choque séptico: iniciar con 0.05 a 0.15 microgramos por kilogramo por minuto y subir según la presión. Después del retorno de la circulación: 0.1 a 0.5. Meta: presión media de 65 o más; en la sepsis con 65 años o más, la guía de 2026 sugiere de 60 a 65.']],
 'Amiodarona en infusión':[['amioInf','Infusión','1 miligramo por minuto por 6 horas y luego 0.5 miligramos por minuto por 18 horas, después del bolo de 150 miligramos.']],
 'Lidocaína en infusión':[['lidoInf','Infusión','1 a 4 miligramos por minuto después del bolo.']],
 'Digoxina':[['digox','0.25 a 0.5 miligramos','0.25 a 0.5 miligramos intravenoso para control de frecuencia; su efecto tarda horas.']],
 'Procainamida':[['proca','Infusión','20 a 50 miligramos por minuto hasta suprimir la arritmia, hipotensión, ensanchamiento del QRS mayor de 50 % o dosis máxima de 17 miligramos por kilogramo. Evitar con QT largo o insuficiencia cardiaca.']],
 'Gluconato de calcio':[['calcio','30 mililitros al 10 %','30 mililitros al 10 % (3 gramos) intravenoso lento, en 10 minutos. Da el mismo calcio que 10 mililitros de cloruro de calcio al 10 %: 10 mililitros de gluconato se quedan cortos. Repetir si los cambios del electrocardiograma siguen de 5 a 10 minutos después de terminar la dosis (agencia reguladora de medicamentos del Reino Unido, 2023). Estabiliza la membrana; no baja el potasio. No de rutina en el paro.']],
 'Cloruro de calcio':[['calcioCl','10 mililitros al 10 %','10 mililitros al 10 % intravenoso lento (5 a 10 minutos), de preferencia por vía central. Tiene tres veces más calcio que el gluconato.']],
 'Bicarbonato de sodio':[['bicar','50 miliequivalentes','50 miliequivalentes intravenoso. No de rutina en el paro; útil en hiperpotasemia con acidosis metabólica. En la intoxicación por antidepresivos tricíclicos y otros bloqueadores de sodio: 1 a 2 miliequivalentes por kilogramo en bolo, repetido hasta que el QRS se estreche, con meta de pH de 7.45 a 7.55.']],
 'Insulina con glucosa':[['insul','10 unidades con 25 gramos de glucosa','10 unidades de insulina rápida intravenosa con 25 gramos de glucosa (50 mililitros al 50 %).']],
 'Glucosa al 10 %':[['gluc','250 mililitros','250 mililitros (25 gramos) intravenoso, según glucosa capilar.']],
 'Glucosa al 50 %':[['gluc50','50 mililitros','50 mililitros (25 gramos) intravenoso, según glucosa capilar.']],
 'Ticagrelor':[['tica','Carga de 180 miligramos','180 miligramos por vía oral como dosis de carga antes de la intervención coronaria percutánea primaria.']],
'Clopidogrel':[['clopi','Carga de 600 miligramos','600 miligramos por vía oral antes de la intervención coronaria percutánea primaria (300 miligramos si recibe fibrinolítico y es menor de 75 años).']],
'Nitroglicerina':[['nitro','0.4 miligramos sublingual','0.4 miligramos sublingual cada 5 minutos, hasta 3 dosis, para el dolor isquémico. Contraindicada con presión sistólica menor de 90, infarto del ventrículo derecho o uso reciente de inhibidores de la fosfodiesterasa 5 (sildenafil).']],
'Ácido acetilsalicílico':[['asa','150 a 300 miligramos','150 a 300 miligramos masticado (síndrome coronario agudo).']],
 'Heparina':[['hep','70 a 100 unidades por kilogramo','Heparina no fraccionada. Síndrome coronario agudo con intervención coronaria: 70 a 100 unidades por kilogramo intravenoso. Tromboembolia pulmonar: 80 unidades por kilogramo en bolo y luego 18 unidades por kilogramo por hora en la bomba de infusión.']],
 'Fibrinolítico':[['fibrino','Alteplasa','Paro por tromboembolia pulmonar sospechada o confirmada: alteplasa 50 miligramos en bolo; si no regresa la circulación, un segundo bolo de 50 miligramos a los 15 minutos, y seguir la reanimación al menos 15 minutos después. Tromboembolia de alto riesgo con pulso (choque): 100 miligramos en 2 horas. La dosis sugerida cambia según el paciente tenga pulso o no.']],
 'Salbutamol':[['salbu','10 a 20 miligramos','10 a 20 miligramos nebulizado (hiperpotasemia).']],
 'Hidrocortisona':[['hidro','Según indicación','Dosis según indicación (anafilaxia, insuficiencia suprarrenal).']],
 'Naloxona':[['nalox','0.4 a 2 miligramos','0.4 a 2 miligramos intravenoso o intramuscular, o 2 a 4 miligramos intranasal; repetir cada 2 a 3 minutos según respuesta. La meta es que respire bien, no que despierte por completo. No retrases la ventilación ni la reanimación por darla.']],
 'Flumazenil':[['fluma','0.2 miligramos','0.2 miligramos intravenoso; repetir hasta 1 miligramo.']],
 'Solución Hartmann':[['liq','Bolo de 500 mililitros','Bolo de 500 a 1000 mililitros.']],
 'Solución salina al 0.9 %':[['liq','Bolo de 500 mililitros','Bolo de 500 a 1000 mililitros.']],
 'Maniobra vagal':[['vagal','Valsalva modificada','Soplar con fuerza 15 segundos y luego acostar al paciente con las piernas elevadas. Solo en taquicardia regular de QRS estrecho.']],
 'Sedación y analgesia':[['sedac','Antes de cardioversión o marcapasos','Sedación siempre que sea posible antes de la cardioversión o del marcapasos transcutáneo.']],
 'Pericardiocentesis':[['peric','Drenaje guiado por ultrasonido','Punción subxifoidea guiada por ultrasonido para drenar el derrame en el taponamiento cardiaco. Mientras se prepara, un bolo de solución sostiene la precarga.']],
 'Vía aérea avanzada':[['iot','Intubación o supraglótico','Intubación orotraqueal o dispositivo supraglótico con capnografía continua; luego una ventilación cada 6 segundos sin pausar compresiones.']]
};
const SET=a=>new Set(a);
const C_DESF=SET(['Fibrilación ventricular','Taquicardia ventricular monomórfica sin pulso','Taquicardia ventricular polimórfica sin pulso','Torsade de pointes']);
const C_NODESF=SET(['Asistolia','Actividad eléctrica sin pulso','Ritmo agónico sin pulso']);
const C_SINQRS=SET(['Fibrilación ventricular','Torsade de pointes','Taquicardia ventricular polimórfica sin pulso','Asistolia']);
const C_REENT=SET(['Taquicardia supraventricular sin especificar','Taquicardia por reentrada intranodal','Taquicardia por reentrada auriculoventricular']);
const C_AURIC=SET(['Flutter auricular','Taquicardia auricular','Taquicardia de la unión automática','Taquicardia sinusal']);
const C_FA=SET(['Fibrilación auricular','Taquicardia auricular multifocal']);
const C_BRADI_SI=SET(['Bradicardia sinusal','Ritmo de escape de la unión','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Pausa sinusal','Paro sinusal']);
const C_BRADI_NO=SET(['Bloqueo auriculoventricular de segundo grado Mobitz II','Bloqueo auriculoventricular de alto grado','Bloqueo auriculoventricular de tercer grado (completo)','Ritmo idioventricular']);
const C_ANCHO=SET(['Taquicardia ventricular monomórfica con pulso','Taquicardia ventricular polimórfica con pulso']);
const idx=n=>RITMOS_PLANO.findIndex(r=>r.n===n);
const NOM=()=>R().n;
const libro=()=>S.mode==='libro';
const chance=p=>libro()?true:Math.random()<p;
const pulseless=()=>!RD0().pulso;
function ev(k,o={}){S.ev.push({t:S.code,k,r:NOM(),...o});actHook(k,o);vozHook(k,o);if(S.sc)scenHook(k,o)}
function err(m){ev('err',{m});addLog('Error: '+m);toast(m,3600)}
function later(sec,fn){S.sched.push({t:S.t+sec,fn})}
function speak(t){if(!S.voz||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(t);u.lang='es-MX';const vs=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));const mx=vs.find(v=>/MX|US|419/i.test(v.lang))||vs[0];if(mx)u.voice=mx;u.rate=1.02;SQ=0;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const ROSC_V={fc:108,pas:94,pad:60,sat:93,co2:42,fr:12,temp:36.4};
function genFc(fc){const p=S.gen.p,d=RD0();if('vr' in p)p.vr=fc;else if('rate' in p)p.rate=d.cond?fc/d.cond:fc}
function goTo(name,v,extra,quiet,pv){if(extra){S.extra=extra}else{S.extra=null;S.rhythm=idx(name)}
 S.capture=false;startGen(S.t,false,pv);if(v)Object.assign(S.v,v);if(S.gen&&v&&v.fc)genFc(v.fc);
 if(!quiet)addLog('El ritmo cambia'+(S.showDx&&!S.mystery?' a: '+NOM():''));ev('rhythm',{to:NOM()});paceCheck();nums()}
const ROSC_P={fc:128,pas:94,pad:58,sat:95,co2:40,fr:24,temp:36.8};
function rosc(name,v){goTo(name||'Taquicardia sinusal',{...(S.ped?ROSC_P:ROSC_V),...(v||{}),...(S.adrHigh?{fc:S.ped?170:148,pas:S.ped?130:186,pad:S.ped?80:104}:{})});
 if(S.adrHigh){later(3,()=>toast('Taquicardia e hipertensión por la dosis alta de adrenalina',3400));if(S.adrHigh>1&&!libro()&&Math.random()<.4)later(25,()=>goTo('Taquicardia ventricular monomórfica con pulso',{pas:92,pad:58}))}S.roscAt=S.code;ev('rosc');addLog('Retorno de la circulación espontánea');
 later(1.5,()=>{toast(S.cpr?'El dióxido de carbono espirado subió de golpe: revisa el pulso':'Retorno de la circulación espontánea: hay pulso',3600);speak(S.cpr?'Revise el pulso':'Hay pulso')})}
function setRate(fc){if(!S.gen)return;genFc(fc);S.v.fc=fc}
function bp(d){if(pulseless()||S.v.pas==null)return;S.v.pas=Math.max(50,Math.min(200,S.v.pas+d));S.v.pad=Math.max(30,Math.min(120,S.v.pad+Math.round(d*.6)))}

/* Descargas */
function canFire(){if(S.sync&&C_SINQRS.has(NOM())&&!S.capture){err('El desfibrilador no encuentra onda R para sincronizar: apaga «Sincronizar» para desfibrilar');speak('No se detecta onda R');return false}return true}
function onShock(){const n=NOM(),J=ENERGIAS[S.energy],sync=S.sync,jk=J/S.peso;S.shockN++;ev('shock',{J,sync,n:S.shockN,jk});if(v14Shock(J,sync))return;
 if(S.ped&&jk>10)err('Energía mayor de 10 J por kilogramo en un niño');
 if(S.capture){S.pace.on=false;paceUI();S.capture=false;startGen(S.t,true)}
 if(C_DESF.has(n)){S.arrestShocks++;if(S.sc&&S.sc.id==='hipot'&&(S.v.temp||36)<30&&S.arrestShocks>1)ev('aviso',{m:'Con menos de 30 grados puede diferirse la siguiente descarga hasta recalentar'});if(sync)err('En el paro la descarga debe ser no sincronizada');
  const k=S.arrestShocks,anti=S.amio||S.lido;let ok;
  if(libro())ok=S.libroShocks?(k>=S.libroShocks&&(S.libroAnti?anti:true))||k>=S.libroShocks+2:k>=2;
  else{let p=(S.ped?(jk<1.5?.2:.45):(J>=150?.45:.3))+(k>=2?.1:0)+(anti?.15:0)+(S.adr?.05:0)+(n==='Torsade de pointes'&&S.mgG?.15:0);ok=Math.random()<Math.min(.85,p)}
  if(S.ped&&k===1&&(jk<1.5||jk>3))ev('aviso',{m:'La primera descarga pediátrica es de 2 J por kilogramo ('+Math.round(2*S.peso)+' J)'});if(S.ped&&k===2&&jk<3.5)ev('aviso',{m:'La segunda descarga pediátrica es de 4 J por kilogramo ('+Math.round(4*S.peso)+' J)'});
  if(ok){later(1.2,()=>rosc(n==='Torsade de pointes'||n==='Taquicardia ventricular polimórfica sin pulso'?'Bradicardia sinusal':null,n==='Torsade de pointes'?{fc:66}:null))}
  else{if(!libro()&&Math.random()<.15)later(1.2,()=>goTo(Math.random()<.5?'Asistolia':'Actividad eléctrica sin pulso'));toast('La descarga no revirtió el ritmo: reanuda las compresiones de inmediato',3200);speak('Reanude las compresiones')}
  return}
 if(C_NODESF.has(n)){err('Ritmo no desfibrilable: la descarga no está indicada');return}
 if(n==='Taquicardia ventricular polimórfica con pulso'){if(sync)err('La taquicardia ventricular polimórfica se trata con desfibrilación no sincronizada');
  else if(chance(.8)){later(1.2,()=>goTo('Ritmo sinusal normal',{fc:88,pas:110,pad:70}));toast('Descarga eficaz',2000)}return}
 if(!sync){err('Descarga no sincronizada en un ritmo con pulso: puede caer en la onda T y provocar fibrilación ventricular');
  if(!libro()&&Math.random()<.4)later(.6,()=>{goTo('Fibrilación ventricular');S.arrestStart=S.code});return}
 if(!S.sedado&&S.v.pas!=null&&S.v.pas>=90)ev('aviso',{m:'Cardioversión sin sedación en un paciente consciente'});
 const need=S.ped?Math.max(2,Math.round(.5*S.peso)):C_FA.has(n)||n==='Flutter auricular'?200:100;if(S.ped&&jk>2.5)ev('aviso',{m:'En el niño la cardioversión es de 0.5 a 1 J por kilogramo y luego 2 J por kilogramo'});
 if(C_FA.has(n)||n==='Flutter auricular'||C_REENT.has(n)||n==='Taquicardia auricular'||n==='Taquicardia ventricular monomórfica con pulso'||n==='Taquicardia de la unión automática'){
  if(J<need)ev('aviso',{m:'Energía menor a la sugerida ('+need+' J)'});
  const ok=libro()?J>=need:Math.random()<(J>=need?.88:.55);
  if(ok){later(1.2,()=>goTo('Ritmo sinusal normal',{fc:S.ped?(S.peso<12?130:100):86,pas:Math.max(S.ped?86:108,S.v.pas||108),pad:S.ped?54:70}));toast('Cardioversión eficaz',2200)}else toast(S.examen?'El ritmo no cambió':'El ritmo no cambió: considera aumentar la energía',3000);return}
 err('La cardioversión no está indicada en este ritmo')}

/* Medicamentos */
function aplicaMed(key,label,amt,lvl){const n=NOM();ev('med',{m:key,l:label,amt,lvl,pl:pulseless()});addLog((PROC[key]&&key!=='abx'?'Procedimiento: ':'Medicamento: ')+label);
 const pl=pulseless();if(key==='atrop')S.atropMg+=amt||1;
 if(lvl&&lvl!=='ok'){const di=doseInfo(key),t=(lvl==='baja'?'Dosis menor':'Dosis mayor')+' a la recomendada ('+fmtD(di.sug)+' '+di.u+'): '+label;if(lvl==='toxica')err('Dosis tóxica: '+label);else ev('aviso',{m:t});
  if(!libro()&&lvl==='baja'&&lowDose(key,n,pl,amt))return;
  if(libro())toast(t,3200)}
 S.adenLvl=lvl;medFx(key,n,pl);
 if(!libro()&&(lvl==='alta'||lvl==='toxica'))adverse(key,lvl,n,pl)}
function medFx(key,n,pl){const flash=m=>toast(m,3400);const sfc=S.ped?(S.peso<12?130:100):82;if(v17Med(key,n,pl,flash)||v14Med(key,n,pl,flash))return;
 switch(key){
 case'adr1':if(!pl){err('La dosis de paro de adrenalina es para pacientes sin pulso');setRate(Math.min(180,(S.hr||80)+35));bp(40);return}
  S.adr++;S.lastAdr=S.code;S.adrWarn=0;flash('Adrenalina administrada. Siguiente dosis en 3 a 5 minutos.');return;
 case'adrInf':case'dopa':if(pl){err('Las infusiones no sustituyen las compresiones ni la adrenalina en bolo del paro');return}
  if(C_BRADI_SI.has(n)||C_BRADI_NO.has(n)||S.extra){const up=key==='adrInf'?14:10;setRate(Math.min(90,(S.hr||40)+up));bp(18);S.infusion=true;flash('Infusión iniciada: la frecuencia y la presión suben poco a poco')}else{bp(10);ev('aviso',{m:'Infusión sin bradicardia que la justifique'})}return;
 case'atrop':S.atrop++;if(S.atropMg>(S.ped?1:3)+.001){err('Se rebasó la dosis máxima acumulada de atropina ('+(S.ped?'1 miligramo en el niño':'3 miligramos')+')');return}
  if(pl){err('La atropina no forma parte del algoritmo del paro');return}
  if(C_BRADI_SI.has(n)){if(S.sc&&S.sc.id==='p_bradi'){flash('Sin respuesta: en el niño la bradicardia suele ser por hipoxia. Ventila primero.');return}if(chance(.75))later(8,()=>goTo('Ritmo sinusal normal',{fc:S.ped?sfc:78,pas:S.ped?94:112,pad:S.ped?58:70}));else flash('Sin respuesta a la atropina')}
  else if(C_BRADI_NO.has(n)){if(S.sc&&S.sc.id==='iam_inf'&&S.sc.ext){if(chance(.65)){flash('En el infarto inferior el bloqueo suele ser del nodo y responde a la atropina');later(8,()=>{goTo(null,{fc:64,pas:Math.max(92,S.v.pas||90),pad:58},{...S.sc.ext,p:{...S.sc.ext.p,rate:64}},true);ev('atropOk')})}else flash('Sin respuesta a la atropina: usa marcapasos transcutáneo');return}if(S.gen.p.esc==='n'&&chance(.6)){flash('El escape es de QRS estrecho: el bloqueo está en el nodo y puede responder a la atropina');later(6,()=>{if(NOM()===n&&!S.capture){setRate(Math.min(62,(S.hr||44)+14));bp(14)}});return}
   flash('Sin respuesta: en el bloqueo por debajo del nodo la atropina suele no funcionar. Usa marcapasos o una infusión.')}
  else ev('aviso',{m:'Atropina sin bradicardia'});return;
 case'amio300':if(pl){const seg=S.amio;S.amio=true;flash(S.ped?(seg?'Otra dosis de amiodarona: 5 miligramos por kilogramo, máximo 150 miligramos. Hasta 3 dosis en total.':'Amiodarona 5 miligramos por kilogramo. Puede repetirse hasta 3 dosis; las siguientes, máximo 150 miligramos.'):'Amiodarona 300 miligramos. Si persiste, la segunda dosis es de 150 miligramos.')}else err(S.ped?'En un niño con pulso la amiodarona es de 5 miligramos por kilogramo en 20 a 60 minutos':'En un paciente con pulso la dosis es de 150 miligramos en 10 minutos');return;
 case'amio150':if(pl){if(S.amio){S.amio2=true;flash('Segunda dosis de amiodarona: 150 miligramos')}else err('En el paro la primera dosis de amiodarona es de 300 miligramos');return}
  if(n==='Taquicardia ventricular monomórfica con pulso'){if(chance(.55))later(20,()=>goTo('Ritmo sinusal normal',{fc:88,pas:112,pad:70}));else flash('La taquicardia persiste: prepara la cardioversión sincronizada')}
  else if(C_FA.has(n)||n==='Flutter auricular'){setRate(Math.max(80,(S.hr||110)-20));flash('Baja la frecuencia')}return;
 case'lido':if(pl)S.lido=true;else if(n==='Taquicardia ventricular monomórfica con pulso'&&chance(.4))later(20,()=>goTo('Ritmo sinusal normal',{fc:88}));return;
 case'proca':if(pl){err('La procainamida no se usa en el paro');return}
  if(n==='Taquicardia ventricular monomórfica con pulso'||C_REENT.has(n)){if(chance(.6))later(25,()=>goTo('Ritmo sinusal normal',{fc:86,pas:110,pad:70}))}bp(-8);return;
 case'mg':S.mgG=true;if(n==='Taquicardia ventricular polimórfica con pulso'&&chance(.6))later(15,()=>goTo('Bradicardia sinusal',{fc:66,pas:106,pad:66}));
  if(n==='Torsade de pointes')flash('Magnesio administrado: desfibrila y continúa la reanimación');return;
 case'aden6':case'aden12':if(pl){err('La adenosina no forma parte del algoritmo del paro');return}
  if(n==='Taquicardia ventricular polimórfica con pulso'||C_FA.has(n)){err('Adenosina solo en taquicardias regulares');return}
  if(C_BRADI_SI.has(n)||C_BRADI_NO.has(n)){err('La adenosina está contraindicada en la bradicardia');return}
  S.aden++;const back={rhythm:S.rhythm,extra:S.extra,v:{...S.v}};
  if(C_REENT.has(n)){const ok=libro()?true:Math.random()<(key==='aden6'?.6:.9);
   const pz=S.adenLvl==='toxica'?9:S.adenLvl==='alta'?6:2.6;S.transito=S.t+pz+1.5;goTo('Asistolia',null,null,true);flash(pz>3?'Pausa prolongada tras la adenosina':'Pausa breve tras la adenosina');
   later(pz,()=>{if(ok)goTo('Ritmo sinusal normal',{fc:sfc,pas:Math.max(S.ped?84:110,back.v.pas||110),pad:S.ped?52:72});else{S.rhythm=back.rhythm;goTo(RITMOS_PLANO[back.rhythm].n,back.v)}});return}
  if(n==='Flutter auricular'){goTo('Flutter auricular',null,null,true);S.gen.p.ratio=4;flash('Se abre el bloqueo y aparecen las ondas F en dientes de sierra: es un flutter');later(7,()=>{S.gen.p.ratio=2});return}
  if(C_AURIC.has(n)){const r=S.hr||120;setRate(Math.max(50,Math.round(r*.55)));flash('La frecuencia baja unos segundos y deja ver la actividad auricular');later(7,()=>setRate(r));return}
  if(n==='Taquicardia ventricular monomórfica con pulso'){flash('Sin efecto: el origen es ventricular');return}
  return;
 case'dilt':case'meto':if(pl){err('No se usa en el paro');return}
  if(C_ANCHO.has(n)){err('No uses calcioantagonistas ni betabloqueadores en una taquicardia de QRS ancho: pueden causar colapso');bp(-28);return}
  if(C_BRADI_SI.has(n)||C_BRADI_NO.has(n)){err('Empeora la bradicardia');setRate(Math.max(25,(S.hr||45)-10));bp(-15);return}
  if(n==='Fibrilación auricular'||n==='Taquicardia auricular multifocal'){later(10,()=>setRate(88));flash('Control de frecuencia: baja en unos minutos');return}
  if(n==='Flutter auricular'){later(10,()=>{S.gen.p.ratio=3;S.v.fc=100});flash('El bloqueo aumenta y la frecuencia baja');return}
  if(C_REENT.has(n)){if(chance(.6))later(15,()=>goTo('Ritmo sinusal normal',{fc:84}));return}
  bp(-10);ev('aviso',{m:'En la taquicardia sinusal trata la causa, no la frecuencia'});return;
 case'digox':if(n==='Fibrilación auricular'||n==='Flutter auricular')later(30,()=>setRate(Math.max(80,(S.hr||110)-18)));return;
 case'vagal':if(!C_REENT.has(n)&&!C_AURIC.has(n)){ev('aviso',{m:'Maniobra vagal fuera de indicación'});return}
  if(C_REENT.has(n)){const ok=libro()?S.sc&&['tsv_e','p_tsv'].includes(S.sc.id)?false:true:Math.random()<.4;if(ok)later(4,()=>goTo('Ritmo sinusal normal',{fc:sfc}));else flash('La maniobra vagal no revirtió la taquicardia');return}
  {const r=S.hr||120;setRate(Math.round(r*.8));later(6,()=>setRate(r))}return;
 case'calcio':case'calcioCl':if(S.extra&&S.extra.def.id==='hiperk'){S.calcio=S.code;S.kSafe=S.code+300;S.extra.p.k=Math.max(5.6,S.extra.p.k-1.1);goTo(null,{},S.extra,true);flash('El QRS se estrecha: el calcio estabiliza la membrana pero no baja el potasio')}else if(pl)err('El calcio no se recomienda de rutina en el paro');return;
 case'insul':case'salbu':case'bicar':if(S.extra&&S.extra.def.id==='hiperk'){S.kReal-=key==='insul'?.9:key==='salbu'?.6:.3;S.extra.p.k=Math.max(5.6,Math.min(S.extra.p.k,S.kReal));goTo(null,{},S.extra,true);flash('El potasio baja: '+S.kReal.toFixed(1)+' miliequivalentes por litro')}else if(key==='bicar'&&pl)err('El bicarbonato no se recomienda de rutina en el paro');return;
 case'fibrino':S.fibrino=true;return;
 case'gluc':case'gluc50':S.hipo=false;return;
 case'tica':case'clopi':return;
 case'nitro':if(pl)return;{const rv=S.extra&&S.extra.def&&S.extra.def.id==='iam_inf';if(rv||(S.v.pas||120)<90){bp(rv?-34:-25);err('Nitroglicerina contraindicada: '+(rv?'infarto del ventrículo derecho, depende de la precarga':'presión sistólica menor de 90'));later(4,()=>toast('La presión cae: '+S.v.pas+' sobre '+S.v.pad,3000))}else{bp(-10);S.nitroN=(S.nitroN||0)+1;flash(S.nitroN>=2?'El dolor disminuye a 3 de 10':'El dolor disminuye un poco')}}return;
 case'liq':bp(8);return;
 case'sedac':S.sedado=true;return;
 case'iot':wVA();return;
 }
}

/* Marcapasos transcutáneo: espigas y captura */
function paceCheck(){const p=S.pace,act=p.on&&!p.paused,pl=pulseless();
 const intr=S.capture?0:(S.hr==null?0:S.hr);
 const want=act&&p.ma>=S.thr&&!pl&&p.rate>intr+4;
 if(want&&!S.capture){S.capture=true;S.gen=new ECGM.Gen(ECGM.DEFS.find(d=>d.id==='mp_vvi'),{rate:p.rate},77);S.t0=S.t;S.vi=0;S.v.fc=p.rate;S.v.pas=Math.max(S.v.pas||0,104);S.v.pad=Math.max(S.v.pad||0,66);S.v.sat=Math.max(S.v.sat||0,95);ev('capture',{ma:p.ma});addLog('Captura del marcapasos a '+p.ma+' miliamperios');toast('Captura: cada espiga va seguida de un QRS ancho y hay pulso',3200)}
 else if(!want&&S.capture){S.capture=false;startGen(S.t,true)}
 else if(S.capture)S.gen.p.rate=p.rate;
 if(act&&pl&&!S.paceErr){S.paceErr=1;err('El marcapasos no está indicado en el paro establecido')}}

/* Cada ciclo de 2 minutos completo */
function onCycle(){ev('cycle');const n=NOM(),Ex=casoConX();if(Ex&&Ex.x.cura()<.6)return;
 if(C_NODESF.has(n)&&S.adr>0){const tep=S.sc&&S.sc.id==='aesp';
  const ok=libro()?(tep?S.fibrino:S.cyclesAfterAdr>=1):Math.random()<(tep?(S.fibrino?.5:.05):.2);
  S.cyclesAfterAdr++;if(ok)later(1,()=>rosc('Taquicardia sinusal',{fc:104,pas:90,pad:56}))}}

/* ---------- Escenarios ---------- */
const first=(k,f)=>S.ev.find(e=>e.k===k&&(!f||f(e)));
const medT=(keys,any)=>{const e=S.ev.find(x=>x.k==='med'&&keys.includes(x.m)&&(any||!x.lvl||x.lvl==='ok'));return e?e.t:null};
const jk=e=>e.jk!=null?e.jk:e.J/S.peso;
const shocksBefore=t=>S.ev.filter(e=>e.k==='shock'&&e.t<=t).length;
const noErr=m=>!S.ev.some(e=>e.k==='err'&&e.m.includes(m));
const D_=id=>ECGM.DEFS.find(d=>d.id===id);
const ESC=[
 {id:'fv',t:'Paro en fibrilación ventricular',d:'Ritmo desfibrilable: descargas, compresiones, adrenalina y amiodarona.',
  pac:'Hombre de 55 años que se desploma en la sala de espera de urgencias. No responde, no respira y no tiene pulso. Ya tienes el monitor desfibrilador conectado.',
  pistas:{coronaria:'Llegó por dolor opresivo en el pecho de una hora de evolución.'},labs:{trop:{t:3.8}},
  start:()=>{goTo('Fibrilación ventricular',null,null,true);S.libroShocks=3;S.libroAnti=true},
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Primera descarga en menos de 2 minutos',20,()=>{const e=first('shock');return e&&e.t<=120}],
   ['Descargas no sincronizadas',10,()=>first('shock')&&!S.ev.some(e=>e.k==='shock'&&e.sync)],
   ['Adrenalina después de la segunda descarga fallida',15,()=>{const t=medT(['adr1']);return t!=null&&shocksBefore(t)>=2}],
   ['Amiodarona o lidocaína después de la tercera descarga',15,()=>{const t=medT(['amio300','lido']);return t!=null&&shocksBefore(t)>=3}],
   ['Pausas de compresiones menores de 10 segundos',10,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',15,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')},
 {id:'asis',t:'Paro en asistolia',d:'Ritmo no desfibrilable: compresiones, adrenalina y causas reversibles.',
  pac:'Mujer de 82 años encontrada sin respuesta en su cama durante el pase de visita. No respira y no tiene pulso.',
  start:()=>goTo('Asistolia',null,null,true),
  items:[['Iniciar compresiones en los primeros 10 segundos',20,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Adrenalina lo antes posible (primeros 3 minutos)',25,()=>{const t=medT(['adr1']);return t!=null&&t<=180}],
   ['No desfibrilar un ritmo no desfibrilable',15,()=>!first('shock')],
   ['Revisar el ritmo cada 2 minutos (al menos 2 ciclos)',15,()=>S.ev.filter(e=>e.k==='cycle').length>=2],
   ['Pausas de compresiones menores de 10 segundos',10,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',15,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')},
 {id:'aesp',t:'Actividad eléctrica sin pulso',d:'El monitor muestra ritmo, pero no hay pulso.',
  pac:'Hombre de 68 años en el tercer día de posoperatorio de cadera. Presenta disnea súbita y pierde el estado de alerta. El monitor muestra un ritmo organizado, pero no tiene pulso.',
  start:()=>goTo('Actividad eléctrica sin pulso',null,null,true),causa:['tep'],
  pistas:{tep:'Tercer día de posoperatorio de cadera, disnea súbita y yugulares ingurgitadas. El ultrasonido junto a la cama muestra el ventrículo derecho dilatado.',hipoxia:'Saturación de 84 % antes del paro por la disnea súbita; la vía aérea está libre.',hipovolemia:'La herida y el drenaje no sangran.',neumotorax:'Ruidos respiratorios presentes en ambos lados.',taponamiento:'Sin derrame pericárdico en el ultrasonido.',coronaria:'Sin dolor torácico previo.'},
  labs:{gaso:{po2:48,pco2:44,ph:7.18}},
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Adrenalina lo antes posible (primeros 3 minutos)',20,()=>{const t=medT(['adr1']);return t!=null&&t<=180}],
   ['No desfibrilar',10,()=>!first('shock')],
   ['Identificar la causa reversible: trombosis pulmonar',10,()=>causaOk()],
   ['Tratar la causa probable: fibrinolítico por tromboembolia pulmonar',25,()=>medT(['fibrino'])!=null],
   ['Pausas de compresiones menores de 10 segundos',10,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',20,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')},
 {id:'bradi',t:'Bradicardia inestable',d:'Atropina, marcapasos transcutáneo e infusiones.',
  pac:'Hombre de 80 años traído por síncope al levantarse. Está pálido, frío y confuso. Presión de 82 sobre 50.',
  start:()=>goTo('Bloqueo auriculoventricular de tercer grado (completo)',{pas:82,pad:50,sat:92},null,true,{esc:'ancho'}),
  items:[['Atropina como primer medicamento',15,()=>medT(['atrop'])!=null],
   ['Marcapasos transcutáneo con captura o infusión de adrenalina o dopamina en dosis correcta',35,()=>!!first('capture')||medT(['adrInf','dopa'])!=null],
   ['Sedación y analgesia para el marcapasos',10,()=>!first('capture')||medT(['sedac'])!=null],
   ['Sin medicamentos contraindicados (adenosina, betabloqueador, calcioantagonista)',15,()=>medT(['aden6','aden12','meto','dilt'],1)==null],
   ['Presión sistólica de 90 o más al terminar',25,()=>(S.v.pas||0)>=90]],
  fin:()=>(S.capture||S.infusion)&&(S.v.pas||0)>=90},
 {id:'tsv_e',t:'Taquicardia supraventricular estable',d:'Maniobras vagales y adenosina.',
  pac:'Mujer de 28 años con palpitaciones de inicio súbito mientras subía escaleras. Consciente, sin dolor torácico. Presión de 112 sobre 74.',
  start:()=>goTo('Taquicardia por reentrada intranodal',null,null,true),
  items:[['Maniobra vagal primero',25,()=>{const v=medT(['vagal']),a=medT(['aden6','aden12'],1);return v!=null&&(a==null||v<=a)}],
   ['Adenosina 6 miligramos (y 12 si no cede)',25,()=>medT(['aden6'])!=null||!!first('rosc')],
   ['Sin cardioversión en un paciente estable',15,()=>!first('shock')],
   ['Sin calcioantagonista antes de intentar vagales y adenosina',10,()=>{const c=medT(['dilt','meto'],1);return c==null||(medT(['vagal'])!=null&&c>medT(['vagal']))}],
   ['Conversión a ritmo sinusal',25,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'tsv_i',t:'Taquicardia supraventricular inestable',d:'Cardioversión sincronizada.',
  pac:'Hombre de 62 años con palpitaciones, dolor torácico opresivo y confusión. Presión de 78 sobre 50.',
  start:()=>goTo('Taquicardia supraventricular sin especificar',{fc:190,pas:78,pad:50,sat:93},null,true),
  items:[['Sedación antes de la cardioversión',10,()=>{const s=medT(['sedac']),c=first('shock');return s!=null&&(!c||s<=c.t)}],
   ['Cardioversión sincronizada',30,()=>!!first('shock',e=>e.sync)],
   ['Energía de 100 J o más',15,()=>!!first('shock',e=>e.sync&&e.J>=100)],
   ['Cardioversión en los primeros 3 minutos',15,()=>{const e=first('shock',e=>e.sync);return e&&e.t<=180}],
   ['Sin descargas no sincronizadas',10,()=>!first('shock',e=>!e.sync)],
   ['Conversión a ritmo sinusal',20,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'tv',t:'Taquicardia ventricular con pulso',d:'Antiarrítmico o cardioversión sincronizada.',
  pac:'Hombre de 63 años con infarto previo. Palpitaciones y mareo de 40 minutos. Consciente, sin dolor torácico. Presión de 104 sobre 68.',
  start:()=>{goTo('Taquicardia ventricular monomórfica con pulso',{pas:104,pad:68},null,true);if(!libro())later(150,()=>{if(NOM()==='Taquicardia ventricular monomórfica con pulso'){S.v.pas=80;S.v.pad=52;ev('inestable');toast('El paciente está más confuso y la presión bajó',3200)}})},
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Amiodarona 150 miligramos o procainamida',30,()=>medT(['amio150','proca'])!=null||!!first('shock',e=>e.sync)&&!!first('inestable')],
   ['Sin calcioantagonista ni betabloqueador',20,()=>medT(['dilt','meto'],1)==null],
   ['Cardioversión sincronizada si se vuelve inestable',15,()=>!first('inestable')||!!first('shock',e=>e.sync)],
   ['Conversión a ritmo sinusal',25,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'torsade',t:'Torsade de pointes',d:'Sulfato de magnesio y desfibrilación si pierde el pulso.',
  pac:'Mujer de 60 años hospitalizada que recibe haloperidol y levofloxacino, con potasio y magnesio bajos. De pronto pierde el estado de alerta y no tiene pulso.',
  start:()=>{goTo('Torsade de pointes',null,null,true);S.libroShocks=1},causa:['potasio','toxicos'],
  pistas:{potasio:'Potasio de 2.9 y magnesio de 1.2 en los laboratorios de la mañana.',toxicos:'Recibe haloperidol y levofloxacino: los dos alargan el QT.',hipoxia:'Saturación normal antes del evento.'},
  labs:{elec:{k:2.9,mg:1.2}},
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Desfibrilación no sincronizada en menos de 2 minutos',25,()=>{const e=first('shock',e=>!e.sync);return e&&e.t<=120}],
   ['Sulfato de magnesio',25,()=>medT(['mg'])!=null],
   ['Identificar la causa: hipopotasemia, hipomagnesemia o fármacos que alargan el QT',10,()=>causaOk()],
   ['Pausas de compresiones menores de 10 segundos',15,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',20,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')&&medT(['mg'])!=null},
 {id:'hk',t:'Hiperpotasemia',d:'Estabilizar la membrana, meter y sacar el potasio.',
  pac:'Hombre de 55 años en hemodiálisis que faltó a sus dos últimas sesiones. Debilidad y hormigueo en las extremidades. La gasometría reporta potasio de 7.8.',
  causa:['potasio'],pistas:{potasio:'Faltó a dos sesiones de hemodiálisis. Potasio de 7.8.',acidosis:'Acidosis metabólica en la gasometría, pero la causa principal es el potasio.'},labs:{gaso:{ph:7.21,hco3:14,pco2:34}},
  start:()=>{S.kReal=7.8;goTo(null,null,{n:'Hiperpotasemia',def:D_('hiperk'),p:{k:7.8},v:{fc:62,pas:146,pad:88,sat:96,co2:38,fr:16,temp:36.4},pulso:1},true);S.kSafe=0},
  items:[['Gluconato o cloruro de calcio en los primeros 2 minutos',30,()=>{const t=medT(['calcio','calcioCl']);return t!=null&&t<=120}],
   ['Insulina con glucosa',20,()=>medT(['insul'])!=null],
   ['Salbutamol nebulizado',10,()=>medT(['salbu'])!=null],
   ['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Identificar la causa: hiperpotasemia',10,()=>causaOk()],
   ['Evitar la fibrilación ventricular',30,()=>!S.ev.some(e=>e.k==='rhythm'&&e.to==='Fibrilación ventricular')]],
  fin:()=>S.kReal<=6.3},
 {id:'iam_ant',t:'Infarto con elevación del ST anterior',d:'Código infarto: 12 derivaciones, hemodinamia, antiplaquetarios y la fibrilación ventricular que complica.',
  pac:'Hombre de 58 años, fumador e hipertenso, con dolor opresivo en el pecho de 40 minutos que se irradia al brazo izquierdo, con diaforesis y náusea. Presión de 138 sobre 86. La unidad de hemodinamia del hospital de referencia está a 40 minutos.',
  causa:['coronaria'],pistas:{coronaria:'Dolor opresivo típico con elevación del ST de V1 a V4: oclusión de la arteria descendente anterior.',hipoxia:'Saturación de 94 %: no necesita oxígeno de rutina.',tep:'El dolor es opresivo y no pleurítico; sin factores para tromboembolia.'},
  labs:{trop:{t:2.9},gluc:{g:142}},
  start:()=>{const x={n:'Infarto con elevación del ST anterior',def:D_('iam_ant'),p:{rate:94,fase:1},v:{fc:94,pas:138,pad:86,sat:94,co2:36,fr:20,temp:36.6},pulso:1,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Electrocardiograma de 12 derivaciones en menos de 2 minutos',15,()=>{const e=first('doce');return e&&e.t<=120}],
   ['Transmitirlo a la unidad de hemodinamia (código infarto)',15,()=>S.ev.some(e=>e.k==='tx'&&/Hemodinamia/.test(e.h))],
   ['Ácido acetilsalicílico 150 a 325 miligramos masticado',10,()=>medT(['asa'])!=null],
   ['Segundo antiplaquetario: ticagrelor 180 miligramos o clopidogrel 600 miligramos',10,()=>medT(['tica','clopi'])!=null],
   ['Heparina no fraccionada 70 a 100 unidades por kilogramo',10,()=>medT(['hep'])!=null],
   ['Sin oxígeno de rutina con saturación de 90 % o más',10,()=>!S.ev.some(e=>e.k==='o2'&&!e.pl&&(e.sat||0)>=90)],
   ['Desfibrilar la fibrilación ventricular en menos de 2 minutos',15,()=>{const f=S.sc.fvAt;if(f==null)return false;const sh=S.ev.find(e=>e.k==='shock'&&e.t>=f);return!!sh&&sh.t-f<=120}],
   ['Sin fibrinolítico: hay hemodinamia en menos de 120 minutos',10,()=>medT(['fibrino'],1)==null],
   ['Nitroglicerina sublingual para el dolor con presión sistólica mayor de 90',5,()=>medT(['nitro'])!=null]],
  fin:()=>!!(S.sc&&S.sc.back)&&S.ev.some(e=>e.k==='tx')&&medT(['asa'])!=null},
 {id:'iam_inf',t:'Infarto inferior con extensión al ventrículo derecho',d:'Derivaciones derechas, volumen en lugar de nitratos y el bloqueo completo que puede aparecer.',
  pac:'Mujer de 64 años con diabetes. Dolor epigástrico opresivo de una hora, náusea, vómito y diaforesis. Presión de 92 sobre 58, yugulares ingurgitadas y campos pulmonares limpios. Hay sala de hemodinamia en el hospital.',
  causa:['coronaria'],pistas:{coronaria:'Elevación del ST en DII, DIII y aVF con descenso recíproco en DI y aVL: oclusión de la coronaria derecha.',hipovolemia:'Presión baja con yugulares ingurgitadas y pulmones limpios: no es hipovolemia, es falla del ventrículo derecho, que depende de la precarga y mejora con volumen.',taponamiento:'Sin derrame pericárdico en el ultrasonido.'},
  labs:{trop:{t:1.6},gluc:{g:238}},
  start:()=>{const x={n:'Infarto con elevación del ST inferior',def:D_('iam_inf'),p:{rate:56,fase:1},v:{fc:56,pas:92,pad:58,sat:95,co2:36,fr:18,temp:36.4},pulso:1,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Electrocardiograma de 12 derivaciones en menos de 2 minutos',10,()=>{const e=first('doce');return e&&e.t<=120}],
   ['Derivaciones derechas (V4R) para buscar infarto del ventrículo derecho',15,()=>!!first('v4r')],
   ['Transmitirlo a la unidad de hemodinamia (código infarto)',10,()=>S.ev.some(e=>e.k==='tx'&&/Hemodinamia/.test(e.h))],
   ['Ácido acetilsalicílico 150 a 325 miligramos masticado',10,()=>medT(['asa'])!=null],
   ['Segundo antiplaquetario y heparina',10,()=>medT(['tica','clopi'])!=null&&medT(['hep'])!=null],
   ['Sin nitroglicerina: infarto del ventrículo derecho con hipotensión',15,()=>medT(['nitro'],1)==null],
   ['Bolo de solución cristaloide para la hipotensión',15,()=>medT(['liq'])!=null],
   ['Atropina o marcapasos transcutáneo con captura en el bloqueo completo',15,()=>{const b=S.sc.bavAt;if(b==null)return false;return!!first('capture')||S.ev.some(e=>e.k==='atropOk')||S.ev.some(e=>e.k==='med'&&e.m==='atrop'&&e.t>=b)}]],
  fin:()=>!!(S.sc&&S.sc.bavAt!=null)&&(!!first('capture')||(S.hr||0)>=55)&&S.ev.some(e=>e.k==='tx')},
 {id:'tapon',t:'Taponamiento cardiaco',d:'Tríada de Beck, alternancia eléctrica y pericardiocentesis antes de que pierda el pulso.',
  pac:'Hombre de 47 años con cáncer de pulmón. Disnea progresiva de 3 días y ahora mareo. Presión de 84 sobre 66, yugulares ingurgitadas, ruidos cardiacos apagados y pulso paradójico. Campos pulmonares limpios.',
  causa:['taponamiento'],pistas:{taponamiento:'Tríada de Beck: hipotensión, yugulares ingurgitadas y ruidos apagados. El ultrasonido muestra derrame pericárdico con colapso del ventrículo derecho en la diástole.',hipovolemia:'Las yugulares están ingurgitadas: no es hipovolemia.',neumotorax:'Ruidos respiratorios presentes y simétricos.',tep:'El ventrículo derecho está colapsado, no dilatado.'},
  labs:{gaso:{ph:7.32,pco2:32,po2:70,lac:4.1}},
  start:()=>{const x={n:'Taquicardia sinusal con alternancia eléctrica',def:D_('derrame'),p:{rate:122},v:{fc:122,pas:84,pad:66,sat:93,co2:30,fr:26,temp:36.6},pulso:.6,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Electrocardiograma de 12 derivaciones (bajo voltaje y alternancia eléctrica)',10,()=>!!first('doce')],
   ['Identificar la causa: taponamiento cardiaco',15,()=>causaOk()],
   ['Bolo de solución mientras se prepara el drenaje',15,()=>medT(['liq'])!=null],
   ['Pericardiocentesis',35,()=>medT(['peric'])!=null],
   ['Sin nitroglicerina: el corazón depende de la precarga',10,()=>medT(['nitro'],1)==null],
   ['Presión sistólica de 90 o más al terminar',15,()=>(S.v.pas||0)>=90&&!pulseless()]],
  fin:()=>!!(S.sc&&S.sc.drenado)&&(S.v.pas||0)>=90&&!pulseless()},
 {id:'tep_m',t:'Tromboembolia pulmonar de alto riesgo',d:'Hipotensión e hipoxemia: oxígeno, heparina y fibrinólisis.',
  pac:'Mujer de 52 años en el quinto día de posoperatorio de histerectomía. Disnea súbita, dolor pleurítico y un desmayo. Presión de 82 sobre 54, saturación de 84 % y yugulares ingurgitadas. La pierna izquierda está edematizada.',
  causa:['tep'],pistas:{tep:'Posoperatorio, disnea súbita, hipoxemia e hipotensión. El ultrasonido muestra el ventrículo derecho dilatado con el tabique desplazado.',hipoxia:'La hipoxemia es por la embolia; la vía aérea está libre.',taponamiento:'Sin derrame pericárdico.',coronaria:'Sin dolor opresivo; la troponina sube por la sobrecarga del ventrículo derecho.'},
  labs:{gaso:{ph:7.47,pco2:29,po2:51,lac:3.2},trop:{t:0.4}},
  dosis:{hep:{ak:1,a:[80,60,100,200],t:'Tromboembolia: 80 unidades por kilogramo en bolo'}},
  start:()=>{const x={n:'Taquicardia sinusal con patrón S1Q3T3',def:D_('tep'),p:{rate:124},v:{fc:124,pas:82,pad:54,sat:84,co2:26,fr:30,temp:36.8},pulso:.7,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Oxígeno suplementario',10,()=>!!first('o2')],
   ['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Identificar la causa: trombosis pulmonar',15,()=>causaOk()],
   ['Heparina no fraccionada',15,()=>medT(['hep'])!=null],
   ['Fibrinólisis por tromboembolia pulmonar con hipotensión',30,()=>medT(['fibrino'])!=null],
   ['Volumen prudente: no más de 500 mililitros',10,()=>S.ev.filter(e=>e.k==='med'&&e.m==='liq').length<=2],
   ['Presión sistólica de 90 o más al terminar',10,()=>(S.v.pas||0)>=90&&!pulseless()]],
  fin:()=>!!(S.sc&&S.sc.mejor)&&(S.v.pas||0)>=90},
 {id:'tca',t:'Intoxicación por antidepresivos tricíclicos',d:'QRS ancho por bloqueo de canales de sodio: bicarbonato antes de que llegue la arritmia.',
  pac:'Mujer de 19 años encontrada somnolienta junto a un frasco vacío de amitriptilina hace 2 horas. Pupilas dilatadas, piel caliente y seca, mucosas secas. Presión de 92 sobre 56.',peso:60,
  causa:['toxicos'],pistas:{toxicos:'Frasco vacío de amitriptilina. QRS ancho con R terminal alta en aVR: bloqueo de canales de sodio.',acidosis:'pH de 7.28: la acidosis empeora la toxicidad; alcalinizar ayuda.',hipoxia:'Saturación de 95 %; respira de forma suficiente por ahora.'},
  labs:{gaso:{ph:7.28,pco2:38,hco3:17},gluc:{g:112}},
  dosis:{bicar:{ak:1,a:[1,1,2,4],t:'1 a 2 miliequivalentes por kilogramo'}},
  start:()=>{const x={n:'Taquicardia sinusal con QRS ancho',def:D_('tca'),p:{rate:128},v:{fc:128,pas:92,pad:56,sat:95,co2:36,fr:14,temp:37.6},pulso:.85,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Bicarbonato de sodio en bolo (1 a 2 miliequivalentes por kilogramo)',35,()=>medT(['bicar'],1)!=null],
   ['Identificar la causa: tóxicos',10,()=>causaOk()],
   ['Sin procainamida ni otros bloqueadores de sodio',15,()=>medT(['proca'],1)==null],
   ['Sin flumazenil',10,()=>medT(['fluma'],1)==null],
   ['Bolo de solución para la hipotensión',10,()=>medT(['liq'])!=null],
   ['QRS estrecho al terminar',10,()=>!!(S.sc&&S.sc.estrecho)]],
  fin:()=>!!(S.sc&&S.sc.estrecho)&&(S.v.pas||0)>=90},
 {id:'fa_wpw',t:'Fibrilación auricular preexcitada',d:'Taquicardia irregular de QRS ancho en Wolff-Parkinson-White: procainamida o electricidad, nunca bloquear el nodo.',
  pac:'Hombre de 24 años con palpitaciones muy rápidas desde hace 30 minutos. Consciente, sin dolor torácico. Presión de 108 sobre 70. En su expediente hay un electrocardiograma previo con PR corto y onda delta.',
  start:()=>{const x={n:'Fibrilación auricular preexcitada',def:D_('fa_wpw'),p:{rate:220},v:{fc:220,pas:108,pad:70,sat:97,co2:34,fr:20,temp:36.6},pulso:.7,alta:true};S.sc.ext=x;goTo(null,null,x,true)},
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Sin adenosina, betabloqueador, calcioantagonista, digoxina ni amiodarona',30,()=>medT(['aden6','aden12','dilt','meto','digox','amio150','amio300'],1)==null],
   ['Procainamida, o cardioversión sincronizada con al menos 200 J',30,()=>medT(['proca'])!=null||!!first('shock',e=>e.sync&&e.J>=200)],
   ['Sedación antes de la cardioversión',10,()=>{const c=first('shock',e=>e.sync),s2=medT(['sedac']);return!c||(s2!=null&&s2<=c.t)}],
   ['Conversión a ritmo sinusal',20,()=>!!(S.sc&&S.sc.ok)]],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'p_fv',ped:true,peso:25,t:'Niño en paro por fibrilación ventricular',d:'Pediátrico, 25 kilogramos: descargas de 2 y 4 J por kilogramo, adrenalina y amiodarona por peso.',
  pac:'Niño de 8 años y 25 kilogramos que recibe un pelotazo de béisbol en el pecho durante un partido. Se desploma, no responde, no respira y no tiene pulso. Llega con el monitor desfibrilador conectado.',
  pistas:{coronaria:'No es un infarto: es una conmoción cardiaca por el golpe en el pecho, que dispara la fibrilación ventricular.',neumotorax:'Ruidos respiratorios presentes en ambos lados.'},
  start:()=>{goTo('Fibrilación ventricular',null,null,true);S.libroShocks=3;S.libroAnti=true},
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Primera descarga de 2 J por kilogramo (50 J) en menos de 2 minutos',20,()=>{const e=first('shock');return e&&e.t<=120&&jk(e)>=1.5&&jk(e)<=3}],
   ['Segunda descarga de 4 J por kilogramo (100 J)',10,()=>{const s2=S.ev.filter(e=>e.k==='shock');return s2.length>=2&&jk(s2[1])>=3.5&&jk(s2[1])<=6}],
   ['Adrenalina 0.01 miligramos por kilogramo (0.25 miligramos) después de la segunda descarga',15,()=>{const t=medT(['adr1']);return t!=null&&shocksBefore(t)>=2}],
   ['Amiodarona 5 miligramos por kilogramo (125 miligramos) o lidocaína 1 miligramo por kilogramo después de la tercera descarga',15,()=>{const t=medT(['amio300','lido']);return t!=null&&shocksBefore(t)>=3}],
   ['Ninguna descarga mayor de 10 J por kilogramo',10,()=>!S.ev.some(e=>e.k==='shock'&&jk(e)>10)],
   ['Retorno de la circulación espontánea',15,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')},
 {id:'p_tsv',ped:true,peso:7,t:'Lactante con taquicardia supraventricular',d:'Pediátrico, 7 kilogramos: hielo en la cara y adenosina por peso.',
  pac:'Lactante de 6 meses y 7 kilogramos. Su mamá lo trae porque desde hace 2 horas está irritable, pálido y come poco. Frecuencia cardiaca de 250 por minuto, llenado capilar de 2 segundos, presión de 84 sobre 50. Está estable.',
  start:()=>goTo('Taquicardia por reentrada intranodal',{fc:250,pas:84,pad:50,sat:97,co2:36,fr:40,temp:36.8},null,true),
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Maniobra vagal primero (hielo en la cara)',20,()=>{const v=medT(['vagal']),a=medT(['aden6','aden12'],1);return v!=null&&(a==null||v<=a)}],
   ['Adenosina 0.1 miligramos por kilogramo (0.7 miligramos) y 0.2 si no cede',30,()=>medT(['aden6','aden12'])!=null],
   ['Sin diltiazem ni metoprolol en el lactante',15,()=>medT(['dilt','meto'],1)==null],
   ['Sin cardioversión en un lactante estable',10,()=>!first('shock')],
   ['Conversión a ritmo sinusal',15,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'p_bradi',ped:true,peso:12,t:'Niño con bradicardia por hipoxia',d:'Pediátrico, 12 kilogramos: ventilar primero; compresiones y adrenalina si no mejora.',
  pac:'Niño de 2 años y 12 kilogramos con neumonía de 3 días. Llega somnoliento, cianótico, con quejido y respiración lenta. Frecuencia cardiaca de 50 por minuto, pulsos débiles y llenado capilar de 4 segundos.',
  causa:['hipoxia'],pistas:{hipoxia:'Saturación de 74 %, respiración lenta, cianosis y neumonía de 3 días: la bradicardia es por hipoxia.',acidosis:'Acidosis respiratoria por hipoventilación; mejora al ventilar.',hipotermia:'Temperatura de 37.8 grados.',toxicos:'Sin medicamentos ni tóxicos en casa.'},
  labs:{gaso:()=>S.vent&&!S.esoph?{ph:7.31,pco2:47,po2:86,hco3:23,lac:1.9}:{ph:7.14,pco2:70,po2:42,hco3:23,lac:3.4},gluc:{g:88}},
  start:()=>{goTo('Bradicardia sinusal',{fc:50,pas:68,pad:38,sat:74,co2:62,fr:8,temp:37.8},null,true);S.sc.lucky=Math.random()<.7},
  items:[['Ventilar con bolsa-válvula-mascarilla y oxígeno en el primer minuto',30,()=>{const e=first('vent');return e&&e.t<=60}],
   ['Compresiones solo si sigue menor de 60 pese a ventilar',15,()=>{const c=first('cpr'),v=first('vent');if(!c)return!S.sc.fail&&!S.sc.arrest;return!!v&&c.t>=v.t}],
   ['Adrenalina 0.01 miligramos por kilogramo solo si persiste la bradicardia',10,()=>S.sc.fail||S.sc.arrest?medT(['adr1'])!=null:medT(['adr1'],1)==null],
   ['Sin atropina ni marcapasos antes de ventilar',10,()=>{const a=medT(['atrop'],1),v=first('vent'),pc=first('pace_on');return(a==null||(!!v&&a>v.t))&&(!pc||(!!v&&pc.t>v.t))}],
   ['Identificar la hipoxia como causa',15,()=>causaOk()],
   ['Frecuencia de 90 o más y saturación de 94 o más al terminar',20,()=>(S.hr||0)>=90&&(S.v.sat||0)>=94&&RD().pulso>0]],
  fin:()=>!!(S.sc&&S.sc.rec)&&(S.hr||0)>=90}
];
function scenHook(k,o){}
function scenTick(){const sc=S.sc;if(!sc||sc.done)return;const E=ESC.find(x=>x.id===sc.id);
 // Hiperpotasemia: avanza si no se trata
 if(sc.id==='hk'&&S.extra&&S.extra.def.id==='hiperk'){const lim=libro()?240:180;
  if(S.code>lim&&S.code>S.kSafe&&!sc.hk1){sc.hk1=1;S.kReal=Math.max(S.kReal,8.6);S.extra.p.k=8.6;goTo(null,{fc:48,pas:118,pad:70},S.extra,true);toast('El QRS se ensancha más',2600)}
  if(S.code>lim+90&&S.code>S.kSafe&&S.kReal>8&&!sc.hk2){sc.hk2=1;goTo('Fibrilación ventricular');S.libroShocks=1}}
 if(sc.id==='p_bradi'&&!sc.rec){const vOk=S.vent&&!S.esoph;if(vOk&&sc.ventAt==null)sc.ventAt=S.code;
  if(sc.ventAt!=null&&!sc.fail&&!sc.arrest&&S.code-sc.ventAt>(libro()?18:28)){if(libro()||sc.lucky){sc.rec=1;goTo('Taquicardia sinusal',{fc:128,pas:92,pad:56,sat:95,fr:28,co2:42,temp:37.8});toast('Con la ventilación suben la saturación y la frecuencia cardiaca',3400)}else{sc.fail=1;toast('La frecuencia sigue en 50 pese a ventilar y la perfusión es mala: inicia compresiones y da adrenalina',3600)}}
  if((sc.fail||sc.arrest)&&S.cpr&&vOk&&medT(['adr1'])!=null&&!sc.r2){sc.r2=1;later(20,()=>{if(!sc.rec){sc.rec=1;rosc('Taquicardia sinusal',{fc:132,pas:90,pad:54,sat:95,temp:37.8})}})}
  if(sc.ventAt==null&&S.code>90&&!sc.arrest){sc.arrest=1;goTo('Asistolia');toast('Sin ventilación, el niño cae en paro',3200)}}
 if(sc.id==='iam_ant'){if(sc.fvAt==null&&S.code>=(libro()?150:120)){sc.fvAt=S.code;goTo('Fibrilación ventricular');S.libroShocks=1;toast('El paciente se pone pálido, pierde el estado de alerta y no tiene pulso',3400);speak('El paciente no responde')}
  if(sc.fvAt!=null&&!sc.back&&first('rosc')){sc.back=1;later(5,()=>{goTo(null,{fc:104,pas:108,pad:68,sat:95,co2:38,fr:18},{...sc.ext,p:{rate:104,fase:1}},true);toast('Regresa la circulación; persiste la elevación del ST',3000)})}}
 if(sc.id==='iam_inf'&&sc.bavAt==null&&S.code>=(libro()?150:120)){sc.bavAt=S.code;goTo('Bloqueo auriculoventricular de tercer grado (completo)',{fc:40,pas:76,pad:44,sat:94},null,false,{esc:'n'});toast('La paciente se marea y la presión cae',3200)}
 v14Tick(sc);x17Tick(sc);
 if(E.fin()){if(!sc.finAt)sc.finAt=S.code;if(S.code-sc.finAt>12)endScen(true)}}
/* ---------- Versión 1.4: escenarios de taponamiento, tromboembolia pulmonar, tricíclicos y fibrilación auricular preexcitada; métricas de reanimación ---------- */
const xid=()=>S.extra&&S.extra.def&&S.extra.def.id;
const WPW_SIN=()=>({n:'Ritmo sinusal con preexcitación',def:D_('wpw'),p:{rate:88},v:{fc:88,pas:116,pad:72,sat:98,co2:38,fr:16,temp:36.6},pulso:1});
function v14Med(key,n,pl,flash){const sc=S.sc,id=sc&&sc.id;
 if(xid()==='fa_wpw'){
  if(['aden6','aden12','dilt','meto','digox','amio150','amio300'].includes(key)){err('En la fibrilación auricular preexcitada no se bloquea el nodo: el impulso baja más rápido por la vía accesoria');
   if(libro()||Math.random()<.7)later(6,()=>{goTo('Fibrilación ventricular');S.libroShocks=1;toast('La frecuencia se dispara y degenera en fibrilación ventricular',3400);speak('El paciente no responde')});return true}
  if(key==='proca'){bp(-6);if(chance(.75))later(20,()=>{goTo(null,null,WPW_SIN());if(sc)sc.ok=1;flash('La procainamida frena la vía accesoria: regresa el ritmo sinusal con preexcitación')});else flash('La frecuencia baja un poco; considera la cardioversión sincronizada');return true}}
 if(key==='peric'){if(id==='tapon'||S.extra&&S.extra.def.id==='derrame'||n==='Actividad eléctrica sin pulso'&&id==='tapon'){sc&&(sc.drenado=1);
   flash('Salen 350 mililitros de líquido hemático: mejora el llenado del corazón');
   later(5,()=>{if(pulseless())rosc('Taquicardia sinusal',{fc:108,pas:104,pad:66,sat:95,temp:36.6});else goTo('Taquicardia sinusal',{fc:104,pas:112,pad:70,sat:96,co2:36,fr:20,temp:36.6})});return true}
  err('Pericardiocentesis sin derrame que la justifique: riesgo de lesionar el corazón');return true}
 if(id==='tca'){
  if(key==='bicar'){sc.bic=(sc.bic||0)+1;if(pl){flash('Bicarbonato en el paro por tricíclicos: indicado');return true}
   if(libro()||sc.bic>=2||Math.random()<.6){later(10,()=>{goTo('Taquicardia sinusal',{fc:108,pas:Math.max(100,S.v.pas||100),pad:64,sat:96,co2:36,fr:14,temp:37.6});sc.estrecho=1;toast('El QRS se estrecha con la carga de sodio y la alcalinización',3200)})}
   else flash('El QRS se estrecha un poco: considera otro bolo hasta un pH de 7.45 a 7.55');return true}
  if(key==='proca'){err('La procainamida bloquea los canales de sodio: empeora la toxicidad por tricíclicos');bp(-18);return true}
  if(key==='fluma'){err('El flumazenil puede desencadenar convulsiones en la intoxicación por tricíclicos');return true}
  if(key==='amio150'){ev('aviso',{m:'En la toxicidad por tricíclicos la amiodarona no es de primera línea: primero bicarbonato; la lidocaína es la alternativa'});return false}}
 if(id==='tep_m'){if(key==='fibrino'){S.fibrino=true;sc.fib=S.code;flash('Fibrinolítico administrado: vigila sangrado');return true}
  if(key==='hep'){flash('Heparina no fraccionada en bolo e infusión');return true}
  if(key==='liq'){bp(6);if(S.ev.filter(e=>e.k==='med'&&e.m==='liq').length>2)ev('aviso',{m:'Demasiado volumen dilata más el ventrículo derecho: no más de 500 mililitros'});return true}}
 return false}
function v14Shock(J,sync){if(xid()!=='fa_wpw')return false;
 if(!sync){err('Descarga no sincronizada en un ritmo con pulso: puede caer en la onda T y provocar fibrilación ventricular');if(!libro()&&Math.random()<.4)later(.6,()=>goTo('Fibrilación ventricular'));return true}
 if(!S.sedado)ev('aviso',{m:'Cardioversión sin sedación en un paciente consciente'});
 if(J<200)ev('aviso',{m:'En la fibrilación auricular la cardioversión sincronizada empieza con al menos 200 J'});
 if(libro()?J>=200:Math.random()<(J>=200?.88:J>=120?.6:.4)){later(1.2,()=>{goTo(null,null,WPW_SIN());if(S.sc)S.sc.ok=1});toast('Cardioversión eficaz',2200)}else toast('El ritmo no cambió: aumenta la energía',3000);return true}
function v14Tick(sc){const lim=s=>libro()?s+60:s;
 if(sc.id==='tapon'&&!sc.drenado&&!sc.aesp&&S.code>lim(150)){sc.aesp=1;goTo('Actividad eléctrica sin pulso');toast('El paciente pierde el estado de alerta: el monitor muestra ritmo, pero no hay pulso',3600);speak('No tiene pulso')}
 if(sc.id==='tep_m'){if(sc.fib!=null&&!sc.mejor){if(!pulseless()&&S.code-sc.fib>25){sc.mejor=1;goTo('Taquicardia sinusal',{fc:104,pas:104,pad:66,sat:93,co2:34,fr:22,temp:36.8});toast('Mejoran la presión y la saturación después del fibrinolítico',3400)}
   else if(pulseless()&&S.cpr&&S.code-sc.fib>40){sc.mejor=1;rosc('Taquicardia sinusal',{fc:112,pas:96,pad:60,sat:92,temp:36.8})}}
  if(sc.fib==null&&!sc.aesp&&S.code>lim(240)){sc.aesp=1;goTo('Actividad eléctrica sin pulso');toast('Colapso: actividad eléctrica sin pulso',3400);speak('No tiene pulso')}}
 if(sc.id==='tca'&&!sc.bic&&!sc.tv&&S.code>lim(150)){sc.tv=1;goTo('Taquicardia ventricular monomórfica con pulso',{fc:150,pas:78,pad:48});toast('Convulsiona y el QRS se ensancha más: taquicardia de QRS ancho',3600)}
 if(sc.id==='fa_wpw'){if(first('rosc'))sc.ok=1;if(!libro()&&!sc.inest&&!sc.ok&&S.code>180){sc.inest=1;S.v.pas=82;S.v.pad=52;ev('inestable');toast('El paciente está pálido y confuso: la presión bajó',3200)}}}
const fmtS=x=>x==null?'—':x<60?Math.round(x)+' segundos':Math.floor(x/60)+' minuto'+(Math.floor(x/60)===1?'':'s')+' '+String(Math.round(x%60)).padStart(2,'0')+' segundos';
function metricsHTML(){const m=S.met||{arr:0,cpr:0,t0:null},rows=[];
 if(m.arr>5&&m.t0!=null){const c=S.ev.find(e=>e.k==='cpr'&&e.t>=m.t0-1),sh=S.ev.find(e=>e.k==='shock'&&e.t>=m.t0-1),ad=S.ev.filter(e=>e.k==='med'&&e.m==='adr1').map(e=>e.t);
  const frac=Math.round(m.cpr/m.arr*100),paus=S.ev.filter(e=>e.k==='err'&&/Pausa de compresiones/.test(e.m)).length;
  let iv=null;if(ad.length>1){let s2=0;for(let i=1;i<ad.length;i++)s2+=ad[i]-ad[i-1];iv=s2/(ad.length-1)}
  rows.push(['Tiempo hasta la primera compresión',c?fmtS(c.t-m.t0):'Sin compresiones',c&&c.t-m.t0<=10?'ok':'no','Meta: 10 segundos o menos'],
   ['Fracción de compresiones',frac+' %',frac>=80?'ok':frac>=60?'mid':'no','Meta: 80 % o más (mínimo 60 %)'],
   ['Pausas largas (más de 10 segundos)',String(paus),paus?'no':'ok','Meta: ninguna'],
   ['Tiempo hasta la primera descarga',sh?fmtS(sh.t-m.t0):'Sin descargas',sh?(sh.t-m.t0<=120?'ok':'no'):'mid','Ritmo desfibrilable: 2 minutos o menos'],
   ['Dosis de adrenalina',String(ad.length)+(iv!=null?` · cada ${fmtS(iv)}`:''),iv==null?'mid':iv>=170&&iv<=310?'ok':'no','Meta: cada 3 a 5 minutos'],
   ['Ciclos de 2 minutos completados',String(S.ev.filter(e=>e.k==='cycle').length),'mid','Revisa el ritmo al final de cada ciclo'])}
 else{const d=first('doce'),md=S.ev.find(e=>e.k==='med');
  rows.push(['Tiempo hasta el electrocardiograma de 12 derivaciones',d?fmtS(d.t):'No se tomó',d&&d.t<=120?'ok':d?'mid':'no','Meta: 2 minutos o menos (10 en el dolor torácico)'],
   ['Tiempo hasta el primer tratamiento',md?fmtS(md.t):'Sin medicamentos','mid',md?md.l:'']);}
 return`<p class="grp">Métricas de calidad</p><ul class="metr">${rows.map(r=>`<li class="${r[2]}"><span>${r[0]}<small>${r[3]}</small></span><b>${r[1]}</b></li>`).join('')}</ul>`}
function startScen(i,rand){const E=ESC[i];closeWin();resetCase();if(rand||S.eraRand)S.mystery=!!rand;S.eraRand=!!rand;S.examen=!!store.get('monExamen',false);S.sc={id:E.id,i,done:false,rand:!!rand,lim:rand?LIMITE:0,exam:S.examen};document.body.classList.toggle('mon-exam',S.examen);S.codeOn=true;S.code=0;S.paused=false;
 S.ped=!!E.ped;S.peso=E.peso||70;S.energy=S.ped?nearestE(2*S.peso):ENERGIAS.indexOf(200);energyUI();
 E.start();S.v=S.v||{};if(rand)varia(E);addLog('Escenario: '+titulo(E)+(S.examen?' (modo examen)':''));nums();relojUI();ordUI();const b=$('#mRun');if(b)b.textContent='Terminar escenario';
 S.espera=E;S.esperaT=S.t;S.codeOn=false;relojUI();iniUI();wCase(true);speak(pacTx(E))}
function resetCase(){if(S.espera){S.espera=null;try{iniUI()}catch(e){}}S.examen=false;document.body.classList.remove('mon-exam');Object.assign(S,{met:{arr:0,cpr:0,t0:null},ev:[],sched:[],shockN:0,arrestShocks:0,adr:0,amio:false,amio2:false,lido:false,mgG:false,atrop:0,aden:0,sedado:false,airway:false,fibrino:false,infusion:false,cyclesAfterAdr:0,libroShocks:0,libroAnti:false,paceErr:0,offT:0,offErr:false,kReal:0,kSafe:0,roscAt:null,
  jobs:[],cpap:false,paceAuto:0,transito:0,nitroN:0,calcio:null,hipoT:0,esoph:false,vent:false,o2:0,adv:false,sga:false,confOk:false,intub:false,esophAt:null,esophErr:0,labs:{},trend:[],trendT:0,lastAdr:null,adrWarn:0,shockAt:null,adrHigh:0,hipo:false,cycleWarn:false,fluid:0,overload:0,causas:new Set(),atropMg:0,lastAct:0,plT:0,dt1:0,said:{},famT:0,idleN:0});cprFx(false);outClose();
 S.pump.forEach(c=>Object.assign(c,{d:-1,rate:0,vtbi:250,inf:0,on:false,al:'',pre:0}));S.pace.on=false;S.pace.ma=0;S.pace.paused=false;S.capture=false;S.sync=false;S.cpr=false;S.cprT=120;S.shocks=0;try{paceUI();energyUI();$('#mSync').classList.remove('on');$('#mon').classList.remove('sinc');$('#mCpr').classList.remove('on');setTxt('mCprT','2:00');setTxt('mCprL','Ciclo de compresiones');if(S.charged||S.charging)disarm()}catch(e){}const at=document.getElementById('mAdrT');if(at){at.textContent='Adrenalina: sin dosis';at.className='adrt'}S.log=[];S.code=0;S.cpr=false;S.cprT=120;S.shocks=0}
function endScen(auto){const sc=S.sc;if(!sc||sc.done)return;if(S.espera){S.espera=null;iniUI()}sc.done=true;S.codeOn=false;S.jobs=[];S.paceAuto=0;if(sc.rand){S.mystery=false;addLog('Diagnóstico del caso: '+curE().t);nums()}ordUI();relojUI();try{window.Stats&&Stats.esc(sc.id,calcScore())}catch(e){}if(sc.exam){try{const D=repasoDatos(),o=store.get('monExamRes',{}),x=o[sc.id]||{best:0,n:0};x.n++;x.last=D?D.pct:calcScore();x.best=Math.max(x.best,x.last);o[sc.id]=x;store.set('monExamRes',o)}catch(e){}}const b=$('#mRun');if(b)b.textContent='Iniciar escenario';
 if(auto){toast('Escenario terminado',2200);if(!S.stress)speak('Escenario terminado')}addLog('Fin del escenario');if(auto&&(S.stress||sc.rand)&&RD().pulso>0){outcome('vivo');return}if(sc.dead){outcome('muerte');return}wLog()}
function calcScore(){const sc=S.sc,E=ESC.find(x=>x.id===sc.id);let tot=0,got=0;E.items.forEach(([t,p,f])=>{tot+=p;let ok=false;try{ok=!!f()}catch(e){}if(ok)got+=p});const errs=S.ev.filter(e=>e.k==='err').length;return Math.max(0,Math.round((got-Math.min(got,errs*5))/tot*100))}
function scoreHTML(){const sc=S.sc;if(!sc)return'';const E=ESC.find(x=>x.id===sc.id);let tot=0,got=0;
 const rows=E.items.map(([t,p,f])=>{tot+=p;let ok=false;try{ok=!!f()}catch(e){}if(ok)got+=p;return`<li class="${ok?'ok':'no'}"><b>${ok?'✓':'✗'}</b><span>${t}</span><em>${ok?p:0} de ${p}</em></li>`}).join('');
 const errs=S.ev.filter(e=>e.k==='err'),avisos=S.ev.filter(e=>e.k==='aviso');const pen=Math.min(got,errs.length*5);const pct=Math.max(0,Math.round((got-pen)/tot*100));
 return`<div class="score"><div class="ring2" style="--p:${pct}"><b>${pct}</b><span>de 100</span></div><div><p class="grp" style="margin:0">${E.t}</p><p style="margin:4px 0 0;color:#b9b9c0;font-size:14px">${sc.done?'Escenario terminado':'En curso'} · ${fmt(S.code)} · ${errs.length} error${errs.length===1?'':'es'} (menos 5 puntos cada uno)</p></div></div>
 <ul class="check">${rows}</ul>${errs.length?`<p class="grp">Errores</p><ul class="loglist">${errs.map(e=>`<li><time>${fmt(e.t)}</time><span>${e.m}</span></li>`).join('')}</ul>`:''}${avisos.length?`<p class="grp">Observaciones</p><ul class="loglist">${avisos.map(e=>`<li><time>${fmt(e.t)}</time><span>${e.m}</span></li>`).join('')}</ul>`:''}${metricsHTML()}`}

/* ---------- Versión 1.1: dosis libres, desfibrilador animado, bomba de infusión, vía aérea, laboratorios, causas reversibles y resumen ---------- */
const fmtR=x=>String(+(+x||0).toFixed(1));
const fmtD=x=>{if(x==null||isNaN(x))return'';const r=x<.1?3:x<1?2:x<10?1:0;return String(+(+x).toFixed(r))};
const curE=()=>S.sc&&ESC.find(x=>x.id===S.sc.id);
const nearestE=J=>{let b=0;ENERGIAS.forEach((e,i)=>{if(Math.abs(e-J)<Math.abs(ENERGIAS[b]-J))b=i});return b};

/* Dosis: a = adulto [sugerida, mínima, máxima, tóxica] (ak: por kilogramo); p = pediátrico por kilogramo; pmin y pmax: límites pediátricos por dosis.
   Guías 2025 de la Asociación Americana del Corazón (soporte vital avanzado del adulto y pediátrico). */
const VIV=['Intravenosa','Intraósea'];
const DS={
 adr1:{u:'miligramos',a:[1,.9,1.1,2.5],p:[.01,.008,.012,.03],pmax:1,v:VIV,st:.1},
 amio300:{u:'miligramos',a:[300,270,330,600],p:[5,4.5,5.5,15],pmax:300,v:VIV,st:10},
 amio150:{u:'miligramos',a:[150,135,165,450],p:[5,4.5,5.5,15],pmax:300,v:['Intravenosa en 10 minutos'],st:10},
 lido:{u:'miligramos',ak:1,a:[1.25,1,1.5,3],p:[1,.9,1.1,3],v:VIV,st:5},
 mg:{u:'gramos',a:[2,1,2,6],p:[.04,.025,.05,.1],pmax:2,v:['Intravenosa'],st:.5},
 aden6:{u:'miligramos',a:[6,5.5,6.5,18],p:[.1,.09,.11,.3],pmax:6,v:['Intravenosa en bolo rápido'],st:1},
 aden12:{u:'miligramos',a:[12,11,13,24],p:[.2,.18,.22,.4],pmax:12,v:['Intravenosa en bolo rápido'],st:1},
 atrop:{u:'miligramos',a:[1,1,1,3],p:[.02,.015,.025,.06],pmin:.1,pmax:.5,v:VIV,st:.1},
 dilt:{u:'miligramos',ak:1,a:[.25,.2,.3,.45],v:['Intravenosa en 2 minutos'],st:1},
 meto:{u:'miligramos',a:[5,2.5,5,15],v:['Intravenosa en 2 minutos'],st:.5},
 digox:{u:'miligramos',a:[.5,.25,.5,1.5],v:['Intravenosa'],st:.05},
 calcio:{u:'mililitros',a:[30,30,30,60],p:[1,.6,1,3],pmax:30,v:['Intravenosa lenta'],st:1},
 calcioCl:{u:'mililitros',a:[10,10,20,40],p:[.2,.1,.2,.6],pmax:10,v:['Intravenosa lenta, de preferencia central'],st:1},
 bicar:{u:'miliequivalentes',a:[50,50,100,200],p:[1,1,1,3],pmax:50,v:VIV,st:10},
 insul:{u:'unidades',a:[10,8,10,20],p:[.1,.1,.1,.3],pmax:10,v:['Intravenosa'],st:1},
 gluc:{u:'mililitros',a:[250,100,250,1000],p:[5,2,10,20],v:['Intravenosa'],st:10},
 gluc50:{u:'mililitros',a:[50,50,50,150],v:['Intravenosa'],st:5},
 asa:{u:'miligramos',a:[300,150,325,1000],v:['Oral, masticado'],st:50},
 tica:{u:'miligramos',a:[180,180,180,360],v:['Oral'],st:90},
 clopi:{u:'miligramos',a:[600,300,600,900],v:['Oral'],st:75},
 nitro:{u:'miligramos',a:[.4,.3,.4,1.2],v:['Sublingual'],st:.1},
 hep:{u:'unidades',ak:1,a:[70,60,100,200],v:['Intravenosa'],st:500},
 fibrino:{u:'miligramos',a:[50,50,100,150],v:['Intravenosa'],st:5},
 salbu:{u:'miligramos',a:[10,10,20,40],v:['Nebulizada'],st:2.5},
 hidro:{u:'miligramos',a:[100,100,200,500],p:[2,1,2,5],pmax:100,v:['Intravenosa'],st:25},
 nalox:{u:'miligramos',a:[.4,.4,2,10],p:[.1,.01,.1,.3],pmax:2,v:['Intravenosa','Intramuscular','Intranasal'],vx:{Intranasal:[2,2,4,10]},st:.1},
 fluma:{u:'miligramos',a:[.2,.2,1,3],p:[.01,.01,.01,.05],pmax:.2,v:['Intravenosa'],st:.1},
 liq:{u:'mililitros',a:[500,250,1000,3000],p:[20,10,20,60],v:VIV,st:50}
};
const PED_TXT={
 adr1:'0.01 miligramos por kilogramo (concentración de 0.1 miligramos por mililitro), máximo 1 miligramo, cada 3 a 5 minutos.',
 amio300:'5 miligramos por kilogramo en bolo (máximo 300 miligramos). Puede repetirse hasta 3 dosis; en las siguientes, máximo 150 miligramos.',
 amio150:'5 miligramos por kilogramo en 20 a 60 minutos (taquicardia con pulso), máximo 300 miligramos por dosis.',
 lido:'1 miligramo por kilogramo.',mg:'25 a 50 miligramos por kilogramo, máximo 2 gramos.',
 aden6:'0.1 miligramos por kilogramo en bolo rápido (máximo 6 miligramos), seguido de solución salina.',
 aden12:'Segunda dosis: 0.2 miligramos por kilogramo (máximo 12 miligramos).',
 atrop:'0.02 miligramos por kilogramo (mínimo 0.1 y máximo 0.5 miligramos por dosis).',
 calcio:'100 miligramos por kilogramo de gluconato de calcio (1 mililitro por kilogramo al 10 %), lento.',
 calcioCl:'20 miligramos por kilogramo (0.2 mililitros por kilogramo al 10 %), lento.',
 bicar:'1 miliequivalente por kilogramo.',insul:'0.1 unidades por kilogramo con glucosa.',
 gluc:'0.5 a 1 gramo por kilogramo (5 a 10 mililitros por kilogramo al 10 %).',
 liq:'Bolo de 10 a 20 mililitros por kilogramo; revalora después de cada bolo.',
 nalox:'0.1 miligramos por kilogramo, máximo 2 miligramos.',hidro:'2 miligramos por kilogramo, máximo 100 miligramos.',
 fluma:'0.01 miligramos por kilogramo, máximo 0.2 miligramos.',
 vagal:'En el lactante: bolsa con hielo y agua sobre la cara 15 a 20 segundos, sin tapar la nariz ni la boca. En el niño mayor: soplar por un popote tapado.'
};
function doseInfo(k){let d=DS[k];if(!d)return null;
 /* Ajustes: dosis propia del escenario (E.dosis), alteplasa según haya pulso y amiodarona pediátrica repetida */
 const E0=curE();if(E0&&E0.dosis&&E0.dosis[k])d={...d,...E0.dosis[k]};
 if(k==='fibrino')d={...d,a:pulseless()?[50,50,100,150]:[100,90,100,150]};
 if(k==='amio300'&&S.ped&&S.amio)d={...d,pmax:150};const ped=!!(S.ped&&d.p),arr=ped?d.p:d.a,mul=ped||d.ak?S.peso:1;
 let[sug,lo,hi,tox]=arr.map(x=>x*mul);
 if(ped&&d.pmax){sug=Math.min(sug,d.pmax);lo=Math.min(lo,d.pmax*.9);hi=Math.min(hi,d.pmax*1.05);tox=Math.max(tox,d.pmax*2)}
 if(ped&&d.pmin){sug=Math.max(sug,d.pmin);lo=Math.max(lo,d.pmin*.9);hi=Math.max(hi,d.pmin*1.1)}
 const st=ped||d.ak?(sug<.1?.01:sug<1?.05:sug<10?.5:sug<100?5:10):d.st;
 return{sug:+fmtD(sug),lo,hi,tox,u:ped&&d.up||d.u,v:d.v,vx:ped?null:d.vx,st,ped,base:arr[0],kg:mul!==1}}
/* Algunas dosis cambian según la vía: la naloxona intranasal es mayor que la intravenosa */
const porVia=(di,via)=>{const q=di&&di.vx&&di.vx[via];return q?{...di,sug:q[0],lo:q[1],hi:q[2],tox:q[3]}:di};
function doseLevel(di,amt){if(!di)return null;if(amt>di.tox)return'toxica';if(amt>di.hi*1.02)return'alta';if(amt<di.lo*.98)return'baja';return'ok'}
const LVL_TX={ok:['g','Dentro del rango recomendado'],baja:['y','Menor a la recomendada'],alta:['y','Mayor a la recomendada'],toxica:['r','Dosis tóxica']};

/* Dosis baja en modo realista: sin efecto o efecto parcial. Devuelve true si ya no hay más efecto. */
function lowDose(key,n,pl,amt){const flash=m=>toast(m,3600);
 switch(key){
 case'atrop':S.atrop++;if(!pl&&(C_BRADI_SI.has(n)||C_BRADI_NO.has(n))&&amt!=null&&amt<(S.ped?.1:.5)){setRate(Math.max(25,(S.hr||45)-8));bp(-5);flash('Dosis baja de atropina: puede causar bradicardia paradójica')}else flash('Dosis insuficiente de atropina: sin respuesta. La guía indica '+(S.ped?'0.02 miligramos por kilogramo':'1 miligramo')+'.');return true;
 case'insul':case'salbu':case'bicar':if(S.extra&&S.extra.def.id==='hiperk'){S.kReal-=.25;S.extra.p.k=Math.max(5.6,Math.min(S.extra.p.k,S.kReal));goTo(null,{},S.extra,true);flash('Con esa dosis el potasio casi no baja: '+S.kReal.toFixed(1)+' miliequivalentes por litro')}else flash('Dosis insuficiente');return true;
 case'calcio':case'calcioCl':flash('Con esa dosis de calcio el QRS casi no cambia');return true;
 case'adr1':if(pl){S.lastAdr=S.code;S.adrWarn=0;flash('Dosis insuficiente de adrenalina')}return true;
 case'liq':bp(3);flash('El bolo es pequeño: la presión casi no cambia');return true;
 default:flash('Dosis insuficiente: no se observa respuesta');return true}}
/* Dosis alta o tóxica en modo realista: efectos adversos */
function adverse(key,lvl,n,pl){const tox=lvl==='toxica',flash=m=>later(1.2,()=>toast(m,4200)),hr=()=>S.hr||80;
 switch(key){
 case'adr1':if(pl){S.adrHigh=tox?2:1;flash('Dosis alta de adrenalina: no mejora la supervivencia y causa taquicardia e hipertensión al regresar la circulación')}break;
 case'atrop':if(!pl)later(6,()=>{setRate(Math.min(150,hr()+45));bp(10)});flash('Taquicardia, piel seca y caliente, midriasis'+(tox?' y delirio':'')+': efecto anticolinérgico');break;
 case'amio300':case'amio150':if(!pl){bp(-25);setRate(Math.max(40,hr()-20));if(tox)later(8,()=>goTo('Bradicardia sinusal',{fc:38,pas:72,pad:44}))}flash('Hipotensión y bradicardia por la dosis alta de amiodarona');break;
 case'lido':if(tox){flash('Convulsiones por toxicidad de la lidocaína');if(!pl)later(10,()=>goTo('Bradicardia sinusal',{fc:36,pas:70,pad:40}))}else flash('Mareo, hormigueo alrededor de la boca y zumbido de oídos: toxicidad por anestésico local');break;
 case'mg':if(!pl)bp(-20);if(tox){S.v.fr=6;S.v.sat=Math.max(70,(S.v.sat||95)-8);if(!pl)setRate(Math.max(35,hr()-25));flash('Depresión respiratoria por hipermagnesemia: considera gluconato de calcio')}else flash('Rubor, hipotensión y pérdida de reflejos osteotendinosos');break;
 case'aden6':case'aden12':S.v.sat=Math.max(80,(S.v.sat||97)-3);flash('Pausa prolongada, rubor, dolor torácico y broncoespasmo por la dosis alta');break;
 case'dilt':case'meto':if(!pl){bp(tox?-40:-25);setRate(Math.max(35,hr()-25));if(tox)later(6,()=>goTo('Bloqueo auriculoventricular de tercer grado (completo)',{fc:34,pas:64,pad:38},null,false,{esc:'ancho'}))}flash('Hipotensión y bradicardia por la dosis alta');break;
 case'digox':flash('Náusea y visión amarilla: toxicidad digitálica');if(tox&&!pl)later(10,()=>goTo('Bigeminismo ventricular'));break;
 case'calcio':case'calcioCl':if(!pl)setRate(Math.max(40,hr()-12));flash('Bradicardia por exceso de calcio');break;
 case'bicar':flash('Alcalosis metabólica, hipernatremia y baja del potasio');break;
 case'insul':S.hipo=true;later(35,()=>{toast('Glucosa capilar de 42 miligramos por decilitro: hipoglucemia por la insulina. Administra glucosa.',4200);ev('aviso',{m:'Hipoglucemia por dosis alta de insulina'})});break;
 case'salbu':if(!pl)setRate(Math.min(140,hr()+20));flash('Taquicardia y temblor por el salbutamol');break;
 case'liq':S.v.sat=Math.max(78,(S.v.sat||95)-(tox?8:3));S.v.fr=(S.v.fr||16)+4;flash('Crepitantes y dificultad para respirar: sobrecarga de volumen');break;
 case'nalox':bp(15);flash('Abstinencia aguda: agitación, vómito e hipertensión');break;
 case'fluma':flash('Riesgo de convulsiones con dosis altas de flumazenil');break;
 case'asa':case'hep':case'fibrino':flash('Mayor riesgo de sangrado por la dosis alta');break;
 case'hidro':flash('Hiperglucemia por la dosis alta de corticoide');break;
 default:flash('Dosis por encima de la recomendada')}}

/* ---------- Sonidos del desfibrilador y del metrónomo ---------- */
let rdyT=null,chgOsc=null;
function click(){tone(1650,.03,0,.06,'square')}
function chargeSound(sec){if(!S.dfxSnd)return;const a=audio();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(380,t);o.frequency.exponentialRampToValueAtTime(2300,t+sec);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+.1);g.gain.setValueAtTime(.022,t+sec-.05);g.gain.linearRampToValueAtTime(0,t+sec);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+sec+.05);chgOsc=o}
function stopCharge(){try{chgOsc&&chgOsc.stop()}catch(e){}chgOsc=null}
function readyTone(on){clearInterval(rdyT);rdyT=null;if(on&&S.dfxSnd){const f=()=>{tone(1250,.11,0,.045,'square');tone(1250,.11,.2,.045,'square')};f();rdyT=setInterval(f,1100)}}
function shockSound(){if(!S.dfxSnd)return;const a=audio();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*.35),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(n*.12));const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=.2;s.connect(g);g.connect(a.destination);s.start(t);tone(70,.25,0,.16,'sine')}
function dfx(state,title,msg,j){const d=document.getElementById('dfx');if(!d)return;d.className='dfx on '+state;if(title!=null)setTxt('dfxS',title);if(msg!=null)setTxt('dfxM',msg);if(j!=null)setTxt('dfxJ',String(j))}
function dfxOff(ms=0){timers.push(setTimeout(()=>{const d=document.getElementById('dfx');if(d&&!S.charging&&!S.charged&&!S.analyzing&&!S.firing)d.className='dfx'},ms))}

/* ---------- Bomba de infusión de tres canales ---------- */
const PUMPD=[
 {k:'adrInf',n:'Adrenalina',prep:'1 miligramo en 250 mililitros (4 microgramos por mililitro)',c:4,bag:250,u:'microgramos por minuto',r:[2,10,20],pu:'microgramos por kilogramo por minuto',pr:[.1,1,2]},
 {k:'dopa',n:'Dopamina',prep:'400 miligramos en 250 mililitros (1600 microgramos por mililitro)',c:1600,bag:250,u:'microgramos por kilogramo por minuto',kg:1,r:[5,20,25]},
 {k:'norepi',n:'Norepinefrina',prep:'4 miligramos en 250 mililitros (16 microgramos por mililitro)',c:16,bag:250,u:'microgramos por kilogramo por minuto',kg:1,r:[.05,.5,1],pr:[.05,2,3]},
 {k:'amioInf',n:'Amiodarona',prep:'900 miligramos en 500 mililitros (1.8 miligramos por mililitro)',c:1.8,bag:500,u:'miligramos por minuto',r:[.5,1,2]},
 {k:'proca',n:'Procainamida',prep:'1 gramo en 250 mililitros (4 miligramos por mililitro)',c:4,bag:250,u:'miligramos por minuto',r:[20,50,60]},
 {k:'lidoInf',n:'Lidocaína',prep:'1 gramo en 250 mililitros (4 miligramos por mililitro)',c:4,bag:250,u:'miligramos por minuto',r:[1,4,5]},
 {k:'liq',n:'Solución salina al 0.9 %',prep:'Bolsa de 1000 mililitros',bag:1000},
 {k:'liq',n:'Solución Hartmann',prep:'Bolsa de 1000 mililitros',bag:1000},
 {k:'glucInf',n:'Glucosa al 10 %',prep:'Bolsa de 500 mililitros',bag:500},
 {k:'hepInf',n:'Heparina',prep:'25 000 unidades en 250 mililitros (100 unidades por mililitro)',c:100,bag:250,u:'unidades por kilogramo por hora',kg:1,h:1,r:[12,18,25]}
];
const INF={adrInf:0,dopa:1,norepi:2,amioInf:3,proca:4,lidoInf:5};
const VASO=new Set(['adrInf','dopa','norepi']);
function pumpSpec(D){const ped=S.ped&&D.pr;return{u:ped?D.pu:D.u,kg:ped||D.kg,r:ped?D.pr:D.r}}
function pumpDose(c){if(c.d<0)return null;const D=PUMPD[c.d];if(!D.c)return{val:null,lvl:null};const sp=pumpSpec(D),val=c.rate*D.c/(D.h?1:60)/(sp.kg?S.peso:1),[lo,hi,tox]=sp.r;
 return{val,u:sp.u,lvl:val<=0?null:val>tox?'toxica':val>hi*1.05?'alta':val<lo*.95?'baja':'ok',lo,hi,frac:Math.max(0,Math.min(1,(val-lo)/(hi-lo)))}}
function pumpDef(D){if(!D.c)return S.ped?Math.round(S.peso*10):250;const sp=pumpSpec(D);return+(sp.r[0]*(sp.kg?S.peso:1)*(D.h?1:60)/D.c).toFixed(1)}
function pumpAlarm(){if(S.sound||S.dfxSnd)[0,.18,.36].forEach(d=>tone(880,.12,d,.05,'triangle'))}
function pumpTick(){const n=NOM(),pl=pulseless();let vaso=false;
 S.pump.forEach((c,i)=>{if(!c.on||c.d<0)return;const D=PUMPD[c.d],q=pumpDose(c);c.run=(c.run||0)+1;
  if(D.k==='liq'||D.k==='glucInf'){if(!pl&&c.gv>=50){c.gv-=50;if((S.v.pas||0)<125)bp(1)}if(S.fluid>2000&&!S.overload){S.overload=1;S.v.sat=Math.max(80,(S.v.sat||95)-3);ev('aviso',{m:'Más de 2 litros de líquidos: vigila la sobrecarga de volumen'});toast('Más de 2 litros de líquidos: crepitantes en ambas bases',3400)}return}
  if(pl||!q||q.lvl==='baja'||S.capture)return;
  const hr=S.v.fc||S.hr||60,br=C_BRADI_SI.has(n)||C_BRADI_NO.has(n)||(S.extra&&S.extra.def.id==='hiperk'),real=!libro(),hasRate=S.gen&&('rate' in S.gen.p||'vr' in S.gen.p);
  if(D.k==='adrInf'||D.k==='dopa'){vaso=vaso||br;
   const hT=q.lvl==='ok'?(br?62+28*q.frac:null):q.lvl==='alta'?125:150,pT=q.lvl==='ok'?92+25*q.frac:q.lvl==='alta'?165:190;
   if(hT&&hasRate&&hr<hT)setRate(Math.min(Math.round(hT),hr+2));if((S.v.pas||0)<pT)bp(2);
   if(q.lvl==='toxica'&&!c.tox){c.tox=1;ev('aviso',{m:D.n+' en dosis tóxica'});if(real&&Math.random()<.5)later(8,()=>goTo('Taquicardia ventricular monomórfica con pulso',{pas:96,pad:60}));else toast('Taquicardia e hipertensión por la dosis alta de '+D.n.toLowerCase(),3200)}}
  else if(D.k==='norepi'){const pT=q.lvl==='ok'?95+30*q.frac:q.lvl==='alta'?175:200;if((S.v.pas||0)<pT)bp(2);if(q.lvl==='toxica'&&!c.tox){c.tox=1;ev('aviso',{m:'Norepinefrina en dosis tóxica: isquemia periférica e hipertensión'})}}
  else if(D.k==='amioInf'){if((C_FA.has(n)||n==='Flutter auricular')&&hr>90&&c.run%2)setRate(hr-1);
   if(n==='Taquicardia ventricular monomórfica con pulso'&&!c.conv&&(libro()?c.run>30:Math.random()<.01)){c.conv=1;goTo('Ritmo sinusal normal',{fc:88,pas:112,pad:70});toast('La taquicardia cede con la amiodarona',3000)}
   if(q.lvl!=='ok'&&c.run%2){bp(-1);if(q.lvl==='toxica'&&hasRate&&hr>45)setRate(hr-1)}}
  else if(D.k==='proca'){if((n==='Taquicardia ventricular monomórfica con pulso'||C_REENT.has(n))&&!c.conv&&(libro()?c.run>25:Math.random()<.012)){c.conv=1;goTo('Ritmo sinusal normal',{fc:86,pas:110,pad:70});toast('La taquicardia cede con la procainamida',3000)}
   if(c.run%3===0)bp(q.lvl==='ok'?-1:-3);if(q.lvl==='toxica'&&!c.tox){c.tox=1;ev('aviso',{m:'Procainamida en dosis tóxica: hipotensión y ensanchamiento del QRS'})}}
  else if(D.k==='nitroInf'){if((S.v.pas||0)>110&&c.run%2)bp(-1)}
  else if(D.k==='lidoInf'){if(n==='Taquicardia ventricular monomórfica con pulso'&&!c.conv&&(libro()?c.run>40:Math.random()<.006)){c.conv=1;goTo('Ritmo sinusal normal',{fc:88});toast('La taquicardia cede con la lidocaína',3000)}
   if(q.lvl==='toxica'&&!c.tox){c.tox=1;toast('Convulsiones por toxicidad de la lidocaína',3400);ev('aviso',{m:'Lidocaína en dosis tóxica'})}}});
 S.infusion=vaso||S.infusion&&S.pump.some(c=>c.on&&c.d>=0&&VASO.has(PUMPD[c.d].k))}
function pumpCard(i){const c=S.pump[i],D=c.d>=0?PUMPD[c.d]:null;
 return`<div class="pcard" id="pu${i}"><div class="ph"><b>Canal ${'ABC'[i]}</b><span class="pst" id="pst${i}"></span></div>
 <select id="pdS${i}"><option value="-1">Elegir medicamento…</option>${PUMPD.map((x,j)=>`<option value="${j}" ${j===c.d?'selected':''}>${x.n}</option>`).join('')}</select>
 <div class="lcd"><div class="lprep" id="lp${i}">${D?D.prep:'Sin medicamento'}</div>
  <div class="lrow"><span>Velocidad</span><b id="lr${i}">${fmtR(c.rate)}</b><small>mililitros por hora</small></div>
  <div class="lrow"><span>Dosis</span><b id="ld${i}">--</b><small id="ldu${i}"></small></div>
  <div class="lrow"><span>Administrado</span><b id="li${i}">0</b><small id="lv${i}">de ${c.vtbi} mililitros</small></div>
  <div class="lbar"><i id="lb${i}"></i></div><p class="lal" id="la${i}"></p></div>
 <div class="pmid"><svg class="chamber" viewBox="0 0 40 74"><path d="M14 2h12v8H14z"/><path d="M10 10h20v40a10 10 0 0 1-20 0z"/><path class="lq" d="M11 40h18v10a9 9 0 0 1-18 0z"/><path d="M20 60v14"/></svg><i class="gota" id="gt${i}"></i>
  <div class="pctl"><button class="mb" data-pr="${i}" data-d="-10">−10</button><button class="mb" data-pr="${i}" data-d="-1">−1</button><input id="pr${i}" type="number" inputmode="decimal" step="any" min="0" value="${fmtR(c.rate)}" aria-label="Velocidad en mililitros por hora"><button class="mb" data-pr="${i}" data-d="1">+1</button><button class="mb" data-pr="${i}" data-d="10">+10</button></div></div>
 <label class="pv">Volumen a infundir<input id="pv${i}" type="number" inputmode="numeric" min="1" value="${c.vtbi}"><span>mililitros</span></label>
 <div class="pbtns"><button class="mb row pgo" id="pg${i}">${c.on?'Pausar':'Iniciar'}</button><button class="mb row" id="pz${i}">Detener y limpiar</button></div>
 <p class="prng" id="prg${i}"></p></div>`}
function wPump(pre){if(pre!=null){const c=S.pump.find(x=>x.d<0)||S.pump.find(x=>!x.on);if(c){c.d=pre;c.rate=pumpDef(PUMPD[pre]);c.vtbi=PUMPD[pre].bag;c.inf=0;c.al='';c.pre=0;c.run=0;c.tox=0;c.conv=0}else toast('Los tres canales están ocupados',2200)}
 win('Bomba de infusión',`<p class="note" style="margin:0 0 12px">Paciente ${S.ped?'pediátrico':'adulto'} de <b>${S.peso} kilogramos</b>. Programa la velocidad en mililitros por hora: la bomba calcula la dosis y la marca en verde (en rango), amarillo (fuera de rango) o rojo (tóxica).</p><div class="pumps">${S.pump.map((c,i)=>pumpCard(i)).join('')}</div>`,'',true);
 S.pump.forEach((c,i)=>{
  $('#pdS'+i).onchange=e=>{const j=+e.target.value;if(c.on){c.on=false;addLog('Bomba, canal '+'ABC'[i]+': detenida al cambiar de medicamento')}c.d=j;c.inf=0;c.al='';c.pre=0;c.run=0;c.tox=0;c.conv=0;if(j>=0){c.rate=pumpDef(PUMPD[j]);c.vtbi=PUMPD[j].bag;$('#pv'+i).value=c.vtbi}$('#pr'+i).value=fmtR(c.rate);$('#lp'+i).textContent=j>=0?PUMPD[j].prep:'Sin medicamento';pumpUI()};
  const setR=v=>{v=Math.max(0,Math.min(999,+(+v).toFixed(1)||0));const ch=v!==c.rate;c.rate=v;$('#pr'+i).value=fmtR(v);if(ch&&c.on){addLog('Bomba, canal '+'ABC'[i]+': '+PUMPD[c.d].n+' a '+fmtR(v)+' mililitros por hora');const q=pumpDose(c);if(q&&q.lvl&&q.lvl!=='ok')ev('aviso',{m:PUMPD[c.d].n+' en infusión: '+LVL_TX[q.lvl][1].toLowerCase()})}pumpUI()};
  $('#pr'+i).onchange=e=>setR(e.target.value);
  $$(`[data-pr="${i}"]`).forEach(b=>b.onclick=()=>setR(c.rate+(+b.dataset.d)));
  $('#pv'+i).onchange=e=>{c.vtbi=Math.max(1,Math.round(+e.target.value||1));c.pre=0;pumpUI()};
  $('#pg'+i).onclick=()=>{if(c.d<0){toast('Elige primero el medicamento',1800);return}if(c.on){c.on=false;addLog('Bomba, canal '+'ABC'[i]+': pausa');pumpUI();return}
   if(!c.rate){toast('Programa la velocidad',1800);return}if(c.inf>=c.vtbi){c.inf=0;c.pre=0}
   pumpInicia(i);pumpUI()};
  $('#pz'+i).onclick=()=>{if(c.d>=0)addLog('Bomba, canal '+'ABC'[i]+': detenida');Object.assign(c,{d:-1,rate:0,vtbi:250,inf:0,on:false,al:'',pre:0});const card=$('#pu'+i);card.outerHTML=pumpCard(i);wPump()}});
 pumpUI()}
function pumpInicia(i){const c=S.pump[i],D=PUMPD[c.d],q=pumpDose(c);c.on=true;c.al='';c.run=0;audio();addLog('Bomba, canal '+'ABC'[i]+': inicia '+D.n+' a '+fmtR(c.rate)+' mililitros por hora'+(q&&q.val!=null?' ('+fmtD(q.val)+' '+q.u+')':''));
   ev('med',{m:D.k,l:D.n+' en infusión',lvl:q&&q.lvl||undefined});
   if(VASO.has(D.k)&&pulseless())err('Las infusiones no sustituyen las compresiones ni la adrenalina en bolo del paro');
   else if(q&&q.lvl&&q.lvl!=='ok'){if(q.lvl==='toxica')err(D.n+' en infusión: dosis tóxica');else ev('aviso',{m:D.n+' en infusión: '+LVL_TX[q.lvl][1].toLowerCase()})}
   if(VASO.has(D.k)&&!pulseless()&&!(C_BRADI_SI.has(NOM())||C_BRADI_NO.has(NOM())||S.extra)&&D.k!=='norepi')ev('aviso',{m:'Infusión de '+D.n.toLowerCase()+' sin bradicardia que la justifique'});
   inf17(D.k);avisa(`Infusión de ${mini(D.n)} corriendo a ${fmtR(c.rate)} mililitros por hora, doctor.`);pumpUI()}
function pumpUI(){S.pump.forEach((c,i)=>{const D=c.d>=0?PUMPD[c.d]:null,q=pumpDose(c),m=document.getElementById('pc'+i);
  const per=c.on&&c.rate>0?Math.max(.22,Math.min(4,180/c.rate)):0;
  if(m){m.classList.toggle('run',c.on);m.classList.toggle('al',!!c.al);m.querySelector('.pdn').textContent=D?D.n.replace(' al 0.9 %','').replace('Solución ',''):'Libre';m.querySelector('.pdr').textContent=D?fmtR(c.rate)+' mL/h':'';const g=m.querySelector('.drp');if(g)g.style.animationDuration=(per||1)+'s'}
  const w=document.getElementById('pu'+i);if(!w)return;
  w.classList.toggle('run',c.on);w.classList.toggle('al',!!c.al);
  setTxt('pst'+i,c.al?c.al:c.on?'Infundiendo':c.d>=0&&c.inf>0?'En pausa':'Detenido');setTxt('lr'+i,fmtR(c.rate));
  const ld=document.getElementById('ld'+i);if(ld){ld.textContent=q&&q.val!=null?fmtD(q.val):'--';ld.className=q&&q.lvl?LVL_TX[q.lvl][0]:''}
  setTxt('ldu'+i,q&&q.u?q.u:D?'líquido':'');setTxt('li'+i,fmtD(c.inf));setTxt('lv'+i,'de '+c.vtbi+' mililitros');
  const b=document.getElementById('lb'+i);if(b)b.style.width=Math.min(100,c.inf/c.vtbi*100)+'%';
  setTxt('la'+i,c.al||'');setTxt('prg'+i,q&&q.lo!=null?'Rango recomendado: '+fmtD(q.lo)+' a '+fmtD(q.hi)+' '+q.u+(q.lvl&&q.lvl!=='ok'?' · '+LVL_TX[q.lvl][1]:''):D?'Velocidad libre según la indicación':'');
  const g=document.getElementById('gt'+i);if(g){g.style.animationDuration=(per||1)+'s';g.classList.toggle('on',c.on)}
  const pg=document.getElementById('pg'+i);if(pg&&pg.textContent!==(c.on?'Pausar':'Iniciar'))pg.textContent=c.on?'Pausar':'Iniciar'})}

/* ---------- Vía aérea ---------- */
function wVA(){const st=S.adv?(S.sga?'Dispositivo supraglótico colocado':'Tubo orotraqueal colocado'+(S.confOk?' y confirmado':' (confírmalo con la capnografía)')):S.vent?'Ventilando con bolsa-válvula-mascarilla':S.cpap?'Presión positiva no invasiva':S.o2?'Oxígeno suplementario':'Sin dispositivo';
 win('Vía aérea',`<p class="note" style="margin:0 0 6px">Estado: <b>${st}</b></p>
 <p class="grp">Oxígeno</p><div class="chipset"><button class="mb" data-va="pn">Puntas nasales a 3 litros por minuto</button><button class="mb" data-va="mr">Mascarilla con reservorio a 15 litros por minuto</button>${S.ped?'':'<button class="mb" data-va="cpap">Presión positiva no invasiva</button>'}</div>
 <p class="grp">Ventilación</p><div class="chipset"><button class="mb" data-va="bvm">Bolsa-válvula-mascarilla con oxígeno</button></div>
 <p class="grp">Vía aérea avanzada</p><div class="chipset"><button class="mb" data-va="sga">Dispositivo supraglótico</button><button class="mb" data-va="iot">Intubación orotraqueal</button>${S.adv&&!S.sga?'<button class="mb" data-va="conf" style="color:#d4f05a">Confirmar con capnografía</button><button class="mb" data-va="ret" style="color:#ff6961">Retirar el tubo</button>':''}</div>
 <p class="note">Con vía aérea avanzada: una ventilación cada 6 segundos en el adulto y cada 2 a 3 segundos en el niño, sin pausar las compresiones. Confirma siempre el tubo con la capnografía continua: si la curva queda plana, el tubo no está en la tráquea.</p>`);
 $$('[data-va]').forEach(b=>b.onclick=()=>vaDo(b.dataset.va))}
const VA={pn:['Puntas nasales',2,'Colocando puntas nasales a 3 litros.','Puntas nasales colocadas, doctor.'],mr:['Mascarilla con reservorio',2,'Colocando la mascarilla con reservorio a 15 litros.','Mascarilla colocada, doctor.'],cpap:['Presión positiva no invasiva',3,'Ajustando la mascarilla de presión positiva.','Presión positiva funcionando, doctor.'],
 bvm:['Ventilación con bolsa',2,'Abro la vía aérea y ventilo con bolsa.','Ventilando con bolsa, doctor. El tórax se eleva bien.'],sga:['Dispositivo supraglótico',5,'Colocando el dispositivo supraglótico.','Dispositivo supraglótico colocado, doctor. Ventilo sin pausar.'],iot:['Intubación orotraqueal',6,'Laringoscopio listo. Intubando.','Tubo colocado, doctor. ¿Confirmamos con capnografía?']};
function vaDo(k){closeWin();const A=VA[k];
 if(k==='conf'){if(S.esoph){toast('La capnografía está plana y no hay dióxido de carbono: el tubo está en el esófago. Retíralo y vuelve a intubar.',4200);ev('conf',{ok:false});addLog('Capnografía plana: intubación esofágica');avisa('La curva está plana, doctor. El tubo está en el esófago. ¿Lo retiro?')}else{S.confOk=true;toast('Curva de capnografía en cada ventilación: el tubo está en la tráquea',3200);ev('conf',{ok:true});addLog('Tubo confirmado con capnografía');avisa('Hay curva en cada ventilación, doctor. El tubo está en la tráquea.')}return}
 if(k==='ret'){const was=S.esoph;Object.assign(S,{adv:false,esoph:false,vent:false,airway:false,confOk:false});addLog('Tubo retirado'+(was?' (estaba en el esófago)':''));avisa('Tubo retirado, doctor. ¿Ventilo con bolsa?');return}
 if(k==='cpap'&&(pulseless()||!S.v.fr)){err('La presión positiva no invasiva es para quien respira por sí solo: ventila con bolsa');return}
 if(S.jobs.some(j=>j.id==='va')){avisa('Un momento, doctor, sigo con la vía aérea.');return}
 pfx(k==='pn'||k==='mr'||k==='cpap'?'o2':k,A[0]);if(k==='iot')addLog('Intubación orotraqueal: laringoscopia');
 job({id:'va',l:A[0],dur:A[1],ini:A[2],fin:A[3],fn:()=>vaHecho(k)})}
function vaHecho(k){const pulse=RD0().pulso>0;
 if(k==='pn'||k==='mr'||k==='cpap'){S.o2=k==='pn'?3:k==='mr'?7:8;S.cpap=k==='cpap';addLog({pn:'Oxígeno por puntas nasales a 3 litros por minuto',mr:'Mascarilla con reservorio a 15 litros por minuto',cpap:'Presión positiva no invasiva'}[k]);ev('o2',{sat:S.v.sat,pl:pulseless()});if(S.cpap){ev('cpap');neumoPP()}return}
 S.cpap=false;
 if(k==='bvm'){S.vent=true;S.o2=Math.max(S.o2,7);ev('vent');addLog('Ventilación con bolsa-válvula-mascarilla');if(pulse&&!S.v.fr)S.v.fr=S.ped?24:12}
 else if(k==='sga'){Object.assign(S,{adv:true,sga:true,vent:true,esoph:false,airway:true,confOk:true});ev('vent');ev('iot',{sga:1});addLog('Dispositivo supraglótico colocado')}
 else{const eso=!libro()&&Math.random()<.2;Object.assign(S,{adv:true,sga:false,vent:!eso,airway:true,esoph:eso,confOk:false});S.esophAt=eso?S.code:null;ev('vent');ev('iot',{esoph:eso});addLog('Tubo orotraqueal colocado')}
 neumoPP()}
/* Presión positiva antes de descomprimir un neumotórax a tensión: empeora */
function neumoPP(){if(S.sc&&!S.sc.done&&S.sc.id==='neumo'&&!dio('desc')&&!pulseless())peor(.35,'La presión positiva empeora el neumotórax a tensión: descomprime primero')}
function airTick(){const d=RD();if(!d.pulso)return;
 if(S.esoph){if(S.v.sat>62&&Math.random()<.5)S.v.sat--;if(S.esophAt!=null&&S.code-S.esophAt>60&&!S.esophErr){S.esophErr=1;err('Intubación esofágica no reconocida: la capnografía estaba plana')}return}
 const tgt=S.vent?97:S.o2>=7?96:S.o2?94:null;if(tgt&&S.v.sat!=null&&S.v.sat<tgt&&Math.random()<.6)S.v.sat++}

/* ---------- Laboratorios ---------- */
const LABS=[['gluc','Glucosa capilar',4],['gaso','Gasometría arterial',14],['elec','Electrolitos séricos',18],['bh','Biometría hemática',22],['trop','Troponina I',24]];
const LABN=Object.fromEntries(LABS.map(x=>[x[0],x[1]]));
function labVals(k){const E=curE();let o=E&&E.labs&&E.labs[k];if(typeof o==='function')o=o();o=o||{};const ar=pulseless()||(S.roscAt!=null&&S.code-S.roscAt<90);
 const row=(n,v,u,lo,hi)=>[n,v,u,lo,hi];
 if(k==='gluc')return[row('Glucosa',o.g!=null?o.g:S.hipo?42:S.ped?96:118,'miligramos por decilitro',70,140)];
 if(k==='gaso'){let g={ph:7.4,pco2:40,po2:92,hco3:24,lac:1.1};if(ar)g={ph:7.12,pco2:54,po2:64,hco3:17,lac:7.6};if(S.esoph)g={...g,ph:7.05,pco2:76,po2:46};g={...g,...o};
  return[row('pH',g.ph.toFixed(2),'',7.35,7.45),row('Presión arterial de dióxido de carbono',g.pco2,'milímetros de mercurio',35,45),row('Presión arterial de oxígeno',g.po2,'milímetros de mercurio',80,100),row('Bicarbonato',g.hco3,'miliequivalentes por litro',22,26),row('Lactato',g.lac,'milimoles por litro',.5,2)]}
 if(k==='elec'){const kk=S.kReal||o.k||4.1;return[row('Potasio',(+kk).toFixed(1),'miliequivalentes por litro',3.5,5),row('Sodio',o.na||139,'miliequivalentes por litro',135,145),row('Calcio',o.ca||9.1,'miligramos por decilitro',8.5,10.5),row('Magnesio',o.mg||2,'miligramos por decilitro',1.7,2.2)]}
 if(k==='bh')return[row('Hemoglobina',o.hb||(S.ped?12.1:14.2),'gramos por decilitro',S.ped?11:12,S.ped?14.5:17),row('Leucocitos',o.leu||8.9,'miles por microlitro',4.5,11),row('Plaquetas',o.pl||251,'miles por microlitro',150,450)];
 if(k==='trop')return[row('Troponina I',o.t!=null?o.t:.02,'nanogramos por mililitro',0,.04)];return[]}
function wLab(){win('Laboratorios',`<div id="labBox"><p class="note" style="margin:0 0 10px">Pide estudios: los resultados tardan unos segundos (en la vida real, minutos) y quedan en la hoja de código.</p>${LABS.map(([k,n])=>{const L=S.labs[k];
  return`<div class="labc"><div class="labh"><b>${n}</b>${L&&L.pend?'<span class="spin"></span><small>En proceso…</small>':L?`<small>Resultado a los ${fmt(L.at)}</small><button class="mb" data-lab="${k}">Repetir</button>`:`<button class="mb" data-lab="${k}">Solicitar</button>`}</div>${L&&L.rows?`<table class="labt">${L.rows.map(([nm,v,u,lo,hi])=>{const f=+v<lo?'bajo':+v>hi?'alto':'';return`<tr><td>${nm}</td><td class="${f}"><b>${v}</b> ${f?`<em>${f}</em>`:''}</td><td>${u}</td><td>${lo} a ${hi}</td></tr>`}).join('')}</table>`:''}</div>`}).join('')}</div>`,`<button class="mb" id="mHT">Causas reversibles</button>`,true);
 $$('[data-lab]').forEach(b=>b.onclick=()=>{pedirLab(b.dataset.lab);wLab()});$('#mHT').onclick=wHT}

/* ---------- Causas reversibles: las 5 H y las 5 T ---------- */
const HT=[['hipovolemia','Hipovolemia','Sangrado, deshidratación, tercer espacio'],['hipoxia','Hipoxia','Vía aérea, ventilación, oxigenación'],['acidosis','Hidrogeniones (acidosis)','Acidosis metabólica o respiratoria'],['potasio','Hipopotasemia o hiperpotasemia','Y otros electrolitos (magnesio, calcio)'],['hipotermia','Hipotermia','Temperatura central baja'],['neumotorax','Neumotórax a tensión','Trauma, ventilación mecánica, catéter central'],['taponamiento','Taponamiento cardiaco','Trauma, cirugía cardiaca, derrame'],['toxicos','Tóxicos','Fármacos, drogas, intoxicaciones'],['tep','Trombosis pulmonar','Tromboembolia pulmonar masiva'],['coronaria','Trombosis coronaria','Infarto agudo de miocardio']];
function wHT(){const E=curE();win('Causas reversibles',`<p class="note" style="margin:0 0 12px">${E?'Toca una causa para ver qué dice el caso. Márcala si la sospechas.':'Inicia un escenario para ver las pistas del caso.'}</p><div class="htl">${HT.map(([k,n,d])=>`<button class="mb ht ${S.causas.has(k)?'on':''}" data-ht="${k}" style="--c:#bf5af2"><b>${n}</b><small>${d}</small></button>`).join('')}</div><div id="htP"></div>`,`<button class="mb" id="mLabB">Laboratorios</button>`,true);
 $('#mLabB').onclick=wLab;
 $$('[data-ht]').forEach(b=>b.onclick=()=>{const k=b.dataset.ht,n=HT.find(x=>x[0]===k)[1],p=E&&E.pistas&&E.pistas[k];
  $('#htP').innerHTML=`<div class="note"><b>${n}</b><br>${E?(S.examen?'Modo examen: sin pistas del caso. Usa la historia, la exploración y los laboratorios.':p||'Nada en este caso la sugiere por ahora.'):'Sin caso en curso.'}</div>${E?`<button class="mb row" id="htM" style="width:100%;margin-top:8px;color:#bf5af2">${S.causas.has(k)?'Quitar la marca':'Marcar como causa probable'}</button>`:''}`;
  const m=$('#htM');if(m)m.onclick=()=>{if(S.causas.has(k)){S.causas.delete(k)}else{S.causas.add(k);ev('causa',{c:k});addLog('Causa probable: '+n)}wHT()}})}
const causaOk=()=>{const E=curE();return!!(E&&E.causa&&E.causa.some(c=>S.causas.has(c)))};

/* ---------- Tendencia, gráfica del resumen y hoja de código en PDF ---------- */
function chartSVG(pr){const T=S.trend;if(T.length<3)return'';const W=640,bh=70,gap=14,top=6,L=40,Rr=8,tmax=Math.max(60,T[T.length-1].t),x=t=>L+(t/tmax)*(W-L-Rr);
 const bands=[['Frecuencia cardiaca','hr',0,200,pr?'#0a8f3c':'#30d158'],['Presión sistólica','pas',0,200,pr?'#c4221a':'#ff453a'],['Saturación de oxígeno','sat',50,100,pr?'#0b78a8':'#40e0ff']];
 const H=top+bands.length*(bh+gap)+18;let s='';
 bands.forEach(([n,k,lo,hi,c],bi)=>{const y0=top+bi*(bh+gap),y=v=>y0+bh-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*bh;
  s+=`<rect x="${L}" y="${y0}" width="${W-L-Rr}" height="${bh}" fill="${pr?'#f4f4f6':'#121418'}" rx="6"/><text x="${L+8}" y="${y0+14}" font-size="11" font-weight="600" fill="${c}">${n}</text>`;
  [lo,hi].forEach(v=>s+=`<text x="${L-6}" y="${y(v)+4}" font-size="10" text-anchor="end" fill="#8e8e93">${v}</text>`);
  let d='',pen=false;T.forEach(p=>{const v=p[k];if(v==null){pen=false;return}d+=(pen?'L':'M')+x(p.t).toFixed(1)+' '+y(v).toFixed(1);pen=true});
  s+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`});
 const col={shock:'#ff9f0a',med:'#2f8bff',rosc:'#30d158',cpr:'#bf5af2',iot:'#bf5af2'};
 S.ev.filter(e=>col[e.k]&&e.t<=tmax).forEach(e=>{const xx=x(e.t).toFixed(1);s+=`<line x1="${xx}" y1="${top}" x2="${xx}" y2="${H-18}" stroke="${col[e.k]}" stroke-width="${e.k==='rosc'?2.2:1.2}" ${e.k==='med'?'stroke-dasharray="2 3"':''} opacity=".9"/>`});
 const stp=tmax>900?300:tmax>300?120:60;for(let m=0;m<=tmax;m+=stp){const xx=x(m);s+=`<text x="${xx}" y="${H-4}" font-size="10" text-anchor="${xx>W-30?'end':m?'middle':'start'}" fill="#8e8e93">${fmt(m)}</text>`}
 return`<svg class="trend" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg><div class="tleg"><span><i style="background:#ff9f0a"></i>Descarga</span><span><i style="background:#2f8bff"></i>Medicamento</span><span><i style="background:#bf5af2"></i>Compresiones o vía aérea</span><span><i style="background:#30d158"></i>Retorno de la circulación</span></div>`}
function printCode(){let a=document.getElementById('printArea');if(!a){a=document.createElement('div');a.id='printArea';document.body.appendChild(a)}
 const E=curE(),d=new Date(),esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 let h=`<h1>Hoja de código · EKG</h1><p class="muted">${d.toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'})}, ${hh(d.getHours())}:${hh(d.getMinutes())} · Modo ${S.mode==='libro'?'de libro':'realista'} · Paciente ${S.ped?'pediátrico':'adulto'} de ${S.peso} kilogramos · Duración ${fmt(S.code)}</p>`;
 if(E){let tot=0,got=0;const rows=E.items.map(([t,p,f])=>{tot+=p;let ok=false;try{ok=!!f()}catch(e){}if(ok)got+=p;return`<tr><td>${ok?'Cumplido':'No cumplido'}</td><td>${esc(t)}</td><td>${ok?p:0} de ${p}</td></tr>`}).join('');
  const errs=S.ev.filter(e=>e.k==='err'),av=S.ev.filter(e=>e.k==='aviso'),pct=Math.max(0,Math.round((got-Math.min(got,errs.length*5))/tot*100));
  h+=oculto()?`<h2>Caso aleatorio en curso</h2><p>${esc(pacTx(E))}</p>`:`<h2>${esc(E.t)} · Puntaje ${pct} de 100</h2><p>${esc(pacTx(E))}</p><table>${rows}</table>`;
  if(errs.length)h+=`<h2>Errores (menos 5 puntos cada uno)</h2><table>${errs.map(e=>`<tr><td>${fmt(e.t)}</td><td>${esc(e.m)}</td></tr>`).join('')}</table>`;
  if(av.length)h+=`<h2>Observaciones</h2><table>${av.map(e=>`<tr><td>${fmt(e.t)}</td><td>${esc(e.m)}</td></tr>`).join('')}</table>`}
 const ch=chartSVG(true);if(ch)h+=`<h2>Evolución</h2>${ch}`;
 const labs=Object.entries(S.labs).filter(([k,L])=>L.rows);if(labs.length)h+=`<h2>Laboratorios</h2><table>${labs.map(([k,L])=>`<tr><td>${fmt(L.at)}</td><td><b>${LABN[k]}</b>: ${L.rows.map(r=>r[0]+' '+r[1]+(r[2]?' '+r[2]:'')).join('; ')}</td></tr>`).join('')}</table>`;
 h+=`<h2>Registro</h2><table>${S.log.map(l=>`<tr><td>${l.h}</td><td>${esc(l.t)}</td></tr>`).join('')||'<tr><td>Sin acciones registradas.</td></tr>'}</table>`;
 h+=`<p class="muted" style="margin-top:18px">${typeof AVISO!=='undefined'?AVISO:''}</p><p class="muted">EKG · Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion</p>`;
 a.innerHTML=h;const tt=document.title;document.title='Hoja de código EKG '+hoyStr();const done=()=>{a.innerHTML='';document.title=tt;removeEventListener('afterprint',done)};addEventListener('afterprint',done);setTimeout(()=>{try{window.print()}catch(e){toast('Este navegador no permite imprimir desde aquí',2600)}},80)}
const hoyStr=()=>{const d=new Date();return d.getFullYear()+'-'+hh(d.getMonth()+1)+'-'+hh(d.getDate())};

/* ---------- Avisos de cada cuadro: adrenalina, bomba, laboratorios, tendencia ---------- */
function extrasTick(dt){
 if(S.charging){S.chgP=Math.min(1,(S.chgP||0)+dt/2.6);setTxt('dfxJ',String(Math.round(ENERGIAS[S.energy]*S.chgP)));const b=document.getElementById('dfxBar');if(b)b.style.width=(S.chgP*100)+'%'}
 if(S.lastAdr!=null){const e=S.code-S.lastAdr,a=document.getElementById('mAdrT');if(a){const t='Adrenalina hace '+fmtc(e);if(a.textContent!==t)a.textContent=t;const c='adrt'+(e>=300?' r':e>=180?' y':'');if(a.className!==c)a.className=c}
  if(pulseless()&&S.codeOn&&!S.examen){if(e>=180&&S.adrWarn<1){S.adrWarn=1;toast('Han pasado 3 minutos desde la última adrenalina',2800);speak('Considere la siguiente dosis de adrenalina')}if(e>=300&&S.adrWarn<2){S.adrWarn=2;toast('Ya pasaron 5 minutos: la adrenalina va cada 3 a 5 minutos',3000)}}}
 S.pump.forEach((c,i)=>{if(!c.on)return;const add=c.rate*dt/3600;c.inf+=add;const D=PUMPD[c.d];if(D.k==='liq'||D.k==='glucInf'){S.fluid+=add;c.gv=(c.gv||0)+add}const left=c.vtbi-c.inf;
  if(left<=0){c.inf=c.vtbi;c.on=false;c.al='Fin de infusión';addLog('Bomba, canal '+'ABC'[i]+': fin de infusión de '+D.n);toast('Bomba de infusión, canal '+'ABC'[i]+': fin de infusión',3000);pumpAlarm()}
  else if(left<Math.max(5,c.vtbi*.05)&&!c.pre){c.pre=1;c.al='Volumen casi terminado';pumpAlarm()}});
 S.pumpT+=dt;if(S.pumpT>=1){S.pumpT=0;pumpTick();pumpUI();airTick();codeUI();ordUI()}
 jobsTick();paceTick(dt);limTick();evoTick(dt);stressTick(dt);cprTick(dt);
 if(S.codeOn){S.trendT-=dt;if(S.trendT<=0){S.trendT=2;const d=RD();S.trend.push({t:S.code,hr:S.hr==null?0:S.hr,pas:d.pulso&&S.v.pas!=null?S.v.pas:0,sat:d.pulso&&S.v.sat!=null?S.v.sat:null});if(S.trend.length>1800)S.trend.shift()}}
 for(const k in S.labs){const L=S.labs[k];if(L.pend&&S.t>=L.ready){L.pend=false;L.at=S.code;L.rows=labVals(k);addLog('Resultado de '+LABN[k].toLowerCase()+': '+L.rows.map(r=>r[0]+' '+r[1]).join(', '));toast('Resultado listo: '+LABN[k],2400);ev('lab',{k2:k});if(document.getElementById('labBox'))wLab()}}}

/* ---------- Versión 1.2: multimedia del caso (imagen en vivo, auscultación y video de llegada) ---------- */
const MMD={
 fv:{lugar:'Sala de espera de urgencias',vid:'colapso',signos:['Inconsciente','No respira','Sin pulso']},
 asis:{lugar:'Piso de medicina interna',vid:'cama',signos:['Inconsciente','No respira','Sin pulso','Palidez']},
 aesp:{lugar:'Piso de ortopedia',vid:'cama',signos:['Disnea súbita','Yugulares ingurgitadas','Sin pulso']},
 bradi:{lugar:'Sala de urgencias',vid:'camilla',signos:['Palidez','Piel fría','Confusión']},
 tsv_e:{lugar:'Sala de urgencias',vid:'camilla',signos:['Palpitaciones','Consciente','Sin dolor torácico']},
 tsv_i:{lugar:'Sala de urgencias',vid:'camilla',signos:['Dolor torácico','Confusión','Diaforesis']},
 tv:{lugar:'Sala de urgencias',vid:'camilla',signos:['Palpitaciones','Mareo','Consciente']},
 torsade:{lugar:'Piso de medicina interna',vid:'cama',signos:['Inconsciente','Sin pulso']},
 hk:{lugar:'Sala de urgencias',vid:'camilla',signos:['Debilidad','Hormigueo','Fístula arteriovenosa en el brazo']},
 p_fv:{lugar:'Urgencias pediátricas',vid:'colapso',signos:['Inconsciente','No respira','Sin pulso']},
 p_tsv:{lugar:'Urgencias pediátricas',vid:'lactante',signos:['Irritable','Palidez','Llenado capilar de 2 segundos']},
 p_bradi:{lugar:'Urgencias pediátricas',vid:'camilla',signos:['Cianosis','Quejido','Respiración lenta','Llenado capilar de 4 segundos'],pulm:'crepitantes'},
 iam_ant:{lugar:'Sala de urgencias',vid:'camilla',signos:['Dolor torácico opresivo','Diaforesis','Náusea'],cor:'s4'},
 iam_inf:{lugar:'Sala de urgencias',vid:'camilla',signos:['Dolor epigástrico','Diaforesis','Yugulares ingurgitadas','Pulmones limpios'],cor:'s4'}
};
const mmd=()=>{const E=curE();return(E&&MMD[E.id])||{lugar:'Sala de urgencias',vid:'camilla',signos:[]}};
const ageK=()=>S.ped?(S.peso<12?'lactante':'nino'):'adulto';
const hasDia=()=>mmd().signos.includes('Diaforesis');
function skinC(){const pl=pulseless(),sat=S.v.sat;return pl?'#cdc6c0':sat!=null&&sat<88?'#b6c3d9':(S.v.pas||120)<90?'#eadccd':'#f1cfae'}
function monTrace(){const n=NOM(),pl=pulseless();if(n==='Asistolia')return'M0 14h60';if(pl&&/Fibrilación ventricular|Torsade/.test(n))return'M0 14q4-9 8 0t8 0 8 0 8 0 8 0 8 0 8 0';return'M0 14h10l3-4 3 4h4l3-12 4 20 3-8h6l4-4 4 4h8'}
function signosNow(){const s=mmd().signos.slice(),d=RD();if(!d.pulso&&!s.includes('Sin pulso'))s.push('Sin pulso');if(S.v.sat!=null&&d.pulso&&S.v.sat<90)s.push('Saturación de '+S.v.sat+' %');if(S.esoph)s.push('Distensión del abdomen');if(S.overload)s.push('Crepitantes en ambas bases');if(S.cpr)s.push('Compresiones en curso');return[...new Set(s)]}
/* Persona acostada (cabeza a la izquierda) y de pie */
function lying(x,y,sz,skin,extra=''){const hr=12*sz+3,L=150*sz,w=18*sz+4;
 return`<g class="pt"><rect x="${x+hr-4}" y="${y-w/2}" width="${L}" height="${w}" rx="${w/2}" fill="#7fa6d9"/><rect x="${x+hr-4+L*.55}" y="${y-w/2}" width="${L*.45}" height="${w}" rx="${w/2}" fill="#6c90c4"/><ellipse cx="${x}" cy="${y}" rx="${hr}" ry="${hr*.9}" fill="${skin}"/><path d="M${x-hr*.7} ${y-hr*.4}q${hr*.6} -${hr*.9} ${hr*1.4} 0" fill="none" stroke="#3b2e25" stroke-width="${2.4*sz+1}" stroke-linecap="round"/>${extra}</g>`}
function stand(x,y,h,col,skin='#e8c4a0',cls=''){const r=h*.11;return`<g class="${cls}"><circle cx="${x}" cy="${y-h+r}" r="${r}" fill="${skin}"/><rect x="${x-h*.13}" y="${y-h+r*2.2}" width="${h*.26}" height="${h*.48}" rx="${h*.1}" fill="${col}"/><path d="M${x-h*.06} ${y-h*.32}v${h*.32}M${x+h*.06} ${y-h*.32}v${h*.32}" stroke="${col}" stroke-width="${h*.08}" stroke-linecap="round"/></g>`}
function stretcher(x,y,w){return`<g><rect x="${x}" y="${y}" width="${w}" height="10" rx="4" fill="#5b6b8c"/><rect x="${x+14}" y="${y+10}" width="6" height="26" fill="#4a5875"/><rect x="${x+w-20}" y="${y+10}" width="6" height="26" fill="#4a5875"/><circle cx="${x+17}" cy="${y+38}" r="4" fill="#2b3447"/><circle cx="${x+w-17}" cy="${y+38}" r="4" fill="#2b3447"/><rect x="${x+4}" y="${y-10}" width="${w-10}" height="10" rx="5" fill="#dfe6f2"/></g>`}
function monitorBox(x,y,on=true,alarm=false){const hr=pulseless()?'---':(S.hr||S.v.fc||'--');return`<g><path d="M${x+30} ${y+44}v${150-y-44}M${x+18} 150h24" stroke="#8a93a3" stroke-width="2"/><rect x="${x}" y="${y}" width="64" height="44" rx="6" fill="#0f1114" stroke="${alarm?'#ff453a':'#3a3f48'}" stroke-width="${alarm?2:1}" class="${alarm?'mmal':''}"/><g class="mmon" style="opacity:${on?1:0}"><path d="${monTrace()}" transform="translate(${x+3} ${y+8})" fill="none" stroke="#30d158" stroke-width="1.6" class="mmtr"/><text x="${x+60}" y="${y+40}" font-size="11" font-weight="700" text-anchor="end" fill="${pulseless()?'#ff453a':'#30d158'}">${hr}</text></g></g>`}
function bg(lugar){return`<defs><linearGradient id="mmw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22324d"/><stop offset="1" stop-color="#1a2438"/></linearGradient></defs><rect width="360" height="200" fill="url(#mmw)"/><rect y="150" width="360" height="50" fill="#141b29"/><rect x="150" y="18" width="70" height="46" rx="4" fill="#2c4166" stroke="#3d5682"/><path d="M185 18v46M150 41h70" stroke="#3d5682"/><rect x="14" y="10" width="${lugar.length*5.4+16}" height="16" rx="8" fill="rgba(255,255,255,.08)"/><text x="22" y="21.5" font-size="9" fill="#b9c7e2">${lugar}</text>`}
function sceneSVG(){const M=mmd(),k=ageK(),sz=k==='adulto'?1:k==='nino'?.72:.5,skin=skinC(),x=96,y=100;
 let pe='';const hr=12*sz+3,cx=x+hr+40*sz;
 if(hasDia())pe+=`<g fill="#9fd4ff" opacity=".85"><circle cx="${x-4}" cy="${y-hr}" r="1.6"/><circle cx="${x+5}" cy="${y-hr+2}" r="1.3"/><circle cx="${x+2}" cy="${y+hr-2}" r="1.3"/></g>`;
 if(S.o2===3&&!S.vent)pe+=`<path d="M${x+hr-2} ${y-2}q10 -14 30 -10" fill="none" stroke="#c7e9ff" stroke-width="1.3"/>`;
 if(S.o2>=7&&!S.vent)pe+=`<ellipse cx="${x+hr-2}" cy="${y}" rx="${7*sz+3}" ry="${6*sz+3}" fill="rgba(120,220,160,.45)" stroke="#8fe0b0"/>`;
 if(S.vent&&!S.adv)pe+=`<g><ellipse cx="${x+hr-1}" cy="${y-1}" rx="${6*sz+3}" ry="${5*sz+3}" fill="rgba(200,200,255,.5)" stroke="#c8c8ff"/><ellipse cx="${x+hr-6}" cy="${y-hr-14}" rx="16" ry="8" fill="#8f7ff0" class="mmbag"/></g>`;
 if(S.adv)pe+=`<path d="M${x+hr-2} ${y-2}l-6 -26" stroke="${S.sga?'#bf5af2':'#f2f2f7'}" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x+hr-10}" cy="${y-hr-24}" rx="14" ry="7" fill="#8f7ff0" class="mmbag"/>`;
 if(S.shocks>0||S.charged||S.charging)pe+=`<rect x="${cx-6}" y="${y-9*sz-6}" width="10" height="7" rx="2" fill="#ff9f0a"/><rect x="${cx+28*sz}" y="${y+2}" width="10" height="7" rx="2" fill="#ff9f0a"/>`;
 if(S.cpr){const hx=cx+11*sz,top=y-9*sz-4;pe+=`<g class="mmcpr"><path d="M${hx-5} ${top-4}L${hx-10} ${top-44}M${hx+5} ${top-4}L${hx+10} ${top-44}" stroke="#2f8bff" stroke-width="7" stroke-linecap="round"/><rect x="${hx-16}" y="${top-64}" width="32" height="26" rx="10" fill="#2f8bff"/><circle cx="${hx}" cy="${top-76}" r="10" fill="#e8c4a0"/><ellipse cx="${hx}" cy="${top-2}" rx="${9*sz+3}" ry="4" fill="#e8c4a0"/></g>`}
 const iv=S.pump.some(c=>c.on)||S.ev.some(e=>e.k==='med');
 let g=bg(M.lugar);
 if(iv)g+=`<path d="M58 54v96M50 150h16" stroke="#8a93a3" stroke-width="2"/><rect x="50" y="56" width="16" height="22" rx="4" fill="rgba(160,210,255,.55)" stroke="#bcd"/><path d="M58 78v6q0 22 ${x+20-58} ${y-80}" fill="none" stroke="#9fd0ff" stroke-width="1.2"/>${S.pump.some(c=>c.on)?'<rect x="44" y="96" width="28" height="20" rx="3" fill="#2b3447" stroke="#64d2ff"/><circle cx="66" cy="102" r="2" fill="#30d158"/>':''}`;
 g+=stretcher(70,118,200);
 g+=lying(x,y,sz,skin,pe);
 g+=monitorBox(278,40,true,pulseless()||!!RD0().alta);
 return`<div class="scene mmscene"><svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">${g}</svg></div>`}
function scene(){return sceneSVG()}

/* Imagen: escena en vivo, hallazgos y electrocardiograma de 12 derivaciones */
function wImg(){const sg=signosNow();
 win('Imagen del caso',`<p class="grp" style="margin-top:0">Escena en este momento</p>${sceneSVG()}<p class="note" style="margin:8px 0 0">La escena cambia con lo que haces: oxígeno, bolsa, tubo, parches, compresiones, bomba y el color de la piel según la saturación y la perfusión.</p>
 ${sg.length?`<p class="grp">Hallazgos</p><div class="mmchips">${sg.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
 <p class="grp">Electrocardiograma de 12 derivaciones</p>${paper12(true)}`,`<button class="mb" id="mmShare">Compartir el electrocardiograma</button>`,true);
 $('#mmShare').onclick=share12}

/* Compartir el trazo de 12 derivaciones como imagen */
function share12(){const svg=document.querySelector('#mWinB .paper12 svg');if(!svg){toast('Abre primero el electrocardiograma',1800);return}
 const vb=svg.viewBox.baseVal,W=2400,H=Math.round(W*vb.height/vb.width),xml=new XMLSerializer().serializeToString(svg),img=new Image();
 img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H+90;const x=c.getContext('2d');x.fillStyle='#fbf7f7';x.fillRect(0,0,W,H+90);x.drawImage(img,0,0,W,H);x.fillStyle='#1d1d1f';x.font='600 34px Inter, Arial, sans-serif';x.fillText('Electrocardiograma simulado · EKG · 25 milímetros por segundo · 10 milímetros por milivoltio · '+new Date().toLocaleString('es-MX'),40,H+56);
  c.toBlob(async b=>{if(!b)return;const f=new File([b],'electrocardiograma-12-derivaciones.png',{type:'image/png'});
   try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Electrocardiograma de 12 derivaciones',text:'Electrocardiograma simulado (EKG)'});addLog('Electrocardiograma compartido');return}}catch(e){if(e&&e.name==='AbortError')return}
   const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();toast('Imagen del electrocardiograma descargada',2000);addLog('Electrocardiograma descargado como imagen')},'image/png')};
 img.onerror=()=>toast('No se pudo generar la imagen',2000);
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)}

/* ---------- Audio: auscultación sintetizada del corazón y los pulmones ---------- */
let AUD=null,VID=null;
function stopMedia(){if(AUD){clearInterval(AUD.iv);cancelAnimationFrame(AUD.raf);try{AUD.out.disconnect()}catch(e){}if(AUD.narr&&'speechSynthesis' in window)try{speechSynthesis.cancel()}catch(e){}AUD=null}if(VID){VID.forEach(clearTimeout);VID=null;if('speechSynthesis' in window)try{speechSynthesis.cancel()}catch(e){}}}
function nbuf(a){if(a._nb)return a._nb;const n=a.sampleRate,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return a._nb=b}
function thump(a,dst,t,f,dur,gain){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f,t+dur*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(dst);o.start(t);o.stop(t+dur+.03);
 const s=a.createBufferSource(),bf=a.createBiquadFilter(),g2=a.createGain();s.buffer=nbuf(a);bf.type='bandpass';bf.frequency.value=f*2.4;bf.Q.value=1.3;g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(gain*.55,t+.01);g2.gain.exponentialRampToValueAtTime(.0008,t+dur*.85);s.connect(bf);bf.connect(g2);g2.connect(dst);s.start(t,Math.random()*.5,dur+.02)}
function hiss(a,dst,t,dur,f,q,peak,shape){const s=a.createBufferSource(),bf=a.createBiquadFilter(),g=a.createGain();s.buffer=nbuf(a);s.loop=true;bf.type='bandpass';bf.frequency.value=f;bf.Q.value=q;g.gain.setValueAtTime(0,t);if(shape==='up'){g.gain.linearRampToValueAtTime(peak,t+dur*.75);g.gain.linearRampToValueAtTime(0,t+dur)}else{g.gain.linearRampToValueAtTime(peak,t+dur*.15);g.gain.linearRampToValueAtTime(0,t+dur)}s.connect(bf);bf.connect(g);g.connect(dst);s.start(t);s.stop(t+dur+.05)}
function wheeze(a,dst,t,dur){[410,615].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.94,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035-i*.012,t+.1);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(dst);o.start(t);o.stop(t+dur+.05)})}
function crackles(a,dst,t,dur){const n=7+Math.floor(Math.random()*7);for(let i=0;i<n;i++){const tt=t+dur*(.45+Math.random()*.55);const s=a.createBufferSource(),bf=a.createBiquadFilter(),g=a.createGain();s.buffer=nbuf(a);bf.type='bandpass';bf.frequency.value=1400+Math.random()*900;bf.Q.value=2;g.gain.setValueAtTime(.55,tt);g.gain.exponentialRampToValueAtTime(.001,tt+.012);s.connect(bf);bf.connect(g);g.connect(dst);s.start(tt,Math.random()*.8,.02)}}
function ausc(){const M=mmd(),pl=pulseless(),n=NOM(),hr=pl?0:(S.hr||S.v.fc||0),irr=C_FA.has(n)||/Fibrilación auricular|extrasístole|Bigeminismo|multifocal/i.test(n);
 let cor=pl||!hr?'none':M.cor||'normal';if(!pl&&S.overload)cor='s3';
 if(S.sc&&S.sc.x!=null&&S.sc.x<.4&&cor==='s3')cor='normal';
 const fr=pl?(S.vent&&!S.esoph?(S.ped?24:10):0):S.esoph?0:(S.v.fr||0);const pulm=S.esoph?'esof':!fr?'none':S.overload?'crepitantes':S.sc&&(S.sc.x!=null&&S.sc.x<.4||M.pulm==='abolidos'&&dio('desc'))?'normal':M.pulm||'normal';
 const dc=cor==='none'?'No se escuchan ruidos cardiacos.':`Ruidos cardiacos ${irr?'arrítmicos':'rítmicos'}, ${hr>100?'taquicárdicos':hr<60?'bradicárdicos':'de frecuencia normal'} (${hr} por minuto)${cor==='s3'?', con tercer ruido (galope ventricular)':cor==='s4'?', con cuarto ruido (galope auricular)':''}.`;
 const dp={none:'Sin ruidos respiratorios: no respira.',esof:'Sin ruidos respiratorios al ventilar; se escucha gorgoteo en el epigastrio.',normal:'Murmullo vesicular normal en ambos campos pulmonares.',crepitantes:'Crepitantes inspiratorios en ambas bases pulmonares.',sibilancias:'Sibilancias espiratorias difusas.',abolidos:'Ruidos respiratorios ausentes en el lado derecho, con timpanismo; presentes en el izquierdo.'}[pulm];
 return{hr,irr,cor,fr,pulm,dc,dp}}
function wAud(){const A=ausc();
 win('Audio del caso',`<p class="note" style="margin:0 0 12px">Auscultación sintetizada que sigue al paciente en tiempo real. Usa audífonos: los ruidos cardiacos son graves y en la bocina del teléfono se oyen poco.</p>
 <div class="mmaud"><button class="mb row" id="auC" style="--c:#ff375f">${ic('heart')}<span>Corazón</span></button><button class="mb row" id="auP" style="--c:#64d2ff">${ic('lungs')}<span>Pulmones</span></button><button class="mb row" id="auN" style="--c:#ffd60a">${ic('audio')}<span>Narración del caso</span></button></div>
 <canvas class="phono" id="auCv" width="1100" height="200"></canvas>
 <p class="aud-d"><b>Corazón:</b> <span id="auDc">${A.dc}</span></p><p class="aud-d"><b>Pulmones:</b> <span id="auDp">${A.dp}</span></p>`);
 const a=audio();if(!a){toast('El audio no está disponible en este navegador',2200);return}
 const out=a.createGain();out.gain.value=.9;out.connect(a.destination);
 AUD={a,out,cor:false,pulm:false,nextB:a.currentTime+.1,nextR:a.currentTime+.1,ev:[],narr:false};
 const tick=()=>{if(!AUD)return;const A2=ausc(),now=a.currentTime;
  while(AUD.nextB<now+.25){const t=AUD.nextB;if(AUD.cor&&A2.cor!=='none'){let rr=60/A2.hr;if(A2.irr)rr*=.7+Math.random()*.6;const sys=Math.max(.12,Math.min(.36,rr*.42));
    if(A2.cor==='s4'){thump(a,out,t-.09,62,.07,.35);AUD.ev.push({t:t-.09,k:4})}
    thump(a,out,t,82,.12,.95);thump(a,out,t+sys,120,.08,.7);AUD.ev.push({t,k:1},{t:t+sys,k:2});
    if(A2.cor==='s3'){thump(a,out,t+sys+.14,58,.08,.4);AUD.ev.push({t:t+sys+.14,k:3})}
    AUD.nextB=t+rr}else AUD.nextB=t+.4}
  while(AUD.nextR<now+.3){const t=AUD.nextR;if(AUD.pulm&&A2.fr>0&&A2.pulm!=='none'&&A2.pulm!=='esof'){const per=60/A2.fr,ins=per*.38,exp=per*.5;
    hiss(a,out,t,ins,520,.6,.22,'up');hiss(a,out,t+ins,exp,380,.6,.09,'down');AUD.ev.push({t,k:'i',d:ins},{t:t+ins,k:'e',d:exp});
    if(A2.pulm==='crepitantes')crackles(a,out,t,ins);if(A2.pulm==='sibilancias')wheeze(a,out,t+ins,exp);AUD.nextR=t+per}else AUD.nextR=t+.5}
  AUD.ev=AUD.ev.filter(e=>e.t>now-5);setTxt('auDc',A2.dc);setTxt('auDp',A2.dp)};
 AUD.iv=setInterval(tick,60);
 const cv=$('#auCv'),x=cv.getContext('2d');
 const draw=()=>{if(!AUD)return;const now=a.currentTime,W=cv.width,H=cv.height,span=4,X=t=>W-(now-t)/span*W*.92-W*.08;
  x.fillStyle='#0d1014';x.fillRect(0,0,W,H);x.strokeStyle='#1d2530';x.lineWidth=1;for(let i=0;i<W;i+=50){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}
  x.strokeStyle='#2a3340';x.beginPath();x.moveTo(0,H*.5);x.lineTo(W,H*.5);x.stroke();
  for(const e of AUD.ev){if(e.k==='i'||e.k==='e'){const x0=X(e.t),x1=X(e.t+e.d);x.fillStyle=e.k==='i'?'rgba(100,210,255,.22)':'rgba(100,210,255,.1)';x.beginPath();x.moveTo(x0,H*.5);x.quadraticCurveTo((x0+x1)/2,H*.5-(e.k==='i'?60:30),x1,H*.5);x.quadraticCurveTo((x0+x1)/2,H*.5+(e.k==='i'?60:30),x0,H*.5);x.fill()}}
  for(const e of AUD.ev){if(typeof e.k!=='number')continue;const xx=X(e.t),h=e.k===1?78:e.k===2?58:34;x.strokeStyle=e.k===1?'#ff375f':e.k===2?'#ff9f0a':'#bf5af2';x.lineWidth=3;x.beginPath();for(let i=-14;i<=14;i++){const yy=H*.5+Math.sin(i*1.3)*h*Math.exp(-(i*i)/50);i===-14?x.moveTo(xx+i,yy):x.lineTo(xx+i,yy)}x.stroke();
   x.fillStyle='#8e8e93';x.font='20px Inter, Arial, sans-serif';x.fillText(['','S1','S2','S3','S4'][e.k],xx-10,H-12)}
  x.fillStyle='rgba(255,255,255,.08)';x.fillRect(W*.92,0,2,H);AUD.raf=requestAnimationFrame(draw)};draw();
 const tg=(id,k)=>{const b=$(id);b.onclick=()=>{AUD[k]=!AUD[k];b.classList.toggle('on',AUD[k]);if(AUD[k]){AUD.nextB=Math.max(AUD.nextB,a.currentTime+.05);AUD.nextR=Math.max(AUD.nextR,a.currentTime+.05);addLog('Auscultación: '+(k==='cor'?'corazón':'pulmones'))}}};
 tg('#auC','cor');tg('#auP','pulm');$('#auC').click();
 $('#auN').onclick=()=>{const E=curE();if(!E){toast('Inicia un escenario para escuchar la narración',2000);return}AUD.narr=true;const v=S.voz;S.voz=true;speak(pacTx(E));S.voz=v}}

/* ---------- Video: llegada del paciente animada con subtítulos y narración ---------- */
function vidSVG(kind){const M=mmd(),k=ageK(),sz=k==='adulto'?1:k==='nino'?.72:.5,skin='#f1cfae';let g=bg(M.lugar);
 const mon=`<g class="vmon">${monitorBox(278,40,true,false)}</g>`;
 if(kind==='colapso'){g+=`<g><rect x="40" y="120" width="36" height="8" rx="3" fill="#3d4a63"/><rect x="40" y="128" width="4" height="22" fill="#3d4a63"/><rect x="72" y="128" width="4" height="22" fill="#3d4a63"/><rect x="84" y="120" width="36" height="8" rx="3" fill="#3d4a63"/><rect x="84" y="128" width="4" height="22" fill="#3d4a63"/><rect x="116" y="128" width="4" height="22" fill="#3d4a63"/></g>`;
  g+=`<g class="vfall">${stand(180,150,k==='adulto'?78:58,'#7fa6d9',skin)}</g>`;
  g+=`<g class="vstaff">${stand(330,150,74,'#2f8bff')}<rect x="345" y="118" width="26" height="30" rx="3" fill="#c0392b"/><path d="M352 130h12M358 124v12" stroke="#fff" stroke-width="3"/></g><text x="180" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#ff453a" class="vcode">¡Código azul!</text>`}
 else if(kind==='cama'){g+=stretcher(70,118,200)+lying(96,100,sz,'#d9cfc6')+`<g class="vnurse">${stand(250,150,74,'#30b0c7')}</g><g class="valarm">${monitorBox(278,40,true,true)}</g>`;return g}
 else if(kind==='lactante'){g+=`<g><rect x="90" y="116" width="120" height="8" rx="3" fill="#5b6b8c"/><path d="M92 92v24M208 92v24M92 96h116" stroke="#8a93a3" stroke-width="2"/><rect x="98" y="124" width="5" height="26" fill="#4a5875"/><rect x="197" y="124" width="5" height="26" fill="#4a5875"/></g>`;
  g+=`<g class="vmom">${stand(60,150,80,'#d16ba5','#e3b48c')}<g class="vbaby"><ellipse cx="74" cy="104" rx="14" ry="8" fill="#fff4d6"/><circle cx="64" cy="102" r="6" fill="${skin}"/></g></g><g class="vbaby2"><ellipse cx="150" cy="110" rx="16" ry="7" fill="#fff4d6"/><circle cx="138" cy="107" r="6.5" fill="${skin}"/></g>`}
 else{g+=`<g class="vstr">${stretcher(70,118,200)}${lying(96,100,sz,skin)}<g class="vpar">${stand(52,150,74,'#ff9f0a')}${stand(282,150,74,'#ff9f0a')}${k!=='adulto'?stand(30,150,70,'#d16ba5','#e3b48c'):''}</g></g>`}
 return g+mon}
function wVid(){const E=curE(),M=mmd();
 if(!E){win('Video del caso',`<p class="note">Inicia un escenario para ver la llegada del paciente.</p>`,`<button class="mb" id="vGo">Escenarios</button>`);$('#vGo').onclick=wScen;return}
 const parts=pacTx(E).match(/[^.]+\.?/g)||[E.pac],per=3.6,total=1.6+parts.length*per;
 win('Video del caso',`<div class="scene mmscene vid v-${M.vid}" id="vBox"><svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">${vidSVG(M.vid)}</svg><p class="vcap" id="vCap"></p><div class="vbar"><i id="vBar"></i></div></div>
 <p class="note" style="margin:8px 0 0">${titulo(E)} · ${M.lugar}</p>`,`<button class="mb" id="vRe">Repetir</button><button class="mb" id="vNar">Repetir con narración</button>`,true);
 const play=narr=>{if(VID){VID.forEach(clearTimeout)}VID=[];const box=$('#vBox');box.classList.remove('play');void box.offsetWidth;box.classList.add('play');const bar=$('#vBar');bar.style.transition='none';bar.style.width='0';void bar.offsetWidth;bar.style.transition=`width ${total}s linear`;bar.style.width='100%';
  parts.forEach((p,i)=>VID.push(setTimeout(()=>{const c=$('#vCap');if(c){c.textContent=p.trim();c.classList.remove('on');void c.offsetWidth;c.classList.add('on')}},(1.2+i*per)*1000)));
  if(narr){const v=S.voz;S.voz=true;VID.push(setTimeout(()=>{speak(pacTx(E));S.voz=v},900))}};
 $('#vRe').onclick=()=>play(false);$('#vNar').onclick=()=>play(true);play(S.voz);addLog('Video de la llegada del paciente')}
function wMedia(k){k==='img'?wImg():k==='aud'?wAud():wVid()}

/* ---------- Derivaciones derechas (V3R y V4R) ---------- */
function wDer(){ev('v4r');const vd=S.extra&&S.extra.def&&S.extra.def.id==='iam_inf',st=vd?11:0;
 const cx=(x0,lb)=>`<g transform="translate(${x0} 0)"><text x="4" y="12" font-size="9" font-weight="700" fill="#1d1d1f">${lb}</text><path d="M0 50h22l4 -3 4 3h6l3 6 5 -28 5 ${st?14:30}${st?`q8 -${st} 18 -${st}q10 0 16 ${st-2}`:'q10 0 16 -6q8 -6 14 6'}h${st?18:20}" fill="none" stroke="#1d1d1f" stroke-width="1.6" stroke-linejoin="round"/></g>`;
 win('Derivaciones derechas',`<p style="margin:0 0 10px;color:#b9b9c0;font-size:14px">Electrodos de V3 y V4 colocados en el lado derecho del tórax, en espejo de su posición habitual.</p><div class="paper12"><svg viewBox="0 0 260 70" xmlns="http://www.w3.org/2000/svg"><rect width="260" height="70" fill="#fbf7f7"/>${cx(10,'V3R')}${cx(135,'V4R')}<path d="M0 50H260" stroke="#e8b4b4" stroke-width=".4" stroke-dasharray="2 2"/></svg></div>
 <p class="note">${vd?'<b>Elevación del ST de 1.5 milímetros en V4R.</b> Indica infarto del ventrículo derecho: evita nitratos y diuréticos, mantén la precarga con volumen y vigila la hipotensión.':'Sin elevación del ST en V4R.'} La elevación del ST de 1 milímetro o más en V4R apoya el infarto del ventrículo derecho en el contexto de un infarto inferior.</p>`,`<button class="mb" id="mBack12">Volver a las 12 derivaciones</button>`);$('#mBack12').onclick=w12;addLog('Derivaciones derechas (V3R y V4R)')}

/* ---------- Acciones ---------- */
function setRhythm(i,quiet){S.rhythm=(i+RITMOS_PLANO.length)%RITMOS_PLANO.length;if(S.gradual&&S.gen){S.oldGen=S.gen;S.oldT0=S.t0}else S.oldGen=null;S.extra=null;S.capture=false;startGen(S.t);ev('rhythm',{to:R().n});if(S.pace.on)paceCheck();addLog('Cambio de ritmo: '+R().n);nums();
 if(S.mystery)toast('Ritmo al azar: analiza el trazo y toca «Revelar» cuando tengas tu respuesta',3200);else if(!quiet&&!S.showDx)toast('Ritmo '+(S.rhythm+1)+' de 36',1500);
 const p=document.getElementById('mInstr');if(p&&p.classList.contains('on')&&!ipN())openInstr()}
/* Los bloqueos auriculoventriculares cambian cada vez (RVAR en ritmos.js); «mismo» conserva el que ya corría */
function startGen(t0,mismo,pv){const nom=R().n;if(S.extra)S.rv=null;else if(!(mismo&&S.rv&&S.rv.n===nom))S.rv=RVAR[nom]?{...RDEF[nom],...RVAR[nom](pv),n:nom}:null;
 const d=RD0();S.seed=1000+Math.floor(Math.random()*5000);S.gen=new ECGM.Gen(d.def,{...d.p},S.seed);S.t0=t0;S.vi=0;S.v={...d.v};$$('.ch').forEach(c=>c.classList.remove('alarm'))}
function paceUI(){const p=S.pace;$('#pRate').innerHTML=p.rate+'<small>por minuto</small>';$('#pMa').innerHTML=p.ma+'<small>miliamperios</small>';$('#pRate').classList.toggle('off',!p.on);$('#pMa').classList.toggle('off',!p.on);$('#pOn').classList.toggle('on',p.on);$('#pPause').classList.toggle('on',p.paused)}
function energyUI(){setTxt('dJ',ENERGIAS[S.energy]+' J');setTxt('dN','Descargas: '+S.shocks)}
function disarm(msg,keepHud){S.charged=false;S.charging=false;S.firing=false;readyTone(false);stopCharge();$('#dCharge').classList.remove('ing');$('#dShock').classList.remove('ready');$('#dShock').disabled=true;if(!keepHud){const d=document.getElementById('dfx');if(d)d.className='dfx'}if(msg)toast(msg)}
function wire(){
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('mHome',()=>{const b=S.back;S.back=null;S.backL='';location.hash=b||'#inicio'});
 on('mInstrB',e=>{e.stopPropagation();openInstr()});const ib=$('#mInstrB');if(ib)ib.addEventListener('pointerdown',e=>e.stopPropagation());
 on('mInstrBg',closeInstr);wireCode();
 on('mSet',wSet);on('mHelp',wHelp);on('mLog',wLog);on('mFull',toggleFull);
 on('mPrev',()=>{S.mystery=false;setRhythm(S.rhythm-1)});on('mNext',()=>{S.mystery=false;setRhythm(S.rhythm+1)});
 on('mManual',()=>{$('#mManual').classList.toggle('on');toast($('#mManual').classList.contains('on')?'Modo manual: tú cambias el ritmo con el teclado de ritmos':'Modo manual apagado')});
 on('mCmp',()=>{if(typeof Compas!=='undefined')Compas.monitorAbre()});
 on('mPause',()=>{if(S.paused&&typeof Compas!=='undefined'&&Compas.enMonitor()){Compas.monitorCierra();return}S.paused=!S.paused;pauseUI()});
 on('mReset',()=>{if(!confirm('¿Reiniciar el monitor? Se borra la hoja de código.'))return;const keep={showDx:S.showDx,mode:S.mode,back:S.back,backL:S.backL},host=el;unmount();Object.assign(S=fresh(),keep);document.body.classList.add('mon-on');mountInto(host);toast('Monitor reiniciado')});
 on('m12',w12);on('mMeds',wMeds);on('mCase',wCase);on('mPres',wCase);on('mVA',wVA);on('mLab',wLab);on('mPump',()=>wPump());
 ['mImg','mAud','mVid'].forEach(id=>on(id,()=>wMedia(id.slice(1).toLowerCase())));
 on('mScen',wScen);on('mKeys',wKeys);
 on('mRun',()=>{if(S.sc&&!S.sc.done){if(confirm('¿Terminar el escenario y ver tu evaluación?'))endScen(false);return}wScen()});
 on('mNibp',()=>{if(S.nibp)return;S.nibp=true;const b=$('#mNibp span');b.textContent='Midiendo…';nibpFx();timers.push(setTimeout(()=>{S.nibp=false;b.textContent='Medir presión';const ok=RD().pulso>0&&S.v.pas!=null;const r=ok?S.v.pas+'/'+S.v.pad+' ('+pam()+')':'sin lectura: no se detecta pulso';addLog('Presión no invasiva: '+r);toast('Presión no invasiva: '+r);avisa(ok?'Presión de '+presion()+', doctor.':'No logro tomarle la presión, doctor. No le siento pulso.');nums()},3500))});
 on('mCpr',()=>{S.cpr=!S.cpr;if(S.cpr){S.metroT=0;S.cycleWarn=false;if(S.metro)audio()}ev(S.cpr?'cpr':'cpr_off');if(S.cpr&&!S.codeOn&&pulseless()){S.codeOn=true}$('#mCpr').classList.toggle('on',S.cpr);setTxt('mCprL',S.cpr?'Compresiones en curso':'Ciclo de compresiones');cprFx(S.cpr);addLog(S.cpr?'Inicio de compresiones':'Pausa de compresiones');if(!S.cpr){S.cprT=120;setTxt('mCprT','2:00')}});
 $$('[data-hide]').forEach(b=>b.onclick=()=>{const k=b.dataset.hide;S.hid[k]=!S.hid[k];S.redraw=true;b.classList.toggle('on',!!S.hid[k]);b.textContent=(S.hid[k]?'Mostrar ':'Ocultar ')+{ecg:'frecuencia',pa:'presión',sat:'saturación',co2:'dióxido de carbono'}[k];$(`[data-ch="${k}"]`).classList.toggle('hid',!!S.hid[k]);nums()});
 on('mHideCtl',()=>{$('#mon').classList.add('noctl');setTimeout(sizeCanvases,30)});
 on('mShowCtl',()=>{$('#mon').classList.remove('noctl');setTimeout(sizeCanvases,30)});
 on('ctlBtn',()=>{if(S.ords)ordAbre(false);$('#mon').classList.toggle('ctl-open');$('#ctlBtn').classList.toggle('on')});
 on('pOn',()=>{S.pace.on=!S.pace.on;S.paceT0=S.t;ev(S.pace.on?'pace_on':'pace_off');addLog(S.pace.on?'Marcapasos encendido a '+S.pace.rate+' por minuto':'Marcapasos apagado');paceUI();paceCheck()});
 on('pR-',()=>{S.pace.rate=Math.max(30,S.pace.rate-5);paceUI();paceCheck()});on('pR+',()=>{S.pace.rate=Math.min(180,S.pace.rate+5);paceUI();paceCheck()});
 on('pM-',()=>{S.pace.ma=Math.max(0,S.pace.ma-5);paceUI();paceCheck()});on('pM+',()=>{S.pace.ma=Math.min(200,S.pace.ma+5);if(S.pace.on)addLog('Marcapasos a '+S.pace.ma+' miliamperios');paceUI();paceCheck()});
 on('pPause',()=>{S.pace.paused=!S.pace.paused;paceUI();paceCheck();toast(S.pace.paused?'Marcapasos en pausa: ves el ritmo propio del paciente':'Marcapasos reanudado')});
 on('mSync',()=>{S.sync=!S.sync;$('#mSync').classList.toggle('on',S.sync);$('#mon').classList.toggle('sinc',S.sync);addLog(S.sync?'Modo sincronizado activado':'Modo sincronizado apagado');if(S.charged)disarm('Carga anulada al cambiar el modo')});
 on('dAnalyze',()=>{if(S.analyzing)return;const b=$('#dAnalyze span');if(S.cpr){toast('Movimiento detectado: detén las compresiones para analizar',2600);speak('Movimiento detectado. Detenga las compresiones.');return}
  S.analyzing=true;b.textContent='Analizando…';$('#dAnalyze').classList.add('on');addLog('Análisis del ritmo');ev('analiza');toast('Analizando ritmo. No toque al paciente.');speak('Analizando ritmo. No toque al paciente.');dfx('ana','Analizando ritmo','No toque al paciente','—');
  timers.push(setTimeout(()=>{S.analyzing=false;b.textContent='Analizar';$('#dAnalyze').classList.remove('on');const n=NOM();const si=C_DESF.has(n)||(!S.capture&&(S.hr||0)>=180&&n.includes('ventricular'));
   if(si){S.sync=false;$('#mSync').classList.remove('on');$('#mon').classList.remove('sinc');S.energy=S.ped?nearestE((S.arrestShocks?4:2)*S.peso):ENERGIAS.indexOf(200);energyUI();toast('Descarga recomendada. Cargando a '+ENERGIAS[S.energy]+' J.',3000);speak('Descarga recomendada. Cargando. Aléjense del paciente.');$('#dCharge').click();timers.push(setTimeout(()=>speak('Presione el botón de descarga'),2900))}
   else{dfx('ana','Descarga no recomendada',pulseless()?'Reanuda las compresiones':'',null);dfxOff(2400);toast(pulseless()?'Descarga no recomendada. Reanuda las compresiones.':'Descarga no recomendada.',3000);speak(pulseless()?'Descarga no recomendada. Inicie reanimación cardiopulmonar.':'Descarga no recomendada.')}},4000))});
 on('dE-',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.max(0,S.energy-1);energyUI()});
 on('dE+',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.min(ENERGIAS.length-1,S.energy+1);energyUI()});
 on('dCharge',()=>{if(S.charging||S.charged)return;S.charging=true;S.chgP=0;audio();$('#dCharge').classList.add('ing');$('#dCharge span').textContent='Cargando…';addLog('Carga a '+ENERGIAS[S.energy]+' J');
  dfx('chg','Cargando',S.sync?'Modo sincronizado: descargará en la onda R':'Modo de desfibrilación',0);const bb=document.getElementById('dfxBar');if(bb)bb.style.width='0%';chargeSound(2.6);
  timers.push(setTimeout(()=>{if(!S.charging)return;S.charging=false;S.charged=true;$('#dCharge').classList.remove('ing');$('#dCharge span').textContent='Cargado';$('#dShock').disabled=false;$('#dShock').classList.add('ready');
   dfx('rdy','Cargado','¡Aléjense del paciente! Presiona Descargar',ENERGIAS[S.energy]);readyTone(true);toast('Cargado. Aléjense del paciente.');if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}},2600))});
 const fire=()=>{const J=ENERGIAS[S.energy],sy=S.sync;S.firing=false;S.shocks++;addLog((sy?'Cardioversión sincronizada':'Descarga')+' de '+J+' J (número '+S.shocks+')'+(S.ped?' · '+fmtD(J/S.peso)+' J por kilogramo':''));
  readyTone(false);S.shockAt=S.t;const f=$('#mFlash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');const m=$('#mon');m.classList.remove('shk');void m.offsetWidth;m.classList.add('shk');
  dfx('shk',sy?'Cardioversión entregada':'Descarga entregada',J+' J · descarga número '+S.shocks,J);shockSound();if(navigator.vibrate)try{navigator.vibrate([0,140])}catch(e){}
  disarm(null,true);$('#dCharge span').textContent='Cargar';energyUI();onShock();nums();dfxOff(1800)};
 on('dShock',()=>{if(!S.charged||S.firing)return;if(!canFire())return;
  if(S.sync&&!S.capture&&S.gen){const tl=S.t-S.t0,Vn=S.gen.Vn,i=ECGM.Gen.lb(Vn,tl);let nx=i<Vn.length?Vn[i].t:null;if(nx==null&&i>0){const hr=S.hr||RD().v.fc||80;nx=Vn[i-1].t+60/hr;while(nx<=tl)nx+=60/hr}
   const dl=nx==null?.05:Math.max(.03,Math.min(2.5,nx-tl+.02));S.firing=true;clearFx();dfx('rdy','Sincronizando','Descarga en la siguiente onda R…',null);readyTone(false);timers.push(setTimeout(()=>{if(S.firing&&S.charged)fire()},dl*1000));return}
  S.firing=true;clearFx();dfx('rdy','¡Todos fuera!','Descarga en un momento…',null);readyTone(false);timers.push(setTimeout(()=>{if(S.firing&&S.charged)fire()},820))});
 on('dDisarm',()=>{if(S.charged||S.charging){disarm('Desfibrilador desarmado');dfx('ana','Desarmado','Carga anulada',0);dfxOff(1200);$('#dCharge span').textContent='Cargar';addLog('Desfibrilador desarmado')}});
 on('mLead',()=>{S.lead=(S.lead+1)%12;S.redraw=true;$('#mLead').textContent=LBL[S.lead];const N=S.n;for(let k=Math.max(0,N-NS);k<N;k++){const ts=k/FS,tl=ts-S.t0;if(tl<0)continue;S.gen.value(tl,BUF);ring.ecg[k%NS]=BUF[S.lead]}nums()});
 on('mSnd',()=>setSound(!S.sound));
 on('mReveal',()=>{S.mystery=false;S.showDx=true;nums();addLog('Ritmo revelado: '+R().n);toast(R().n,3000)});
 on('mSil',()=>{S.silenceUntil=S.t+120;nums();toast('Alarmas silenciadas 2 minutos',1600)});
 on('mWinX',closeWin);$('#mWin').onclick=e=>{if(e.target.id==='mWin')closeWin()};
 on('rotOk',()=>$('#mon').classList.add('rot-ok'));
 // Panel de instructor: mantener presionado el reloj 2 segundos
 const ck=$('#mClock');let pt=null;
 const start=e=>{if(e.button>0)return;ck.classList.add('press');pt=setTimeout(()=>{ck.classList.remove('press');openInstr();if(navigator.vibrate)navigator.vibrate(30)},2000)};
 const stop=()=>{clearTimeout(pt);ck.classList.remove('press')};
 ck.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel','pointermove'].forEach(ev=>ck.addEventListener(ev,ev==='pointermove'?(e=>{if(Math.abs(e.movementX)+Math.abs(e.movementY)>6)stop()}):stop));
 ck.addEventListener('contextmenu',e=>e.preventDefault());
}
function onVis(){if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf&&el&&document.getElementById('mon')){S.last=0;raf=requestAnimationFrame(frame)}}
function onKey(e){if(e.key==='Escape'){const w=document.getElementById('mWin'),i=document.getElementById('mInstr');if((w&&w.classList.contains('on'))||(i&&i.classList.contains('on'))){closeWin();closeInstr()}else if(S.ords)ordAbre(false)}}
let ro;
function mountInto(target){el=target;newRings();if(!S.gen){startGen(S.t-WIN);S.n=Math.floor((S.t-WIN)*FS)}
 for(let k=Math.floor((S.t-WIN)*FS);k<Math.floor(S.t*FS);k++)sample(k);S.n=Math.max(S.n,Math.floor(S.t*FS));S.vi=ECGM.Gen.lb(S.gen.Vn,S.t-S.t0);
 el.innerHTML=markup();wire();paceUI();energyUI();nums();pumpUI();$('#mLead').textContent=LBL[S.lead];if(S.lastAdr!=null)extrasTick(0);
 if(sessionStorage.getItem('ekg_rot'))$('#mon').classList.add('rot-ok');
 $('#rotOk').addEventListener('click',()=>sessionStorage.setItem('ekg_rot','1'));
 sizeCanvases();ro=window.ResizeObserver?new ResizeObserver(()=>sizeCanvases()):null;ro&&$$('.wv').forEach(w=>ro.observe(w));
 addEventListener('resize',sizeCanvases);addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onVis);
 addEventListener('popstate',onPop);if(S.amb)ambStart();codeUI();if(S.cpr)cprFx(true);
 S.last=0;raf=requestAnimationFrame(frame);iniUI();}
let pendSc=null;function abrirEscenario(id){pendSc=id;if(location.hash==='#monitor')return;location.hash='#monitor'}
function mount(target){S=S||fresh();mountInto(target);if(pendSc){const i=ESC.findIndex(e=>e.id===pendSc);pendSc=null;if(i>=0)setTimeout(()=>startScen(i),450)}setTimeout(()=>{if(el&&document.body.classList.contains('mon-on')&&window.tour)tour('monitor',MON_TOUR)},900)}
function unmount(){stopMedia();ambStop();removeEventListener('popstate',onPop);HP=false;if(S){S.back=null;S.backL=''}cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];readyTone(false);stopCharge();if(S){S.ords=false;S.charging=false;S.charged=false;S.firing=false;S.analyzing=false}ro&&ro.disconnect();removeEventListener('resize',sizeCanvases);removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVis);raf=0;if(el)el.innerHTML='';document.body.classList.remove('mon-on')}
function preset(i,o){S=S||fresh();S.extra=null;S.capture=false;S.rhythm=i;S.mystery=false;S.gen=null;S.oldGen=null;S.back=o&&o.back||null;S.backL=o&&o.label||''}

/* ---------- Versión 1.3: regresar, ventanas con botón atrás, panel del código, urgencia real y animaciones ---------- */
let HP=false,HSKIP=false;
function hPush(){if(HP)return;HP=true;try{history.pushState({ekgov:1},'')}catch(e){}}
function anyOpen(){const w=document.getElementById('mWin'),i=document.getElementById('mInstr');return!!((S&&S.ords&&document.getElementById('mOrds'))||(w&&w.classList.contains('on'))||(i&&i.classList.contains('on')))}
function hSync(){if(HP&&!anyOpen()){HP=false;if(!(history.state&&history.state.ekgov))return;HSKIP=true;try{history.back()}catch(e){HSKIP=false}}}
function onPop(){if(HSKIP){HSKIP=false;return}HP=false;const i=document.getElementById('mInstr'),w=document.getElementById('mWin');
 if(i&&i.classList.contains('on')){i.classList.remove('on');const bg=document.getElementById('mInstrBg');if(bg)bg.classList.remove('on');if(w&&w.classList.contains('on'))hPush();return}
 if(w&&w.classList.contains('on')){if(WST.length){atrasW();hPush();return}WST=[];WCUR=null;stopMedia();w.classList.remove('on');if(S&&S.ords)hPush();return}if(S&&S.ords)ordAbre(false)}
function closeInstr(){if(IP&&ipN()&&!IPGO)toast('Los cambios no se aplicaron',1800);IP=null;IPGO=false;const p=document.getElementById('mInstr');if(p)p.classList.remove('on');const bg=document.getElementById('mInstrBg');if(bg)bg.classList.remove('on');setTimeout(hSync,0)}

/* Panel del código y del equipo (debajo de la bomba de infusión) */
function codeBoxHTML(){return`<div class="pn box codebox" id="mCodeBox"><span class="pttl">${ic('team')}Código y equipo</span>
 <div class="cstats"><span><b id="csCyc">0</b><small>ciclos</small></span><span><b id="csSh">0</b><small>descargas</small></span><span><b id="csAdr">0</b><small>adrenalina</small></span></div>
 <button class="mb row" id="mOrd" style="--c:#2f8bff;color:#64b5ff">${ic('team')}<span>Órdenes al equipo</span></button>
 <div class="duo"><button class="mb" id="mHTb">${ic('flask')}<span>Causas H y T</span></button><button class="mb ${S.amb?'on':''}" id="mAmb" style="--c:#30d158">${ic('hosp')}<span>Hospital</span></button></div>
 <ul class="clog" id="mCLog"></ul>
 <button class="mb row stopc" id="mStopC" hidden>${ic('stop')}<span>Suspender maniobras</span></button></div>`}
function wireCode(){const g=id=>document.getElementById(id);if(g('mOrd'))g('mOrd').onclick=()=>ordAbre(!S.ords);ordWire();if(g('mRand'))g('mRand').onclick=wRand;if(g('mHTb'))g('mHTb').onclick=wHT;if(g('mAmb'))g('mAmb').onclick=()=>setAmb(!S.amb);
 if(g('mStopC'))g('mStopC').onclick=()=>{if(confirm('¿Suspender las maniobras y declarar la hora de defunción?'))declareDeath(false)}}
function codeUI(){const g=id=>document.getElementById(id);if(!g('mCodeBox'))return;
 setTxt('csCyc',String(S.ev.filter(e=>e.k==='cycle').length));setTxt('csSh',String(S.shocks||0));setTxt('csAdr',String(S.ev.filter(e=>e.k==='med'&&e.m==='adr1').length));
 const l=g('mCLog'),h=S.log.slice(-3).reverse().map(x=>`<li><time>${x.h.slice(0,5)}</time><span>${x.t}</span></li>`).join('')||'<li><span>Aquí verás las últimas acciones del código.</span></li>';if(l&&l.innerHTML!==h)l.innerHTML=h;
 const st=g('mStopC');if(st)st.hidden=!(S.sc&&!S.sc.done&&pulseless()&&S.code>60)}

/* Electrocardiograma de 12 derivaciones como el de un aparato real: mediciones automáticas */
function measure12(g,L){const T=10,V=g.Vn.filter(e=>e.t>=0&&e.t<T-.35&&e.k!=='drop'&&e.k!=='pause'),A=g.A.filter(e=>e.t>=0&&e.t<T-.2),o={fc:null,pr:null,qrs:null,qt:null,qtc:null,ap:null,aq:null,at:null};
 if(!V.length||(!RD().pulso&&C_SINQRS.has(NOM())))return o;
 if(V.length>=2)o.fc=Math.round(60*(V.length-1)/(V[V.length-1].t-V[0].t));
 const prs=[];V.forEach(v=>{if(v.pr){prs.push(v.pr/1000);return}let a=null;for(const x of A){if(x.t<v.t&&v.t-x.t<=.42)a=x}if(a&&v.t-a.t>=.06)prs.push(v.t-a.t)});
 if(prs.length>=2){prs.sort((a,b)=>a-b);o.pr=prs[prs.length-1]-prs[0]>.05?'variable':Math.round(prs[prs.length>>1]*1000)}
 const cnt={};V.forEach(v=>cnt[v.k]=(cnt[v.k]||0)+1);const kk=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];let m=null;try{m=g.morph(kk)}catch(e){}
 const rr=o.fc?60/o.fc:1,qd=m&&m.qrsDur?m.qrsDur:100;o.qrs=Math.round(qd);const qt=Math.max(qd+120,((m&&m.qtc)||.41)*Math.sqrt(rr)*1000);o.qt=Math.round(qt);o.qtc=Math.round(qt/Math.sqrt(rr));
 const area=(ld,t0,t1)=>{let s=0;const i0=Math.max(0,Math.round(t0*250)),i1=Math.min(2499,Math.round(t1*250));for(let i=i0;i<=i1;i++)s+=L[ld][i];return s};
 const ax=(x,y)=>Math.abs(x)+Math.abs(y)<.02?null:Math.round(Math.atan2(y,x)*180/Math.PI);
 let qi=0,qf=0,ti=0,tf=0,pi=0,pf=0;V.forEach(v=>{if(v.k!==kk)return;qi+=area(0,v.t,v.t+qd/1000+.02);qf+=area(5,v.t,v.t+qd/1000+.02);ti+=area(0,v.t+qd/1000+.06,v.t+qt/1000);tf+=area(5,v.t+qd/1000+.06,v.t+qt/1000)});
 A.forEach(a=>{pi+=area(0,a.t-.01,a.t+.11);pf+=area(5,a.t-.01,a.t+.11)});o.aq=ax(qi,qf);o.at=ax(ti,tf);o.ap=A.length>=2?ax(pi,pf):null;return o}
const escX=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ecgHead(m){const E=curE(),tx=S.txData||{};let nm=tx.n||'Paciente simulado',ed=tx.e?tx.e+' años':'',sx=tx.s||'';
 if(E&&!tx.e){const mm=pacTx(E).match(/(Hombre|Mujer|Niño|Niña|Lactante|Adolescente)\D{0,30}?(\d+)\s*(años|meses|kilogramos)/i);if(mm){sx=/Mujer|Niña/i.test(mm[1])?'Mujer':'Hombre';ed=mm[3]==='kilogramos'?'':mm[2]+' '+mm[3]}}
 const now=new Date(),f=now.toLocaleDateString('es-MX')+' '+hh(now.getHours())+':'+hh(now.getMinutes()),v=(x,u)=>x==null?'---':x+(u||''),dg=x=>x==null?'---':x+'°';
 const dx=S.mystery?'Ritmo oculto: analiza el trazo tú mismo':S.showDx?(S.capture?'Ritmo de marcapasos con captura':NOM()):'Interpretación oculta por el instructor';
 const t=(x,y,str,w=600,sz=3.1,c='#1d1d1f',anc='start')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${c}" text-anchor="${anc}" font-family="Inter, Arial, sans-serif">${str}</text>`;
 return`<rect width="264" height="28" fill="#fff"/><path d="M0 27.6H264" stroke="#e79a9a" stroke-width=".3"/>`+
  t(5,6,'Nombre: '+escX(nm),700,3.3)+t(74,6,'Edad: '+(ed||'—'))+t(104,6,'Sexo: '+(sx||'—'))+t(134,6,'Fecha: '+f)+t(259,6,escX(mmd().lugar),500,2.8,'#6e6e73','end')+
  t(5,12.2,'Frecuencia ventricular: <tspan font-weight="800">'+v(m.fc,' por minuto')+'</tspan>')+t(84,12.2,'PR: '+(m.pr==='variable'?'variable':v(m.pr,' milisegundos')))+t(132,12.2,'QRS: '+v(m.qrs,' milisegundos'))+t(178,12.2,'QT / QT corregido: '+(m.qt==null?'---':m.qt+' / '+m.qtc+' milisegundos'))+
  t(5,18.2,'Ejes · P: '+dg(m.ap)+' · QRS: '+dg(m.aq)+' · T: '+dg(m.at))+t(84,18.2,'Interpretación automática: <tspan font-weight="800">'+escX(dx)+'</tspan>')+
  t(5,24,'Sin confirmar: la interpretación automática siempre la revisa un médico. Las mediciones son del trazo simulado.',500,2.5,'#6e6e73')+t(259,24,'EKG · Monitor desfibrilador',700,2.6,'#0071e3','end')}
function ecgFoot(){return`<rect y="154" width="264" height="10" fill="#fff"/><text x="5" y="160.4" font-size="2.7" font-weight="600" fill="#1d1d1f" font-family="Inter, Arial, sans-serif">25 milímetros por segundo · 10 milímetros por milivoltio · Filtro de 0.05 a 150 hercios · Electrocardiograma simulado con fines educativos</text><text x="259" y="160.4" text-anchor="end" font-size="2.7" fill="#6e6e73" font-family="Inter, Arial, sans-serif">Página 1 de 1</text>`}

/* Urgencia real: personal virtual, deterioro y desenlace */
const ACT=new Set(['cpr','cpr_off','shock','med','vent','o2','iot','pace_on','analiza','doce','labreq','conf','v4r','tx','ord','pulso']);
function actHook(k){if(ACT.has(k)){S.lastAct=S.code;S.idleN=0}if(k==='shock')S.dt1=0}
function say(t,pitch=1,rate=1.04){if(!S.voz||!('speechSynthesis' in window))return;try{const y=speechSynthesis;if(!y.speaking&&!y.pending)SQ=0;if(SQ>=3)return;const u=new SpeechSynthesisUtterance(t);u.lang='es-MX';const vs=y.getVoices().filter(v=>/^es/i.test(v.lang));const mx=vs.find(v=>/MX|US|419/i.test(v.lang))||vs[0];if(mx)u.voice=mx;u.pitch=pitch;u.rate=rate;SQ++;u.onend=u.onerror=()=>{SQ=Math.max(0,SQ-1)};y.speak(u)}catch(e){}}
const AV={enf:'<svg viewBox="0 0 24 24"><circle cx="12" cy="11" r="5" fill="#f1cfae"/><path d="M6 8q6-7 12 0v1H6z" fill="#fff"/><path d="M11 5h2M12 4v2" stroke="#ff375f" stroke-width="1.2"/><path d="M4 23c1-5 4-7 8-7s7 2 8 7z" fill="#30b0c7"/></svg>',
 fam:'<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="5" fill="#e3b48c"/><path d="M7 9q1-6 5-6t5 6q-2-3-5-3t-5 3z" fill="#4a3426"/><path d="M4 23c1-5 4-7 8-7s7 2 8 7z" fill="#ff9f0a"/></svg>',
 eq:'<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="5" fill="#e8c4a0"/><path d="M7 8q5-5 10 0" stroke="#2f8bff" stroke-width="3" fill="none"/><path d="M4 23c1-5 4-7 8-7s7 2 8 7z" fill="#2f8bff"/></svg>'};
function staff(who,text){const box=document.getElementById('mStaff');if(!box)return;const W={enf:['Enfermera','#30b0c7'],fam:['Familiar','#ff9f0a'],eq:['Equipo','#2f8bff']}[who];
 const d=document.createElement('div');d.className='sb '+who;d.innerHTML=`<i style="--c:${W[1]}">${AV[who]}</i><div><small style="color:${W[1]}">${W[0]}</small><p>${text}</p></div>`;box.appendChild(d);while(box.children.length>3)box.firstChild.remove();
 requestAnimationFrame(()=>d.classList.add('on'));timers.push(setTimeout(()=>{d.classList.remove('on');setTimeout(()=>d.remove(),450)},6800));
 if(who!=='eq'&&navigator.vibrate)try{navigator.vibrate(12)}catch(e){}say(text,who==='fam'?1.3:who==='enf'?1.12:.92,who==='fam'?1.12:1.06)}
function stressStart(E){Object.assign(S,{said:{},lastAct:0,famT:0,plT:0,dt1:0,idleN:0,plSince:null,chW:0});if(!S.stress)return;
 const sc0=S.sc;timers.push(setTimeout(()=>{if(S.sc!==sc0||sc0.done||S.ev.length>1)return;staff('enf',pulseless()?'¡Doctor, no responde y no tiene pulso! ¿Qué hacemos?':'Doctor, el paciente ya está monitorizado. ¿Qué indicamos?')},6500))}
function famQ(){const m=(curE()?pacTx(curE()):'').match(/(Hombre|Mujer) de (\d+)/);if(!m)return'mi familiar';const f=m[1]==='Mujer';return+m[2]<36?(f?'mi hija':'mi hijo'):(f?'mi mamá':'mi papá')}
function stressTick(dt){if(!S.stress||!S.sc||S.sc.done||!S.codeOn)return;const pl=pulseless(),c=S.code,idle=c-(S.lastAct||0);
 if(pl&&!S.cpr){S.plT+=dt;if(S.plT>7&&!S.said.nocpr){S.said.nocpr=1;staff('enf','¡Doctor, no tiene pulso! ¿Inicio compresiones?')}}else{S.plT=0;if(!pl)S.said.nocpr=0}
 if(S.charged&&!S.firing){S.chW=(S.chW||0)+dt;if(S.chW>7&&!S.said.chg){S.said.chg=1;staff('enf','¡Cargado, doctor! ¿Descargo?')}}else{S.chW=0;S.said.chg=0}
 if(pl&&S.lastAdr!=null&&c-S.lastAdr>=185&&S.said.adr!==S.lastAdr){S.said.adr=S.lastAdr;staff('enf','Doctor, ya van más de 3 minutos de la última adrenalina. ¿Paso otra dosis?')}
 if(idle>28+S.idleN*24&&!(S.jobs.length||!pl&&S.sc.evo&&S.sc.evo.sube>c-40||S.sc.x!=null&&!pl&&S.sc.c>=.8)){S.idleN++;const un=!pl&&((S.v.pas!=null&&S.v.pas<90)||(S.al&&S.al.lvl===2));
  const L=pl?['Doctor, ¿qué hacemos? ¡El paciente se nos va!','¡Doctor, necesitamos una indicación ya!','¿Seguimos, doctor? Dígame qué hago.']:un&&S.v.pas!=null&&S.v.pas>=90?['Doctor, el monitor sigue en alarma. ¿Qué más indicamos?','Doctor, ¿le damos algo más? No lo veo bien.','¿Qué sigue, doctor?']:un?['Doctor, la presión sigue baja. ¿Qué hacemos?','¡El paciente se está poniendo pálido, doctor!','Doctor, ¿le damos algo? Está muy mal.']:['Doctor, ¿qué indicamos?','Doctor, ¿le tomo un electrocardiograma de 12 derivaciones?','¿Algún medicamento, doctor?'];
  staff('enf',L[(S.idleN-1)%L.length])}
 if(c>35&&(pl||(S.al&&S.al.lvl===2))){S.famT+=dt;if(S.famT>(S.said.fam?80:12)){S.famT=0;S.said.fam=(S.said.fam||0)+1;const F=S.ped?['¡¿Qué le pasa a mi bebé?! ¡Déjenme pasar!','¡Por favor, doctor, sálvelo!','¿Ya está mejor? ¡Díganme algo!']:['¡¿Qué le pasa a '+famQ()+'?! ¡Déjenme pasar!','¡Doctor, por favor, haga algo!','¿Se va a salvar, doctor?'];
  staff('fam',F[(S.said.fam-1)%F.length]);if(S.said.fam%2===1)timers.push(setTimeout(()=>{if(S.sc&&!S.sc.done)staff('enf','Por favor espere afuera, el equipo está trabajando.')},4200))}}
 if(C_DESF.has(NOM())){S.dt1+=dt;if(S.dt1>(libro()?240:180)&&!S.sc.detA){S.sc.detA=1;goTo('Asistolia');staff('enf','¡Doctor, el trazo se aplanó!');ev('aviso',{m:'Sin descarga a tiempo, el ritmo desfibrilable degeneró en asistolia'})}}else S.dt1=0;
 S.hipoT=!pl&&S.v.pas!=null&&S.v.pas<90?(S.hipoT||0)+dt:0;
 if(S.hipoT>90&&idle>110&&!S.sc.detB&&!casoConX()){S.sc.detB=1;const hr=S.hr||S.v.fc||80;goTo(hr>=120?'Fibrilación ventricular':'Asistolia');if(hr>=120)S.libroShocks=1;S.lastAct=c;ev('aviso',{m:'El paciente inestable sin tratamiento cayó en paro'})}
 if(pl){if(S.plSince==null)S.plSince=c;if(c-S.plSince>900&&!S.sc.dead)declareDeath(true)}else S.plSince=null}
function declareDeath(auto){const sc=S.sc;if(!sc||sc.done)return;sc.dead=1;const d=new Date();addLog((auto==='tiempo'?'Se agotaron los 20 minutos':auto?'Tras 15 minutos sin pulso se suspenden las maniobras':'Se suspenden las maniobras')+'. Hora de defunción: '+hh(d.getHours())+':'+hh(d.getMinutes()));ev('muerte');
 if(S.cpr){S.cpr=false;$('#mCpr').classList.remove('on');setTxt('mCprL','Ciclo de compresiones');cprFx(false)}endScen(false)}
function outcome(kind){const o=document.getElementById('mOut');if(!o)return;const sc=S.sc,E=curE(),pct=sc?calcScore():0,d=new Date(),hora=hh(d.getHours())+':'+hh(d.getMinutes()),vivo=kind==='vivo';
 o.className='outc on '+(vivo?'ok':'rip');
 o.innerHTML=`<div class="oc-in"><svg class="oc-ecg" viewBox="0 0 400 80"><path pathLength="1" d="${vivo?'M0 50h40l6-6 6 6h10l4 6 6-40 6 50 5-16h20l10-8 10 8h40l6-6 6 6h10l4 6 6-40 6 50 5-16h20l10-8 10 8h40l6-6 6 6h10l4 6 6-40 6 50 5-16h20l10-8 10 8h22':'M0 50h60l6-6 6 6h10l4 6 6-30 6 36 5-12h20l10-6 10 6h36l4 4 6-14 6 16 5-6h14H400'}"/></svg>
 ${vivo?`<svg class="oc-heart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>`:''}
 <p class="oc-k">${vivo?'Lo lograste':'Fin del código'}</p><h2>${vivo?'Paciente estabilizado':'El paciente falleció'}</h2>
 <p class="oc-s">${vivo?`${E?E.t+' · ':''}tiempo del código ${fmt(S.code)} · puntaje ${pct} de 100`:`Hora de defunción: <b>${hora}</b> · tiempo del código ${fmt(S.code)} · puntaje ${pct} de 100`}</p>
 ${sc&&sc.rand&&E?`<p class="oc-d"><small>Diagnóstico del caso</small>${E.t}</p>`:''}${sc&&sc.fuera?'<p class="oc-t" style="margin-bottom:8px">Se agotaron los 20 minutos.</p>':''}${sc&&E&&(sc.rand||!vivo)?faltoHTML(E):''}
 <p class="oc-t">${vivo?'Buen trabajo de equipo. Revisa tu hoja de código para ver qué puedes hacer todavía mejor.':'En la vida real también pasa, aun cuando todo se hace bien. Revisa tu hoja de código para ver qué cambiar en la próxima.'}</p>
 <div class="oc-b">${sc&&sc.rand?'<button class="mb" id="ocAl">Otro caso aleatorio</button>':''}<button class="mb" id="ocRep" style="color:#ffd60a">Ver el repaso</button><button class="mb" id="ocLog">Ver hoja de código</button><button class="mb" id="ocRe">Repetir escenario</button><button class="mb" id="ocX">Cerrar</button></div></div>`;
 if(S.sound||S.dfxSnd){if(vivo)[[660,0],[880,.16],[1320,.32]].forEach(([f,t])=>tone(f,.22,t,.05));else tone(1000,2.6,0,.035)}
 timers.push(setTimeout(()=>say(vivo?'Paciente estabilizado. Buen trabajo, doctor.':'Hora de defunción, '+hora+'.',1,1),700));
 {const al=$('#ocAl');if(al)al.onclick=()=>{outClose();aleatorio()}}$('#ocLog').onclick=()=>{outClose();wLog()};$('#ocRep').onclick=()=>{outClose();wRepaso()};$('#ocRe').onclick=()=>{outClose();if(sc)startScen(sc.i)};$('#ocX').onclick=outClose}
function outClose(){const o=document.getElementById('mOut');if(o){o.className='outc';o.innerHTML=''}}
function setStress(on){S.stress=on;store.set('monStress',on);toast(on?'Urgencia real activada: el equipo te pedirá indicaciones y el paciente puede empeorar':'Modo tranquilo: sin presión del equipo ni deterioro automático',2800)}

/* Sonido de ambiente de hospital (sintetizado) */
let AMB=null;
function brown(a){if(a._br)return a._br;const n=a.sampleRate*3,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.5}const f=Math.floor(a.sampleRate*.05);for(let i=0;i<f;i++){const k=i/f;d[i]*=k;d[n-1-i]*=k}return a._br=b}
function amTone(f,d,t,v){if(!AMB)return;const a=AMB.a,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.setValueAtTime(v,t+Math.max(.02,d-.03));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(AMB.out);o.start(t);o.stop(t+d+.05)}
function amClick(t,v){if(!AMB)return;const a=AMB.a,s=a.createBufferSource(),bf=a.createBiquadFilter(),g=a.createGain();s.buffer=nbuf(a);bf.type='lowpass';bf.frequency.value=700;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12);s.connect(bf);bf.connect(g);g.connect(AMB.out);s.start(t,Math.random()*.5,.14)}
function ambStart(){if(AMB)return;const a=audio();if(!a)return;const out=a.createGain();out.gain.setValueAtTime(0,a.currentTime);out.gain.linearRampToValueAtTime(1,a.currentTime+1.5);out.connect(a.destination);
 const n=a.createBufferSource();n.buffer=brown(a);n.loop=true;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=240;const g=a.createGain();g.gain.value=.05;n.connect(lp);lp.connect(g);g.connect(out);n.start();
 const m=a.createBufferSource();m.buffer=nbuf(a);m.loop=true;const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=470;bp.Q.value=.8;const mg=a.createGain();mg.gain.value=.007;const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=.21;lg.gain.value=.005;lfo.connect(lg);lg.connect(mg.gain);m.connect(bp);bp.connect(mg);mg.connect(out);m.start();lfo.start();
 AMB={a,out,src:[n,m,lfo],t:[]};
 const evt=()=>{if(!AMB)return;const r=Math.random(),t=a.currentTime+.05;
  if(r<.42){const f=[880,960,1046][Math.floor(Math.random()*3)];[0,.2,.4].forEach(d=>amTone(f,.09,t+d,.01))}
  else if(r<.58){amTone(587,.5,t,.016);amTone(740,.8,t+.48,.016)}
  else if(r<.8){const fq=1500+Math.random()*700;for(let i=0;i<6;i++)amTone(fq,.05,t+i*.55,.005)}
  else for(let i=0;i<6;i++)amClick(t+i*.42+Math.random()*.05,.018);
  AMB.t.push(setTimeout(evt,5000+Math.random()*9000))};AMB.t.push(setTimeout(evt,2200))}
function ambStop(){if(!AMB)return;AMB.t.forEach(clearTimeout);AMB.src.forEach(x=>{try{x.stop()}catch(e){}});try{AMB.out.disconnect()}catch(e){}AMB=null}
function setAmb(on){S.amb=on;store.set('monAmb',on);on?ambStart():ambStop();const b=document.getElementById('mAmb');if(b)b.classList.toggle('on',on);toast(on?'Sonido de hospital encendido':'Sonido de hospital apagado',1500)}

/* Animación de las compresiones con indicador de calidad */
function cprFx(on){const c=document.getElementById('cprFx');if(!c)return;if(!on){c.classList.remove('on');return}
 if(!c.classList.contains('on')){S.cprS=S.code;S.cprN=0}
 c.innerHTML=`<svg viewBox="0 0 120 86"><ellipse cx="60" cy="76" rx="54" ry="10" fill="#1c2430"/><path d="M10 74q50-26 100 0z" fill="#e8c4a0"/><path d="M38 66q22-8 44 0" stroke="#d6a982" stroke-width="1.4" fill="none" class="cpr-chest"/>
  <g class="cpr-h"><path d="M44 6l9 44M76 6l-9 44" stroke="#2f8bff" stroke-width="10" stroke-linecap="round"/><rect x="42" y="47" width="36" height="12" rx="6" fill="#f1cfae"/><rect x="45" y="42" width="30" height="9" rx="4.5" fill="#e3b48c"/></g></svg>
  <div class="cpr-tx"><b id="cprNum">0</b><small>compresiones</small><div class="qbar2"><i id="cprQ"></i></div><span id="cprMsg">Buena calidad</span><button class="mb" id="cprSw">Cambiar compresor</button></div>`;
 c.classList.add('on');document.getElementById('cprSw').onclick=()=>{S.cprS=S.code;addLog('Cambio de compresor');ev('ord',{o:'compresor'});toast('Cambio de compresor en menos de 5 segundos',1800)}}
function cprTick(dt){if(!S.cpr)return;S.cprN=(S.cprN||0)+dt*110/60;if(S._cprT!=null&&S.cprT>S._cprT+60)S.cprS=S.code;S._cprT=S.cprT;
 const q=libro()?96:Math.max(52,100-Math.max(0,(S.code-(S.cprS||0))-75)*.45),n=document.getElementById('cprNum');if(!n)return;
 setTxt('cprNum',String(Math.floor(S.cprN)));const b=document.getElementById('cprQ');if(b){b.style.width=q+'%';b.style.background=q>=85?'#30d158':q>=70?'#ffb020':'#ff453a'}
 setTxt('cprMsg',q>=85?'Buena calidad: 5 a 6 centímetros, 110 por minuto':q>=70?'¡Más fuerte! Llega a 5 centímetros':'Compresor cansado: ¡cambien de compresor!');
 if(q<70&&!S.said.fat){S.said.fat=1;if(S.stress&&S.sc)staff('eq','Doctor, ya me cansé, ¿quién me releva?')}else if(q>=85)S.said.fat=0}

/* Animaciones: presión no invasiva, procedimientos y «todos fuera» */
function nibpFx(){const p=document.getElementById('pfx');if(!p)return;const ok=RD().pulso>0&&S.v.pas!=null,top=ok?S.v.pas+35:170,fin=ok?S.v.pas:0;
 p.innerHTML=`<div class="pfx-in nibp"><svg viewBox="0 0 120 70"><path d="M6 44h74q14 0 24 10" stroke="#e8c4a0" stroke-width="16" stroke-linecap="round" fill="none"/><rect class="cuff" x="24" y="31" width="36" height="26" rx="7" fill="#2f8bff"/><path d="M42 31V14h46" stroke="#8a93a3" stroke-width="2" fill="none"/><circle cx="96" cy="14" r="9" fill="#1d2129" stroke="#8a93a3"/><path class="ndl" d="M96 14l0-6" stroke="#ff453a" stroke-width="1.6" stroke-linecap="round"/></svg><div><small>Presión no invasiva</small><b id="nbN">0</b><span>milímetros de mercurio</span></div></div>`;p.className='pfx on';
 const t0=performance.now(),step=now=>{const e=(now-t0)/1000,n=document.getElementById('nbN');if(!n||!p.classList.contains('on'))return;
  const v=e<1.4?top*e/1.4:e<3.3?top-(top-Math.max(30,fin-25))*(e-1.4)/1.9:fin;n.textContent=e>=3.3?(ok?S.v.pas+'/'+S.v.pad:'Sin lectura'):String(Math.round(v));const nd=p.querySelector('.ndl');if(nd)nd.setAttribute('transform',`rotate(${Math.min(300,v/top*300)} 96 14)`);
  if(e<4.6)requestAnimationFrame(step);else p.className='pfx'};requestAnimationFrame(step)}
const PFX={
 med:`<svg viewBox="0 0 120 70"><path d="M100 35h16" stroke="#cfe6ff" stroke-width="2"/><rect x="24" y="27" width="64" height="16" rx="3" fill="rgba(200,230,255,.18)" stroke="#cfe6ff"/><rect class="liq" x="26" y="29" width="60" height="12" fill="#64d2ff"/><path d="M88 31h10v8H88z" fill="#cfe6ff"/><g class="plg"><rect x="8" y="31" width="18" height="8" fill="#8a93a3"/><rect x="2" y="25" width="6" height="20" rx="2" fill="#aeb4bf"/></g><circle class="dropx" cx="116" cy="35" r="2.4" fill="#64d2ff"/></svg>`,
 o2:`<svg viewBox="0 0 120 70"><circle cx="48" cy="36" r="22" fill="#f1cfae"/><path d="M28 28q20-22 40 0" fill="#3b2e25"/><ellipse class="mask" cx="64" cy="44" rx="13" ry="11" fill="rgba(120,220,160,.55)" stroke="#8fe0b0" stroke-width="1.5"/><path d="M76 48q20 4 36 -10" stroke="#c7e9ff" stroke-width="2" fill="none"/>${[0,1,2].map(i=>`<circle class="bub" cx="${70+i*8}" cy="40" r="2" fill="#c7e9ff" style="animation-delay:${i*.3}s"/>`).join('')}</svg>`,
 bvm:`<svg viewBox="0 0 120 70"><circle cx="40" cy="38" r="22" fill="#f1cfae"/><path d="M20 30q20-22 40 0" fill="#3b2e25"/><ellipse cx="58" cy="46" rx="12" ry="10" fill="rgba(200,200,255,.5)" stroke="#c8c8ff"/><path d="M68 44h8" stroke="#c8c8ff" stroke-width="3"/><ellipse class="bag" cx="94" cy="44" rx="20" ry="12" fill="#8f7ff0"/></svg>`,
 iot:`<svg viewBox="0 0 120 70"><path d="M10 60q8-40 40-44q30-2 38 26" fill="#f1cfae"/><path d="M30 24q10-12 24-8" fill="#3b2e25"/><path class="tube" pathLength="1" d="M112 14L76 30q-10 6-10 16v18" stroke="#f2f2f7" stroke-width="4" fill="none" stroke-linecap="round"/><path class="blade" d="M100 6l-22 26" stroke="#aeb4bf" stroke-width="5" stroke-linecap="round"/></svg>`,
 sga:`<svg viewBox="0 0 120 70"><path d="M10 60q8-40 40-44q30-2 38 26" fill="#f1cfae"/><path d="M30 24q10-12 24-8" fill="#3b2e25"/><path class="tube" pathLength="1" d="M112 14L80 32q-8 6-8 16v12" stroke="#bf5af2" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`};
function pfx(kind,label){const p=document.getElementById('pfx');if(!p||!PFX[kind])return;clearTimeout(pfx.t);
 p.innerHTML=`<div class="pfx-in ${kind}">${PFX[kind]}<div><small>${kind==='med'?'Administrando':'Procedimiento'}</small><b class="pl">${escX(String(label||'').split(' · ')[0])}</b></div></div>`;p.className='pfx on';pfx.t=setTimeout(()=>{p.className='pfx'},kind==='iot'?5200:2800)}
function clearFx(){const c=document.getElementById('mClear');if(c){c.classList.remove('on');void c.offsetWidth;c.classList.add('on');timers.push(setTimeout(()=>c.classList.remove('on'),1100))}if(S.voz&&'speechSynthesis' in window){try{speechSynthesis.cancel()}catch(e){}}say('¡Todos fuera!',1,1.25)}

/* ---------- Versión 1.7: 12 casos nuevos, evolución continua, avisos del equipo, panel de órdenes y caso aleatorio ---------- */
/* Medicamentos y procedimientos nuevos */
Object.assign(DOSIS,{
 'Adrenalina intramuscular':[['adrIM','Anafilaxia: 0.5 miligramos en el muslo','0.01 miligramos por kilogramo en la cara anterolateral del muslo, máximo 0.5 miligramos en el adulto. Repetir cada 5 a 15 minutos si no mejora. Es el primer medicamento de la anafilaxia.']],
 'Furosemida':[['furo','40 miligramos','40 miligramos intravenoso si no tomaba diurético; si ya lo tomaba, el doble de su dosis oral diaria. Para la congestión del edema pulmonar, junto con vasodilatador y presión positiva.']],
 'Nitroglicerina en infusión':[['nitroInf','Infusión','Iniciar con 10 a 20 microgramos por minuto y subir según la presión, hasta 200. En la insuficiencia cardiaca aguda se considera con presión sistólica mayor de 110. Contraindicada con sistólica menor de 90 o infarto del ventrículo derecho.']],
 'Cloruro de potasio en infusión':[['kcl','Infusión: nunca en bolo','10 a 20 miliequivalentes por hora con monitor continuo, de preferencia por vía central cuando la solución es concentrada. Con potasio menor de 2 y cambios en el electrocardiograma o parálisis puede llegar a 40 por hora, con mucha cautela. Con potasio mayor de 2.5 no pases de 10 por hora. Corrige también el magnesio.']],
 'Concentrado eritrocitario':[['ce','2 unidades','2 unidades en la hemorragia grave con choque, junto con el control del sangrado. En el niño, 10 mililitros por kilogramo.']],
 'Antibiótico de amplio espectro':[['abx','Primera dosis según el foco','En el choque séptico, de inmediato y de preferencia en la primera hora, después de tomar cultivos si eso no lo retrasa.']],
 'Descompresión con aguja':[['desc','Neumotórax a tensión','Aguja larga, de unos 7 centímetros, en el segundo espacio intercostal, línea medioclavicular, o en el quinto espacio, línea axilar media. En el lado izquierdo prefiere el segundo espacio, por el riesgo de lesionar el corazón. Es clínico: no esperes la radiografía. Después, sonda pleural.']],
 'Recalentamiento activo':[['recal','Hipotermia','Retirar la ropa mojada, aire caliente forzado y soluciones tibias. Con menos de 28 grados, inestabilidad o paro, considera soporte extracorpóreo. Mueve al paciente con suavidad.']]
});
Object.assign(DS,{
 adrIM:{u:'miligramos',a:[.5,.3,.5,1],p:[.01,.008,.012,.03],pmax:.3,v:['Intramuscular en el muslo'],st:.1},
 furo:{u:'miligramos',a:[40,40,80,250],p:[1,.5,1,4],pmax:40,v:['Intravenosa'],st:10},
 ce:{u:'unidades',up:'mililitros',a:[2,1,4,10],p:[10,8,15,30],v:['Intravenosa'],st:1}
});
Object.assign(PED_TXT,{adrIM:'0.01 miligramos por kilogramo en el muslo, máximo 0.3 miligramos antes de la pubertad. Repetir cada 5 a 15 minutos.',furo:'1 miligramo por kilogramo.',ce:'10 mililitros por kilogramo.'});
PUMPD.push({k:'nitroInf',n:'Nitroglicerina',prep:'50 miligramos en 250 mililitros (200 microgramos por mililitro)',c:200,bag:250,u:'microgramos por minuto',r:[10,200,400]},
 {k:'kcl',n:'Cloruro de potasio',prep:'40 miliequivalentes en 500 mililitros (0.08 miliequivalentes por mililitro)',c:.08,bag:500,u:'miliequivalentes por hora',h:1,r:[10,40,40]});
Object.assign(INF,{nitroInf:10,kcl:11});
{const g=n=>MEDS.find(x=>x[0]===n)[1];g('Infusiones (bomba)').push('Nitroglicerina en infusión','Cloruro de potasio en infusión');g('Otros').unshift('Adrenalina intramuscular','Furosemida','Concentrado eritrocitario','Antibiótico de amplio espectro')}

/* Ayudas para los casos con evolución continua.
   x = gravedad: 0 recuperado, 1 como llegó, 2 paro. Baja con el tratamiento correcto y sube sin él. */
const dio=k=>S.ev.some(e=>e.k==='med'&&e.m===k&&e.lvl!=='baja');
const mlLiq=()=>S.ev.reduce((a,e)=>a+(e.k==='med'&&e.m==='liq'&&e.amt?e.amt:0),0)+(S.fluid||0);
const corre=k=>S.pump.some(c=>c.on&&c.d>=0&&PUMPD[c.d].k===k&&(pumpDose(c)||{}).lvl!=='baja');
const ventila=()=>!!(S.vent&&!S.esoph);
const vit=(fc,pas,pad,sat,co2,fr,temp)=>({fc,pas,pad,sat,co2,fr,temp});
const casoX=(n,def,p,pulso)=>function(){const x={n,def:D_(def),p:{...p},v:{...this.x.ini},pulso:pulso||.75,alta:true};S.sc.ext=x;S.sc.x=1;goTo(null,null,x,true)};
const alTerminar=(t,p,f)=>[t,p,()=>!pulseless()&&f()];

const ESC17=[
 {id:'anaf',t:'Choque anafiláctico',d:'Adrenalina intramuscular sin demora, oxígeno y volumen.',
  pac:'Mujer de 34 años. Diez minutos después de recibir ceftriaxona presenta ronchas, voz ronca, sibilancias y mareo. Presión de 74 sobre 40, saturación de 88 %.',
  causa:['toxicos','hipovolemia'],pistas:{toxicos:'La reacción empezó minutos después de la ceftriaxona: suspéndela.',hipovolemia:'El choque es por vasodilatación y fuga de líquido: además de la adrenalina necesita volumen.',neumotorax:'Sibilancias en ambos lados; ruidos respiratorios presentes.',tep:'Ronchas, voz ronca y sibilancias no se explican por una embolia.'},
  labs:{gaso:{ph:7.29,pco2:48,po2:56,lac:3.9}},
  x:{ini:vit(134,74,40,88,44,30,36.7),bien:vit(98,112,70,97,38,18,36.7),mal:vit(152,48,26,66,62,10,36.6),tm:170,tb:75,paro:'Actividad eléctrica sin pulso',
   adre:()=>dio('adrIM')||corre('adrInf')||S.adr>0,
   cura(){return(this.adre()?.8:0)+(mlLiq()>=500?.15:0)+(S.o2>=7||ventila()?.1:0)},piso(){return this.adre()?0:1}},
  start:casoX('Taquicardia sinusal','taqui_sinusal',{rate:134},.6),
  items:[['Adrenalina intramuscular en los primeros 2 minutos',35,()=>{const t=medT(['adrIM'],1);return t!=null&&t<=125}],
   ['Dosis intramuscular correcta: 0.3 a 0.5 miligramos',15,()=>medT(['adrIM'])!=null],
   ['Oxígeno con mascarilla con reservorio',10,()=>!!first('o2')||!!first('vent')],
   ['Bolo de solución cristaloide',15,()=>mlLiq()>=500],
   ['Sin adrenalina de paro (1 miligramo intravenoso) en un paciente con pulso',10,()=>!S.ev.some(e=>e.k==='med'&&e.m==='adr1'&&!e.pl)],
   alTerminar('Presión sistólica de 90 o más al terminar',15,()=>(S.v.pas||0)>=90)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'neumo',t:'Neumotórax a tensión',d:'Diagnóstico clínico y descompresión inmediata, antes de la radiografía.',
  pac:'Hombre de 26 años con herida por arma punzocortante en el hemitórax derecho. Disnea intensa, yugulares ingurgitadas, tráquea desviada a la izquierda y ausencia de ruidos respiratorios del lado derecho. Presión de 80 sobre 50, saturación de 82 %.',
  causa:['neumotorax'],pistas:{neumotorax:'Sin ruidos respiratorios y con timpanismo del lado derecho, tráquea desviada e hipotensión.',hipovolemia:'Sangrado externo escaso y yugulares ingurgitadas: la hemorragia no es la causa principal.',taponamiento:'Ruidos cardiacos presentes y sin derrame pericárdico en el ultrasonido.'},
  labs:{gaso:{ph:7.22,pco2:58,po2:48,lac:4.4},bh:{hb:12.8}},
  x:{ini:vit(136,80,50,82,50,36,36.5),bien:vit(98,118,74,96,38,20,36.5),mal:vit(150,46,28,58,64,12,36.4),tm:150,tb:30,paro:'Actividad eléctrica sin pulso',cura:()=>dio('desc')?1:0,piso:()=>dio('desc')?0:1},
  start:casoX('Taquicardia sinusal','taqui_sinusal',{rate:136},.55),
  items:[['Identificar la causa: neumotórax a tensión',20,()=>causaOk()],
   ['Descompresión con aguja en los primeros 3 minutos',40,()=>{const t=medT(['desc'],1);return t!=null&&t<=185}],
   ['Oxígeno suplementario',10,()=>!!first('o2')||!!first('vent')],
   ['Sin presión positiva antes de descomprimir',15,()=>{const v=first('vent'),t=medT(['desc'],1);return!v||(t!=null&&t<=v.t)||!!S.sc.paroAt&&S.sc.paroAt<=v.t}],
   alTerminar('Presión sistólica de 90 o más al terminar',15,()=>(S.v.pas||0)>=90)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'eap',t:'Edema agudo pulmonar hipertensivo',d:'Presión positiva no invasiva, nitroglicerina y diurético.',
  pac:'Mujer de 71 años, hipertensa, que suspendió su tratamiento. Despierta de madrugada con falta de aire, no tolera acostarse y tiene tos con espuma rosada. Estertores en ambos pulmones. Presión de 214 sobre 118, saturación de 82 %.',
  causa:['hipoxia'],pistas:{hipoxia:'La hipoxemia es por líquido en los alveolos: presión positiva, vasodilatador y diurético.',coronaria:'Sin dolor torácico. Toma un electrocardiograma y troponina para descartar un infarto como desencadenante.',hipovolemia:'Está congestionada: no le pases volumen.'},
  labs:{gaso:{ph:7.27,pco2:50,po2:50,lac:3.1},trop:{t:.03}},
  x:{ini:vit(122,214,118,82,48,36,36.6),bien:vit(90,142,82,96,38,20,36.6),mal:vit(138,96,54,60,70,9,36.6),tm:260,tb:80,paro:'Asistolia',
   cura:()=>(S.cpap||ventila()?.45:S.o2>=7?.15:0)+(corre('nitroInf')?.4:dio('nitro')?.3:0)+(dio('furo')?.2:0),piso:()=>corre('nitroInf')||dio('nitro')?0:.55},
  start:casoX('Taquicardia sinusal','hvi',{rate:122},1),
  items:[['Presión positiva no invasiva',25,()=>!!first('cpap')||!!first('vent')],
   ['Nitroglicerina sublingual o en infusión',25,()=>medT(['nitro','nitroInf'],1)!=null],
   ['Furosemida intravenosa',15,()=>medT(['furo'],1)!=null],
   ['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Sin bolos de líquidos, diltiazem ni metoprolol',10,()=>medT(['liq','dilt','meto'],1)==null],
   alTerminar('Saturación de 92 % o más y sistólica menor de 170 al terminar',15,()=>(S.v.sat||0)>=92&&(S.v.pas||0)<170)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'sepsis',t:'Choque séptico',d:'Antibiótico temprano, cristaloides y norepinefrina para una presión media de 65.',
  pac:'Hombre de 56 años con diabetes. Fiebre, escalofríos y ardor al orinar de 3 días; hoy está confuso y con la piel marmórea. Temperatura de 39.3 grados. Presión de 76 sobre 40, saturación de 92 %.',
  causa:['acidosis','hipovolemia'],pistas:{acidosis:'Lactato alto por mala perfusión: mejora al tratar la infección y la presión.',hipovolemia:'Vasodilatación y fuga capilar: necesita cristaloides y después vasopresor.',tep:'Fiebre con foco urinario; ultrasonido sin dilatación del ventrículo derecho.'},
  labs:{gaso:{ph:7.28,pco2:29,po2:74,hco3:14,lac:5.2},bh:{leu:21.4,hb:12.9,pl:128},gluc:{g:246}},
  x:{ini:vit(126,76,40,92,28,28,39.3),bien:vit(96,112,64,96,36,20,38.2),mal:vit(146,46,22,78,20,34,39.8),tm:330,tb:100,paro:'Actividad eléctrica sin pulso',
   cura:()=>.4*Math.min(1,mlLiq()/(27*S.peso))+(corre('norepi')?.4:0)+(dio('abx')?.25:0),piso:()=>corre('norepi')?0:.6},
  start:casoX('Taquicardia sinusal','taqui_sinusal',{rate:126},.7),
  items:[['Antibiótico de amplio espectro en los primeros minutos',25,()=>{const t=medT(['abx'],1);return t!=null&&t<=420}],
   ['Cristaloides: al menos 30 mililitros por kilogramo',25,()=>mlLiq()>=27*S.peso],
   ['Norepinefrina para una presión media de 65 o más',20,()=>medT(['norepi'])!=null],
   ['Gasometría con lactato',10,()=>S.ev.some(e=>e.k==='labreq'&&e.k2==='gaso')],
   alTerminar('Presión media de 65 o más al terminar',20,()=>(pam()||0)>=65)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'opio',t:'Intoxicación por opioides',d:'Respira muy poco pero tiene pulso: ventilar primero y dar naloxona.',
  pac:'Hombre de 23 años encontrado inconsciente en un baño. Pupilas puntiformes, labios azules y 4 respiraciones por minuto. Tiene pulso. Presión de 98 sobre 60, saturación de 72 %.',
  causa:['toxicos','hipoxia'],pistas:{toxicos:'Pupilas puntiformes, inconsciencia y respiración muy lenta: cuadro típico de opioides.',hipoxia:'La hipoxia es porque casi no respira: ventila antes de esperar el antídoto.',hipotermia:'Temperatura de 35.8 grados.'},
  labs:{gaso:()=>ventila()?{ph:7.33,pco2:46,po2:88}:{ph:7.08,pco2:88,po2:40,lac:3.6},gluc:{g:92}},
  x:{ini:vit(54,98,60,72,84,4,35.8),bien:vit(84,116,72,97,40,14,36),mal:vit(30,58,34,44,98,0,35.6),tm:130,tb:45,paro:'Asistolia',
   cura:()=>(ventila()?.75:0)+(dio('nalox')?.4:0),piso:()=>dio('nalox')?0:.35},
  start:casoX('Bradicardia sinusal','bradi_sinusal',{rate:54},.85),
  items:[['Ventilar con bolsa-válvula-mascarilla en el primer minuto',30,()=>{const e=first('vent');return e&&e.t<=65}],
   ['Naloxona en dosis correcta',25,()=>medT(['nalox'])!=null],
   ['Identificar la causa: tóxicos',10,()=>S.causas.has('toxicos')],
   ['Glucosa capilar en el paciente inconsciente',10,()=>S.ev.some(e=>e.k==='labreq'&&e.k2==='gluc')],
   ['Sin compresiones ni descargas mientras tiene pulso',10,()=>{const c=first('cpr'),h=first('shock'),p=S.sc.paroAt;return(!c||(p!=null&&c.t>=p))&&(!h||(p!=null&&h.t>=p))}],
   alTerminar('Saturación de 94 % o más y 10 respiraciones o más al terminar',15,()=>(S.v.sat||0)>=94&&(S.v.fr||0)>=10)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'hipok',t:'Hipopotasemia grave',d:'Ondas U y QT largo: potasio en infusión y magnesio antes de que llegue la arritmia.',
  pac:'Mujer de 45 años que toma furosemida y lleva 4 días con vómito. Debilidad en las piernas, calambres y palpitaciones. Presión de 106 sobre 64, saturación de 97 %.',
  causa:['potasio'],pistas:{potasio:'Vómito y diurético de asa: potasio de 1.9 y magnesio de 1.2.',toxicos:'No toma otros fármacos que alarguen el QT.',coronaria:'Sin dolor torácico; troponina normal.'},
  labs:{elec:{mg:1.2},gaso:{ph:7.52,pco2:46,hco3:37}},
  x:{ini:vit(92,106,64,97,44,16,36.6),bien:vit(80,116,72,98,40,14,36.6),mal:vit(104,92,56,96,44,18,36.6),tm:260,tb:90,paro:'Torsade de pointes',
   cura:()=>(corre('kcl')?.8:0)+(dio('mg')?.3:0),piso:()=>corre('kcl')?0:.6,
   param:(x,p)=>{p.k=+(x<=1?3.4-1.5*x:1.9-.3*(x-1)).toFixed(1);S.kReal=p.k;return p.k}},
  start(){S.kReal=1.9;casoX('Hipopotasemia con ondas U','hipok',{rate:92,k:1.9},1).call(this)},
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Electrolitos séricos',15,()=>S.ev.some(e=>e.k==='labreq'&&e.k2==='elec')],
   ['Identificar la causa: hipopotasemia',10,()=>causaOk()],
   ['Cloruro de potasio en infusión a 10 a 20 miliequivalentes por hora (hasta 40 con vigilancia estrecha)',30,()=>medT(['kcl'])!=null],
   ['Sulfato de magnesio',15,()=>medT(['mg'],1)!=null],
   ['Sin insulina, salbutamol ni bicarbonato: bajan más el potasio',10,()=>medT(['insul','salbu','bicar'],1)==null],
   ['Evitar la arritmia ventricular',10,()=>S.sc.paroAt==null]],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'mob2',t:'Bloqueo de segundo grado Mobitz II con síncope',d:'El bloqueo está por debajo del nodo: marcapasos sin esperar a la atropina.',
  pac:'Hombre de 74 años con dos desmayos hoy. Está pálido, sudoroso y mareado. Presión de 84 sobre 50, saturación de 94 %.',
  causa:['coronaria'],pistas:{coronaria:'Sin dolor; pide troponina. El bloqueo por debajo del nodo puede deberse a isquemia o a degeneración del sistema de conducción.',potasio:'Potasio de 4.3: no explica el bloqueo.',toxicos:'No toma betabloqueadores, calcioantagonistas ni digoxina.'},
  labs:{elec:{k:4.3},trop:{t:.03}},
  start:()=>goTo('Bloqueo auriculoventricular de segundo grado Mobitz II',{fc:44,pas:84,pad:50,sat:94},null,true),
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Marcapasos transcutáneo con captura, o infusión de adrenalina o dopamina en dosis correcta',35,()=>!!first('capture')||medT(['adrInf','dopa'])!=null],
   ['Hacerlo en los primeros 5 minutos',15,()=>{const c=first('capture'),m=medT(['adrInf','dopa']),t=c?c.t:m;return t!=null&&t<=300}],
   ['Sedación y analgesia para el marcapasos',10,()=>!first('capture')||medT(['sedac'])!=null],
   ['Sin medicamentos que frenan el nodo',10,()=>medT(['aden6','aden12','meto','dilt','digox','amio150'],1)==null],
   alTerminar('Presión sistólica de 90 o más al terminar',20,()=>(S.v.pas||0)>=90)],
  fin:()=>(S.capture||S.infusion)&&(S.v.pas||0)>=90},
 {id:'fa_in',t:'Fibrilación auricular inestable',d:'Cardioversión sincronizada con al menos 200 joules.',
  pac:'Hombre de 69 años con palpitaciones desde hace 2 horas. Ahora tiene dolor opresivo en el pecho, está confuso y con la piel fría. Presión de 78 sobre 46, saturación de 92 %.',
  causa:['coronaria'],pistas:{coronaria:'El dolor apareció con la frecuencia tan alta; pide troponina después de estabilizarlo.',potasio:'Potasio de 4.0 y magnesio de 1.9.',tep:'Ultrasonido sin dilatación del ventrículo derecho.'},
  labs:{elec:{k:4,mg:1.9},trop:{t:.09}},
  start:()=>goTo('Fibrilación auricular',{fc:172,pas:78,pad:46,sat:92,fr:24},null,true),
  items:[['Sedación antes de la cardioversión',10,()=>{const s=medT(['sedac']),c=first('shock');return s!=null&&(!c||s<=c.t)}],
   ['Cardioversión sincronizada',25,()=>!!first('shock',e=>e.sync)],
   ['Energía inicial de 200 J o más',20,()=>{const e=first('shock',e=>e.sync);return!!e&&e.J>=200}],
   ['Cardioversión en los primeros 3 minutos',15,()=>{const e=first('shock',e=>e.sync);return e&&e.t<=180}],
   ['Sin descargas no sincronizadas',10,()=>!first('shock',e=>!e.sync&&e.r==='Fibrilación auricular')],
   ['Conversión a ritmo sinusal',20,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'hipov',t:'Choque hemorrágico por embarazo ectópico roto',d:'Sangre, volumen mientras llega y cirugía: el vasopresor no sustituye la hemoglobina.',
  pac:'Mujer de 29 años con 7 semanas de retraso menstrual. Dolor abdominal intenso de inicio súbito y un desmayo. Está pálida, fría y con el abdomen rígido. Presión de 68 sobre 38, saturación de 95 %.',
  causa:['hipovolemia'],pistas:{hipovolemia:'Prueba de embarazo positiva y líquido libre en el ultrasonido abdominal: sangrado activo. Avisa a quirófano.',tep:'Sin disnea; ventrículo derecho de tamaño normal en el ultrasonido.',acidosis:'Lactato alto por el choque.'},
  labs:{bh:{hb:5.9,leu:13.1,pl:188},gaso:{ph:7.25,pco2:28,po2:92,hco3:13,lac:6.3}},
  x:{ini:vit(142,68,38,95,26,28,36.1),bien:vit(104,106,66,98,36,18,36.3),mal:vit(160,40,20,84,14,36,35.6),tm:210,tb:80,paro:'Actividad eléctrica sin pulso',
   cura:()=>(dio('ce')?.75:0)+.3*Math.min(1,mlLiq()/1000),piso:()=>dio('ce')?0:.75},
  start:casoX('Taquicardia sinusal','taqui_sinusal',{rate:142},.5),
  items:[['Identificar la causa: hipovolemia',15,()=>causaOk()],
   ['Concentrado eritrocitario',35,()=>medT(['ce'],1)!=null],
   ['Bolo de cristaloide mientras llega la sangre',15,()=>mlLiq()>=250],
   ['Biometría hemática',10,()=>S.ev.some(e=>e.k==='labreq'&&e.k2==='bh')],
   ['Sin nitroglicerina, furosemida ni betabloqueador',10,()=>medT(['nitro','nitroInf','furo','meto','dilt'],1)==null],
   alTerminar('Presión sistólica de 90 o más al terminar',15,()=>(S.v.pas||0)>=90)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'hipot',t:'Hipotermia grave',d:'Onda J de Osborn: recalentar y mover con suavidad antes que cualquier fármaco.',
  pac:'Hombre de 58 años encontrado en la calle de madrugada, con la ropa mojada. Está somnoliento, rígido y ya no tiembla. Temperatura central de 27.4 grados. Presión de 80 sobre 48, saturación de 90 %.',
  causa:['hipotermia'],pistas:{hipotermia:'Temperatura central de 27.4 grados y onda J de Osborn en el trazo.',toxicos:'Aliento alcohólico; la hipotermia explica el cuadro.',potasio:'Potasio de 3.6.'},
  labs:{elec:{k:3.6},gluc:{g:74},gaso:{ph:7.3,pco2:34,po2:68,lac:2.9}},
  x:{ini:vit(36,80,48,90,28,7,27.4),bien:vit(62,108,66,96,36,13,33.4),mal:vit(26,52,30,76,20,4,25.2),tm:300,tb:110,paro:'Fibrilación ventricular',cura:()=>dio('recal')?1:.1*Math.min(1,mlLiq()/500),piso:()=>dio('recal')?0:.95},
  start:casoX('Bradicardia sinusal','hipotermia',{rate:36},.8),
  items:[['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Identificar la causa: hipotermia',15,()=>causaOk()],
   ['Recalentamiento activo',35,()=>medT(['recal'],1)!=null],
   ['Soluciones tibias intravenosas',10,()=>mlLiq()>=250],
   ['Sin atropina ni marcapasos antes de recalentar',10,()=>{const r=medT(['recal'],1),a=medT(['atrop'],1),p=first('pace_on');return(a==null||(r!=null&&a>=r))&&(!p||(r!=null&&p.t>=r))}],
   alTerminar('Temperatura de 32 grados o más al terminar',20,()=>(S.v.temp||0)>=32)],
  fin:()=>!!(S.sc&&S.sc.ok)},
 {id:'p_ahog',ped:true,peso:16,t:'Niña en paro por ahogamiento',d:'Pediátrico, 16 kilogramos: el paro es por hipoxia. Puedes empezar por las ventilaciones, sin retrasar las compresiones.',
  pac:'Niña de 4 años y 16 kilogramos rescatada de una alberca. No responde, no respira y no tiene pulso. Su papá le dio respiraciones en el camino.',
  causa:['hipoxia'],pistas:{hipoxia:'Inmersión en la alberca: el paro es por falta de oxígeno. Sin ventilación no regresa el pulso.',hipotermia:'Temperatura de 34.6 grados.',potasio:'Electrolitos normales.'},
  labs:{gaso:()=>ventila()?{ph:7.18,pco2:48,po2:84,lac:7.1}:{ph:6.98,pco2:82,po2:34,lac:9.4},gluc:{g:168}},
  x:{ini:vit(118,84,48,86,52,20,34.6),bien:vit(122,96,58,97,40,24,35.4),mal:vit(60,50,28,60,70,4,34.4),tm:150,tb:50,paro:'Asistolia',cura:()=>ventila()?1:0},
  start(){S.sc.ext={n:'Taquicardia sinusal',def:D_('taqui_sinusal'),p:{rate:122},v:{...this.x.ini},pulso:.85};S.sc.x=1;S.sc.paroAt=0;goTo('Asistolia',null,null,true)},
  items:[['Iniciar en los primeros 10 segundos, con ventilaciones o con compresiones, y comprimir antes de 30 segundos',15,()=>{const c=first('cpr'),v=first('vent');return!!c&&c.t<=30&&(c.t<=10||!!v&&v.t<=10)}],
   ['Ventilar con oxígeno en el primer minuto',30,()=>{const e=first('vent');return e&&e.t<=65}],
   ['Adrenalina 0.01 miligramos por kilogramo (0.16 miligramos) en los primeros 5 minutos',20,()=>{const t=medT(['adr1']);return t!=null&&t<=300}],
   ['No desfibrilar la asistolia',10,()=>!first('shock')],
   ['Identificar la causa: hipoxia',10,()=>causaOk()],
   ['Retorno de la circulación espontánea',15,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')&&!!(S.sc&&S.sc.ok)},
 {id:'p_desh',ped:true,peso:9,t:'Lactante con choque hipovolémico por diarrea',d:'Pediátrico, 9 kilogramos: bolos por peso, revalorar cada vez y buscar hipoglucemia.',
  pac:'Lactante de 10 meses y 9 kilogramos con vómito y diarrea de 2 días. Está somnoliento, con ojos hundidos, llanto sin lágrimas, piel fría y llenado capilar de 5 segundos. Presión de 60 sobre 32, saturación de 95 %.',
  causa:['hipovolemia'],pistas:{hipovolemia:'Pérdidas por diarrea y vómito, llenado capilar de 5 segundos y pulsos débiles: bolos de cristaloide por peso.',acidosis:'Acidosis metabólica por las pérdidas y la mala perfusión; mejora con volumen.',potasio:'Potasio de 3.2: se corrige después de que orine.'},
  labs:{gluc:()=>({g:dio('gluc')?104:41}),elec:{k:3.2,na:133},gaso:{ph:7.2,pco2:26,po2:88,hco3:10,lac:4.8}},
  x:{ini:vit(188,60,32,95,28,50,37.4),bien:vit(138,88,52,98,36,32,37.2),mal:vit(206,40,20,82,20,18,36.8),tm:240,tb:70,paro:'Actividad eléctrica sin pulso',
   cura:()=>Math.min(1,mlLiq()/(38*S.peso)),piso:()=>dio('gluc')?0:.3},
  start:casoX('Taquicardia sinusal','taqui_sinusal',{rate:188},.6),
  items:[['Primer bolo de 10 a 20 mililitros por kilogramo en los primeros 3 minutos',30,()=>{const t=medT(['liq']);return t!=null&&t<=185}],
   ['Revalorar y repetir el bolo',20,()=>S.ev.filter(e=>e.k==='med'&&e.m==='liq').length>=2],
   ['Glucosa capilar',15,()=>S.ev.some(e=>e.k==='labreq'&&e.k2==='gluc')],
   ['Corregir la hipoglucemia con glucosa al 10 %',15,()=>medT(['gluc'],1)!=null],
   ['Sin vasopresor antes del volumen',5,()=>{const v=medT(['norepi','adrInf','dopa'],1),l=medT(['liq'],1);return v==null||(l!=null&&l<=v)}],
   alTerminar('Presión sistólica de 75 o más al terminar',15,()=>(S.v.pas||0)>=75)],
  fin:()=>!!(S.sc&&S.sc.ok)}
];
ESC.splice(ESC.findIndex(e=>e.ped),0,...ESC17.filter(e=>!e.ped));ESC.push(...ESC17.filter(e=>e.ped));
Object.assign(MMD,{
 anaf:{lugar:'Piso de ginecología',vid:'cama',signos:['Ronchas en el tronco','Voz ronca','Sibilancias','Mareo'],pulm:'sibilancias'},
 neumo:{lugar:'Sala de urgencias',vid:'camilla',signos:['Disnea intensa','Yugulares ingurgitadas','Tráquea desviada','Herida en el hemitórax derecho'],pulm:'abolidos'},
 eap:{lugar:'Sala de urgencias',vid:'camilla',signos:['Ortopnea','Espuma rosada','Diaforesis'],pulm:'crepitantes',cor:'s3'},
 sepsis:{lugar:'Sala de urgencias',vid:'camilla',signos:['Fiebre','Confusión','Piel marmórea','Llenado capilar de 4 segundos']},
 opio:{lugar:'Sala de urgencias',vid:'camilla',signos:['Inconsciente','Pupilas puntiformes','Cianosis','Respiración muy lenta']},
 hipok:{lugar:'Sala de urgencias',vid:'camilla',signos:['Debilidad en las piernas','Calambres','Palpitaciones']},
 mob2:{lugar:'Sala de urgencias',vid:'camilla',signos:['Palidez','Diaforesis','Mareo']},
 fa_in:{lugar:'Sala de urgencias',vid:'camilla',signos:['Dolor torácico','Confusión','Piel fría','Pulso irregular']},
 hipov:{lugar:'Sala de urgencias',vid:'camilla',signos:['Palidez','Piel fría','Abdomen rígido','Llenado capilar de 5 segundos']},
 hipot:{lugar:'Sala de urgencias',vid:'camilla',signos:['Somnolencia','Rigidez','Piel fría y pálida','Ropa mojada']},
 p_ahog:{lugar:'Urgencias pediátricas',vid:'colapso',signos:['Inconsciente','No respira','Sin pulso','Piel mojada y fría'],pulm:'crepitantes'},
 p_desh:{lugar:'Urgencias pediátricas',vid:'lactante',signos:['Somnolencia','Ojos hundidos','Mucosas secas','Llenado capilar de 5 segundos']}
});

/* Evolución continua: cada medio segundo la gravedad sube o baja según lo que ya se hizo */
const casoConX=()=>{const E=curE();return E&&E.x&&S.sc&&!S.sc.done?E:null};
const entre=(a,b,k)=>a+(b-a)*k;
function x17Pinta(sc,X){const x=sc.x,A=x<=1?X.bien:X.ini,B=x<=1?X.ini:X.mal,k=x<=1?x:x-1,j=sc.jit||{};
 ['pas','pad','sat','co2','fr'].forEach(q=>{S.v[q]=Math.max(0,Math.round(entre(A[q],B[q],k)+(j[q]||0)))});S.v.sat=Math.min(100,S.v.sat);S.v.temp=+entre(A.temp,B.temp,k).toFixed(1);
 if(!S.capture)setRate(Math.round(entre(A.fc,B.fc,k)+(j.fc||0)));
 if(X.param&&S.extra&&S.extra===sc.ext){const p=sc.ext.p,q=X.param(x,p);if(sc.pv==null)sc.pv=q;if(Math.abs(q-sc.pv)>=.3){sc.pv=q;const v={...S.v};startGen(S.t);Object.assign(S.v,v)}}}
function x17Tick(sc){const E=casoConX();if(!E)return;const X=E.x,dt=Math.max(0,Math.min(2,S.code-(sc.xt==null?S.code:sc.xt)));sc.xt=S.code;const c=Math.max(0,X.cura());sc.c=c;
 if(S.transito>S.t)return;
 if(pulseless()){if(sc.paroAt==null)sc.paroAt=S.code;sc.volvio=0;
  if(S.cpr&&c>=.6&&S.adr>0&&!C_DESF.has(NOM())){sc.rc=(sc.rc||0)+dt;if(sc.rc>(libro()?25:40)){sc.rc=0;rosc('Taquicardia sinusal')}}return}
 if(sc.paroAt!=null&&!sc.volvio){sc.volvio=1;sc.x=c>=.6?.85:1.15;later(3,()=>{if(!pulseless()&&S.sc===sc&&!S.capture){goTo(null,null,sc.ext,true);sc.pv=null;x17Pinta(sc,X)}})}
 const lento=libro()?1.35:1,sube=1/(X.tm*lento);
 let v=c>=.95?-1/X.tb:c>=.5?-(c-.25)/X.tb:c>0?sube*(1-2*c):sube;
 const piso=X.piso?X.piso():0;if(v<0&&sc.x<=piso)v=0;if(v>0&&!S.stress)v=0;
 sc.x=Math.max(v<0?Math.min(piso,sc.x):0,Math.min(2,sc.x+v*dt));x17Pinta(sc,X);nums();
 if(sc.x<=.06)sc.ok=1;
 if(sc.x>=2&&!sc.cayo){sc.cayo=1;later(60,()=>{sc.cayo=0});if(C_DESF.has(X.paro))S.libroShocks=1;goTo(X.paro);ev('aviso',{m:'Sin el tratamiento de la causa, el paciente cayó en paro'})}}
const peor=(d,m)=>{const sc=S.sc;if(sc&&sc.x!=null)sc.x=Math.min(1.9,sc.x+d);if(m)err(m)};

/* Efecto de los medicamentos nuevos y respuesta dentro de los casos con evolución continua */
function v17Med(key,n,pl,flash){const E=casoConX(),id=S.sc&&!S.sc.done&&S.sc.id;
 switch(key){
 case'adrIM':if(pl){err('En el paro la adrenalina es intravenosa o intraósea, no intramuscular');return true}
  if(id!=='anaf'){ev('aviso',{m:'Adrenalina intramuscular sin datos de anafilaxia'});if(!E){setRate(Math.min(170,(S.hr||80)+12));bp(12)}}return true;
 case'desc':if(id==='neumo'){flash('Sale aire a presión: el tórax vuelve a moverse de los dos lados. Sigue la sonda pleural.');return true}err('Descompresión sin datos de neumotórax a tensión: riesgo de provocar uno');return true;
 case'recal':if(id!=='hipot')ev('aviso',{m:'Recalentamiento sin hipotermia que lo justifique'});else flash('El recalentamiento toma horas; aquí el tiempo va acelerado');return true;
 case'furo':if((S.v.pas||120)<90&&!pl){peor(.3,'Furosemida con hipotensión: baja más la presión');if(!E)bp(-15);return true}if(id!=='eap'&&!E)bp(-5);if(id==='hipok')peor(.3,'La furosemida hace perder más potasio');return true;
 case'ce':if(id!=='hipov'&&!pl)ev('aviso',{m:'Transfusión sin hemorragia ni anemia que la justifique'});if(!E)bp(6);return true;
 case'abx':if(id!=='sepsis')ev('aviso',{m:'Antibiótico sin foco infeccioso evidente'});return true}
 if(pl&&id==='hipot'&&(key==='adr1'||key==='amio300')&&(S.v.temp||36)<30)ev('aviso',{m:'Con menos de 30 grados puede diferirse la '+(key==='adr1'?'adrenalina':'amiodarona')+' hasta recalentar'});
 if(!E||pl)return false;
 if(id==='hipok'&&['insul','salbu','bicar'].includes(key)){peor(.4,'Mete más potasio a la célula: empeora la hipopotasemia');return true}
 if(id==='eap'&&key==='liq'){peor(.35,'Más volumen en el edema pulmonar empeora la congestión');return true}
 if(id==='eap'&&key==='nitro'){S.nitroN=(S.nitroN||0)+1;flash('Baja la presión y disminuye la falta de aire');return true}
 switch(key){
 case'adr1':return false;
 case'nitro':peor(.35,'Nitroglicerina con presión baja: empeora el choque');return true;
 case'dilt':case'meto':peor(.35,'La frecuencia alta está compensando: frenarla empeora al paciente');return true;
 case'aden6':case'aden12':case'vagal':ev('aviso',{m:'El ritmo es sinusal: trata la causa, no la frecuencia'});return true;
 case'atrop':ev('aviso',{m:id==='opio'?'La bradicardia es por hipoxia: ventila primero':id==='hipot'?'La bradicardia de la hipotermia casi no responde a la atropina: recalienta':'Atropina sin indicación en este caso'});return true;
 case'amio150':case'amio300':case'lido':case'digox':ev('aviso',{m:'Antiarrítmico sin una arritmia que lo justifique'});if(id==='hipok'&&key!=='lido')peor(.2);return true;
 case'liq':if(id==='hipov'&&mlLiq()>2000)ev('aviso',{m:'Demasiado cristaloide diluye los factores de coagulación: prioriza la sangre'});return true;
 case'hidro':if(id==='anaf')flash('El corticoide no sustituye a la adrenalina: su efecto tarda horas');return true;
 case'mg':S.mgG=true;return true;case'sedac':S.sedado=true;if(id==='opio')peor(.3,'Más sedación en un paciente que casi no respira');return true;
 case'calcio':case'calcioCl':case'bicar':case'insul':case'salbu':case'nalox':case'gluc':case'gluc50':return true}
 return false}
function inf17(k){const id=S.sc&&!S.sc.done&&S.sc.id;
 if(k==='nitroInf'){const rv=S.extra&&S.extra.def.id==='iam_inf';if(rv||(S.v.pas||120)<90&&!pulseless()){err('Nitroglicerina contraindicada: '+(rv?'infarto del ventrículo derecho, depende de la precarga':'presión sistólica menor de 90'));bp(-25);peor(.3)}
  else if((S.v.pas||120)<=110&&!pulseless())ev('aviso',{m:'Nitroglicerina con presión sistólica de 110 o menos: riesgo de hipotensión'})}
 if(k==='kcl'&&(id==='hk'||(S.extra&&S.extra.def.id==='hiperk'))){err('Potasio en un paciente con hiperpotasemia');S.kReal=Math.min(9.4,(S.kReal||7)+.6)}
 else if(k==='kcl'&&id!=='hipok')ev('aviso',{m:'Cloruro de potasio sin hipopotasemia documentada'})}

/* ---------- Procedimientos con tiempo: la enfermera avisa al empezar y al terminar ---------- */
const MASC=/^(diltiazem|metoprolol|sulfato|gluconato|cloruro|bicarbonato|ácido|ticagrelor|clopidogrel|fibrinolítico|salbutamol|flumazenil|concentrado|antibiótico)/i;
const mini=t=>t?t.charAt(0).toLowerCase()+t.slice(1):t,MAYU=t=>t?t.charAt(0).toUpperCase()+t.slice(1):t;
const cant=(a,u)=>fmtD(a)+' '+(+a===1?({unidades:'unidad'}[u]||u.replace(/s$/,'')):u);
function avisa(t,quien='enf',forzar){if(!t||!S.avisos)return;if(S.examen&&!forzar)return;staff(quien,t)}
function job(o){if(S.jobs.some(j=>j.id===o.id)){avisa('Ya estoy en eso, doctor.');return false}
 S.lastAct=S.code;S.idleN=0;S.jobs.push({...o,t0:S.t,t1:S.t+o.dur});avisa(o.ini);ordUI();return true}
function jobsTick(){if(!S.jobs.length)return;const ya=S.jobs.filter(j=>S.t>=j.t1);if(!ya.length)return;S.jobs=S.jobs.filter(j=>S.t<j.t1);
 ya.forEach(j=>{try{j.fn()}catch(e){console.warn(e)}avisa(typeof j.fin==='function'?j.fin():j.fin,undefined,j.id==='pulso')});nums();ordUI()}
const PROC={
 vagal:{n:'Maniobra vagal',dur:4,ini:()=>S.ped&&S.peso<12?'Poniendo la bolsa con hielo en la cara, doctor.':'El paciente ya está pujando, doctor. Le subo las piernas.',fin:'Maniobra terminada, doctor.'},
 sedac:{n:'Sedación y analgesia',dur:3,ini:'Pasando sedación y analgesia.',fin:'Paciente sedado, doctor.'},
 peric:{n:'Pericardiocentesis',dur:6,ini:'Ultrasonido y aguja listos. Puncionando el pericardio.',fin:()=>S.sc&&S.sc.drenado?'Ya drenó, doctor.':'Punción terminada, doctor. No salió líquido.'},
 desc:{n:'Descompresión con aguja',dur:4,ini:'Aguja lista. Descomprimiendo el tórax.',fin:()=>S.sc&&S.sc.id==='neumo'?'Salió aire a presión, doctor. Ya se mueve el tórax.':'Punción terminada, doctor. No salió aire a presión.'},
 recal:{n:'Recalentamiento activo',dur:4,ini:'Quitando la ropa mojada. Pongo aire caliente y soluciones tibias.',fin:'Recalentamiento en marcha, doctor.'},
 abx:{n:'Antibiótico de amplio espectro',dur:4,ini:'Tomo cultivos y paso el antibiótico.',fin:'Antibiótico pasado, doctor.'}};
function onMed(key,label,amt,lvl,o={}){const P=PROC[key],nm=o.n||label.split(' · ')[0],a=o.u&&amt?cant(amt,o.u):'',via=(o.via||'').toLowerCase(),m=MASC.test(nm)?'o':'a',liq=key==='liq';
 const vb=/oral|masticado/.test(via)?['Dando','dad']:/nebul/.test(via)?['Nebulizando','nebulizad']:/sublingual/.test(via)?['Poniendo','puest']:/intramuscular/.test(via)?['Aplicando','aplicad']:['Pasando','pasad'];
 const vt=/oral|nebul/.test(via)||/sublingual/.test(via)&&/sublingual/i.test(nm)?'':/^intra(venosa|ósea)( lenta)?$/.test(via)?' por vía '+via:via?', '+via.replace('intravenosa en bolo rápido','en bolo rápido').replace('intramuscular en','en').replace('intravenosa en','en').replace('intravenosa lenta, ','lento, '):'';
 pfx('med',label);
 return job({id:'med:'+key,l:P?P.n:nm,dur:P?P.dur:/rápido/.test(via)?1.6:/nebul/.test(via)?4:liq?4:3,
  ini:P?(typeof P.ini==='function'?P.ini():P.ini):`${vb[0]} ${mini(nm)}${a?', '+a:''}${vt}.`,
  fin:P?P.fin:`${MAYU(mini(nm))} ${liq?'pasada':vb[1]+m}, doctor.`,
  fn:()=>aplicaMed(key,label,amt,lvl)})}

/* Evolución: la enfermera dice si el paciente mejora, sigue igual o empeora */
function gravedad(){if(pulseless())return 100;const v=S.v,hr=v.fc==null?80:v.fc,pLo=S.ped?75:92;let g=RD().alta?6:0;
 if(v.pas!=null){if(v.pas<pLo)g+=(pLo-v.pas)*1.1;if(!S.ped&&v.pas>175)g+=(v.pas-175)*.5}
 if(v.sat!=null&&v.sat<94)g+=(94-v.sat)*1.3;const lo=S.ped?85:52,hi=S.ped?(S.peso<12?170:145):115;if(hr<lo)g+=(lo-hr)*.9;if(hr>hi)g+=(hr-hi)*.35;if(v.temp!=null&&v.temp<32)g+=(32-v.temp)*5;return g+kMal()}
/* El potasio casi no mueve los signos vitales: se nota en el trazo */
const kMal=()=>{const id=S.extra&&S.extra.def.id;return id==='hipok'?Math.max(0,3.4-S.kReal)*14:id==='hiperk'?Math.max(0,S.extra.p.k-5.6)*10:0};
const foto=()=>({pas:S.v.pas,sat:S.v.sat,hr:S.v.fc,temp:S.v.temp,k:kMal()});
const presion=()=>S.v.pas==null?'':S.v.pas+' sobre '+S.v.pad;
function estadoTx(){if(pulseless())return S.cpr?'Sigue sin pulso, doctor. Continuamos con compresiones.':'No tiene pulso, doctor. ¿Inicio compresiones?';
 const g=gravedad();return`Presión de ${presion()}, frecuencia de ${S.hr||S.v.fc} y saturación de ${Math.min(100,S.v.sat||0)}. ${g<7?'Está estable, doctor.':g<25?'Todavía está delicado, doctor.':'Está grave, doctor.'}`}
function evoTick(dt){const sc=S.sc;if(!sc||sc.done||sc.fuera||!S.codeOn||S.transito>S.t)return;const e=sc.evo||(sc.evo={g:null,at:0,pl:pulseless(),d:0});e.d+=dt;if(e.d<1)return;e.d=0;
 const pl=pulseless(),g=gravedad();if(e.g==null){e.g=g;e.f=foto();e.at=S.code;return}
 const fija=()=>{e.g=g;e.f=foto();e.at=S.code};
 if(pl!==e.pl){e.pl=pl;if(pl)avisa('¡Doctor, perdió el pulso!');else timers.push(setTimeout(()=>{if(S.sc===sc&&!pulseless())avisa('¡Ya tiene pulso, doctor! Va mejorando.')},1600));fija();return}
 if(pl)return;const t=S.code-e.at,d=g-e.g,f=e.f,n=foto(),hr=n.hr||0;
 const cual=[['pas',Math.abs((n.pas||0)-(f.pas||0))*1.1],['sat',Math.abs((n.sat||0)-(f.sat||0))*1.3],['hr',Math.abs(hr-(f.hr||0))*.45],['temp',Math.abs((n.temp||0)-(f.temp||0))*5],['k',Math.abs(n.k-f.k)]].sort((a,b)=>b[1]-a[1])[0][0];
 if(d<=-9&&t>=13){e.sube=S.code;avisa(g<7?`Ya está estable, doctor. Presión de ${presion()} y saturación de ${Math.min(100,n.sat)}.`:{pas:`Va mejorando, doctor. La presión ya está en ${presion()}.`,sat:`Va mejorando, doctor. La saturación ya ${n.sat>f.sat?'subió a':'está en'} ${n.sat}.`,hr:`Va mejorando, doctor. La frecuencia ya está en ${hr}.`,temp:`Va mejorando, doctor. La temperatura ya está en ${n.temp} grados.`,k:'Va mejorando, doctor. El trazo ya se ve mejor.'}[cual]);fija()}
 else if(d>=9&&t>=11){avisa({pas:`Está empeorando, doctor. La presión ${n.pas<f.pas?'bajó':'subió'} a ${presion()}.`,sat:`Está empeorando, doctor. La saturación bajó a ${n.sat}.`,hr:`Está empeorando, doctor. La frecuencia ${hr<f.hr?'bajó':'subió'} a ${hr}.`,temp:`Está empeorando, doctor. La temperatura bajó a ${n.temp} grados.`,k:'Está empeorando, doctor. El trazo se ve peor.'}[cual]);fija()}
 else if(t>=95){if(g>=12)avisa(`Sigue igual, doctor. Presión de ${presion()}, saturación de ${n.sat}.`);fija()}}

/* Avisos que nacen de un evento, sin importar desde qué botón se hizo */
function vozHook(k,o){if(!S.sc&&!S.codeOn&&k!=='capture'&&k!=='lab')return;
 if(k==='cpr')avisa('Inicio compresiones, doctor. Ciento diez por minuto.','eq');
 else if(k==='cpr_off')avisa(pulseless()?'Compresiones detenidas. Revise el ritmo, doctor: tiene 10 segundos.':'Compresiones detenidas, doctor.','eq');
 else if(k==='capture')avisa(`Ya captura a ${o.ma} miliamperios, doctor. Hay pulso.`);
 else if(k==='lab'){const L=S.labs[o.k2];if(!L||!L.rows)return;const mal=L.rows.filter(([,v,,lo,hi])=>+v<lo||+v>hi).sort((a,b)=>/Lactato/.test(b[0])-/Lactato/.test(a[0])).slice(0,2).sort((a,b)=>/^pH/.test(b[0])-/^pH/.test(a[0]));avisa(`Doctor, ya está ${{gluc:'la glucosa',gaso:'la gasometría',elec:'el resultado de electrolitos',bh:'la biometría',trop:'la troponina'}[o.k2]}: ${o.k2==='gluc'?L.rows[0][1]+' miligramos por decilitro':mal.length?mal.map(r=>(/^pH/.test(r[0])?'pH':mini(r[0]).replace('presión arterial de ',''))+' de '+r[1]).join(' y '):'sin alteraciones'}.`)}
 else if(k==='doce')avisa('Electrocardiograma de 12 derivaciones tomado, doctor.');
 else if(k==='v4r')avisa('Derivaciones derechas listas, doctor.');
 else if(k==='tx')avisa('Electrocardiograma enviado, doctor. Ya están avisados.')}
function pedirLab(k){if(S.labs[k]&&S.labs[k].pend){avisa('Ya va en camino, doctor.');return}S.labs[k]={pend:true,ready:S.t+LABS.find(x=>x[0]===k)[2]};addLog('Solicitado: '+LABN[k]);ev('labreq',{k2:k});avisa({gluc:'Tomando la glucosa capilar.',gaso:'Tomando la muestra para la gasometría.',elec:'Muestra de electrolitos en camino al laboratorio.',bh:'Muestra para biometría en camino al laboratorio.',trop:'Muestra de troponina en camino al laboratorio.'}[k])}

/* Marcapasos por orden: coloca parches y sube la corriente hasta que captura */
function ordPace(){if(S.pace.on){S.paceAuto=0;document.getElementById('pOn').click();avisa('Marcapasos apagado, doctor.');return}
 if(pulseless()){avisa('No tiene pulso, doctor. ¿Seguimos con compresiones?');return}
 job({id:'pace',l:'Parches del marcapasos',dur:3,ini:'Colocando los parches del marcapasos.',fin:()=>S.pace.on?'Marcapasos a '+S.pace.rate+' por minuto. Subiendo la corriente hasta que capture.':null,
  fn:()=>{S.pace.rate=70;S.pace.ma=20;S.pace.paused=false;if(!S.pace.on)document.getElementById('pOn').click();S.paceAuto=1;S.paT=0}})}
function paceTick(dt){if(!S.paceAuto)return;if(!S.pace.on||S.pace.paused||pulseless()){S.paceAuto=0;return}S.paT+=dt;if(S.paT<.5)return;S.paT=0;
 if(S.capture){S.paceAuto=0;S.pace.ma=Math.min(200,Math.ceil(S.pace.ma*1.1/5)*5);paceUI();return}
 if((S.hr||0)>=S.pace.rate-4||S.pace.ma>=200){S.paceAuto=0;avisa('No logro captura, doctor. ¿Revisamos los parches?');return}
 S.pace.ma+=5;paceUI();paceCheck()}

/* ---------- Órdenes al equipo: panel por grupos junto al trazo ---------- */
const OG=[['rcp','Código','cpr','Reanimación'],['va','Vía aérea','lungs','Vía aérea'],['desf','Descarga','bolt','Desfibrilador y marcapasos'],['med','Fármacos','syringe','Medicamentos'],['est','Estudios','flask','Estudios']];
const OM=[['Paro',[['adr1','Adrenalina'],['amio300','Amiodarona, primera dosis'],['amio150','Amiodarona, segunda dosis o con pulso'],['lido','Lidocaína'],['mg','Sulfato de magnesio']]],
 ['Ritmo',[['aden6','Adenosina, primera dosis'],['aden12','Adenosina, segunda dosis'],['atrop','Atropina'],['dilt','Diltiazem'],['meto','Metoprolol'],['digox','Digoxina'],['i:proca','Procainamida en infusión'],['i:amioInf','Amiodarona en infusión'],['i:lidoInf','Lidocaína en infusión']]],
 ['Presión',[['liq','Solución Hartmann'],['liq2','Solución Hartmann, carga rápida'],['adrIM','Adrenalina intramuscular'],['i:norepi','Norepinefrina en infusión'],['i:adrInf','Adrenalina en infusión'],['i:dopa','Dopamina en infusión'],['ce','Concentrado eritrocitario'],['abx','Antibiótico de amplio espectro'],['hidro','Hidrocortisona']]],
 ['Corazón y pulmón',[['asa','Ácido acetilsalicílico'],['tica','Ticagrelor'],['clopi','Clopidogrel'],['hep','Heparina'],['nitro','Nitroglicerina sublingual'],['i:nitroInf','Nitroglicerina en infusión'],['furo','Furosemida'],['fibrino','Fibrinolítico'],['salbu','Salbutamol']]],
 ['Electrolitos y antídotos',[['calcio','Gluconato de calcio'],['calcioCl','Cloruro de calcio'],['bicar','Bicarbonato de sodio'],['insul','Insulina con glucosa'],['gluc','Glucosa al 10 %'],['gluc50','Glucosa al 50 %'],['i:kcl','Cloruro de potasio en infusión'],['nalox','Naloxona'],['fluma','Flumazenil']]],
 ['Procedimientos',[['sedac','Sedación y analgesia'],['vagal','Maniobra vagal'],['peric','Pericardiocentesis'],['desc','Descompresión con aguja'],['recal','Recalentamiento activo']]]];
const pumpDe=k=>S.pump.find(c=>c.on&&c.d>=0&&PUMPD[c.d].k===k);
function ordItems(){const g=S.ordG,o=[],a=(k,t,s,i,x={})=>o.push({k,t,s,i,...x});
 if(g==='rcp'){a('cpr',S.cpr?'Detener y revisar el ritmo':'Iniciar compresiones',S.cpr?'Faltan '+fmtc(Math.max(0,S.cprT))+' del ciclo':'110 por minuto, ciclos de 2 minutos','cpr',{on:S.cpr,vivo:1});if(S.cpr)a('comp','Cambiar de compresor','Cada 2 minutos o si se cansa','team');
  a('pulso','Revisar el pulso','Menos de 10 segundos','heart');a('estado','¿Cómo va el paciente?','Presión, frecuencia y saturación','nibp');a('ht','Causas reversibles','Las 5 H y las 5 T','flask')}
 else if(g==='va'){a('pn','Puntas nasales','3 litros por minuto','lungs',{on:S.o2===3&&!S.vent});a('mr','Mascarilla con reservorio','15 litros por minuto','lungs',{on:S.o2===7&&!S.vent&&!S.cpap});
  if(!S.ped)a('cpap','Presión positiva no invasiva','Paciente despierto que respira solo','lungs',{on:S.cpap});a('bvm','Ventilar con bolsa','Bolsa-válvula-mascarilla con oxígeno','lungs',{on:S.vent&&!S.adv});a('sga','Dispositivo supraglótico','Sin pausar las compresiones','lungs',{on:S.sga});a('iot','Intubar','Tubo orotraqueal','lungs',{on:S.adv&&!S.sga});
  if(S.adv&&!S.sga){a('conf','Confirmar el tubo','Capnografía continua','nibp',{on:S.confOk});a('ret','Retirar el tubo','Si no hay curva de capnografía','x')}}
 else if(g==='desf'){const J=ENERGIAS[S.energy];o.push({e:1,t:J});a('sync','Sincronizar',S.sync?'Encendido: cardioversión':'Apagado: desfibrilación','heart',{on:S.sync});
  a('carga',S.charged?'Cargado a '+J+' joules':S.charging?'Cargando…':'Cargar a '+J+' joules',S.sync?'Descargará en la onda R':'Descarga no sincronizada','warn',{on:S.charged});a('desc1','¡Todos fuera! Descargar',S.charged?'Listo para descargar':'Primero hay que cargar','bolt',{rojo:S.charged});
  if(S.charged)a('desarma','Desarmar','Anula la carga','x');a('analiza','Analizar el ritmo','Desfibrilador automático','ecg');a('pace',S.pace.on?'Apagar el marcapasos':'Colocar marcapasos',S.pace.on?S.pace.rate+' por minuto, '+S.pace.ma+' miliamperios':'70 por minuto y sube hasta capturar','heart',{on:S.pace.on})}
 else if(g==='med')OM[S.ordM][1].forEach(([k,t])=>{if(k.startsWith('i:')){const q=k.slice(2),c=pumpDe(q),D=PUMPD[INF[q]];a(k,t,c?'Corriendo a '+fmtR(c.rate)+' mililitros por hora':'Bomba: '+fmtR(pumpDef(D))+' mililitros por hora','pump',{on:!!c})}
   else if(k==='liq2'){if(!S.ped)a(k,t,'1000 mililitros','syringe')}
   else{const d=doseInfo(k),n=S.ev.filter(e=>e.k==='med'&&e.m===k).length;a(k,t,(d?(S.examen?'Dosis a tu criterio':MAYU(cant(d.sug,d.u))):{vagal:S.ped&&S.peso<12?'Hielo en la cara':'Valsalva modificada',sedac:'Antes de cardioversión o marcapasos',peric:'Guiada por ultrasonido',desc:'Neumotórax a tensión',recal:'Hipotermia',abx:'Primera dosis'}[k]||'')+(n?` · ${n} ${n===1?'vez':'veces'}`:''),'syringe')}});
 else{a('ta','Tomar la presión','Brazalete','nibp');a('doce','Electrocardiograma','12 derivaciones','ecg');a('v4r','Derivaciones derechas','V3R y V4R','ecg');a('tx','Avisar a hemodinamia','Envía el electrocardiograma','phone');
  LABS.forEach(([k,n])=>{const L=S.labs[k];a('lab:'+k,n,L&&L.pend?'En proceso…':L?'Listo: toca para ver':'Solicitar','flask',{on:!!(L&&L.rows)})})}
 return o}
function ordUI(){const b=document.getElementById('mOrds');if(!b||!S.ords)return;
 const jb=S.jobs.map(j=>`<div class="ojob"><span>${j.l}</span><i><b style="animation-duration:${j.dur}s;animation-delay:-${Math.max(0,S.t-j.t0).toFixed(1)}s"></b></i></div>`).join('');
 const ks=S.jobs.map(j=>j.id).join();if(b._j!==ks){b._j=ks;b.querySelector('.ojobs').innerHTML=jb}
 const tb=OG.map(([k,t,i,l])=>`<button class="otab ${S.ordG===k?'on':''}" data-og="${k}" aria-label="${l}" title="${l}" aria-pressed="${S.ordG===k}">${ic(i)}<span>${t}</span></button>`).join('');if(b._t!==tb){b._t=tb;b.querySelector('.otabs').innerHTML=tb}
 const ch=S.ordG==='med'?OM.map(([t],i)=>`<button class="ochip ${S.ordM===i?'on':''}" data-om="${i}">${t}</button>`).join(''):'';if(b._c!==ch){b._c=ch;const c=b.querySelector('.ochips');c.innerHTML=ch;c.hidden=!ch}
 const L=b.querySelector('.olist'),its=ordItems(),sig=its.map(x=>x.k||'e').join()+S.ordG+S.ordM;
 if(b._s!==sig){b._s=sig;L.innerHTML=its.map(x=>x.e?`<div class="oen"><button class="mb" data-o="e-" aria-label="Bajar energía">−</button><span><b></b><small>Energía</small></span><button class="mb" data-o="e+" aria-label="Subir energía">+</button></div>`:`<button class="obtn" data-o="${x.k}">${ic(x.i)}<span><b></b><small></small></span></button>`).join('')+(S.ordG==='med'?`<button class="obtn otra" data-o="dosis">${ic('sliders')}<span><b>Elegir otra dosis o vía</b><small>Abre la lista completa de medicamentos</small></span></button>`:'');L.scrollTop=0}
 its.forEach((x,i)=>{const e=L.children[i];if(!e)return;const t=e.querySelector('b'),s=e.querySelector('small'),tx=x.e?x.t+' J':x.t;if(t.textContent!==tx)t.textContent=tx;if(x.e)return;if(s.textContent!==(x.s||''))s.textContent=x.s||'';e.classList.toggle('on',!!x.on);e.classList.toggle('rojo',!!x.rojo)})}
function ordHTML(){return`<aside class="pn ords" id="mOrds" aria-label="Órdenes al equipo"><div class="ohead"><h3>Órdenes al equipo</h3><span class="ot" id="ordT"></span><button class="ox" id="ordG" aria-label="Guía de órdenes al equipo" title="Guía de órdenes">${ic('help')}</button><button class="ox" id="ordX" aria-label="Cerrar el panel de órdenes">${ic('x')}</button></div><div class="otabs"></div><div class="ochips" hidden></div><div class="ojobs" aria-live="polite"></div><div class="olist"></div></aside>`}
function ordPos(){const m=document.getElementById('mon'),c=m&&m.querySelector('.chs');if(!m||!S.ords)return;if(matchMedia('(orientation:portrait) and (max-width:760px)').matches){m.scrollTop+=c.getBoundingClientRect().top-m.getBoundingClientRect().top;m.style.setProperty('--ordt',Math.round(Math.min(innerHeight*.62,c.getBoundingClientRect().bottom+6))+'px')}}
function ordAbre(on){const m=document.getElementById('mon');if(!m)return;S.ords=on;m.classList.toggle('ords-on',on);if(on){closeWin();m.classList.remove('ctl-open');const cb=document.getElementById('ctlBtn');if(cb)cb.classList.remove('on');hPush();ordUI();setTimeout(ordPos,30)}else setTimeout(hSync,0);setTimeout(()=>{sizeCanvases();ordPos()},60)}
function ordWire(){const b=document.getElementById('mOrds');if(!b)return;b._j=b._t=b._c=b._s=null;document.getElementById('ordX').onclick=()=>ordAbre(false);document.getElementById('ordG').onclick=()=>wGuiaOrd();
 b.onclick=e=>{const g=e.target.closest('[data-og]'),m=e.target.closest('[data-om]'),o=e.target.closest('[data-o]');if(g){S.ordG=g.dataset.og;store.set('monOrdG',S.ordG);ordUI()}else if(m){S.ordM=+m.dataset.om;ordUI()}else if(o){o.classList.remove('tap');void o.offsetWidth;o.classList.add('tap');if(navigator.vibrate)try{navigator.vibrate(8)}catch(x){}ordena(o.dataset.o);ordUI()}};
 if(S.ords){document.getElementById('mon').classList.add('ords-on');ordUI();setTimeout(ordPos,60)}}
function ordena(k){const cl=id=>{const e=document.getElementById(id);if(e&&!e.disabled)e.click()},L=document.querySelector(`#mOrds [data-o="${k}"] b`);
 if(k!=='e-'&&k!=='e+'&&k!=='dosis'&&k!=='ht'){ev('ord',{o:k});addLog('Orden: '+(L?L.textContent:k))}
 if(k==='cpr')cl('mCpr');
 else if(k==='comp'){S.cprS=S.code;avisa('Cambio de compresor listo.','eq')}
 else if(k==='pulso'){ev('pulso');job({id:'pulso',l:'Revisando el pulso',dur:2.5,ini:'Revisando el pulso.',fin:()=>pulseless()?'No hay pulso, doctor.':'Sí hay pulso, doctor. Frecuencia de '+(S.hr||S.v.fc)+'.',fn(){}})}
 else if(k==='estado')staff('enf',estadoTx());
 else if(k==='ht')wHT();
 else if(['pn','mr','cpap','bvm','sga','iot','conf','ret'].includes(k))vaDo(k);
 else if(k==='e-')cl('dE-');else if(k==='e+')cl('dE+');
 else if(k==='sync'){cl('mSync');avisa(S.sync?'Modo sincronizado encendido.':'Modo sincronizado apagado.')}
 else if(k==='carga'){if(S.charged||S.charging){avisa('Ya está cargado, doctor.');return}cl('dCharge');avisa('Cargando a '+ENERGIAS[S.energy]+' joules.')}
 else if(k==='desc1'){if(!S.charged){avisa('Todavía no está cargado, doctor.');return}cl('dShock')}
 else if(k==='desarma')cl('dDisarm');else if(k==='analiza')cl('dAnalyze');else if(k==='pace')ordPace();
 else if(k==='dosis')wMeds();
 else if(k==='ta')cl('mNibp');
 else if(k==='doce')job({id:'doce',l:'Electrocardiograma',dur:3,ini:'Colocando los electrodos para las 12 derivaciones.',fn:()=>w12()});
 else if(k==='v4r')job({id:'v4r',l:'Derivaciones derechas',dur:3,ini:'Paso los electrodos al lado derecho del tórax.',fn:()=>wDer()});
 else if(k==='tx'){if(!first('doce')){avisa('Primero tomo el electrocardiograma, doctor.');return}ev('tx',{h:'Unidad de Hemodinamia'});addLog('Electrocardiograma transmitido a Unidad de Hemodinamia')}
 else if(k.startsWith('lab:')){const q=k.slice(4);S.labs[q]&&S.labs[q].rows?wLab():pedirLab(q)}
 else if(k.startsWith('i:')){const q=k.slice(2),i=INF[q],D=PUMPD[i],c0=pumpDe(q);if(c0){wPump();return}const c=S.pump.find(x=>x.d<0)||S.pump.find(x=>!x.on);if(!c){avisa('Los tres canales de la bomba están ocupados, doctor.');return}
  job({id:'inf:'+q,l:D.n+' en infusión',dur:3,ini:`Preparando la infusión de ${mini(D.n)}.`,fn:()=>{Object.assign(c,{d:i,rate:pumpDef(D),vtbi:D.bag,inf:0,al:'',pre:0,run:0,tox:0,conv:0,on:false});pumpInicia(S.pump.indexOf(c))}})}
 else if(k==='liq2')onMed('liq','Solución Hartmann 1000 mililitros · intravenosa',1000,'ok',{n:'Solución Hartmann',u:'mililitros',via:'Intravenosa'});
 else{const t=(OM.flatMap(x=>x[1]).find(x=>x[0]===k)||[k,k])[1].split(',')[0],d=doseInfo(k);
  if(d&&S.examen){const nm=Object.keys(DOSIS).find(n=>DOSIS[n].some(x=>x[0]===k));if(nm){wMed(nm);return}}
  if(d){const a=d.sug,v=d.v[0];onMed(k,t+' '+fmtD(a)+' '+d.u+' · '+v.toLowerCase(),a,'ok',{n:t,u:d.u,via:v})}else onMed(k,t,undefined,undefined,{n:t})}}

/* ---------- Caso aleatorio: diagnóstico oculto y 20 minutos para resolverlo ---------- */
const LIMITE=1200;
const oculto=()=>!!(S.sc&&S.sc.rand&&!S.sc.done);
const titulo=E=>oculto()?'Caso aleatorio':E.t;
const pacTx=E=>S.sc&&S.sc.pac||E.pac;
function sacaCaso(tipo){const b=store.get('monBolsa',{})||{},ult=store.get('monUlt',null);let l=(b[tipo]||[]).filter(id=>ESC.some(e=>e.id===id));
 if(!l.length){l=ESC.filter(e=>tipo==='todos'||(tipo==='ninos')===!!e.ped).map(e=>e.id);for(let i=l.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[l[i],l[k]]=[l[k],l[i]]}if(l.length>1&&l[0]===ult)l.push(l.shift())}
 const id=l.shift();b[tipo]=l;store.set('monBolsa',b);store.set('monUlt',id);return ESC.findIndex(e=>e.id===id)}
function aleatorio(tipo){tipo=tipo||store.get('monRand','todos');store.set('monRand',tipo);startScen(sacaCaso(tipo),true)}
/* Cambia un poco la edad y los signos vitales para que el mismo caso no se repita igual */
function varia(E){const sc=S.sc,r=n=>Math.round((Math.random()*2-1)*n),dp=r(S.ped?3:5);let p=E.pac;
 if(!E.ped)p=p.replace(/(Hombre|Mujer) de (\d+) años/,(m,a,n)=>a+' de '+(+n+r(+n<50?3:6))+' años');
 p=p.replace(/Presión de (\d+) sobre (\d+)/,(m,a,b)=>`Presión de ${+a+dp} sobre ${+b+Math.round(dp*.6)}`);sc.pac=p;
 if(E.x)sc.jit={pas:dp,pad:Math.round(dp*.6),fc:r(5)};else if(S.v.pas!=null&&/Presión de \d+ sobre/.test(E.pac)){S.v.pas+=dp;S.v.pad+=Math.round(dp*.6)}}
function limTick(){const sc=S.sc;if(!sc||!sc.lim||sc.done)return;const q=sc.lim-S.code;
 [[600,'Doctor, quedan 10 minutos.'],[300,'Doctor, quedan 5 minutos. Tenemos que estabilizarlo.'],[60,'¡Doctor, queda un minuto!']].forEach(([s,t])=>{if(q<=s&&q>0&&!(sc.av||(sc.av={}))[s]){sc.av[s]=1;staff('enf',t)}});
 if(q<=0&&!sc.fuera&&!sc.finAt){sc.fuera=1;S.jobs=[];S.sched=[];goTo('Asistolia',null,null,true);staff('enf','Se acabó el tiempo, doctor. El paciente ya no responde.');timers.push(setTimeout(()=>{if(S.sc===sc&&!sc.done)declareDeath('tiempo')},3200))}}
function relojUI(){const sc=S.sc,e=document.getElementById('mCode'),l=document.getElementById('mCodeL');if(!e)return;const r=!!(sc&&sc.lim&&!sc.done),q=r?Math.max(0,sc.lim-S.code):S.code,t=fmt(r?Math.ceil(q):q);if(e.textContent!==t)e.textContent=t;
 const c='t'+(r?q<=60?' q1':q<=300?' q5':'':'');if(e.className!==c)e.className=c;if(l&&l.hidden===r)l.hidden=!r;const o=document.getElementById('ordT');if(o&&S.ords){if(o.textContent!==t)o.textContent=t;if(o.className!==c.replace('t','ot'))o.className=c.replace('t','ot')}}
function faltoHTML(E){const f=E.items.filter(([, ,g])=>{try{return!g()}catch(e){return true}}).map(x=>x[0]);return f.length?`<div class="oc-f"><b>Te faltó</b><ul>${f.slice(0,5).map(x=>`<li>${x}</li>`).join('')}</ul>${f.length>5?`<small>Y ${f.length-5} más en la hoja de código.</small>`:''}</div>`:'<div class="oc-f"><b>No te faltó nada de la lista de cotejo.</b></div>'}
function randCard(){const t=store.get('monRand','todos');return`<div class="rcard"><div><b>Caso aleatorio</b><p>No sabes el diagnóstico. Tienes 20 minutos para resolverlo y los datos cambian cada vez.</p></div><div class="seg2 tres" id="rTipo">${[['todos','Todos'],['adultos','Adultos'],['ninos','Niños']].map(([k,n])=>`<button data-rt="${k}" class="${k===t?'on':''}">${n}</button>`).join('')}</div><button class="mb row rgo" id="rGo">${ic('play')}<span>Empezar un caso al azar</span></button></div>`}
function presetExtra(x,o){S=S||fresh();preset(S.rhythm||0,o);S.extra={...x,p:{...(x.p||{})},v:{...x.v}};S.v={...x.v}}
function pauseUI(){const b=$('#mPause');if(!b)return;b.innerHTML=ic(S.paused?'play':'pause')+`<span>${S.paused?'Continuar':'Pausar'}</span>`;b.classList.toggle('g',!S.paused);b.classList.toggle('b',S.paused)}
/* Para el compás: pausa todo (devuelve si de verdad lo pausó) y da las medidas de la curva del electrocardiograma */
function pausa(on){if(!S||S.paused===on)return false;S.paused=on;if(on)stopSpeak();pauseUI();return true}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}}
function medidas(){const o=cvs.find(x=>x&&x.k==='ecg');if(!o||S.hid.ecg){toast('Muestra primero la curva del electrocardiograma',2200);return null}return{canvas:document.getElementById('cv_ecg'),w:o.w,h:o.h,seg:WIN}}
const escenarios=()=>ESC.map(e=>({id:e.id,t:e.t,d:e.d}));
/* ---------- Versión 2.0 ---------- */
/* Ventanas con «Atrás»: si una ventana abre otra, el botón Atrás regresa a la anterior; la X cierra todas. */
let WST=[],WCUR=null,WD=0;
function navW(f){const g=function(...a){if(WD===0){const w=document.getElementById('mWin'),open=!!(w&&w.classList.contains('on'));
  if(!open){WST=[]}else if(WCUR&&WCUR.g!==g){const i=WST.findIndex(x=>x.g===g);if(i>=0)WST.length=i;else WST.push(WCUR)}WCUR={g,a}}
 WD++;try{return f.apply(this,a)}finally{WD--}};return g}
function atrasW(){const p=WST.pop();if(!p){closeWin();return}WCUR=null;WD++;try{p.g(...p.a)}finally{WD--}WCUR=p;const bk=$('#mWinBk'),ph=$('#mWinPh');if(bk){bk.hidden=!WST.length;ph.hidden=!!WST.length}}
/* El escenario no arranca solo: espera a que toques «Iniciar el caso» */
function iniUI(){const m=document.getElementById('mon');if(!m)return;let b=document.getElementById('mIniF');
 if(S.espera){if(!b){b=document.createElement('button');b.id='mIniF';b.className='ini-f';b.innerHTML=`${ic('play')}<span><b>Iniciar el caso</b><small>El cronómetro y la evolución del paciente esperan a que estés listo</small></span>`;b.onclick=iniciarCaso;m.appendChild(b)}}
 else if(b)b.remove()}
function iniciarCaso(){const E=S.espera;if(!E)return;S.espera=null;const d=S.t-(S.esperaT||S.t);S.sched.forEach(x=>x.t+=d);S.codeOn=true;relojUI();iniUI();stressStart(E);addLog('Inicio del caso');toast('Caso iniciado: el cronómetro ya corre',2200)}
/* Panel de instructor: los cambios se juntan y se aplican con un botón, tras una cuenta de 3 segundos que también ve el alumno */
let IP=null,IPGO=false,IPT=null;
function ipN(){if(!IP)return 0;let n=Object.keys(IP.v).length;['mode','showDx','ped','peso','r','gradual'].forEach(k=>{if(IP[k]!=null)n++});return n}
function ipUI(){const b=document.getElementById('iApply'),n=ipN();if(!b)return;b.disabled=!n;b.querySelector('span').textContent=n?`Aplicar cambios (${n})`:'Aplicar cambios';setTxt('iApplyN',n?'Listo para aplicar. Se cerrará el panel y en el monitor saldrá una cuenta de 3 segundos.':'Mueve lo que quieras: nada cambia en el monitor hasta que toques «Aplicar cambios». Después hay una cuenta de 3 segundos.')}
function aplicarIP(){if(!IP||!ipN())return;const P=IP;IPGO=true;closeInstr();cuenta3(()=>aplicaYa(P))}
function cuenta3(fn){const m=document.getElementById('mon');if(!m){fn();return}clearInterval(IPT);let d=document.getElementById('mCta');if(!d){d=document.createElement('div');d.id='mCta';d.className='cta3';d.setAttribute('aria-live','assertive');m.appendChild(d)}
 let n=3;const pinta=()=>{d.innerHTML=`<small>Cambios del instructor en</small><b>${n}</b>`;d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop')};d.classList.add('on');pinta();if(S.sound)tone(880,.08,0,.05);
 IPT=setInterval(()=>{n--;if(n>0){pinta();if(S.sound)tone(880,.08,0,.05);return}clearInterval(IPT);d.classList.remove('on');if(S.sound)tone(1320,.12,0,.06);try{fn()}catch(e){console.warn(e)}},1000);timers.push(IPT)}
function aplicaYa(P){if(!S)return;
 if(P.mode!=null&&P.mode!==S.mode){S.mode=P.mode;store.set('monMode',S.mode);S.thr=S.mode==='libro'?60:55+Math.floor(Math.random()*40);addLog('Modo '+(S.mode==='libro'?'de libro':'realista'))}
 if(P.showDx!=null){S.showDx=P.showDx;store.set('monShowDx',S.showDx)}
 if(P.ped!=null){S.ped=P.ped;if(P.peso==null){if(S.ped&&S.peso>50)S.peso=20;if(!S.ped&&S.peso<35)S.peso=70}addLog(S.ped?'Paciente pediátrico de '+(P.peso!=null?P.peso:S.peso)+' kilogramos':'Paciente adulto')}
 if(P.peso!=null){S.peso=P.peso;addLog('Peso del paciente: '+S.peso+' kilogramos')}
 if(P.gradual!=null)S.gradual=P.gradual;
 if(P.r!=null&&P.r!==S.rhythm)setRhythm(P.r);
 Object.entries(P.v).forEach(([k,v])=>{S.v[k]=v;if(k==='fc'&&S.gen&&!S.capture)genFc(v)});
 if(Object.keys(P.v).length)addLog('El instructor cambió los signos vitales');nums();toast('Cambios aplicados',1600)}
/* Guía completa de las órdenes al equipo */
function wGuiaOrd(){win('Guía de órdenes al equipo',typeof GUIA_ORD!=='undefined'?GUIA_ORD:'<p class="note">La guía no está disponible.</p>','',true)}
/* ---------- Versión 2.1: repaso del escenario (línea de tiempo contra el algoritmo) ---------- */
const DESF=/Fibrilación ventricular|Taquicardia ventricular (monomórfica|polimórfica) sin pulso/,NODESF=/Asistolia|Actividad eléctrica sin pulso|agónico/;
const tipoR=n=>NODESF.test(n||'')?'nd':DESF.test(n||'')?'d':'p';
/* Momento en que se cumplió cada punto de la lista: se vuelve a evaluar con el registro recortado */
function cuandoItem(f){const full=S.ev;let ok=false;try{ok=!!f()}catch(e){}if(!ok)return{ok:false};let t=null;
 try{S.ev=[];let base=false;try{base=!!f()}catch(e){}if(!base){for(let k=1;k<=full.length;k++){S.ev=full.slice(0,k);let v=false;try{v=!!f()}catch(e){}if(v){t=full[k-1].t;break}}}}finally{S.ev=full}return{ok:true,tm:t}}
function ordenChecks(){const out=[],m=S.met||{},sh=S.ev.filter(e=>e.k==='shock'&&!e.sync),adr=S.ev.filter(e=>e.k==='med'&&e.m==='adr1'),anti=S.ev.filter(e=>e.k==='med'&&/^(amio300|lido)$/.test(e.m)&&e.pl);
 const paro=m.t0!=null&&m.arr>5;if(!paro)return out;
 const desfib=S.ev.some(e=>tipoR(e.r)==='d');
 if(desfib&&adr.length){const a=adr[0],nSh=sh.filter(e=>e.t<=a.t).length;out.push({t:'Adrenalina después de la segunda descarga',ok:nSh>=2||tipoR(a.r)!=='d',d:nSh>=2?`Llegó con ${nSh} descargas previas`:tipoR(a.r)!=='d'?'Se dio en un ritmo no desfibrilable':`Se dio con ${nSh} ${nSh===1?'descarga':'descargas'}: en ritmo desfibrilable primero va la descarga`,p:10,tm:a.t})}
 if(desfib&&anti.length){const a=anti[0],nSh=sh.filter(e=>e.t<=a.t).length;out.push({t:'Antiarrítmico después de la tercera descarga',ok:nSh>=3,d:`Se dio con ${nSh} ${nSh===1?'descarga previa':'descargas previas'}`,p:10,tm:a.t})}
 if(!desfib&&S.ev.some(e=>tipoR(e.r)==='nd')){const a=adr[0],t0=m.t0||0;out.push({t:'Adrenalina lo antes posible en ritmo no desfibrilable',ok:!!a&&a.t-t0<=300,d:a?`A los ${fmt(a.t-t0)} del paro`:'No se dio',p:10,tm:a?a.t:null})}
 if(adr.length>1){let mal=0;for(let i=1;i<adr.length;i++){const d=adr[i].t-adr[i-1].t;if(d<170||d>310)mal++}out.push({t:'Adrenalina cada 3 a 5 minutos',ok:!mal,d:mal?`${mal} ${mal===1?'intervalo fuera':'intervalos fuera'} de 3 a 5 minutos`:'Todos los intervalos a tiempo',p:Math.min(10,mal*5)})}
 const frac=m.arr?Math.round((m.cpr||0)/m.arr*100):0;out.push({t:'Fracción de compresiones de 80 % o más',ok:frac>=80,d:`${frac} % del tiempo en paro con compresiones`,p:frac>=80?0:frac>=60?5:10});
 return out}
function repasoDatos(){const sc=S.sc,E=curE();if(!sc||!E)return null;let tot=0,got=0;
 const items=E.items.map(([t,p,f])=>{tot+=p;const c=cuandoItem(f);if(c.ok)got+=p;return{t,p,...c}});
 const errs=S.ev.filter(e=>e.k==='err'),ord=ordenChecks(),pen=Math.min(30,ord.filter(x=>!x.ok).reduce((a,x)=>a+(x.p||0),0));
 const lista=Math.round(got/tot*100),menosErr=Math.min(lista,errs.length*5),pct=Math.max(0,Math.min(100,lista-menosErr-pen));
 return{sc,E,items,errs,ord,lista,menosErr,pen,pct}}
function lineaSVG(){const W=1000,dur=Math.max(60,S.code||0),X=t=>Math.round(30+(Math.min(t,dur)/dur)*(W-50)),L=[['Ritmo',0],['Compresiones',1],['Descargas',2],['Fármacos',3],['Vía aérea y más',4],['Errores',5]],LH=46,top=40,H=top+L.length*LH+30;
 let g='';const y=k=>top+k*LH;
 L.forEach(([n,k])=>{g+=`<text x="30" y="${y(k)-6}" class="rp-ln">${n}</text><line x1="30" x2="${W-20}" y1="${y(k)+12}" y2="${y(k)+12}" class="rp-ax"/>`});
 const step=dur>900?300:dur>360?120:60;for(let t=0;t<=dur;t+=step)g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${top-14}" y2="${H-20}" class="rp-grid"/><text x="${X(t)}" y="${H-6}" class="rp-tk">${Math.round(t/60)} min</text>`;
 /* Ritmo por tramos */
 const seq=[];let r0=(S.ev[0]&&S.ev[0].r)||'';seq.push([0,r0]);S.ev.filter(e=>e.k==='rhythm').forEach(e=>seq.push([e.t,e.to||'']));
 seq.forEach(([t,n],i)=>{const t2=i<seq.length-1?seq[i+1][0]:dur,c=tipoR(n);g+=`<rect x="${X(t)}" y="${y(0)+4}" width="${Math.max(2,X(t2)-X(t))}" height="16" rx="4" class="rp-r ${c}"><title>${n} (${fmt(t)})</title></rect>`});
 /* Compresiones */
 let on=null;S.ev.forEach(e=>{if(e.k==='cpr'&&on==null)on=e.t;if(e.k==='cpr_off'&&on!=null){g+=`<rect x="${X(on)}" y="${y(1)+6}" width="${Math.max(2,X(e.t)-X(on))}" height="12" rx="3" class="rp-c"/>`;on=null}});if(on!=null)g+=`<rect x="${X(on)}" y="${y(1)+6}" width="${Math.max(2,X(dur)-X(on))}" height="12" rx="3" class="rp-c"/>`;
 S.ev.filter(e=>e.k==='shock').forEach(e=>{const x=X(e.t);g+=`<path d="M${x+2} ${y(2)+2}l-7 11h6l-3 9 9-12h-6l3-8z" class="rp-s${e.sync?' sync':''}"><title>${e.sync?'Cardioversión':'Descarga'} ${e.J} joules (${fmt(e.t)})</title></path>`});
 let lastX=-99,alt=0;S.ev.filter(e=>e.k==='med').forEach(e=>{const x=X(e.t);alt=x-lastX<60?1-alt:0;lastX=x;const n=String(e.l||e.m).split(/[ ·:]/)[0];g+=`<circle cx="${x}" cy="${y(3)+12}" r="5.5" class="rp-m${e.lvl&&e.lvl!=='ok'?' mal':''}"><title>${e.l||e.m} (${fmt(e.t)})</title></circle><text x="${x}" y="${y(3)+(alt?38:-6)}" class="rp-ml">${n}</text>`});
 S.ev.filter(e=>/^(iot|vent|o2|pace_on|doce|conf|cpap|v4r|causa)$/.test(e.k)).forEach(e=>{const x=X(e.t),N={iot:'Intubación',vent:'Ventilación',o2:'Oxígeno',pace_on:'Marcapasos',doce:'12 derivaciones',conf:'Tubo confirmado',cpap:'Presión positiva',v4r:'Derivaciones derechas',causa:'Causa marcada'};g+=`<rect x="${x-5}" y="${y(4)+7}" width="10" height="10" rx="2" class="rp-v"><title>${N[e.k]} (${fmt(e.t)})</title></rect>`});
 S.ev.filter(e=>e.k==='err').forEach(e=>{const x=X(e.t);g+=`<path d="M${x-5} ${y(5)+7}l10 10M${x+5} ${y(5)+7}l-10 10" class="rp-e"><title>${e.m} (${fmt(e.t)})</title></path>`});
 const ro=S.ev.find(e=>e.k==='rosc');if(ro)g+=`<line x1="${X(ro.t)}" x2="${X(ro.t)}" y1="${top-14}" y2="${H-20}" class="rp-rosc"/><text x="${X(ro.t)+4}" y="${top-4}" class="rp-tk" style="text-anchor:start;fill:#30d158">Pulso</text>`;
 return`<div class="rp-svgw"><svg viewBox="0 0 ${W} ${H}" class="rp-svg" role="img" aria-label="Línea de tiempo del escenario">${g}</svg></div><p class="rp-ley"><span class="d"></span>Desfibrilable <span class="nd"></span>No desfibrilable <span class="p"></span>Con pulso <span class="c"></span>Compresiones</p>`}
function wRepaso(){const D=repasoDatos();if(!D){win('Repaso del escenario','<p class="note">Inicia y termina un escenario para ver su repaso.</p>');return}
 if(!D.sc.done){win('Repaso del escenario','<p class="note">El repaso aparece al terminar el escenario.</p>');return}
 const it=D.items.map(x=>`<li class="${x.ok?'ok':'no'}"><b>${x.ok?'✓':'✗'}</b><span>${x.t}</span><time>${x.ok?(x.tm==null?'—':fmt(x.tm)):'No cumplido'}</time><em>${x.ok?x.p:0} de ${x.p}</em></li>`).join('');
 const ord=D.ord.map(x=>`<li class="${x.ok?'ok':'no'}"><b>${x.ok?'✓':'✗'}</b><span>${x.t}<small>${x.d}</small></span><em>${x.ok?'A tiempo':'−'+x.p}</em></li>`).join('');
 win('Repaso del escenario',`<div class="score"><div class="ring2" style="--p:${D.pct}"><b>${D.pct}</b><span>de 100</span></div><div><p class="grp" style="margin:0">${D.E.t}${D.sc.exam?' · modo examen':''}</p><p style="margin:4px 0 0;color:#b9b9c0;font-size:14px">Lista del algoritmo ${D.lista} · errores −${D.menosErr} · tiempo y orden −${D.pen}</p></div></div>
 <p class="grp">Línea de tiempo</p>${lineaSVG()}
 <p class="grp">Contra el algoritmo</p><p class="note" style="margin:0 0 8px">Cada paso esperado del escenario, cuándo lo hiciste y sus puntos. «—» significa que se cumplió sin una hora exacta.</p><ul class="check rp-check">${it}</ul>
 ${ord?`<p class="grp">Tiempo y orden</p><ul class="check rp-check">${ord}</ul>`:''}
 ${D.errs.length?`<p class="grp">Errores (menos 5 puntos cada uno)</p><ul class="loglist">${D.errs.map(e=>`<li><time>${fmt(e.t)}</time><span>${e.m}</span></li>`).join('')}</ul>`:''}
 <p class="note">El puntaje del repaso parte de la lista del algoritmo y descuenta los errores, los retrasos y lo que se hizo fuera de orden. Repasa el algoritmo en Aprender, en Algoritmos de urgencia.</p>`,`<button class="mb" id="rpLog">Hoja de código</button><button class="mb" id="rpRe">Repetir escenario</button>`,true);
 $('#rpLog').onclick=wLog;$('#rpRe').onclick=()=>{const i=D.sc.i;closeWin();startScen(i)}}
[['wRepaso',()=>wRepaso,f=>wRepaso=f],['wAud',()=>wAud,f=>wAud=f],['wCase',()=>wCase,f=>wCase=f],['wDer',()=>wDer,f=>wDer=f],['wHT',()=>wHT,f=>wHT=f],['wHelp',()=>wHelp,f=>wHelp=f],['wImg',()=>wImg,f=>wImg=f],['wKeys',()=>wKeys,f=>wKeys=f],['wLab',()=>wLab,f=>wLab=f],['wLog',()=>wLog,f=>wLog=f],['wMed',()=>wMed,f=>wMed=f],['wMedia',()=>wMedia,f=>wMedia=f],['wMeds',()=>wMeds,f=>wMeds=f],['wPump',()=>wPump,f=>wPump=f],['wRand',()=>wRand,f=>wRand=f],['wScen',()=>wScen,f=>wScen=f],['wSet',()=>wSet,f=>wSet=f],['wTx',()=>wTx,f=>wTx=f],['wVA',()=>wVA,f=>wVA=f],['wVid',()=>wVid,f=>wVid=f],['w12',()=>w12,f=>w12=f],['wGuiaOrd',()=>wGuiaOrd,f=>wGuiaOrd=f]].forEach(([n,g,s])=>s(navW(g())));

return{mount,unmount,preset,presetExtra,pausa,medidas,escenarios,abrirEscenario,guiaOrd:()=>wGuiaOrd(),iniciar:()=>iniciarCaso()};
})();
