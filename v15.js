/* EKG · versión 1.5 · Ilustraciones animadas dibujadas con código.
   Logo del búho, panel del corazón del inicio, tarjeta de frases y una ilustración distinta en cada pantalla.
   En modo ahorro (y con movimiento reducido) todas se quedan quietas.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const Arte=(()=>{

/* ---------- Búho: silueta con trazo de electrocardiograma en el pecho (viewBox 0 0 100 100) ---------- */
function buhoG(c={}){const b=c.body||'#f2f7ff',d=c.disc||'#0b2a5e',ir=c.iris||'#5aaaff',p=c.pupil||'#0b2a5e',t=c.trace||'#0b2a5e',w=c.wing||'#c3d5f3',k=c.beak||'#5aaaff';
 return`<path d="M18 11Q23 25 33 29.5Q50 23 67 29.5Q77 25 82 11Q87 30 82.5 45Q87 63 75.5 77Q64 89 50 97Q36 89 24.5 77Q13 63 17.5 45Q13 30 18 11Z" fill="${b}"/>
 <path d="M24 52Q26 69 37 81M76 52Q74 69 63 81" fill="none" stroke="${w}" stroke-width="2.6" stroke-linecap="round"/>
 <path d="M24.5 33.5Q38 26.5 50 37Q62 26.5 75.5 33.5" fill="none" stroke="${w}" stroke-width="2.4" stroke-linecap="round"/>
 <g class="b-ojos"><circle cx="37.5" cy="44" r="12.2" fill="${d}"/><circle cx="62.5" cy="44" r="12.2" fill="${d}"/>
 <circle cx="37.5" cy="44" r="7.4" fill="${ir}"/><circle cx="62.5" cy="44" r="7.4" fill="${ir}"/>
 <circle cx="37.5" cy="44" r="4.4" fill="${p}"/><circle cx="62.5" cy="44" r="4.4" fill="${p}"/>
 <circle cx="35.6" cy="42" r="1.7" fill="#fff"/><circle cx="60.6" cy="42" r="1.7" fill="#fff"/></g>
 <path d="M46.2 54.5L50 52.3L53.8 54.5L50 61.5Z" fill="${k}"/>
 <path class="b-tr" d="M29 74H39.5L42 70.5L44.5 74H46L49.5 62.5L53.5 84L57 70L59.5 74H71" fill="none" stroke="${t}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`}
/* Mosaico como el ícono de la app: fondo azul oscuro y búho claro */
function buho(size=30){return`<svg class="buho" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="bhg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14306b"/><stop offset=".55" stop-color="#0d2a66"/><stop offset="1" stop-color="#1a5ad0"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#bhg)"/><g transform="translate(13 14) scale(.74)">${buhoG()}</g></svg>`}

/* ---------- Panel del inicio: corazón que late al ritmo del trazo brillante ----------
   El trazo es un ritmo sinusal a 70 por minuto (4 latidos en 600 unidades). El barrido de luz cruza la onda R
   de cada latido cada 0.857 segundos y el corazón se contrae justo después. */
