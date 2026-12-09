/* EKG · versión 1.3 · Ilustración del contexto de cada caso clínico.
   Lee la viñeta (edad, sexo, lugar, síntomas y signos vitales) y dibuja la escena animada con código:
   el paciente, lo que siente, dónde está y su monitor latiendo a la frecuencia del caso. */
'use strict';
const CaseArt=(()=>{
const low=s=>String(s||'').toLowerCase();
const SINT=[
 ['dolor',/dolor (tor[aá]cico|en el pecho|opresivo|retroesternal|precordial)|opresi[oó]n|angina|dolor epig[aá]strico/,'Dolor torácico','#ff375f'],
 ['palp',/palpitacion/,'Palpitaciones','#ff9f0a'],
 ['disnea',/disnea|falta de aire|ahogo|ortopnea|respira r[aá]pido/,'Disnea','#64d2ff'],
 ['mareo',/s[ií]ncope|desmay|mareo|lipotimia|casi s[ií]ncope|se desvanece/,'Mareo o síncope','#bf5af2'],
 ['sudor',/diaforesis|sudoros|sudor fr[ií]o/,'Diaforesis','#5ac8fa'],
 ['fiebre',/fiebre|febril|38\.\d|39\.\d|40\.\d/,'Fiebre','#ff6b3d'],
 ['nausea',/n[aá]usea|v[oó]mito/,'Náusea','#30d158'],
 ['debil',/debilidad|hormigueo|fatiga|cansancio|astenia/,'Debilidad','#ffd60a'],
 ['incons',/inconsciente|no responde|sin pulso|pierde el estado de alerta|paro/,'Sin respuesta','#8e8e93'],
 ['edema',/edema|piernas hinchadas/,'Edema','#7f8cff']];
function parse(o){const t=low(o.texto);
 const sx=/\b(mujer|femenin|niña|nacida|señora|paciente de sexo femenino)/.test(t)?'f':'m';
 const m=t.match(/(\d+)\s*(años|meses)/),edad=/reci[eé]n nacid/.test(t)?.05:m?(m[2]==='meses'?+m[1]/12:+m[1]):45;
 const lugar=o.lugar||(/consulta|consultorio|control|chequeo|valoraci[oó]n preoperatoria/.test(t)?'Consultorio':/posoperatorio|hospitaliz|pase de visita|\bpiso\b|internad/.test(t)?'Hospitalización':/domicilio|en su casa|en casa/.test(t)?'Domicilio':/ambulancia|prehospitalari/.test(t)?'Ambulancia':'Urgencias');
 const neg=(re)=>{const g=new RegExp(re.source,'g');let m,any=false;while((m=g.exec(t))){const pre=t.slice(Math.max(0,m.index-26),m.index);if(!/(niega|sin|no presenta|no tiene|no hay|ni)\s+([a-záéíóúñ]+\s+){0,4}$/.test(pre))any=true;if(!m[0].length)g.lastIndex++}return any};
 const s=SINT.filter(x=>neg(x[1]));
 const fc=o.fc||(()=>{const v=low((o.vitals||[]).join(' ')).match(/frecuencia cardiaca\s*(\d+)/);return v?+v[1]:null})();
 const pa=o.pa||(()=>{const v=low((o.vitals||[]).join(' ')).match(/(\d{2,3})\/(\d{2,3})/);return v?v[1]+'/'+v[2]:null})();
 const sat=o.sat||(()=>{const v=low((o.vitals||[]).join(' ')).match(/saturaci[oó]n[^\d]*(\d{2,3})/);return v?+v[1]:null})();
 return{sx,edad,lugar,s,fc,pa,sat,lying:s.some(x=>x[0]==='incons')||lugar==='Hospitalización'};}
function room(l){const w={Consultorio:['#2a3550','#1f283d'],Hospitalización:['#24324a','#1b2538'],Domicilio:['#3a2f2a','#2a221e'],Ambulancia:['#2c3440','#1e242e'],Urgencias:['#22324d','#1a2438']}[l]||['#22324d','#1a2438'];
 let g=`<defs><linearGradient id="caw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${w[0]}"/><stop offset="1" stop-color="${w[1]}"/></linearGradient></defs><rect width="360" height="200" fill="url(#caw)"/><rect y="152" width="360" height="48" fill="rgba(0,0,0,.28)"/>`;
 if(l==='Domicilio')g+=`<rect x="24" y="30" width="58" height="44" rx="3" fill="#3f5f86"/><path d="M53 30v44M24 52h58" stroke="#2a221e" stroke-width="3"/><rect x="230" y="96" width="70" height="56" rx="6" fill="#5b4636"/>`;
 else if(l==='Consultorio')g+=`<rect x="22" y="34" width="62" height="40" rx="3" fill="#33507a"/><path d="M53 34v40M22 54h62" stroke="#2a3550" stroke-width="3"/><rect x="214" y="112" width="96" height="8" rx="3" fill="#7a6a5a"/><rect x="220" y="120" width="5" height="32" fill="#5d5045"/><rect x="298" y="120" width="5" height="32" fill="#5d5045"/>`;
 else if(l==='Ambulancia')g+=`<rect x="0" y="22" width="360" height="10" fill="#3a4250"/><rect x="24" y="40" width="40" height="70" rx="6" fill="#39424f"/><path d="M30 60h28M44 46v28" stroke="#ff453a" stroke-width="4"/>`;
 else g+=`<rect x="20" y="32" width="64" height="104" rx="2" fill="rgba(120,170,230,.10)"/><path d="M20 33h64" stroke="#7d8aa1" stroke-width="2"/><path d="M26 36q6 46 0 98M40 36q6 46 0 98M54 36q6 46 0 98M68 36q6 46 0 98" stroke="rgba(160,190,230,.22)" stroke-width="5" fill="none"/>`;
 return g+`<rect x="12" y="8" width="${l.length*6+20}" height="17" rx="8.5" fill="rgba(255,255,255,.1)"/><text x="22" y="20" font-size="10" font-weight="600" fill="#cfd9ee">${l}</text>`}
function person(P,skin){const old=P.edad>=65,kid=P.edad<12,sc=kid?(P.edad<2?.55:.75):1,hair=old?'#d9d9de':P.sx==='f'?'#5a3a28':'#2f241d',gown=P.sx==='f'?'#9ec3f0':'#86b3e8';
 if(P.lying){const x=120,y=112;return{svg:`<g class="ca-pt"><rect x="90" y="122" width="200" height="10" rx="4" fill="#5b6b8c"/><rect x="104" y="132" width="6" height="22" fill="#4a5875"/><rect x="270" y="132" width="6" height="22" fill="#4a5875"/><rect x="96" y="112" width="186" height="10" rx="5" fill="#dfe6f2"/>
  <rect x="${x+8}" y="${y-12}" width="${150*sc}" height="${22*sc+2}" rx="11" fill="${gown}"/><rect x="${x+8+150*sc*.55}" y="${y-12}" width="${150*sc*.45}" height="${22*sc+2}" rx="11" fill="#d8dde8"/>
  <g class="ca-chest"><ellipse cx="${x+40*sc}" cy="${y-3}" rx="${16*sc}" ry="${7*sc}" fill="${gown}"/></g><ellipse cx="${x-4}" cy="${y-2}" rx="${14*sc+2}" ry="${13*sc+2}" fill="${skin}"/>
  <path d="M${x-14*sc} ${y-8*sc}q${10*sc} -${12*sc} ${22*sc} -2" fill="none" stroke="${hair}" stroke-width="${5*sc}" stroke-linecap="round"/>${P.sx==='f'&&!kid?`<path d="M${x-12} ${y-6}q-8 10 -4 20" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/>`:''}</g>`,head:[x-4,y-2],chest:[x+40*sc,y-4],sc}}
 const x=170,base=150,h=86*sc;
 return{svg:`<g class="ca-pt"><rect x="104" y="118" width="160" height="10" rx="4" fill="#5b6b8c"/><rect x="116" y="128" width="6" height="24" fill="#4a5875"/><rect x="246" y="128" width="6" height="24" fill="#4a5875"/><rect x="108" y="108" width="150" height="10" rx="5" fill="#dfe6f2"/>
  <path d="M${x-8*sc} ${base-30*sc}v${30*sc}M${x+8*sc} ${base-30*sc}v${30*sc}" stroke="#46587a" stroke-width="${9*sc}" stroke-linecap="round"/>
  <g class="ca-chest"><rect x="${x-17*sc}" y="${base-h+22*sc}" width="${34*sc}" height="${44*sc}" rx="${12*sc}" fill="${gown}"/></g>
  <circle cx="${x}" cy="${base-h+10*sc}" r="${13*sc}" fill="${skin}"/>
  <path d="M${x-13*sc} ${base-h+8*sc}q${13*sc} -${20*sc} ${26*sc} 0" fill="${hair}"/>${P.sx==='f'&&!kid?`<path d="M${x-13} ${base-h+8}q-5 18 2 28M${x+13} ${base-h+8}q5 18 -2 28" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/>`:''}
  <circle cx="${x-4.5*sc}" cy="${base-h+11*sc}" r="${1.4*sc}" fill="#2b2b2b"/><circle cx="${x+4.5*sc}" cy="${base-h+11*sc}" r="${1.4*sc}" fill="#2b2b2b"/><path d="M${x-4*sc} ${base-h+17*sc}q${4*sc} ${-2*sc} ${8*sc} 0" stroke="#7a4b3a" stroke-width="${1.3*sc}" fill="none"/></g>`,head:[x,base-h+10*sc],chest:[x,base-h+40*sc],sc,hand:[x+20*sc,base-h+44*sc]}}
function fx(P,F){const[hx,hy]=F.head,[cx,cy]=F.chest,sc=F.sc;let g='';const has=k=>P.s.some(x=>x[0]===k);
 if(has('dolor')){g+=`<g class="ca-pain">${[0,1,2].map(i=>`<circle cx="${cx}" cy="${cy}" r="${10+i*7}" fill="none" stroke="#ff375f" stroke-width="2" style="animation-delay:${i*.35}s"/>`).join('')}</g>`;if(!P.lying)g+=`<path d="M${cx+18*sc} ${cy+14*sc}q-10 -6 -14 -14" stroke="#f1cfae" stroke-width="${6*sc}" stroke-linecap="round" fill="none"/>`}
 if(has('palp'))g+=`<g transform="translate(${cx+26} ${cy-24})"><g class="ca-palp"><path d="M0 6c-5-6-14-1-9 7l9 9 9-9c5-8-4-13-9-7z" fill="#ff9f0a"/><path d="M-16 6h-6M24 6h-6" stroke="#ff9f0a" stroke-width="2" stroke-linecap="round"/></g></g>`;
 if(has('disnea'))g+=`<g class="ca-breath">${[0,1,2].map(i=>`<circle cx="${hx+(P.lying?-18:16)}" cy="${hy+2}" r="${3+i}" fill="rgba(200,235,255,.75)" style="animation-delay:${i*.4}s"/>`).join('')}</g>`;
 if(has('mareo'))g+=`<g class="ca-dizzy" style="transform-origin:${hx}px ${hy-22}px">${[0,1,2,3].map(i=>{const a=i*Math.PI/2;return`<path transform="translate(${hx+Math.cos(a)*16} ${hy-22+Math.sin(a)*5})" d="M0-4l1.2 2.8 3 .2-2.3 2 .7 3-2.6-1.6-2.6 1.6.7-3-2.3-2 3-.2z" fill="#ffd60a"/>`}).join('')}</g>`;
 if(has('sudor'))g+=`<g class="ca-sweat">${[[-10,-4],[9,-6],[-3,6]].map(([a,b],i)=>`<g transform="translate(${hx+a} ${hy+b})"><path d="M0-3q3 4 0 6q-3-2 0-6z" fill="#9fd4ff" style="animation-delay:${i*.5}s"/></g>`).join('')}</g>`;
 if(has('fiebre'))g+=`<g transform="translate(${hx+18} ${hy-20})"><rect x="-2.5" y="-14" width="5" height="18" rx="2.5" fill="#f2f2f7"/><circle cy="6" r="4.5" fill="#ff453a"/><rect x="-1.2" y="-6" width="2.4" height="10" fill="#ff453a" class="ca-temp"/></g>`;
 if(has('nausea'))g+=`<g transform="translate(${hx-24} ${hy-14})"><path d="M0 0q6-8 12 0t12 0" stroke="#30d158" stroke-width="2.4" fill="none" class="ca-wave"/></g>`;
 if(has('incons'))g+=`<text x="${hx}" y="${hy-26}" text-anchor="middle" font-size="12" font-weight="800" fill="#ff453a" class="ca-blink">¡No responde!</text>`;
 return g}
function monitor(P){const fc=P.fc,dur=fc?Math.max(.27,60/fc):0;
 return`<g transform="translate(286 34)"><path d="M32 46v72M20 118h24" stroke="#8a93a3" stroke-width="2"/><rect width="64" height="46" rx="6" fill="#0f1114" stroke="#3a3f48"/>
  <clipPath id="camc"><rect x="3" y="4" width="58" height="24"/></clipPath><g clip-path="url(#camc)"><path class="ca-tr" style="animation-duration:${dur?dur*2:2}s" d="M3 16h8l3-3 3 3h3l3-11 4 18 3-7h7l4-4 4 4h8M61 16h8l3-3 3 3h3l3-11 4 18 3-7h7l4-4 4 4h8" fill="none" stroke="#30d158" stroke-width="1.5"/></g>
  <g transform="translate(7 32) scale(.42)"><path class="ca-hb" style="animation-duration:${dur||1}s" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z" fill="#ff375f"/></g>
  <text x="60" y="42" font-size="12" font-weight="700" text-anchor="end" fill="#30d158">${fc||'--'}</text></g>`}
function html(o){const P=parse(o),skin=P.s.some(x=>x[0]==='incons')?'#d6cdc6':P.s.some(x=>x[0]==='sudor'||x[0]==='mareo')?'#ecd8c2':'#f1cfae',F=person(P,skin);
 const chips=P.s.map(x=>`<span style="--c:${x[3]}"><i></i>${x[2]}</span>`).join('');
 const vit=[P.fc?['Frecuencia',P.fc+' por minuto','#30d158']:null,P.pa?['Presión',P.pa,'#ff453a']:null,P.sat?['Saturación',P.sat+' %','#40e0ff']:null].filter(Boolean);
 return`<figure class="cart"><svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración del caso: ${esc(P.lugar)}">${room(P.lugar)}${F.svg}${fx(P,F)}${monitor(P)}</svg>
 ${chips||vit.length?`<figcaption>${chips?`<div class="cart-s">${chips}</div>`:''}${vit.length?`<div class="cart-v">${vit.map(v=>`<span style="--c:${v[2]}"><small>${v[0]}</small><b>${v[1]}</b></span>`).join('')}</div>`:''}</figcaption>`:''}</figure>`}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
return{html,parse};
})();
