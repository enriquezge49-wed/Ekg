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
 phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M3 12a9 9 0 0 1 3-6.7M21 12a9 9 0 0 1-3 6.7"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24">${MI[k]}</svg>`;
const btn=(id,k,t,cls='')=>`<button class="mb ${cls}" id="${id}" aria-label="${t}" title="${t}">${ic(k)}<span>${t}</span></button>`;

const MEDS=[
 ['Reanimación',['Adrenalina','Amiodarona','Lidocaína','Sulfato de magnesio']],
 ['Ritmo y frecuencia',['Adenosina','Atropina','Diltiazem','Metoprolol','Procainamida','Dopamina','Digoxina']],
 ['Electrolitos y metabólicos',['Gluconato de calcio','Cloruro de calcio','Bicarbonato de sodio','Insulina con glucosa','Glucosa al 10 %','Glucosa al 50 %']],
 ['Otros',['Ácido acetilsalicílico','Heparina','Fibrinolítico','Salbutamol','Hidrocortisona','Naloxona','Flumazenil','Solución Hartmann','Solución salina al 0.9 %']]
];

const ENERGIAS=[50,70,100,120,150,170,200,300,360];

let S,raf=0,el,timers=[];
const fresh=()=>({paused:false,t:60,last:0,rhythm:0,showDx:store.get('monShowDx',true),mode:store.get('monMode','libro'),
 v:{...RDEF['Ritmo sinusal normal'].v},hid:{},sync:false,lead:1,sound:store.get('monSound',false),mystery:false,silenceUntil:0,
 gen:null,t0:0,n:0,vi:0,trimT:0,hr:75,al:null,extra:null,capture:false,sc:null,ev:[],sched:[],voz:store.get('monVoz',true),thr:60,gradual:false,oldGen:null,oldT0:0,tl:[],tlStart:null,paceT0:0,analyzing:false,
 shockN:0,arrestShocks:0,adr:0,amio:false,amio2:false,lido:false,mgG:false,atrop:0,aden:0,sedado:false,airway:false,fibrino:false,infusion:false,cyclesAfterAdr:0,libroShocks:0,libroAnti:false,paceErr:0,offT:0,offErr:false,kReal:0,kSafe:0,roscAt:null,lastScen:0,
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
   ${chan('ecg','ecg',`Frecuencia<br>cardiaca`,`<span id="nFC">${v.fc}</span>`,`<button class="leadb" id="mSnd" aria-label="Sonido" title="Sonido">${S.sound?'🔊':'🔇'}</button><button class="leadb" id="mLead" title="Cambiar derivación">DII</button><svg class="heart" id="mHeart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>`,`<span id="rName"></span><em>SINC</em><button class="reveal" id="mReveal" hidden>Revelar</button>`)}
   ${chan('pa','pa',`Presión<br>arterial`,`<span id="nPA">---</span><small id="nPAM"></small>`,'','Presión arterial')}
   ${chan('sat','sat',`Saturación<br>de oxígeno`,`<span id="nSat">${v.sat}</span>`,'','Pletismografía')}
   ${chan('co2','co2',`Dióxido de<br>carbono (mmHg)`,`<span id="nCO2">${v.co2}</span>`,'','Capnografía')}
  </div>
  <div class="mside">
   <div class="pn box alarm" id="mAlarm"><button class="ttl" id="mSil" title="Silenciar alarmas 2 minutos">Alarmas</button><span class="amsg" id="mMsg">Sin alarmas</span><span class="t" id="mCode">00:00</span><button class="mb row" id="mNibp">${ic('nibp')}<span>Medir presión</span></button></div>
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
const pam=()=>S.v.pas==null?null:Math.round((S.v.pas+2*S.v.pad)/3);

/* ---------- Motor del monitor: trazo real, pulso, presión, saturación y capnografía ---------- */
const FS=250,WIN=6,NS=WIN*FS,LBL=['DI','DII','DIII','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const BUF=new Float32Array(12);
const R=()=>S.extra?{n:S.extra.n,g:''}:RITMOS_PLANO[S.rhythm],RD0=()=>S.extra||RDEF[R().n],RD=()=>S.capture?{def:{id:'mp_vvi'},p:{},v:{...S.v},pulso:.9}:RD0();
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
function co2At(ts){const fr=S.cpr&&pulseless()?10:S.v.fr;if(!fr)return 0;const tgt=S.cpr&&pulseless()?(S.adr?18:14):S.v.co2;const per=60/fr,p=(ts%per)/per;let y;if(p<.45)y=0;else if(p<.5)y=(p-.45)/.05*.85;else if(p<.93)y=.85+(p-.5)*.33;else if(p<.97)y=(1-(p-.93)/.04)*.99;else y=0;return y*(tgt||0)/40}
function sample(k){const ts=k/FS,tl=ts-S.t0,j=k%NS;
 if(tl<0){ring.ecg[j]=0;ring.pa[j]=0;ring.sat[j]=0;ring.co2[j]=0;return}
 S.gen.value(tl,BUF);
 let e1=BUF[S.lead];if(S.oldGen&&tl<5){const w=tl/5,b2=new Float32Array(12);S.oldGen.value(ts-S.oldT0,b2);e1=e1*w+b2[S.lead]*(1-w)}else if(S.oldGen&&tl>=5)S.oldGen=null;
 ring.ecg[j]=e1+0.012*(Math.random()-.5)+0.02*Math.sin(ts*1.7);
 ring.pa[j]=pulseAt(tl,0.1,false);ring.sat[j]=pulseAt(tl,0.26,true)+0.01*(Math.random()-.5);ring.co2[j]=co2At(ts)+0.006*(Math.random()-.5);
 if(S.pace.on&&!S.pace.paused&&!S.capture){const per=60/S.pace.rate,ph=(ts-S.paceT0+per*100)%per;if(ph<.012)ring.ecg[j]+=1.7*(1-ph/.012)}
 if(S.cpr){const ph=(ts*1.85)%1;ring.ecg[j]+=.55*Math.sin(6.283*ph)+.25*Math.sin(12.566*ph+1);ring.pa[j]=Math.max(ring.pa[j],.55*gs(ph,.3,.09));ring.sat[j]=.25*gs(ph,.45,.12)+.05*Math.random()}}
function sizeCanvases(){cvs=['ecg','pa','sat','co2'].map(k=>{const cv=document.getElementById('cv_'+k);if(!cv)return null;const r=cv.parentElement.getBoundingClientRect(),d=Math.min(r.width>700?1.5:2,devicePixelRatio||1);cv.width=Math.max(1,r.width*d);cv.height=Math.max(1,r.height*d);const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return{k,x,w:r.width,h:r.height}})}
const COL={ecg:'#30d158',pa:'#ff453a',sat:'#40e0ff',co2:'#d4f05a'};
function yMap(k,v,h){if(k==='ecg')return h*.6-v*h*.34;if(k==='pa'){const top=h*.14,bot=h*.88,hasP=RD().pulso>0;const pas=S.v.pas||0,pad=S.v.pad||0;const mm=hasP?pad+(pas-pad)*Math.min(1.2,v):S.cpr?25+v*80:30+v*4;return bot-((mm-30)/130)*(bot-top)}
 if(k==='sat')return h*.86-v*h*.62;return h*.84-v*h*.6}
function draw(){const N=S.n;cvs.forEach(o=>{if(!o)return;const{k,x,w,h}=o;x.clearRect(0,0,w,h);if(S.hid[k])return;const a=ring[k],pps=w/WIN,gap=Math.round(.25*FS);
  if(k==='pa'){x.strokeStyle='rgba(255,69,58,.18)';x.setLineDash([3,5]);x.lineWidth=1;[120,80].forEach(m=>{const y=h*.88-((m-30)/130)*(h*.74);x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()});x.setLineDash([])}
  x.strokeStyle=COL[k];x.lineWidth=k==='ecg'?2:1.8;x.lineJoin='round';x.beginPath();let px=-1;
  for(let s=Math.max(0,N-NS+gap);s<N;s++){const xx=((s/FS)%WIN)*pps,yy=Math.max(2,Math.min(h-2,yMap(k,a[s%NS],h)));if(xx<px)x.moveTo(xx,yy);else if(px<0)x.moveTo(xx,yy);else x.lineTo(xx,yy);px=xx}
  x.stroke();if(N>0){const yy=Math.max(2,Math.min(h-2,yMap(k,a[(N-1)%NS],h)));x.fillStyle=COL[k];x.beginPath();x.arc(px,yy,2.6,0,6.283);x.fill()}})}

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
 if(hr!=null&&hr>0&&(hr<50||hr>120)){m.push(hr<50?'Frecuencia cardiaca baja':'Frecuencia cardiaca alta');f.fc=1;lvl=Math.max(lvl,1)}
 if(hr===0||hr==null)f.fc=1;
 if(d.pulso&&v.pas!=null&&v.pas<90){m.push('Presión arterial baja');f.pa=1;lvl=Math.max(lvl,1)}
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
 const rv=document.getElementById('mReveal');if(rv)rv.hidden=!S.mystery;
 S.al=alarms();[['nFC','fc'],['nPA','pa'],['nSat','sat'],['nCO2','co2']].forEach(([id,k])=>{const e=document.getElementById(id);if(e)e.closest('.ch').classList.toggle('alarm',!!S.al.f[k]&&!H[k])});
 const box=document.getElementById('mAlarm');if(box){box.classList.toggle('l1',S.al.lvl===1);box.classList.toggle('l2',S.al.lvl===2);box.classList.toggle('mute',S.t<S.silenceUntil)}}