function hero(){
 const beat=b=>`M${b} 185H${b+22}Q${b+31} 175 ${b+40} 185H${b+52}L${b+57} 191L${b+64} 128L${b+71} 207L${b+77} 185H${b+92}Q${b+106} 169 ${b+120} 185H${b+150}`;
 const tr=[0,150,300,450].map(beat).join('');
 return`<figure class="hero-art" aria-hidden="true"><svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="hzbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1d4a"/><stop offset=".55" stop-color="#0d2e72"/><stop offset="1" stop-color="#1748a8"/></linearGradient>
  <radialGradient id="hzgl" cx=".7" cy=".42" r=".5"><stop offset="0" stop-color="#4f8dff" stop-opacity=".6"/><stop offset=".6" stop-color="#4f8dff" stop-opacity=".12"/><stop offset="1" stop-color="#4f8dff" stop-opacity="0"/></radialGradient>
  <pattern id="hzg1" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(140,185,255,.09)" stroke-width="1"/></pattern>
  <pattern id="hzg5" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="url(#hzg1)"/><path d="M100 0H0V100" fill="none" stroke="rgba(140,185,255,.18)" stroke-width="1.2"/></pattern>
  <linearGradient id="hzmg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".47" stop-color="#fff" stop-opacity="1"/><stop offset=".485" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset=".97" stop-color="#fff" stop-opacity="1"/><stop offset=".985" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>
  <mask id="hzm" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="340"><rect class="hz-sw" x="0" y="0" width="1200" height="340" fill="url(#hzmg)"/></mask>
  <linearGradient id="hzhd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fc0ff" stop-opacity="0"/><stop offset=".8" stop-color="#7fc0ff" stop-opacity=".22"/><stop offset="1" stop-color="#7fc0ff" stop-opacity="0"/></linearGradient>
  <radialGradient id="hzhb" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#cfe6ff"/><stop offset=".25" stop-color="#6aa8ff"/><stop offset=".52" stop-color="#2d6cf0"/><stop offset=".8" stop-color="#1c3a9a"/><stop offset="1" stop-color="#101f60"/></radialGradient>
  <radialGradient id="hzhp" cx=".78" cy=".78" r=".5"><stop offset="0" stop-color="#d9b8ff" stop-opacity=".75"/><stop offset="1" stop-color="#b48cff" stop-opacity="0"/></radialGradient>
  <linearGradient id="hzao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d0ff"/><stop offset=".5" stop-color="#4a7fe8"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient>
  <linearGradient id="hzpu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3c8ff"/><stop offset=".5" stop-color="#7464f5"/><stop offset="1" stop-color="#2f2a85"/></linearGradient>
  <filter id="hzf" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="hzt" x="-5%" y="-40%" width="110%" height="180%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <rect width="600" height="340" fill="url(#hzbg)"/><rect width="600" height="340" fill="url(#hzg5)"/><rect width="600" height="340" fill="url(#hzgl)"/>
 <path d="${tr}" fill="none" stroke="rgba(150,200,255,.16)" stroke-width="2" stroke-linejoin="round"/>
 <g class="hz-tr" mask="url(#hzm)" filter="url(#hzt)"><path d="${tr}" fill="none" stroke="#bfe0ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>
 <g class="hz-hd mov"><rect x="540" y="0" width="60" height="340" fill="url(#hzhd)"/></g>
 <circle class="hz-ping mov" cx="410" cy="162" r="104" fill="none" stroke="#8fc2ff" stroke-width="2"/>
 <g transform="translate(300 46) scale(1.08)"><g class="hz-hrt" filter="url(#hzf)">
  <path d="M58 88L56 22" stroke="url(#hzao)" stroke-width="20" stroke-linecap="round" fill="none"/>
  <path d="M90 98C92 70 104 58 122 54C140 50 152 56 160 66" stroke="url(#hzpu)" stroke-width="20" stroke-linecap="round" fill="none"/>
  <path d="M102 64C88 52 74 50 62 56" stroke="url(#hzpu)" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="M122 26L117 2M140 20V-2M157 24L164 3" stroke="#86b6ff" stroke-width="9" stroke-linecap="round"/>
  <path d="M106 86C100 44 114 22 138 20C160 18 175 32 173 60" stroke="url(#hzao)" stroke-width="24" stroke-linecap="round" fill="none"/>
  <ellipse cx="54" cy="106" rx="30" ry="34" fill="url(#hzhb)"/>
  <path d="M150 84C166 72 186 80 182 97C178 108 162 106 153 101Z" fill="url(#hzhb)"/>
  <path d="M48 100C30 122 32 158 56 184C80 208 120 222 152 228C160 229 164 223 165 216C172 180 182 144 176 112C172 92 156 80 136 78C112 76 72 78 48 100Z" fill="url(#hzhb)"/>
  <path d="M48 100C30 122 32 158 56 184C80 208 120 222 152 228C160 229 164 223 165 216C172 180 182 144 176 112C172 92 156 80 136 78C112 76 72 78 48 100Z" fill="url(#hzhp)" stroke="rgba(210,235,255,.55)" stroke-width="1.4"/>
  <path d="M50 142C92 154 140 152 176 132M44 168C86 182 138 180 170 164" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1.2"/>
  <path d="M122 84C126 122 140 174 156 222" fill="none" stroke="rgba(225,242,255,.6)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M128 118L152 108M134 150L162 144M127 132L106 150M142 182L118 190" fill="none" stroke="rgba(225,242,255,.38)" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M62 110C50 142 66 178 104 204" fill="none" stroke="rgba(225,242,255,.4)" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="80" cy="128" rx="20" ry="32" fill="rgba(255,255,255,.16)"/>
 </g></g>
 </svg></figure>`}

/* ---------- Ilustraciones de las tarjetas grandes del inicio (usan el color de cada tarjeta) ---------- */
const cardArt={
 aprender:`<svg class="card-art" viewBox="0 0 200 120" aria-hidden="true"><g class="a-float"><path class="fi" d="M100 18L152 38L100 58L48 38Z"/><path class="k" d="M72 48V64Q100 78 128 64V48"/><path class="k" d="M152 38V62"/><circle class="fi" cx="152" cy="66" r="4.5"/></g>
  <path class="k a-draw" d="M16 88H58L64 81L70 88H76L83 64L90 102L96 88H114Q124 79 134 88H184"/></svg>`,
 monitor:`<svg class="card-art" viewBox="0 0 200 120" aria-hidden="true"><rect x="34" y="8" width="112" height="76" rx="11" class="fi" opacity=".14"/><rect x="34" y="8" width="112" height="76" rx="11" class="k"/>
  <rect x="44" y="17" width="92" height="50" rx="5" fill="#081426"/><path class="a-draw" d="M48 46H62L66 42L70 46H74L79 28L84 58L88 46H100Q106 39 112 46H132" fill="none" stroke="#30d158" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="128" cy="25" r="2.6" fill="#ff375f" class="a-blink"/><path class="k" d="M90 84V98M74 100H106"/>
  <path class="k s" d="M146 48C166 48 168 70 160 78M146 58C176 58 182 84 172 92"/>
  <g transform="translate(146 76) rotate(-12)"><rect width="22" height="30" rx="7" class="fi"/><rect x="-3" y="27" width="28" height="9" rx="3" class="fs"/></g>
  <g transform="translate(166 84) rotate(10)"><rect width="22" height="30" rx="7" class="fi"/><rect x="-3" y="27" width="28" height="9" rx="3" class="fs"/></g>
  <path class="a-spark" d="M182 56L176 66H182L177 76" fill="none" stroke="#ffb340" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};

/* ---------- Ilustraciones por pantalla (viewBox 0 0 240 150) ---------- */
const V='viewBox="0 0 240 150"';
const ART={
 /* Aprender a leer: sistema de conducción con el impulso que lo recorre */
 conduccion:`<svg ${V}><path class="ff" d="M120 136C78 114 44 90 42 60C40 36 60 22 82 26C99 29 111 41 120 52C129 41 141 29 158 26C180 22 200 36 198 60C196 90 162 114 120 136Z"/>
  <path class="k a-beat" d="M120 136C78 114 44 90 42 60C40 36 60 22 82 26C99 29 111 41 120 52C129 41 141 29 158 26C180 22 200 36 198 60C196 90 162 114 120 136Z"/>
  <path class="k s" d="M84 48Q100 60 114 76M120 84V94M120 94L106 110L100 122M120 94L136 108L144 120M100 122L92 126M100 122L102 130M144 120L152 124M144 120L142 130"/>
  <path class="k ka mov a-comet" pathLength="100" d="M84 48Q100 60 114 76L120 84V94L136 108L144 120L152 124"/>
  <path class="k ka mov a-comet" pathLength="100" d="M84 48Q100 60 114 76L120 84V94L106 110L100 122L92 126"/>
  <circle class="fa a-node" cx="84" cy="48" r="6"/><circle class="fa a-node d2" cx="116" cy="78" r="5"/>
  <text x="70" y="40" class="tx">Nodo sinusal</text><text x="126" y="72" class="tx">Nodo<tspan x="126" dy="10">auriculoventricular</tspan></text><text x="150" y="134" class="tx">Purkinje</text></svg>`,
 /* Instructivo del monitor: torso con los 10 electrodos de las 12 derivaciones */
 torso:`<svg ${V}><path class="ff" d="M96 18C96 30 106 36 120 36C134 36 144 30 144 18C166 22 186 30 196 44C204 58 206 96 206 146H34C34 96 36 58 44 44C54 30 74 22 96 18Z"/>
  <path class="k" d="M96 18C96 30 106 36 120 36C134 36 144 30 144 18C166 22 186 30 196 44C204 58 206 96 206 146M34 146C34 96 36 58 44 44C54 30 74 22 96 18"/>
  <path class="k s" d="M84 48Q100 44 116 50M124 50Q140 44 156 48M120 50V116"/>
  ${[[62,52,'#f5f5f7'],[178,52,'#1d1d1f'],[68,132,'#03aa49'],[172,132,'#e3002b'],[112,74,'#e3002b'],[128,74,'#ffd60a'],[134,88,'#03aa49'],[140,100,'#0071e3'],[156,100,'#ff9f0a'],[172,98,'#8668ff']].map(([x,y,c],i)=>`<circle class="mov a-ping" style="animation-delay:${(i*.22).toFixed(2)}s;stroke:${c}" cx="${x}" cy="${y}" r="6" fill="none" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5.5" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>`).join('')}</svg>`,
 /* Atlas: libro abierto con dos ritmos y una hoja que da vuelta */
 atlas:`<svg ${V}><path class="fp" d="M30 36Q75 26 120 40V130Q75 118 30 128Z"/><path class="fp" d="M210 36Q165 26 120 40V130Q165 118 210 128Z"/>
  <path class="k" d="M30 36Q75 26 120 40V130Q75 118 30 128ZM210 36Q165 26 120 40V130Q165 118 210 128Z"/>
  <path class="k a-draw" d="M38 78H52L55 75L58 78H61L65 60L69 92L72 78H82Q88 72 94 78H112"/>
  <path class="k ka a-draw d2" d="M128 78L133 76L136 80L139 75L142 79L145 60L149 92L152 78L156 81L160 76L164 80L167 61L171 92L174 78L178 80L183 75L186 79L190 64L194 90L197 78H202"/>
  <path class="k s" d="M40 100Q75 94 110 104M40 110Q75 104 110 114M130 104Q165 94 200 100M130 114Q165 104 200 110"/>
  <path class="fa" d="M176 30V52L182 47L188 52V31Z"/>
  <path class="fp k a-page mov" d="M120 40Q165 26 210 36V128Q165 118 120 130Z" opacity=".9"/></svg>`,
 /* Casos clínicos: expediente con el trazo y las decisiones que se van palomeando */
 casos:`<svg ${V}><rect class="fp" x="70" y="18" width="100" height="124" rx="10"/><rect class="k" x="70" y="18" width="100" height="124" rx="10"/><rect class="fi" x="100" y="11" width="40" height="15" rx="5"/>
  <circle class="fs" cx="92" cy="46" r="9"/><path class="k s" d="M108 42H152M108 52H140"/>
  <path class="k ka a-draw" d="M80 76H94L97 72L100 76H103L107 60L111 90L114 76H126Q132 70 138 76H160"/>
  ${[0,1,2].map(i=>`<path class="k s" d="M100 ${104+i*12}H154"/><path class="k ko a-tick" style="animation-delay:${(.4+i*.5).toFixed(1)}s" d="M82 ${103+i*12}L86 ${107+i*12}L93 ${99+i*12}"/>`).join('')}</svg>`,
 /* Casos de guardia: la noche en el hospital */
 guardia:`<svg ${V}><path class="fs" d="M176 22A22 22 0 1 0 198 50A17 17 0 1 1 176 22Z" opacity=".9"/>
  ${[[40,26],[70,18],[120,30],[214,80],[150,14]].map(([x,y],i)=>`<path class="fi a-twinkle" style="animation-delay:${i*.45}s" d="M${x} ${y-5}L${x+1.4} ${y-1.4}L${x+5} ${y}L${x+1.4} ${y+1.4}L${x} ${y+5}L${x-1.4} ${y+1.4}L${x-5} ${y}L${x-1.4} ${y-1.4}Z"/>`).join('')}
  <path class="ff" d="M40 132V60H120V40H170V132Z"/><path class="k" d="M40 132V60H120V40H170V132M28 132H212"/><path class="k ka" d="M145 50V66M137 58H153"/>
  ${[[52,72],[76,72],[100,72],[52,96],[100,96],[132,80],[152,80],[132,104],[152,104]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="12" height="12" rx="2" class="${i===3||i===7?'win a-blink':'fs'}" ${i===3||i===7?`style="animation-delay:${i*.3}s"`:''}/>`).join('')}
  <path class="k ka a-draw" d="M18 142H70L74 138L78 142H82L86 128L90 150L94 142H110Q116 136 122 142H222"/></svg>`,
 /* Práctica: cronómetro con el trazo adentro */
 practica:`<svg ${V}><circle class="ff" cx="120" cy="80" r="52"/><circle class="k" cx="120" cy="80" r="52"/><path class="k" d="M112 20H128M120 20V28M160 38L168 30"/>
  ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return`<path class="k s" d="M${(120+Math.sin(a)*44).toFixed(1)} ${(80-Math.cos(a)*44).toFixed(1)}L${(120+Math.sin(a)*48).toFixed(1)} ${(80-Math.cos(a)*48).toFixed(1)}"/>`}).join('')}
  <path class="k s" d="M80 92H96L99 89L102 92H104L108 76L112 104L115 92H128Q133 87 138 92H160"/>
  <g class="a-spin"><path class="k ka" d="M120 80V40"/></g><circle class="fa" cx="120" cy="80" r="4.5"/>
  <circle class="fo a-pop" cx="182" cy="112" r="13"/><path d="M176 112L180.5 116.5L189 107" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="a-pop"/></svg>`,
 /* Mi progreso (el «Historial»): un trazo que se vuelve barras de avance */
 progreso:`<svg ${V}><path class="k s" d="M30 130H214M30 130V22"/>
  <path class="k a-draw" d="M34 96H48L51 92L54 96H57L61 78L65 108L68 96H78Q84 90 90 96H98"/>
  ${[[110,40],[132,58],[154,74],[176,90],[198,104]].map(([x,h],i)=>`<rect class="fi a-grow" style="animation-delay:${(i*.18).toFixed(2)}s;opacity:${(.45+i*.13).toFixed(2)}" x="${x-8}" y="${130-h}" width="16" height="${h}" rx="4"/>`).join('')}
  <path class="k ka" d="M100 96L120 84L142 70L164 56L190 34"/><circle class="fa" cx="190" cy="34" r="5"/>
  <g class="a-float"><circle class="fs" cx="60" cy="40" r="13"/><path class="fi" d="M60 31L62.6 36.6L68.6 37.2L64 41.2L65.4 47.2L60 44L54.6 47.2L56 41.2L51.4 37.2L57.4 36.6Z"/></g></svg>`,
 /* Comparador: dos trazos encimados y una lupa que los recorre */
 comparar:`<svg ${V}><path class="k" d="M20 62H44L47 58L50 62H53L57 40L61 76L64 62H78Q84 56 90 62H112L115 58L118 62H121L125 40L129 76L132 62H146Q152 56 158 62H180L183 58L186 62H189L193 40L197 76L200 62H220"/>
  <path class="k ka" d="M20 104L26 101L30 106L34 99L38 104L42 82L46 120L50 104L56 107L60 100L64 105L70 82L74 120L78 104L84 106L88 100L92 105L97 82L101 120L105 104L112 102L116 106L120 100L124 104L130 82L134 120L138 104H150L154 100L158 106L164 82L168 120L172 104L178 107L182 100L186 105L192 82L196 120L200 104H220"/>
  <g class="a-slide"><circle cx="120" cy="82" r="30" class="glass-l"/><circle cx="120" cy="82" r="30" class="k" stroke-width="4"/><path class="k" stroke-width="7" d="M142 104L160 122"/></g></svg>`,
 /* Bibliografía: vara de Asclepio (una serpiente, sin alas) y libros */
 asclepio:`<svg ${V}><g><rect class="fs" x="30" y="108" width="90" height="16" rx="3"/><rect class="fi" x="36" y="92" width="80" height="16" rx="3" opacity=".75"/><rect class="fs" x="42" y="76" width="70" height="16" rx="3" opacity=".8"/><path class="k" d="M30 124H120"/><path d="M48 100H100M50 116H106" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/></g>
  <path class="k" stroke-width="5" d="M170 20V136"/><circle class="fi" cx="170" cy="18" r="5"/>
  <g class="a-float"><path class="k ko" stroke-width="5.5" d="M172 128C150 122 150 108 170 104C190 100 190 86 170 82C150 78 150 64 170 60C186 56 190 46 180 38"/><ellipse class="fo" cx="178" cy="35" rx="7" ry="5" transform="rotate(-30 178 35)"/><path class="ka k" stroke-width="1.6" d="M172 31L166 28M166 28L163 30M166 28L164 25"/></g></svg>`,
 /* Repaso de errores: la tacha que se vuelve palomita */
 errores:`<svg ${V}><g class="a-spin slow" style="transform-origin:120px 75px"><path class="k s" stroke-width="3" d="M120 26A49 49 0 0 1 168 66M120 124A49 49 0 0 1 72 84"/><path class="fs" d="M170 56L172 74L158 66Z"/><path class="fs" d="M70 94L68 76L82 84Z"/></g>
  <rect class="fp" x="88" y="50" width="64" height="50" rx="12"/><rect class="k" x="88" y="50" width="64" height="50" rx="12"/>
  <g class="a-x"><path class="k ka" stroke-width="5" d="M110 64L130 86M130 64L110 86"/></g><g class="a-ok"><path class="k ko" stroke-width="5" d="M106 76L116 86L134 64"/></g></svg>`,
 /* Algoritmos de urgencia: diagrama de flujo con el paso que avanza */
 algoritmo:`<svg ${V}><rect class="fp" x="90" y="14" width="60" height="22" rx="7"/><rect class="k" x="90" y="14" width="60" height="22" rx="7"/>
  <path class="fp" d="M120 50L146 66L120 82L94 66Z"/><path class="k" d="M120 50L146 66L120 82L94 66Z"/>
  <rect class="fp" x="36" y="104" width="60" height="24" rx="7"/><rect class="k" x="36" y="104" width="60" height="24" rx="7"/><rect class="fp" x="144" y="104" width="60" height="24" rx="7"/><rect class="k" x="144" y="104" width="60" height="24" rx="7"/>
  <path class="k s" d="M120 36V50M94 66H66V104M146 66H174V104"/>
  <path class="k ka mov a-comet" pathLength="100" d="M120 36V50L146 66H174V104"/><path class="k ka mov a-comet d2" pathLength="100" d="M120 36V50L94 66H66V104"/>
  <g transform="translate(206 32)"><circle class="fp" r="15"/><circle class="k" r="15"/><g class="a-spin"><path class="k ka" d="M0 0V-10"/></g><path class="k" d="M-4 -19H4"/></g></svg>`,
 /* Guía de bolsillo (en lugar de «Mis notas»): libreta con el trazo que se escribe */
 libreta:`<svg ${V}><rect class="fp" x="56" y="16" width="128" height="122" rx="10"/><rect class="k" x="56" y="16" width="128" height="122" rx="10"/>
  ${[0,1,2,3,4,5].map(i=>`<circle cx="${74+i*19}" cy="16" r="5" class="fp k"/>`).join('')}
  <path class="k s" d="M70 44H170M70 100H170M70 114H150M70 128H130"/>
  <path class="k ka a-draw slow" d="M70 74H88L91 70L94 74H97L102 54L107 92L111 74H126Q133 67 140 74H170"/>
  <g class="a-pen"><path class="fi" d="M178 40L190 52L160 82L146 86L150 72Z"/><path class="fs" d="M150 72L160 82L146 86Z"/></g></svg>`,
 /* Variantes normales: corazón del adulto (lento) y del niño (rápido) */
 variantes:`<svg ${V}><g class="a-beat slow"><path class="ff" d="M82 106C56 92 36 78 36 58C36 44 48 36 60 38C70 39 77 46 82 52C87 46 94 39 104 38C116 36 128 44 128 58C128 78 108 92 82 106Z"/><path class="k" d="M82 106C56 92 36 78 36 58C36 44 48 36 60 38C70 39 77 46 82 52C87 46 94 39 104 38C116 36 128 44 128 58C128 78 108 92 82 106Z"/></g>
  <g class="a-beat fast"><path class="ff" d="M172 92C156 84 144 76 144 64C144 56 151 51 158 52C164 53 168 57 172 61C176 57 180 53 186 52C193 51 200 56 200 64C200 76 188 84 172 92Z"/><path class="k ka" d="M172 92C156 84 144 76 144 64C144 56 151 51 158 52C164 53 168 57 172 61C176 57 180 53 186 52C193 51 200 56 200 64C200 76 188 84 172 92Z"/></g>
  <path class="k a-draw" d="M24 130H44L47 127L50 130H53L57 114L61 142L64 130H90Q96 124 102 130H124"/>
  <path class="k ka a-draw d2" d="M138 130H143L145 128L147 130L150 118L153 140L155 130H160Q163 126 166 130H170L172 128L174 130L177 118L180 140L182 130H187Q190 126 193 130H198L200 128L202 130L205 118L208 140L210 130H216"/></svg>`,
 /* Marcapasos definitivo: generador, cable al corazón y espigas en el trazo */
 marcapasos:`<svg ${V}><rect class="fs" x="26" y="30" width="54" height="40" rx="18"/><rect class="k" x="26" y="30" width="54" height="40" rx="18"/><path class="k s" d="M40 44H54M40 52H60M40 60H50"/>
  <path class="k" d="M80 50C104 50 108 30 132 34C150 37 152 56 150 70"/>
  <path class="ff" d="M152 108C130 96 114 84 114 66C114 54 124 47 134 48C142 49 148 54 152 59C156 54 162 49 170 48C180 47 190 54 190 66C190 84 174 96 152 108Z"/><path class="k a-beat" d="M152 108C130 96 114 84 114 66C114 54 124 47 134 48C142 49 148 54 152 59C156 54 162 49 170 48C180 47 190 54 190 66C190 84 174 96 152 108Z"/>
  <circle class="fa a-blink" cx="150" cy="72" r="4"/>
  <path class="k" d="M18 128H44V108M44 128L52 108L60 142L64 128H96V108M96 128L104 108L112 142L116 128H148V108M148 128L156 108L164 142L168 128H222"/>
  ${[44,96,148].map((x,i)=>`<path class="k ka a-blink" style="animation-delay:${i*.3}s" d="M${x} 128V104"/>`).join('')}</svg>`,
 /* Ajustes (la «Configuración»): corazón con engrane */
 ajustes:`<svg ${V}><g class="a-spin slow" style="transform-origin:150px 66px"><path class="fs" d="${gear(150,66,34,26,10)}"/><circle cx="150" cy="66" r="11" class="fp"/></g>
  <path class="ff" d="M98 120C70 104 50 88 50 66C50 52 62 43 75 44C85 45 92 51 98 57C104 51 111 45 121 44C134 43 146 52 146 66C146 88 126 104 98 120Z"/>
  <path class="k ka a-beat" d="M98 120C70 104 50 88 50 66C50 52 62 43 75 44C85 45 92 51 98 57C104 51 111 45 121 44C134 43 146 52 146 66C146 88 126 104 98 120Z"/>
  <path class="k ka" d="M62 82H78L82 76L86 82H90L95 64L100 98L104 82H134"/></svg>`,
 /* Pantalla vacía: trofeo con destellos */
 vacio:`<svg ${V}><path class="fs" d="M92 30H148V60C148 78 136 90 120 90C104 90 92 78 92 60Z"/><path class="k" d="M92 30H148V60C148 78 136 90 120 90C104 90 92 78 92 60ZM92 40H78C78 56 86 64 96 66M148 40H162C162 56 154 64 144 66M120 90V108M100 120H140L136 108H104Z"/>
  <path class="fi" d="M120 44L123.5 51.5L131.5 52.3L125.5 57.7L127.2 65.5L120 61.5L112.8 65.5L114.5 57.7L108.5 52.3L116.5 51.5Z"/>
  ${[[70,30],[172,26],[182,80],[60,84]].map(([x,y],i)=>`<path class="fi a-twinkle" style="animation-delay:${i*.4}s" d="M${x} ${y-6}L${x+1.6} ${y-1.6}L${x+6} ${y}L${x+1.6} ${y+1.6}L${x} ${y+6}L${x-1.6} ${y+1.6}L${x-6} ${y}L${x-1.6} ${y-1.6}Z"/>`).join('')}</svg>`
};
function gear(cx,cy,R,r,n){const p=(a,rr)=>`${(cx+Math.cos(a)*rr).toFixed(1)} ${(cy+Math.sin(a)*rr).toFixed(1)}`,s=Math.PI/n,pts=[];
 for(let k=0;k<n;k++){const b=k*2*s;pts.push(p(b-s*.42,R),p(b+s*.42,R),p(b+s*.62,r),p(b+s*1.38,r))}return'M'+pts.join('L')+'Z'}
/* Versión 3.1: encabezados con los íconos en tercera dimensión; ART conserva los dibujos anteriores como respaldo */
const IMG3={torso:'v30/monitor-0',atlas:'v30/ekg-0',casos:'v30/consultas-0',guardia:'v31/guardia',practica:'v30/practica-0',progreso:'v30/avance-0',comparar:'v31/comparar',asclepio:'v31/biblio',errores:'v31/errores',algoritmo:'v31/algoritmos',libreta:'v31/bolsillo',variantes:'v31/variantes',marcapasos:'v31/marcapasos',ajustes:'v31/ajustes'};
const fig=(k,cls='')=>IMG3[k]?`<figure class="arte a31 ${cls}" aria-hidden="true"><img src="img/${IMG3[k]}.webp" alt="" width="300" height="300"></figure>`:ART[k]?`<figure class="arte ${cls}" aria-hidden="true">${ART[k].replace('<svg ','<svg class="arte-svg" ')}</figure>`:'';

/* ---------- Tarjeta de frases: una distinta cada día; al tocarla cambia ---------- */
const FRASES=['El conocimiento también salva vidas.','Cada trazo cuenta una historia; aprende a leerla.','Trata al paciente, no al monitor.','Un ritmo bien leído es una decisión bien tomada.','Lo que practicas hoy es la calma de tu próxima guardia.','El electrocardiograma no se memoriza, se entiende.','Antes de tratar el trazo, revisa los electrodos.','Sin pulso no hay duda: compresiones fuertes y rápidas.','Un poco cada día vence a una noche entera de estudio.','Ninguna máquina sustituye tu juicio clínico.','Primero el ritmo, después la frecuencia, luego todo lo demás.','Si tienes un trazo previo, compáralo siempre.','Un paciente inestable no espera a que termines de medir.','La onda P es la primera pista: búscala siempre.','Leer en orden evita que el trazo te engañe.','Cada minuto sin compresiones cuenta en contra.','Preguntar a tiempo también es parte de ser buen médico.','El mejor equipo es el que se comunica con claridad.','Una taquicardia de complejo ancho es ventricular hasta demostrar lo contrario.','La práctica no te hace perfecto; te hace seguro.','Escucha al paciente: la clínica completa al trazo.','Un error repasado es un error que no se repite.','La calma también se entrena.','Detrás de cada trazo hay una persona.','Medir con calma evita errores con prisa.','Domina lo básico y lo difícil se vuelve sencillo.','En la guardia, la preparación se nota.','Mira el trazo completo antes de concluir.','Hoy estudias por tus pacientes de mañana.','Cada latido es una oportunidad para aprender.'];
const diaN=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,0,1))/864e5)};
let fIdx=((diaN()%FRASES.length)+FRASES.length)%FRASES.length;
function frase(){return`<section class="frase glass rise" style="--i:6" id="frase" role="button" tabindex="0" aria-label="Frase del día. Toca para ver otra.">
 <svg class="fr-ic" viewBox="0 0 48 44" aria-hidden="true"><path class="fr-h" d="M24 41S4 29 3.4 15.6C3 8 8.4 3 14.6 3C19 3 22 5.6 24 9C26 5.6 29 3 33.4 3C39.6 3 45 8 44.6 15.6C44 29 24 41 24 41Z"/><path class="fr-t" d="M8 22H16L19 17L23 28L27 12L30 22H40"/></svg>
 <blockquote id="frT" aria-live="polite">«${FRASES[fIdx]}»</blockquote><i class="fr-line"></i>
 <small class="fr-tip">Toca para otra frase</small>
 <div class="fr-pie" aria-hidden="true"><svg class="fr-olas" viewBox="0 0 220 40" preserveAspectRatio="none"><path class="fr-ola" d="M0 22C40 4 80 40 130 18C170 2 200 14 220 8V40H0Z"/><path class="fr-ola2" d="M0 30C50 18 90 42 140 30C180 20 204 28 220 24V40H0Z"/></svg>
  <svg class="fr-est" viewBox="60 0 110 92"><g class="fr-st"><path d="M76 8V26C76 44 88 52 100 52C112 52 124 44 124 26V8"/><circle cx="76" cy="7" r="4"/><circle cx="124" cy="7" r="4"/><path d="M100 52V62C100 80 118 84 134 80C148 76 152 64 152 56"/><circle cx="152" cy="46" r="11"/><circle class="fr-dot" cx="152" cy="46" r="4.5"/></g></svg></div></section>`}