/* ---------- Ciclo de animación ---------- */
function frame(now){raf=requestAnimationFrame(frame);
 const dt=Math.min(.1,(now-(S.last||now))/1000);S.last=now;
 if(!S.paused&&S.gen){S.t+=dt;const N=Math.floor(S.t*FS);for(let k=S.n;k<N;k++)sample(k);S.n=N;
  const Vn=S.gen.Vn,tl=S.t-S.t0;while(S.vi<Vn.length&&Vn[S.vi].t+.04<=tl){beat();S.vi++}
  if(S.codeOn){S.code+=dt;setTxt('mCode',fmt(S.code))}
  if(S.cpr){S.cprT-=dt;if(S.cprT<=0){S.cprT=120;addLog('Fin del ciclo de 2 minutos: revisa el ritmo');toast('Fin del ciclo de 2 minutos: pausa breve para revisar el ritmo');speak('Revise el ritmo');onCycle()}setTxt('mCprT',fmtc(S.cprT))}
  if(S.tlStart!=null&&S.tl.some(x=>!x.done)){const el2=S.t-S.tlStart;S.tl.forEach(x=>{if(!x.done&&el2>=x.at){x.done=true;S.mystery=false;setRhythm(x.r,true);addLog('Línea de tiempo: cambio de ritmo')}});const p=document.getElementById('tlNow');if(p)p.textContent=fmt(el2)}
  if(S.sched.length){const due=S.sched.filter(x=>S.t>=x.t);S.sched=S.sched.filter(x=>S.t<x.t);due.forEach(x=>{try{x.fn()}catch(e){console.warn(e)}})}
  if(S.codeOn&&pulseless()&&!S.cpr){S.offT+=dt;if(S.offT>10&&!S.offErr){S.offErr=true;err('Pausa de compresiones mayor de 10 segundos')}}else{S.offT=0;S.offErr=false}
  if(S.sc&&now-S.lastScen>500){S.lastScen=now;scenTick();const E=S.sc&&ESC.find(x=>x.id===S.sc.id);if(E&&E.id==='torsade'&&S.roscAt!=null&&!S.mgG&&!S.sc.rec&&S.code-S.roscAt>25){S.sc.rec=1;goTo('Torsade de pointes');toast('Recurrió la torsade de pointes: ¿qué falta?',3200)}}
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
function win(title,body,foot='',wide=false){$('#mWinT').textContent=title;$('#mWinB').innerHTML=body;$('#mWinF').innerHTML=foot+`<button class="mb" data-close>Cerrar</button>`;$('#mWinBox').classList.toggle('wide',wide);$('#mWin').classList.add('on');$$('[data-close]',$('#mWin')).forEach(b=>b.onclick=closeWin)}
function closeWin(){$('#mWin').classList.remove('on')}
const pend=t=>`<p class="note"><b>Nota:</b> ${t}</p>`;
function wMeds(){const own=store.get('ownMeds',[]);const all=[...MEDS,['Procedimientos',['Maniobra vagal','Sedación y analgesia','Vía aérea avanzada']],...(own.length?[['Agregados por ti',own]]:[])];
 win('Medicamentos',all.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>`<button class="mb" data-med="${n}">${n}</button>`).join('')}</div>`).join('')+`<p class="note">Toca un medicamento para ver su dosis y administrarlo. Todo queda en la hoja de código. Dosis de las guías 2025 de la Asociación Americana del Corazón; verifica siempre con el protocolo de tu institución.</p>`,`<button class="mb" id="mAddMed">Agregar</button><button class="mb" id="mLog2">Hoja de código</button>`);
 $$('[data-med]').forEach(b=>b.onclick=()=>wMed(b.dataset.med));
 $('#mAddMed').onclick=()=>{const n=(prompt('Nombre del medicamento que quieres agregar:')||'').trim();if(!n)return;const o=store.get('ownMeds',[]);if(!o.includes(n)){o.push(n);store.set('ownMeds',o)}wMeds()};
 $('#mLog2').onclick=wLog;}
function wMed(n){const ds=DOSIS[n]||[['otro','Administrar','Dosis según indicación y protocolo institucional.']];
 win(n,ds.map((d,i)=>`<div class="dose"><p class="grp" style="margin-top:${i?14:0}px">${d[1]}</p><p>${d[2]}</p><button class="mb row give" data-k="${d[0]}" data-l="${n} · ${d[1]}">Administrar</button></div>`).join(''),`<button class="mb" id="mBack">Volver a la lista</button>`);
 $$('.give').forEach(b=>b.onclick=()=>{closeWin();onMed(b.dataset.k,b.dataset.l);nums()});$('#mBack').onclick=wMeds}
function wLog(){win('Hoja de código',(S.sc?scoreHTML()+'<p class="grp">Registro</p>':'')+(S.log.length?`<ul class="loglist">${S.log.slice().reverse().map(l=>`<li><time>${l.h}</time><span>${l.t}</span></li>`).join('')}</ul>`:`<p class="note">Todavía no hay acciones. Cada descarga, medicamento, ciclo de compresiones y cambio de ritmo se anota aquí con su hora.</p>`),'',!!S.sc)}
function wScen(){win('Escenarios',`<p class="note" style="margin:0 0 12px">Modo actual: <b>${S.mode==='libro'?'de libro':'realista'}</b> (cámbialo en el panel de instructor). Al iniciar se borra la hoja de código y empieza el cronómetro.</p>`+ESC.map((e,i)=>`<button class="mb row" data-sc="${i}" style="justify-content:flex-start;text-align:left;width:100%;margin-bottom:8px;padding:12px 14px"><span><b style="display:block;font-size:15px">${i+1}. ${e.t}</b><span style="color:#8e8e93;font-size:13px">${e.d}</span></span></button>`).join(''));
 $$('[data-sc]').forEach(b=>b.onclick=()=>startScen(+b.dataset.sc))}
function wKeys(){win('Teclado de ritmos',`<button class="mb row" id="kRand" style="width:100%;margin-bottom:6px;color:#64b5ff;min-height:48px">${ic('help')}<span>Ritmo al azar con el nombre oculto (para adivinar)</span></button>`+RITMOS.map(([g,l])=>`<p class="grp">${g}</p><div class="chipset">${l.map(n=>{const i=RITMOS_PLANO.findIndex(r=>r.n===n);return`<button class="mb ${i===S.rhythm?'on':''}" data-r="${i}">${i+1}. ${n}</button>`}).join('')}</div>`).join('')+`<p class="note">Para que el ritmo nuevo aparezca poco a poco, elige «Cambio gradual» en el panel de instructor (mantén presionado el reloj).</p>`,'',true);
 $$('[data-r]').forEach(b=>b.onclick=()=>{S.mystery=false;setRhythm(+b.dataset.r);closeWin()});
 $('#kRand').onclick=()=>{let i;do{i=Math.floor(Math.random()*RITMOS_PLANO.length)}while(i===S.rhythm);S.mystery=true;setRhythm(i,true);closeWin()}}
function paper12(){const d=RD(),g=new ECGM.Gen(d.def,{...d.p,...(S.gen?S.gen.p:{})},4242),N=2500,L=Array.from({length:12},()=>new Float32Array(N)),b=new Float32Array(12);
 for(let i=0;i<N;i++){g.value(i/250,b);for(let j=0;j<12;j++)L[j][i]=b[j]}
 const path=(a,i0,i1,x0,y0)=>{let p='';for(let i=i0;i<i1;i++)p+=(i===i0?'M':'L')+(x0+(i-i0)/10).toFixed(2)+' '+(y0-Math.max(-13,Math.min(13,a[i]*10))).toFixed(2);return p};
 const rows=[[0,3,6,9],[1,4,7,10],[2,5,8,11]];let s='';const cal=y=>`<path d="M2 ${y}H3V${y-10}H8V${y}H10" fill="none" stroke="#1d1d1f" stroke-width=".3"/>`;
 rows.forEach((r,ri)=>{const y=20+ri*30;s+=cal(y);r.forEach((l,ci)=>{const x0=10+ci*62.5,i0=ci*625;s+=`<path d="${path(L[l],i0,Math.min(N,i0+626),x0,y)}" fill="none" stroke="#1d1d1f" stroke-width=".3" stroke-linejoin="round"/><text x="${x0+1.3}" y="${y-10.6}" font-size="3.3" font-weight="600" fill="#1d1d1f">${LBL[l]}</text>`;if(ci)s+=`<path d="M${x0} ${y-3}V${y+3}" stroke="#1d1d1f" stroke-width=".3"/>`})});
 s+=cal(110)+`<path d="${path(L[1],0,N,10,110)}" fill="none" stroke="#1d1d1f" stroke-width=".3"/><text x="11.3" y="99.4" font-size="3.3" font-weight="600" fill="#1d1d1f">DII largo (tira de ritmo)</text>`;
 return`<div class="paper12"><svg viewBox="0 0 264 126"><defs><pattern id="m1" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#f3caca" stroke-width=".07"/></pattern><pattern id="m5" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#m1)"/><path d="M5 0H0V5" fill="none" stroke="#e79a9a" stroke-width=".18"/></pattern></defs><rect width="264" height="126" fill="#fffafa"/><rect width="264" height="126" fill="url(#m5)"/>${s}</svg></div>`}
function w12(){ev('doce');const nm=S.mystery?'Ritmo oculto':S.showDx?R().n:'';win('12 derivaciones',`<p style="margin:0 0 10px;color:#b9b9c0;font-size:14px">${nm?nm+' · ':''}25 milímetros por segundo · 10 milímetros por milivoltio</p>`+paper12()+`<p class="note">Desliza o amplía con dos dedos para ver los detalles. Es el mismo ritmo que corre en el monitor.</p>`,`<button class="mb" id="mTx">Transmitir al hospital</button>`,true);$('#mTx').onclick=wTx}
function wTx(){win('Transmitir el electrocardiograma',`<p style="margin:0;color:#b9b9c0">Datos del paciente (ficticio, solo para práctica).</p><div class="frm"><label>Nombre<input id="txN" placeholder="Paciente simulado"></label><label>Edad<input id="txE" inputmode="numeric" placeholder="58"></label><label>Sexo<select id="txS"><option>Hombre</option><option>Mujer</option></select></label><label>Hospital<select id="txH"><option>Hospital General</option><option>Hospital de Especialidades</option><option>Unidad de Hemodinamia</option></select></label></div>`+pend('el envío es simulado; el botón real de «Compartir» queda para una actualización.'),`<button class="mb" id="txGo">Enviar</button>`);
 $('#txGo').onclick=()=>{const h=$('#txH').value;addLog('Electrocardiograma transmitido a '+h);toast('Electrocardiograma transmitido a '+h+' (simulado)');closeWin()}}
function scene(){return`<div class="scene"><svg viewBox="0 0 320 160"><rect width="320" height="160" fill="none"/><rect x="20" y="96" width="280" height="14" rx="4" fill="#5b6b8c"/><rect x="40" y="110" width="8" height="34" fill="#4a5875"/><rect x="272" y="110" width="8" height="34" fill="#4a5875"/><ellipse cx="96" cy="88" rx="22" ry="12" fill="#f0d9c4"/><rect x="112" y="78" width="140" height="20" rx="10" fill="#7fa6d9"/><rect x="230" y="30" width="62" height="44" rx="6" fill="#0f1114" stroke="#3a3f48"/><path d="M234 56h10l4-8 5 14 4-10 4 4h21" fill="none" stroke="#30d158" stroke-width="2"/></svg></div>`}
function wCase(){const E=S.sc&&ESC.find(x=>x.id===S.sc.id);
 win('Presentación del caso',scene()+(E?`<h3 style="margin:14px 0 6px;font-size:20px">${E.t}</h3><p style="margin:0;font-size:16px;line-height:1.5">${E.pac}</p>`:`<p class="note">Elige un escenario para ver aquí la presentación del caso.</p>`),E?`<button class="mb" id="mNarr">Reproducir narración</button>`:`<button class="mb" id="mGoScen">Escenarios</button>`);
 const nb=$('#mNarr');if(nb)nb.onclick=()=>{const v=S.voz;S.voz=true;speak(E.pac);S.voz=v};const g=$('#mGoScen');if(g)g.onclick=wScen}
function wMedia(k){const n={img:'Imagen',aud:'Audio',vid:'Video'}[k];win('Multimedia: '+n,`<p class="grp">Del caso actual</p><div class="chipset"><button class="mb" id="mmCase">Presentación del caso</button><button class="mb" id="mm12">Electrocardiograma de 12 derivaciones</button></div>`+pend('agregar tus propios videos, audios e imágenes (laboratorios, radiografías) llegará en una actualización.'));$('#mmCase').onclick=wCase;$('#mm12').onclick=w12}
function wHelp(){win('Ayuda',`<ul class="loglist">
 <li><time>Reloj</time><span>Mantenlo presionado 2 segundos para abrir el panel de instructor oculto.</span></li>
 <li><time>Ritmo</time><span>Anterior y Siguiente recorren los 36 ritmos. El teclado de ritmos los muestra todos y tiene «Ritmo al azar» para adivinar.</span></li>
 <li><time>Derivación</time><span>Toca el botón DII del trazo para cambiar de derivación.</span></li>
 <li><time>Sonido</time><span>Toca la bocina del trazo. En iPhone, quita el modo silencio.</span></li>
 <li><time>Alarmas</time><span>Toca «Alarmas» para silenciarlas 2 minutos.</span></li>
 <li><time>Código</time><span>Todo lo que haces queda en la hoja de código.</span></li></ul>`,`<button class="mb" id="hGuide">Abrir el instructivo completo</button>`);$('#hGuide').onclick=()=>{closeWin();location.hash='#instructivo'}}
function wSet(){win('Ajustes',`<label class="sw"><span>Sonido del monitor (pitido y alarmas)</span><input type="checkbox" id="setSnd" ${S.sound?'checked':''}><i></i></label><label class="sw"><span>Avisos hablados (desfibrilador y escenarios)</span><input type="checkbox" id="setVoz" ${S.voz?'checked':''}><i></i></label><p class="note">Los avisos hablados usan la voz en español de tu dispositivo.</p>`);$('#setSnd').onchange=e=>setSound(e.target.checked);$('#setVoz').onchange=e=>{S.voz=e.target.checked;store.set('monVoz',S.voz);if(S.voz)speak('Avisos hablados activados')}}
function setSound(on){S.sound=on;store.set('monSound',on);if(on)audio();const b=document.getElementById('mSnd');if(b)b.textContent=on?'🔊':'🔇';nextAlarm=S.t+.5;toast(on?'Sonido encendido':'Sonido apagado',1400)}

/* ---------- Panel de instructor ---------- */
function instrHTML(){const v=S.v,r=(k,l,mi,ma,st=1)=>{const x=v[k]==null?mi:v[k];return`<div class="irow"><span>${l}</span><input type="range" min="${mi}" max="${ma}" step="${st}" value="${x}" data-v="${k}"><b id="iv_${k}">${v[k]==null?'---':k==='temp'?(+x).toFixed(1):x}</b></div>`};
 return`<h3>Panel de instructor</h3><p class="sub2">Solo tú lo ves. Cambia el caso sin que se note en el monitor.</p>
 <p class="grp">Modo de respuesta del paciente</p><div class="seg2" id="iMode"><button data-m="libro" class="${S.mode==='libro'?'on':''}">De libro</button><button data-m="real" class="${S.mode==='real'?'on':''}">Realista</button></div>
 <label class="sw"><span>Mostrar el nombre del ritmo en el monitor</span><input type="checkbox" id="iDx" ${S.showDx?'checked':''}><i></i></label>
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
function openInstr(){const p=$('#mInstr');p.innerHTML=instrHTML();p.classList.add('on');
 $$('#iMode button').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;store.set('monMode',S.mode);S.thr=S.mode==='libro'?60:55+Math.floor(Math.random()*40);$$('#iMode button').forEach(x=>x.classList.toggle('on',x===b));addLog('Modo '+(S.mode==='libro'?'de libro':'realista'))});
 $('#iDx').onchange=e=>{S.showDx=e.target.checked;store.set('monShowDx',S.showDx);nums()};
 $('#iR').onchange=e=>setRhythm(+e.target.value);
 $$('#iTr button').forEach(b=>b.onclick=()=>{S.gradual=b.dataset.g==='1';$$('#iTr button').forEach(x=>x.classList.toggle('on',x===b))});
 const tlDraw=()=>{const l=$('#tlList');if(!l)return;const ord=S.tl.slice().sort((a,b)=>a.at-b.at);l.innerHTML=ord.length?ord.map(x=>`<li style="align-items:center"><time>${fmt(x.at)}</time><span style="flex:1;${x.done?'opacity:.5;text-decoration:line-through':''}">${RITMOS_PLANO[x.r].n}</span><button class="mb" data-tl="${S.tl.indexOf(x)}" style="min-height:30px;padding:4px 10px" aria-label="Quitar">✕</button></li>`).join(''):'<li><span class="sub2" style="margin:0">Sin eventos programados.</span></li>';
  $$('[data-tl]',l).forEach(b=>b.onclick=()=>{S.tl.splice(+b.dataset.tl,1);tlDraw()})};
 $('#tlAdd').onclick=()=>{const at=(+$('#tlM').value||0)*60+(+$('#tlS').value||0);S.tl.push({at,r:+$('#tlR').value,done:false});if(S.tlStart!=null&&at<=S.t-S.tlStart)S.tl[S.tl.length-1].done=true;tlDraw();toast('Evento agregado a los '+fmt(at),1500)};
 $('#tlGo').onclick=()=>{if(!S.tl.length){toast('Agrega al menos un evento',1600);return}S.tlStart=S.t;S.tl.forEach(x=>x.done=false);$('#tlGo').innerHTML='<span>Reiniciar línea de tiempo</span>';addLog('Inicio de la línea de tiempo');tlDraw();toast('Línea de tiempo en marcha',1500)};
 $('#tlClr').onclick=()=>{S.tl=[];S.tlStart=null;tlDraw()};tlDraw();
 $$('[data-v]',p).forEach(i=>i.oninput=()=>{const k=i.dataset.v;S.v[k]=+i.value;if(k==='fc'&&S.gen&&'rate' in S.gen.p&&RD().def.id!=='bav3')S.gen.p.rate=+i.value;if(k==='fc'&&S.gen&&RD().def.id==='bav3')S.gen.p.vr=+i.value;setTxt('iv_'+k,k==='temp'?S.v[k].toFixed(1):String(S.v[k]));nums()});
 $('#iClose').onclick=()=>p.classList.remove('on');}

/* ---------- Respuesta del paciente (de libro o realista) ----------
   Dosis y energías: guías 2025 de la Asociación Americana del Corazón (soporte vital avanzado del adulto y sus algoritmos);
   control de frecuencia: guía 2024 de fibrilación auricular de la Sociedad Europea de Cardiología. */
const DOSIS={
 'Adrenalina':[['adr1','Paro: 1 mg en bolo','1 miligramo intravenoso o intraóseo cada 3 a 5 minutos. Ritmo no desfibrilable: lo antes posible. Ritmo desfibrilable: después de que fallen las primeras descargas.'],['adrInf','Infusión','2 a 10 microgramos por minuto, ajustando según la respuesta (bradicardia con compromiso hemodinámico).']],
 'Amiodarona':[['amio300','Paro: 300 mg','300 miligramos en bolo; segunda dosis de 150 miligramos. Para fibrilación ventricular o taquicardia ventricular sin pulso que no responde a las descargas.'],['amio150','Con pulso: 150 mg','150 miligramos en 10 minutos, luego infusión de 1 miligramo por minuto por 6 horas (taquicardia de QRS ancho estable).']],
 'Lidocaína':[['lido','1 a 1.5 mg por kilogramo','1 a 1.5 miligramos por kilogramo; segunda dosis de 0.5 a 0.75 miligramos por kilogramo. Alternativa a la amiodarona en el paro.']],
 'Sulfato de magnesio':[['mg','1 a 2 g','1 a 2 gramos intravenoso. Indicado en torsade de pointes; no se recomienda de rutina con QT normal.']],
 'Adenosina':[['aden6','6 mg','6 miligramos intravenoso en bolo rápido, seguido de un bolo de solución salina. Solo si el ritmo es regular (y monomórfico si el QRS es ancho). Contraindicada en asma.'],['aden12','12 mg','Segunda dosis de 12 miligramos si la primera no funcionó.']],
 'Atropina':[['atrop','1 mg','1 miligramo intravenoso cada 3 a 5 minutos, máximo 3 miligramos. Suele no funcionar en bloqueos por debajo del nodo (Mobitz II, completo con QRS ancho).']],
 'Diltiazem':[['dilt','0.25 mg por kilogramo','0.25 miligramos por kilogramo (unos 15 a 20 miligramos) intravenoso en 2 minutos. No en QRS ancho ni en insuficiencia cardiaca con fracción de expulsión reducida.']],
 'Metoprolol':[['meto','2.5 a 5 mg','2.5 a 5 miligramos intravenoso en 2 minutos; puede repetirse hasta 15 miligramos.']],
 'Dopamina':[['dopa','Infusión','5 a 20 microgramos por kilogramo por minuto, ajustando según la respuesta.']],
 'Digoxina':[['digox','0.25 a 0.5 mg','0.25 a 0.5 miligramos intravenoso para control de frecuencia; su efecto tarda horas.']],
 'Procainamida':[['proca','Infusión','20 a 50 miligramos por minuto hasta suprimir la arritmia, hipotensión, ensanchamiento del QRS mayor de 50 % o dosis máxima de 17 miligramos por kilogramo. Evitar con QT largo o insuficiencia cardiaca.']],
 'Gluconato de calcio':[['calcio','10 mL al 10 %','10 mililitros al 10 % (1 gramo) intravenoso en 2 a 3 minutos; repetir si persisten los cambios. Estabiliza la membrana; no baja el potasio. No de rutina en el paro.']],
 'Cloruro de calcio':[['calcio','10 mL al 10 %','10 mililitros al 10 % intravenoso lento, de preferencia por vía central.']],
 'Bicarbonato de sodio':[['bicar','50 mEq','50 miliequivalentes intravenoso. No de rutina en el paro; útil en hiperpotasemia con acidosis metabólica.']],
 'Insulina con glucosa':[['insul','10 unidades con 25 g','10 unidades de insulina rápida intravenosa con 25 gramos de glucosa (50 mililitros al 50 %).']],
 'Glucosa al 10 %':[['gluc','250 mL','250 mililitros (25 gramos) intravenoso, según glucosa capilar.']],
 'Glucosa al 50 %':[['gluc','50 mL','50 mililitros (25 gramos) intravenoso, según glucosa capilar.']],
 'Ácido acetilsalicílico':[['asa','150 a 300 mg','150 a 300 miligramos masticado (síndrome coronario agudo).']],
 'Heparina':[['hep','70 a 100 U por kilogramo','Heparina no fraccionada 70 a 100 unidades por kilogramo intravenoso (síndrome coronario agudo).']],
 'Fibrinolítico':[['fibrino','Según peso','Dosis según peso y protocolo institucional. En el paro por tromboembolia pulmonar masiva sospechada o confirmada.']],
 'Salbutamol':[['salbu','10 a 20 mg','10 a 20 miligramos nebulizado (hiperpotasemia).']],
 'Hidrocortisona':[['hidro','Según indicación','Dosis según indicación (anafilaxia, insuficiencia suprarrenal).']],
 'Naloxona':[['nalox','0.4 a 2 mg','0.4 a 2 miligramos intravenoso; repetir según respuesta. No retrases la reanimación por darla.']],
 'Flumazenil':[['fluma','0.2 mg','0.2 miligramos intravenoso; repetir hasta 1 miligramo.']],
 'Solución Hartmann':[['liq','Bolo de 500 mL','Bolo de 500 a 1000 mililitros.']],
 'Solución salina al 0.9 %':[['liq','Bolo de 500 mL','Bolo de 500 a 1000 mililitros.']],
 'Maniobra vagal':[['vagal','Valsalva modificada','Soplar con fuerza 15 segundos y luego acostar al paciente con las piernas elevadas. Solo en taquicardia regular de QRS estrecho.']],
 'Sedación y analgesia':[['sedac','Antes de cardioversión o marcapasos','Sedación siempre que sea posible antes de la cardioversión o del marcapasos transcutáneo.']],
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
function ev(k,o={}){S.ev.push({t:S.code,k,r:NOM(),...o});if(S.sc)scenHook(k,o)}
function err(m){ev('err',{m});addLog('Error: '+m);toast(m,3600)}
function later(sec,fn){S.sched.push({t:S.t+sec,fn})}
function speak(t){if(!S.voz||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(t);u.lang='es-MX';const vs=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));const mx=vs.find(v=>/MX|US|419/i.test(v.lang))||vs[0];if(mx)u.voice=mx;u.rate=1.02;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const ROSC_V={fc:108,pas:94,pad:60,sat:93,co2:42,fr:12,temp:36.4};
function goTo(name,v,extra,quiet){if(extra){S.extra=extra}else{S.extra=null;S.rhythm=idx(name)}
 S.capture=false;startGen(S.t);if(v)Object.assign(S.v,v);if(S.gen&&v&&v.fc&&'rate' in S.gen.p)S.gen.p.rate=v.fc;
 if(!quiet)addLog('El ritmo cambia'+(S.showDx&&!S.mystery?' a: '+NOM():''));ev('rhythm',{to:NOM()});paceCheck();nums()}
function rosc(name,v){goTo(name||'Taquicardia sinusal',{...ROSC_V,...(v||{})});S.roscAt=S.code;ev('rosc');addLog('Retorno de la circulación espontánea');
 later(1.5,()=>{toast(S.cpr?'El dióxido de carbono espirado subió de golpe: revisa el pulso':'Retorno de la circulación espontánea: hay pulso',3600);speak(S.cpr?'Revise el pulso':'Hay pulso')})}
function setRate(fc){if(!S.gen)return;const p=S.gen.p;if('rate' in p)p.rate=fc;else if('vr' in p)p.vr=fc;S.v.fc=fc}
function bp(d){if(pulseless()||S.v.pas==null)return;S.v.pas=Math.max(50,Math.min(200,S.v.pas+d));S.v.pad=Math.max(30,Math.min(120,S.v.pad+Math.round(d*.6)))}

/* Descargas */
function canFire(){if(S.sync&&C_SINQRS.has(NOM())&&!S.capture){err('El desfibrilador no encuentra onda R para sincronizar: apaga «Sincronizar» para desfibrilar');speak('No se detecta onda R');return false}return true}
function onShock(){const n=NOM(),J=ENERGIAS[S.energy],sync=S.sync;S.shockN++;ev('shock',{J,sync,n:S.shockN});
 if(S.capture){S.pace.on=false;paceUI();S.capture=false;startGen(S.t)}
 if(C_DESF.has(n)){S.arrestShocks++;if(sync)err('En el paro la descarga debe ser no sincronizada');
  const k=S.arrestShocks,anti=S.amio||S.lido;let ok;
  if(libro())ok=S.libroShocks?(k>=S.libroShocks&&(S.libroAnti?anti:true))||k>=S.libroShocks+2:k>=2;
  else{let p=(J>=150?.45:.3)+(k>=2?.1:0)+(anti?.15:0)+(S.adr?.05:0)+(n==='Torsade de pointes'&&S.mgG?.15:0);ok=Math.random()<Math.min(.85,p)}
  if(ok){later(1.2,()=>rosc(n==='Torsade de pointes'||n==='Taquicardia ventricular polimórfica sin pulso'?'Bradicardia sinusal':null,n==='Torsade de pointes'?{fc:66}:null))}
  else{if(!libro()&&Math.random()<.15)later(1.2,()=>goTo(Math.random()<.5?'Asistolia':'Actividad eléctrica sin pulso'));toast('La descarga no revirtió el ritmo: reanuda las compresiones de inmediato',3200);speak('Reanude las compresiones')}
  return}
 if(C_NODESF.has(n)){err('Ritmo no desfibrilable: la descarga no está indicada');return}
 if(n==='Taquicardia ventricular polimórfica con pulso'){if(sync)err('La taquicardia ventricular polimórfica se trata con desfibrilación no sincronizada');
  else if(chance(.8)){later(1.2,()=>goTo('Ritmo sinusal normal',{fc:88,pas:110,pad:70}));toast('Descarga eficaz',2000)}return}
 if(!sync){err('Descarga no sincronizada en un ritmo con pulso: puede caer en la onda T y provocar fibrilación ventricular');
  if(!libro()&&Math.random()<.4)later(.6,()=>{goTo('Fibrilación ventricular');S.arrestStart=S.code});return}
 if(!S.sedado&&S.v.pas!=null&&S.v.pas>=90)ev('aviso',{m:'Cardioversión sin sedación en un paciente consciente'});
 const need=C_FA.has(n)||n==='Flutter auricular'?200:100;
 if(C_FA.has(n)||n==='Flutter auricular'||C_REENT.has(n)||n==='Taquicardia auricular'||n==='Taquicardia ventricular monomórfica con pulso'||n==='Taquicardia de la unión automática'){
  if(J<need)ev('aviso',{m:'Energía menor a la sugerida ('+need+' J)'});
  const ok=libro()?J>=need:Math.random()<(J>=need?.88:.55);
  if(ok){later(1.2,()=>goTo('Ritmo sinusal normal',{fc:86,pas:Math.max(108,S.v.pas||108),pad:70}));toast('Cardioversión eficaz',2200)}else toast('El ritmo no cambió: considera aumentar la energía',3000);return}
 err('La cardioversión no está indicada en este ritmo')}

/* Medicamentos */
function onMed(key,label){const n=NOM();ev('med',{m:key,l:label});addLog('Medicamento: '+label);
 const pl=pulseless();
 const flash=m=>toast(m,3400);
 switch(key){
 case'adr1':if(!pl){err('La dosis de paro de adrenalina es para pacientes sin pulso');setRate(Math.min(180,(S.hr||80)+35));bp(40);return}
  S.adr++;S.lastAdr=S.code;flash('Adrenalina 1 miligramo. Siguiente dosis en 3 a 5 minutos.');return;
 case'adrInf':case'dopa':if(pl){err('Las infusiones no sustituyen las compresiones ni la adrenalina en bolo del paro');return}
  if(C_BRADI_SI.has(n)||C_BRADI_NO.has(n)||S.extra){const up=key==='adrInf'?14:10;setRate(Math.min(90,(S.hr||40)+up));bp(18);S.infusion=true;flash('Infusión iniciada: la frecuencia y la presión suben poco a poco')}else{bp(10);ev('aviso',{m:'Infusión sin bradicardia que la justifique'})}return;
 case'atrop':S.atrop++;if(S.atrop>3){err('La dosis máxima de atropina es de 3 miligramos');return}
  if(pl){err('La atropina no forma parte del algoritmo del paro');return}
  if(C_BRADI_SI.has(n)){if(chance(.75))later(8,()=>goTo('Ritmo sinusal normal',{fc:78,pas:112,pad:70}));else flash('Sin respuesta a la atropina')}
  else if(C_BRADI_NO.has(n)){flash('Sin respuesta: en el bloqueo por debajo del nodo la atropina suele no funcionar. Usa marcapasos o una infusión.')}
  else ev('aviso',{m:'Atropina sin bradicardia'});return;
 case'amio300':if(pl){S.amio=true;flash('Amiodarona 300 miligramos. Si persiste, la segunda dosis es de 150 miligramos.')}else err('En un paciente con pulso la dosis es de 150 miligramos en 10 minutos');return;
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
   goTo('Asistolia',null,null,true);flash('Pausa breve tras la adenosina');
   later(2.6,()=>{if(ok)goTo('Ritmo sinusal normal',{fc:82,pas:Math.max(110,back.v.pas||110),pad:72});else{S.rhythm=back.rhythm;goTo(RITMOS_PLANO[back.rhythm].n,back.v)}});return}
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
  if(C_REENT.has(n)){const ok=libro()?S.sc&&S.sc.id==='tsv_e'?false:true:Math.random()<.4;if(ok)later(4,()=>goTo('Ritmo sinusal normal',{fc:84}));else flash('La maniobra vagal no revirtió la taquicardia');return}
  {const r=S.hr||120;setRate(Math.round(r*.8));later(6,()=>setRate(r))}return;
 case'calcio':if(S.extra&&S.extra.def.id==='hiperk'){S.calcio=S.code;S.kSafe=S.code+300;S.extra.p.k=Math.max(5.6,S.extra.p.k-1.1);goTo(null,{},S.extra,true);flash('El QRS se estrecha: el calcio estabiliza la membrana pero no baja el potasio')}else if(pl)err('El calcio no se recomienda de rutina en el paro');return;
 case'insul':case'salbu':case'bicar':if(S.extra&&S.extra.def.id==='hiperk'){S.kReal-=key==='insul'?.9:key==='salbu'?.6:.3;S.extra.p.k=Math.max(5.6,Math.min(S.extra.p.k,S.kReal));goTo(null,{},S.extra,true);flash('El potasio baja: '+S.kReal.toFixed(1)+' miliequivalentes por litro')}else if(key==='bicar'&&pl)err('El bicarbonato no se recomienda de rutina en el paro');return;
 case'fibrino':S.fibrino=true;return;
 case'liq':bp(8);return;
 case'sedac':S.sedado=true;return;
 case'iot':S.airway=true;flash('Vía aérea avanzada: una ventilación cada 6 segundos sin pausar las compresiones');return;
 }
}

/* Marcapasos transcutáneo: espigas y captura */
function paceCheck(){const p=S.pace,act=p.on&&!p.paused,pl=pulseless();
 const intr=S.capture?0:(S.hr==null?0:S.hr);
 const want=act&&p.ma>=S.thr&&!pl&&p.rate>intr+4;
 if(want&&!S.capture){S.capture=true;S.gen=new ECGM.Gen(ECGM.DEFS.find(d=>d.id==='mp_vvi'),{rate:p.rate},77);S.t0=S.t;S.vi=0;S.v.fc=p.rate;S.v.pas=Math.max(S.v.pas||0,104);S.v.pad=Math.max(S.v.pad||0,66);S.v.sat=Math.max(S.v.sat||0,95);ev('capture',{ma:p.ma});addLog('Captura del marcapasos a '+p.ma+' miliamperios');toast('Captura: cada espiga va seguida de un QRS ancho y hay pulso',3200)}
 else if(!want&&S.capture){S.capture=false;startGen(S.t)}
 else if(S.capture)S.gen.p.rate=p.rate;
 if(act&&pl&&!S.paceErr){S.paceErr=1;err('El marcapasos no está indicado en el paro establecido')}}

/* Cada ciclo de 2 minutos completo */
function onCycle(){ev('cycle');const n=NOM();
 if(C_NODESF.has(n)&&S.adr>0){const tep=S.sc&&S.sc.id==='aesp';
  const ok=libro()?(tep?S.fibrino:S.cyclesAfterAdr>=1):Math.random()<(tep?(S.fibrino?.5:.05):.2);
  S.cyclesAfterAdr++;if(ok)later(1,()=>rosc('Taquicardia sinusal',{fc:104,pas:90,pad:56}))}}

/* ---------- Escenarios ---------- */
const first=(k,f)=>S.ev.find(e=>e.k===k&&(!f||f(e)));
const medT=keys=>{const e=S.ev.find(x=>x.k==='med'&&keys.includes(x.m));return e?e.t:null};
const shocksBefore=t=>S.ev.filter(e=>e.k==='shock'&&e.t<=t).length;
const noErr=m=>!S.ev.some(e=>e.k==='err'&&e.m.includes(m));
const D_=id=>ECGM.DEFS.find(d=>d.id===id);
const ESC=[
 {id:'fv',t:'Paro en fibrilación ventricular',d:'Ritmo desfibrilable: descargas, compresiones, adrenalina y amiodarona.',
  pac:'Hombre de 55 años que se desploma en la sala de espera de urgencias. No responde, no respira y no tiene pulso. Ya tienes el monitor desfibrilador conectado.',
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
  start:()=>goTo('Actividad eléctrica sin pulso',null,null,true),
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Adrenalina lo antes posible (primeros 3 minutos)',20,()=>{const t=medT(['adr1']);return t!=null&&t<=180}],
   ['No desfibrilar',10,()=>!first('shock')],
   ['Tratar la causa probable: fibrinolítico por tromboembolia pulmonar',25,()=>medT(['fibrino'])!=null],
   ['Pausas de compresiones menores de 10 segundos',10,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',20,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')},
 {id:'bradi',t:'Bradicardia inestable',d:'Atropina, marcapasos transcutáneo e infusiones.',
  pac:'Hombre de 80 años traído por síncope al levantarse. Está pálido, frío y confuso. Presión de 82 sobre 50.',
  start:()=>goTo('Bloqueo auriculoventricular de tercer grado (completo)',{pas:82,pad:50,sat:92},null,true),
  items:[['Atropina como primer medicamento',15,()=>medT(['atrop'])!=null],
   ['Marcapasos transcutáneo con captura o infusión de adrenalina o dopamina',35,()=>!!first('capture')||medT(['adrInf','dopa'])!=null],
   ['Sedación y analgesia para el marcapasos',10,()=>!first('capture')||medT(['sedac'])!=null],
   ['Sin medicamentos contraindicados (adenosina, betabloqueador, calcioantagonista)',15,()=>medT(['aden6','aden12','meto','dilt'])==null],
   ['Presión sistólica de 90 o más al terminar',25,()=>(S.v.pas||0)>=90]],
  fin:()=>(S.capture||S.infusion)&&(S.v.pas||0)>=90},
 {id:'tsv_e',t:'Taquicardia supraventricular estable',d:'Maniobras vagales y adenosina.',
  pac:'Mujer de 28 años con palpitaciones de inicio súbito mientras subía escaleras. Consciente, sin dolor torácico. Presión de 112 sobre 74.',
  start:()=>goTo('Taquicardia por reentrada intranodal',null,null,true),
  items:[['Maniobra vagal primero',25,()=>{const v=medT(['vagal']),a=medT(['aden6','aden12']);return v!=null&&(a==null||v<=a)}],
   ['Adenosina 6 miligramos (y 12 si no cede)',25,()=>medT(['aden6'])!=null||!!first('rosc')],
   ['Sin cardioversión en un paciente estable',15,()=>!first('shock')],
   ['Sin calcioantagonista antes de intentar vagales y adenosina',10,()=>{const c=medT(['dilt','meto']);return c==null||(medT(['vagal'])!=null&&c>medT(['vagal']))}],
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
   ['Sin calcioantagonista ni betabloqueador',20,()=>medT(['dilt','meto'])==null],
   ['Cardioversión sincronizada si se vuelve inestable',15,()=>!first('inestable')||!!first('shock',e=>e.sync)],
   ['Conversión a ritmo sinusal',25,()=>NOM()==='Ritmo sinusal normal']],
  fin:()=>NOM()==='Ritmo sinusal normal'},
 {id:'torsade',t:'Torsade de pointes',d:'Sulfato de magnesio y desfibrilación si pierde el pulso.',
  pac:'Mujer de 60 años hospitalizada que recibe haloperidol y levofloxacino, con potasio y magnesio bajos. De pronto pierde el estado de alerta y no tiene pulso.',
  start:()=>{goTo('Torsade de pointes',null,null,true);S.libroShocks=1},
  items:[['Iniciar compresiones en los primeros 10 segundos',15,()=>{const e=first('cpr');return e&&e.t<=10}],
   ['Desfibrilación no sincronizada en menos de 2 minutos',25,()=>{const e=first('shock',e=>!e.sync);return e&&e.t<=120}],
   ['Sulfato de magnesio',25,()=>medT(['mg'])!=null],
   ['Pausas de compresiones menores de 10 segundos',15,()=>noErr('Pausa de compresiones')],
   ['Retorno de la circulación espontánea',20,()=>!!first('rosc')]],
  fin:()=>!!first('rosc')&&medT(['mg'])!=null},
 {id:'hk',t:'Hiperpotasemia',d:'Estabilizar la membrana, meter y sacar el potasio.',
  pac:'Hombre de 55 años en hemodiálisis que faltó a sus dos últimas sesiones. Debilidad y hormigueo en las extremidades. La gasometría reporta potasio de 7.8.',
  start:()=>{S.kReal=7.8;goTo(null,null,{n:'Hiperpotasemia',def:D_('hiperk'),p:{k:7.8},v:{fc:62,pas:146,pad:88,sat:96,co2:38,fr:16,temp:36.4},pulso:1},true);S.kSafe=0},
  items:[['Gluconato o cloruro de calcio en los primeros 2 minutos',30,()=>{const t=medT(['calcio']);return t!=null&&t<=120}],
   ['Insulina con glucosa',20,()=>medT(['insul'])!=null],
   ['Salbutamol nebulizado',10,()=>medT(['salbu'])!=null],
   ['Electrocardiograma de 12 derivaciones',10,()=>!!first('doce')],
   ['Evitar la fibrilación ventricular',30,()=>!S.ev.some(e=>e.k==='rhythm'&&e.to==='Fibrilación ventricular')]],
  fin:()=>S.kReal<=6.3}
];
function scenHook(k,o){}
function scenTick(){const sc=S.sc;if(!sc||sc.done)return;const E=ESC.find(x=>x.id===sc.id);
 // Hiperpotasemia: avanza si no se trata
 if(sc.id==='hk'&&S.extra&&S.extra.def.id==='hiperk'){const lim=libro()?240:180;
  if(S.code>lim&&S.code>S.kSafe&&!sc.hk1){sc.hk1=1;S.kReal=Math.max(S.kReal,8.6);S.extra.p.k=8.6;goTo(null,{fc:48,pas:118,pad:70},S.extra,true);toast('El QRS se ensancha más',2600)}
  if(S.code>lim+90&&S.code>S.kSafe&&S.kReal>8&&!sc.hk2){sc.hk2=1;goTo('Fibrilación ventricular');S.libroShocks=1}}
 if(E.fin()){if(!sc.finAt)sc.finAt=S.code;if(S.code-sc.finAt>12)endScen(true)}}
function startScen(i){const E=ESC[i];closeWin();resetCase();S.sc={id:E.id,i,done:false};S.codeOn=true;S.code=0;S.paused=false;
 E.start();S.v=S.v||{};addLog('Escenario: '+E.t);const b=$('#mRun');if(b)b.textContent='Terminar escenario';
 wCase(true);speak(E.pac)}
function resetCase(){Object.assign(S,{ev:[],sched:[],shockN:0,arrestShocks:0,adr:0,amio:false,amio2:false,lido:false,mgG:false,atrop:0,aden:0,sedado:false,airway:false,fibrino:false,infusion:false,cyclesAfterAdr:0,libroShocks:0,libroAnti:false,paceErr:0,offT:0,offErr:false,kReal:0,kSafe:0,roscAt:null});S.log=[];S.code=0;S.cpr=false;S.cprT=120;S.shocks=0}
function endScen(auto){const sc=S.sc;if(!sc||sc.done)return;sc.done=true;S.codeOn=false;try{window.Stats&&Stats.esc(sc.id,calcScore())}catch(e){}const b=$('#mRun');if(b)b.textContent='Iniciar escenario';
 if(auto){toast('Escenario terminado',2200);speak('Escenario terminado')}addLog('Fin del escenario');wLog()}
function calcScore(){const sc=S.sc,E=ESC.find(x=>x.id===sc.id);let tot=0,got=0;E.items.forEach(([t,p,f])=>{tot+=p;let ok=false;try{ok=!!f()}catch(e){}if(ok)got+=p});const errs=S.ev.filter(e=>e.k==='err').length;return Math.max(0,Math.round((got-Math.min(got,errs*5))/tot*100))}
function scoreHTML(){const sc=S.sc;if(!sc)return'';const E=ESC.find(x=>x.id===sc.id);let tot=0,got=0;
 const rows=E.items.map(([t,p,f])=>{tot+=p;let ok=false;try{ok=!!f()}catch(e){}if(ok)got+=p;return`<li class="${ok?'ok':'no'}"><b>${ok?'✓':'✗'}</b><span>${t}</span><em>${ok?p:0} de ${p}</em></li>`}).join('');
 const errs=S.ev.filter(e=>e.k==='err'),avisos=S.ev.filter(e=>e.k==='aviso');const pen=Math.min(got,errs.length*5);const pct=Math.max(0,Math.round((got-pen)/tot*100));
 return`<div class="score"><div class="ring2" style="--p:${pct}"><b>${pct}</b><span>de 100</span></div><div><p class="grp" style="margin:0">${E.t}</p><p style="margin:4px 0 0;color:#b9b9c0;font-size:14px">${sc.done?'Escenario terminado':'En curso'} · ${fmt(S.code)} · ${errs.length} error${errs.length===1?'':'es'} (menos 5 puntos cada uno)</p></div></div>
 <ul class="check">${rows}</ul>${errs.length?`<p class="grp">Errores</p><ul class="loglist">${errs.map(e=>`<li><time>${fmt(e.t)}</time><span>${e.m}</span></li>`).join('')}</ul>`:''}${avisos.length?`<p class="grp">Observaciones</p><ul class="loglist">${avisos.map(e=>`<li><time>${fmt(e.t)}</time><span>${e.m}</span></li>`).join('')}</ul>`:''}`}

/* ---------- Acciones ---------- */
function setRhythm(i,quiet){S.rhythm=(i+RITMOS_PLANO.length)%RITMOS_PLANO.length;if(S.gradual&&S.gen){S.oldGen=S.gen;S.oldT0=S.t0}else S.oldGen=null;S.extra=null;S.capture=false;startGen(S.t);ev('rhythm',{to:R().n});if(S.pace.on)paceCheck();addLog('Cambio de ritmo: '+R().n);nums();
 if(S.mystery)toast('Ritmo al azar: analiza el trazo y toca «Revelar» cuando tengas tu respuesta',3200);else if(!quiet&&!S.showDx)toast('Ritmo '+(S.rhythm+1)+' de 36',1500);
 const p=document.getElementById('mInstr');if(p&&p.classList.contains('on'))openInstr()}
function startGen(t0){const d=RD0();S.gen=new ECGM.Gen(d.def,{...d.p},1000+Math.floor(Math.random()*5000));S.t0=t0;S.vi=0;S.v={...d.v};$$('.ch').forEach(c=>c.classList.remove('alarm'))}
function paceUI(){const p=S.pace;$('#pRate').innerHTML=p.rate+'<small>por minuto</small>';$('#pMa').innerHTML=p.ma+'<small>miliamperios</small>';$('#pRate').classList.toggle('off',!p.on);$('#pMa').classList.toggle('off',!p.on);$('#pOn').classList.toggle('on',p.on);$('#pPause').classList.toggle('on',p.paused)}
function energyUI(){setTxt('dJ',ENERGIAS[S.energy]+' J');setTxt('dN','Descargas: '+S.shocks)}
function disarm(msg){S.charged=false;S.charging=false;$('#dCharge').classList.remove('ing');$('#dShock').classList.remove('ready');$('#dShock').disabled=true;if(msg)toast(msg)}
function wire(){
 const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f};
 on('mHome',()=>{location.hash='#inicio'});
 on('mSet',wSet);on('mHelp',wHelp);on('mLog',wLog);on('mFull',toggleFull);
 on('mPrev',()=>{S.mystery=false;setRhythm(S.rhythm-1)});on('mNext',()=>{S.mystery=false;setRhythm(S.rhythm+1)});
 on('mManual',()=>{$('#mManual').classList.toggle('on');toast($('#mManual').classList.contains('on')?'Modo manual: tú cambias el ritmo con el teclado de ritmos':'Modo manual apagado')});
 on('mPause',()=>{S.paused=!S.paused;const b=$('#mPause');b.innerHTML=ic(S.paused?'play':'pause')+`<span>${S.paused?'Continuar':'Pausar'}</span>`;b.classList.toggle('g',!S.paused);b.classList.toggle('b',S.paused)});
 on('mReset',()=>{if(!confirm('¿Reiniciar el monitor? Se borra la hoja de código.'))return;const keep={showDx:S.showDx,mode:S.mode},host=el;unmount();Object.assign(S=fresh(),keep);document.body.classList.add('mon-on');mountInto(host);toast('Monitor reiniciado')});
 on('m12',w12);on('mMeds',wMeds);on('mCase',wCase);on('mPres',wCase);
 ['mImg','mAud','mVid'].forEach(id=>on(id,()=>wMedia(id.slice(1).toLowerCase())));
 on('mScen',wScen);on('mKeys',wKeys);
 on('mRun',()=>{if(S.sc&&!S.sc.done){if(confirm('¿Terminar el escenario y ver tu evaluación?'))endScen(false);return}wScen()});
 on('mNibp',()=>{if(S.nibp)return;S.nibp=true;const b=$('#mNibp span');b.textContent='Midiendo…';timers.push(setTimeout(()=>{S.nibp=false;b.textContent='Medir presión';const ok=RD().pulso>0&&S.v.pas!=null;const r=ok?S.v.pas+'/'+S.v.pad+' ('+pam()+')':'sin lectura: no se detecta pulso';addLog('Presión no invasiva: '+r);toast('Presión no invasiva: '+r);nums()},3500))});
 on('mCpr',()=>{S.cpr=!S.cpr;ev(S.cpr?'cpr':'cpr_off');if(S.cpr&&!S.codeOn&&pulseless()){S.codeOn=true}$('#mCpr').classList.toggle('on',S.cpr);setTxt('mCprL',S.cpr?'Compresiones en curso':'Ciclo de compresiones');addLog(S.cpr?'Inicio de compresiones':'Pausa de compresiones');if(!S.cpr){S.cprT=120;setTxt('mCprT','2:00')}});
 $$('[data-hide]').forEach(b=>b.onclick=()=>{const k=b.dataset.hide;S.hid[k]=!S.hid[k];b.classList.toggle('on',!!S.hid[k]);b.textContent=(S.hid[k]?'Mostrar ':'Ocultar ')+{ecg:'frecuencia',pa:'presión',sat:'saturación',co2:'dióxido de carbono'}[k];$(`[data-ch="${k}"]`).classList.toggle('hid',!!S.hid[k]);nums()});
 on('mHideCtl',()=>{$('#mon').classList.add('noctl');setTimeout(sizeCanvases,30)});
 on('mShowCtl',()=>{$('#mon').classList.remove('noctl');setTimeout(sizeCanvases,30)});
 on('ctlBtn',()=>{$('#mon').classList.toggle('ctl-open');$('#ctlBtn').classList.toggle('on')});
 on('pOn',()=>{S.pace.on=!S.pace.on;S.paceT0=S.t;ev(S.pace.on?'pace_on':'pace_off');addLog(S.pace.on?'Marcapasos encendido a '+S.pace.rate+' por minuto':'Marcapasos apagado');paceUI();paceCheck()});
 on('pR-',()=>{S.pace.rate=Math.max(30,S.pace.rate-5);paceUI();paceCheck()});on('pR+',()=>{S.pace.rate=Math.min(180,S.pace.rate+5);paceUI();paceCheck()});
 on('pM-',()=>{S.pace.ma=Math.max(0,S.pace.ma-5);paceUI();paceCheck()});on('pM+',()=>{S.pace.ma=Math.min(200,S.pace.ma+5);if(S.pace.on)addLog('Marcapasos a '+S.pace.ma+' miliamperios');paceUI();paceCheck()});
 on('pPause',()=>{S.pace.paused=!S.pace.paused;paceUI();paceCheck();toast(S.pace.paused?'Marcapasos en pausa: ves el ritmo propio del paciente':'Marcapasos reanudado')});
 on('mSync',()=>{S.sync=!S.sync;$('#mSync').classList.toggle('on',S.sync);$('#mon').classList.toggle('sinc',S.sync);addLog(S.sync?'Modo sincronizado activado':'Modo sincronizado apagado');if(S.charged)disarm('Carga anulada al cambiar el modo')});
 on('dAnalyze',()=>{if(S.analyzing)return;const b=$('#dAnalyze span');if(S.cpr){toast('Movimiento detectado: detén las compresiones para analizar',2600);speak('Movimiento detectado. Detenga las compresiones.');return}
  S.analyzing=true;b.textContent='Analizando…';$('#dAnalyze').classList.add('on');addLog('Análisis del ritmo');ev('analiza');toast('Analizando ritmo. No toque al paciente.');speak('Analizando ritmo. No toque al paciente.');
  timers.push(setTimeout(()=>{S.analyzing=false;b.textContent='Analizar';$('#dAnalyze').classList.remove('on');const n=NOM();const si=C_DESF.has(n)||(!S.capture&&(S.hr||0)>=180&&n.includes('ventricular'));
   if(si){S.sync=false;$('#mSync').classList.remove('on');$('#mon').classList.remove('sinc');S.energy=ENERGIAS.indexOf(200);energyUI();toast('Descarga recomendada. Cargando a 200 J.',3000);speak('Descarga recomendada. Cargando. Aléjense del paciente.');$('#dCharge').click();timers.push(setTimeout(()=>speak('Presione el botón de descarga'),2900))}
   else{toast(pulseless()?'Descarga no recomendada. Reanuda las compresiones.':'Descarga no recomendada.',3000);speak(pulseless()?'Descarga no recomendada. Inicie reanimación cardiopulmonar.':'Descarga no recomendada.')}},4000))});
 on('dE-',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.max(0,S.energy-1);energyUI()});
 on('dE+',()=>{if(S.charged)disarm('Carga anulada al cambiar la energía');S.energy=Math.min(ENERGIAS.length-1,S.energy+1);energyUI()});
 on('dCharge',()=>{if(S.charging||S.charged)return;S.charging=true;$('#dCharge').classList.add('ing');$('#dCharge span').textContent='Cargando…';addLog('Carga a '+ENERGIAS[S.energy]+' J');
  timers.push(setTimeout(()=>{if(!S.charging)return;S.charging=false;S.charged=true;$('#dCharge').classList.remove('ing');$('#dCharge span').textContent='Cargado';$('#dShock').disabled=false;$('#dShock').classList.add('ready');toast('Cargado. Aléjense del paciente.')},2600))});
 on('dShock',()=>{if(!S.charged)return;if(!canFire())return;S.shocks++;addLog((S.sync?'Cardioversión sincronizada':'Descarga')+' de '+ENERGIAS[S.energy]+' J (número '+S.shocks+')');const f=$('#mFlash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');disarm();$('#dCharge span').textContent='Cargar';energyUI();onShock();nums()});
 on('dDisarm',()=>{if(S.charged||S.charging){disarm('Desfibrilador desarmado');$('#dCharge span').textContent='Cargar';addLog('Desfibrilador desarmado')}});
 on('mLead',()=>{S.lead=(S.lead+1)%12;$('#mLead').textContent=LBL[S.lead];const N=S.n;for(let k=Math.max(0,N-NS);k<N;k++){const ts=k/FS,tl=ts-S.t0;if(tl<0)continue;S.gen.value(tl,BUF);ring.ecg[k%NS]=BUF[S.lead]}nums()});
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
function onKey(e){if(e.key==='Escape'){closeWin();$('#mInstr')&&$('#mInstr').classList.remove('on')}}
let ro;
function mountInto(target){el=target;newRings();if(!S.gen){startGen(S.t-WIN);S.n=Math.floor((S.t-WIN)*FS)}
 for(let k=Math.floor((S.t-WIN)*FS);k<Math.floor(S.t*FS);k++)sample(k);S.n=Math.max(S.n,Math.floor(S.t*FS));S.vi=ECGM.Gen.lb(S.gen.Vn,S.t-S.t0);
 el.innerHTML=markup();wire();paceUI();energyUI();nums();$('#mLead').textContent=LBL[S.lead];
 if(sessionStorage.getItem('ekg_rot'))$('#mon').classList.add('rot-ok');
 $('#rotOk').addEventListener('click',()=>sessionStorage.setItem('ekg_rot','1'));
 sizeCanvases();ro=window.ResizeObserver?new ResizeObserver(()=>sizeCanvases()):null;ro&&$$('.wv').forEach(w=>ro.observe(w));
 addEventListener('resize',sizeCanvases);addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onVis);
 S.last=0;raf=requestAnimationFrame(frame);}
function mount(target){S=S||fresh();mountInto(target)}
function unmount(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];ro&&ro.disconnect();removeEventListener('resize',sizeCanvases);removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVis);raf=0;if(el)el.innerHTML='';document.body.classList.remove('mon-on')}
function preset(i){S=S||fresh();S.extra=null;S.capture=false;S.rhythm=i;S.mystery=false;S.gen=null;S.oldGen=null}
return{mount,unmount,preset};
})();