function fraseWire(){const b=document.getElementById('frase');if(!b)return;const t=document.getElementById('frT');
 const next=()=>{fIdx=(fIdx+1)%FRASES.length;t.classList.add('out');setTimeout(()=>{t.textContent='«'+FRASES[fIdx]+'»';t.classList.remove('out')},220)};
 b.onclick=next;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}}}

/* ---------- Una ilustración distinta en el encabezado de cada pantalla ---------- */
function cual(h){const p=h.split('/'),[a,b,c,d]=p;
 if(a==='aprender'&&!b)return'conduccion';
 if(a==='instructivo')return'torso';
 if(a!=='aprender')return null;
 if(b==='atlas'&&(c==null||c===''))return'atlas';
 if(b==='casos'&&!c)return'casos';
 if(b==='casos'&&c==='guardia'&&(d==null||d===''))return'guardia';
 if(b==='practica'&&!c)return'practica';
 return{progreso:'progreso',comparar:'comparar',biblio:'asclepio',errores:'errores',algoritmos:'algoritmo',bolsillo:'libreta',variantes:'variantes'}[b]||(b==='marcapasos'&&(c==null||c==='')?'marcapasos':null)}
function decorar(el,h){try{const k=cual(h);if(!k||!ART[k]||el.querySelector('.pg-head'))return;
 const h1=el.querySelector('h1'),sh=h1?null:el.querySelector('.sec-head');if(!h1&&!sh)return;
 const box=document.createElement('div');box.className='pg-head';
 if(h1){box.classList.add('h1');h1.parentNode.insertBefore(box,h1);const tx=document.createElement('div');tx.className='pg-txt';box.appendChild(tx);
  const lead=h1.nextElementSibling&&h1.nextElementSibling.classList.contains('lead')?h1.nextElementSibling:null;tx.appendChild(h1);if(lead)tx.appendChild(lead)}
 else{sh.parentNode.insertBefore(box,sh);sh.classList.add('pg-txt');box.appendChild(sh)}
 box.insertAdjacentHTML('beforeend',fig(k,'rise'));box.lastElementChild.style.setProperty('--i','2')}catch(e){}}

return{buho,buhoG,hero,cardArt,frase,fraseWire,decorar,fig,ART,FRASES};
})();
