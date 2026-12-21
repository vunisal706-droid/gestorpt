/* ==========================================================================
   Cuadernillos de trabajo · Gestor PT y AL
   Genera cuadernillos imprimibles (A4 vertical) a partir del programa
   específico de cada alumno/a, por trimestre y nivel de trabajo.
   ========================================================================== */
(function(){
'use strict';
var CQ = window.CQ = window.CQ || {};
var K = '#2b2d42';           // color del contorno
var SW = 3.6;                // grosor del contorno

/* ---------- Biblioteca de dibujos (SVG 100×100) ----------
   Cada dibujo es una función f(c) donde c(color) devuelve el color o blanco
   si se pide el dibujo «para colorear». */
var I = {};
function S(extra){ return 'stroke="'+K+'" stroke-width="'+SW+'" stroke-linejoin="round" stroke-linecap="round"'+(extra?' '+extra:''); }
var s = S();

I.sol = function(c){ var r=''; for(var i=0;i<8;i++){var a=i*Math.PI/4,x1=50+30*Math.cos(a),y1=50+30*Math.sin(a),x2=50+43*Math.cos(a),y2=50+43*Math.sin(a);r+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" '+s+'/>';}
  return r+'<circle cx="50" cy="50" r="22" fill="'+c('#ffcd3c')+'" '+s+'/><circle cx="43" cy="47" r="2.4" fill="'+K+'"/><circle cx="57" cy="47" r="2.4" fill="'+K+'"/><path d="M42 56 Q50 63 58 56" fill="none" '+s+'/>'; };
I.luna = function(c){ return '<path d="M58 12 A38 38 0 1 0 88 68 A30 30 0 1 1 58 12Z" fill="'+c('#ffe27a')+'" '+s+'/>'; };
I.estrella = function(c){ return '<polygon points="50,8 61,37 92,38 67,57 76,88 50,70 24,88 33,57 8,38 39,37" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.nube = function(c){ return '<path d="M25 72 Q8 72 10 58 Q12 46 26 47 Q28 30 46 30 Q60 30 64 42 Q80 38 86 52 Q94 70 76 72 Z" fill="'+c('#e6f3ff')+'" '+s+'/>'; };
I.corazon = function(c){ return '<path d="M50 86 C12 62 8 30 30 22 C41 18 48 26 50 32 C52 26 59 18 70 22 C92 30 88 62 50 86Z" fill="'+c('#ff5a6e')+'" '+s+'/>'; };
I.flor = function(c){ var p=''; for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5;p+='<circle cx="'+(50+15*Math.cos(a)).toFixed(1)+'" cy="'+(36+15*Math.sin(a)).toFixed(1)+'" r="10" fill="'+c('#ff8fb8')+'" '+s+'/>';}
  return '<path d="M50 50 L50 92" fill="none" '+s+'/><path d="M50 78 Q36 64 30 74 Q40 82 50 78Z" fill="'+c('#5cbf5c')+'" '+s+'/>'+p+'<circle cx="50" cy="36" r="8" fill="'+c('#ffcd3c')+'" '+s+'/>'; };
I.arbol = function(c){ return '<rect x="43" y="58" width="14" height="34" rx="2" fill="'+c('#a0693c')+'" '+s+'/><circle cx="50" cy="38" r="30" fill="'+c('#5cbf5c')+'" '+s+'/><circle cx="40" cy="32" r="4" fill="'+c('#e8524a')+'" '+s+'/><circle cx="60" cy="44" r="4" fill="'+c('#e8524a')+'" '+s+'/><circle cx="55" cy="26" r="4" fill="'+c('#e8524a')+'" '+s+'/>'; };
I.hoja = function(c){ return '<path d="M20 80 Q20 25 80 20 Q82 75 20 80Z" fill="'+c('#7ccf5a')+'" '+s+'/><path d="M22 78 Q48 52 70 30" fill="none" '+s+'/>'; };
I.seta = function(c){ return '<path d="M40 56 L38 88 L62 88 L60 56Z" fill="'+c('#fff1d6')+'" '+s+'/><path d="M12 58 Q14 16 50 16 Q86 16 88 58 Z" fill="'+c('#e8524a')+'" '+s+'/><circle cx="34" cy="38" r="6" fill="#fff" '+s+'/><circle cx="60" cy="30" r="5" fill="#fff" '+s+'/><circle cx="68" cy="47" r="4" fill="#fff" '+s+'/>'; };
I.globo = function(c){ return '<path d="M50 70 Q46 80 52 86 Q58 92 50 98" fill="none" '+s+'/><ellipse cx="50" cy="38" rx="24" ry="30" fill="'+c('#ff5a6e')+'" '+s+'/><path d="M46 68 L54 68 L50 74Z" fill="'+c('#ff5a6e')+'" '+s+'/>'+(c('x')==='x'?'<ellipse cx="41" cy="27" rx="5" ry="8" fill="#fff" opacity=".7"/>':''); };
I.pelota = function(c){ return '<circle cx="50" cy="50" r="38" fill="#fff" '+s+'/><path d="M14 40 Q50 52 86 40 L88 56 Q50 68 12 56Z" fill="'+c('#e8524a')+'" '+s+'/><path d="M50 12 Q36 50 50 88" fill="none" '+s+'/>'; };
I.casa = function(c){ return '<rect x="20" y="45" width="60" height="45" fill="'+c('#ffe3b3')+'" '+s+'/><polygon points="12,48 50,14 88,48" fill="'+c('#e8524a')+'" '+s+'/><rect x="42" y="62" width="16" height="28" fill="'+c('#a0693c')+'" '+s+'/><rect x="25" y="55" width="12" height="12" fill="'+c('#8fd3ff')+'" '+s+'/><rect x="63" y="55" width="12" height="12" fill="'+c('#8fd3ff')+'" '+s+'/>'; };
I.coche = function(c){ return '<path d="M8 66 L8 52 Q10 46 18 46 L28 46 L38 30 L66 30 L78 46 L88 48 Q94 50 94 58 L94 66 Z" fill="'+c('#e8524a')+'" '+s+'/><path d="M40 34 L36 46 L52 46 L52 34Z M56 34 L56 46 L72 46 L64 34Z" fill="'+c('#bfe6ff')+'" '+s+'/><circle cx="28" cy="68" r="10" fill="'+c('#555')+'" '+s+'/><circle cx="74" cy="68" r="10" fill="'+c('#555')+'" '+s+'/>'; };
I.autobus = function(c){ return '<rect x="6" y="24" width="88" height="46" rx="6" fill="'+c('#ffc83d')+'" '+s+'/><rect x="12" y="31" width="15" height="14" fill="'+c('#bfe6ff')+'" '+s+'/><rect x="32" y="31" width="15" height="14" fill="'+c('#bfe6ff')+'" '+s+'/><rect x="52" y="31" width="15" height="14" fill="'+c('#bfe6ff')+'" '+s+'/><rect x="72" y="31" width="15" height="24" fill="'+c('#bfe6ff')+'" '+s+'/><line x1="8" y1="54" x2="66" y2="54" '+s+'/><circle cx="26" cy="72" r="9" fill="'+c('#555')+'" '+s+'/><circle cx="74" cy="72" r="9" fill="'+c('#555')+'" '+s+'/>'; };
I.barco = function(c){ return '<path d="M10 66 L90 66 L78 86 L22 86Z" fill="'+c('#a0693c')+'" '+s+'/><line x1="50" y1="14" x2="50" y2="66" '+s+'/><polygon points="52,16 52,60 82,60" fill="'+c('#ffffff')+'" '+s+'/><polygon points="48,24 48,60 24,60" fill="'+c('#e8524a')+'" '+s+'/>'; };
I.avion = function(c){ return '<path d="M10 52 Q10 44 22 44 L80 44 Q94 46 94 52 Q94 58 80 60 L22 60 Q10 60 10 52Z" fill="'+c('#dfeefc')+'" '+s+'/><path d="M44 46 L58 18 L66 18 L62 46Z M44 58 L58 86 L66 86 L62 58Z" fill="'+c('#4fa3e0')+'" '+s+'/><path d="M14 46 L8 32 L16 32 L26 46Z" fill="'+c('#4fa3e0')+'" '+s+'/><circle cx="76" cy="52" r="3" fill="'+K+'"/><circle cx="66" cy="52" r="3" fill="'+K+'"/>'; };
I.bici = function(c){ return '<circle cx="24" cy="64" r="18" fill="none" '+s+'/><circle cx="76" cy="64" r="18" fill="none" '+s+'/><path d="M24 64 L40 38 L66 38 L76 64 M40 38 L52 64 L66 38 M24 64 L52 64" fill="none" stroke="'+c('#2f9e6e')+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 30 L46 30 M64 38 L62 26 L72 24" fill="none" '+s+'/>'; };
I.tren = function(c){ return '<rect x="40" y="30" width="50" height="40" rx="4" fill="'+c('#4fa3e0')+'" '+s+'/><rect x="10" y="44" width="34" height="26" fill="'+c('#e8524a')+'" '+s+'/><rect x="16" y="28" width="10" height="16" fill="'+c('#555')+'" '+s+'/><rect x="50" y="38" width="14" height="12" fill="'+c('#bfe6ff')+'" '+s+'/><rect x="70" y="38" width="14" height="12" fill="'+c('#bfe6ff')+'" '+s+'/><circle cx="24" cy="74" r="8" fill="'+c('#555')+'" '+s+'/><circle cx="56" cy="74" r="8" fill="'+c('#555')+'" '+s+'/><circle cx="78" cy="74" r="8" fill="'+c('#555')+'" '+s+'/>'; };
I.manzana = function(c){ return '<path d="M50 30 Q30 18 18 34 Q8 52 22 74 Q34 92 50 82 Q66 92 78 74 Q92 52 82 34 Q70 18 50 30Z" fill="'+c('#e8524a')+'" '+s+'/><path d="M50 30 Q50 18 56 12" fill="none" '+s+'/><path d="M54 22 Q66 10 76 18 Q66 28 54 22Z" fill="'+c('#5cbf5c')+'" '+s+'/>'; };
I.platano = function(c){ return '<path d="M16 30 Q22 76 82 72 Q86 66 80 64 Q36 62 28 26 Q22 22 16 30Z" fill="'+c('#ffd84a')+'" '+s+'/><path d="M16 30 L12 22" fill="none" '+s+'/>'; };
I.pera = function(c){ return '<path d="M50 18 Q36 18 38 40 Q18 56 24 76 Q32 92 50 90 Q68 92 76 76 Q82 56 62 40 Q64 18 50 18Z" fill="'+c('#b5d94a')+'" '+s+'/><path d="M50 18 L52 8" fill="none" '+s+'/><path d="M53 14 Q62 4 70 10 Q62 18 53 14Z" fill="'+c('#5cbf5c')+'" '+s+'/>'; };
I.uvas = function(c){ var p='',pos=[[38,36],[62,36],[50,52],[26,50],[74,50],[38,66],[62,66],[50,80]]; pos.forEach(function(q){p+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="11" fill="'+c('#8e5bd6')+'" '+s+'/>';});
  return '<path d="M50 26 L50 10" fill="none" '+s+'/><path d="M50 16 Q62 6 72 14 Q60 22 50 16Z" fill="'+c('#5cbf5c')+'" '+s+'/>'+p; };
I.naranja = function(c){ return '<circle cx="50" cy="54" r="34" fill="'+c('#ff9f2e')+'" '+s+'/><path d="M50 20 Q58 8 70 12 Q62 24 50 20Z" fill="'+c('#5cbf5c')+'" '+s+'/><circle cx="40" cy="46" r="2" fill="'+K+'"/><circle cx="62" cy="60" r="2" fill="'+K+'"/><circle cx="52" cy="70" r="2" fill="'+K+'"/>'; };
I.fresa = function(c){ return '<path d="M50 90 Q16 60 20 38 Q24 26 50 28 Q76 26 80 38 Q84 60 50 90Z" fill="'+c('#ff4f5e')+'" '+s+'/><path d="M30 30 L40 16 L50 26 L60 16 L70 30 Q50 38 30 30Z" fill="'+c('#5cbf5c')+'" '+s+'/><g fill="'+K+'"><circle cx="38" cy="46" r="2"/><circle cx="52" cy="44" r="2"/><circle cx="64" cy="50" r="2"/><circle cx="44" cy="60" r="2"/><circle cx="58" cy="64" r="2"/><circle cx="50" cy="76" r="2"/></g>'; };
I.pan = function(c){ return '<path d="M12 66 Q8 36 50 32 Q92 36 88 66 Q86 76 50 76 Q14 76 12 66Z" fill="'+c('#e7a95c')+'" '+s+'/><path d="M34 42 L28 56 M52 40 L46 56 M70 42 L64 56" fill="none" '+s+'/>'; };
I.queso = function(c){ return '<path d="M10 70 L10 46 L86 30 L90 70Z" fill="'+c('#ffd84a')+'" '+s+'/><path d="M10 46 L50 26 L86 30" fill="'+c('#ffe98a')+'" '+s+'/><circle cx="30" cy="58" r="6" fill="'+c('#f2b520')+'" '+s+'/><circle cx="62" cy="54" r="5" fill="'+c('#f2b520')+'" '+s+'/><circle cx="74" cy="64" r="3" fill="'+c('#f2b520')+'" '+s+'/>'; };
I.huevo = function(c){ return '<path d="M50 10 Q78 12 80 56 Q80 90 50 90 Q20 90 20 56 Q22 12 50 10Z" fill="'+c('#fff6e0')+'" '+s+'/>'; };
I.leche = function(c){ return '<path d="M28 30 L40 14 L60 14 L72 30 L72 90 L28 90Z" fill="#fff" '+s+'/><path d="M28 30 L72 30" '+s+'/><rect x="28" y="48" width="44" height="24" fill="'+c('#4fa3e0')+'" '+s+'/>'; };
I.zanahoria = function(c){ return '<path d="M30 34 Q50 28 70 34 L52 94 Q50 96 48 94Z" fill="'+c('#ff9f2e')+'" '+s+'/><path d="M40 30 Q30 10 42 8 Q48 16 50 28 Q54 10 64 12 Q66 24 58 30" fill="'+c('#5cbf5c')+'" '+s+'/><path d="M40 48 L48 48 M50 62 L58 62 M44 74 L50 74" '+s+'/>'; };
I.helado = function(c){ return '<path d="M30 48 L50 94 L70 48Z" fill="'+c('#e7a95c')+'" '+s+'/><circle cx="50" cy="36" r="22" fill="'+c('#ff9ec4')+'" '+s+'/><circle cx="50" cy="12" r="5" fill="'+c('#e8524a')+'" '+s+'/>'; };
I.gato = function(c){ return '<path d="M20 44 L22 12 L42 30 L58 30 L78 12 L80 44 Q86 84 50 86 Q14 84 20 44Z" fill="'+c('#ffb347')+'" '+s+'/><circle cx="38" cy="52" r="4" fill="'+K+'"/><circle cx="62" cy="52" r="4" fill="'+K+'"/><path d="M46 62 L54 62 L50 67Z" fill="'+c('#ff7a8a')+'" '+s+'/><path d="M50 67 Q44 74 40 70 M50 67 Q56 74 60 70 M12 60 L32 62 M12 70 L32 66 M88 60 L68 62 M88 70 L68 66" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>'; };
I.perro = function(c){ return '<path d="M26 30 Q14 20 8 40 Q6 60 20 62 L26 40" fill="'+c('#7a4b28')+'" '+s+'/><path d="M74 30 Q86 20 92 40 Q94 60 80 62 L74 40" fill="'+c('#7a4b28')+'" '+s+'/><path d="M24 40 Q24 18 50 18 Q76 18 76 40 L76 62 Q74 88 50 88 Q26 88 24 62Z" fill="'+c('#c68a4e')+'" '+s+'/><ellipse cx="50" cy="68" rx="16" ry="12" fill="'+c('#f2d2a9')+'" '+s+'/><circle cx="38" cy="46" r="4" fill="'+K+'"/><circle cx="62" cy="46" r="4" fill="'+K+'"/><ellipse cx="50" cy="62" rx="6" ry="4" fill="'+K+'"/><path d="M50 66 L50 72 Q44 78 40 74 M50 72 Q56 78 60 74" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>'; };
I.pato = function(c){ return '<path d="M20 62 Q16 86 50 88 Q86 88 86 66 Q86 52 70 54 L60 56 Q40 46 20 62Z" fill="'+c('#ffd84a')+'" '+s+'/><circle cx="34" cy="36" r="20" fill="'+c('#ffd84a')+'" '+s+'/><path d="M10 38 Q4 44 14 46 L20 42Z" fill="'+c('#ff9f2e')+'" '+s+'/><circle cx="32" cy="32" r="3.5" fill="'+K+'"/><path d="M48 70 Q62 62 72 70" fill="none" '+s+'/>'; };
I.pez = function(c){ return '<path d="M74 50 L94 30 L94 70Z" fill="'+c('#4fa3e0')+'" '+s+'/><path d="M8 50 Q30 18 62 26 Q80 34 80 50 Q80 66 62 74 Q30 82 8 50Z" fill="'+c('#4fa3e0')+'" '+s+'/><circle cx="26" cy="46" r="4" fill="'+K+'"/><path d="M44 34 Q52 50 44 66" fill="none" '+s+'/>'; };
I.pajaro = function(c){ return '<path d="M86 44 L96 40 L88 52Z" fill="'+c('#ff9f2e')+'" '+s+'/><path d="M14 46 L4 36 L4 60Z" fill="'+c('#4fa3e0')+'" '+s+'/><ellipse cx="48" cy="54" rx="36" ry="26" fill="'+c('#4fa3e0')+'" '+s+'/><circle cx="72" cy="42" r="4" fill="'+K+'"/><path d="M28 50 Q44 70 60 52" fill="'+c('#8fd3ff')+'" '+s+'/><path d="M40 80 L38 92 M56 80 L58 92" '+s+'/>'; };
I.oso = function(c){ return '<circle cx="24" cy="26" r="12" fill="'+c('#a0693c')+'" '+s+'/><circle cx="76" cy="26" r="12" fill="'+c('#a0693c')+'" '+s+'/><circle cx="50" cy="54" r="34" fill="'+c('#a0693c')+'" '+s+'/><ellipse cx="50" cy="66" rx="16" ry="12" fill="'+c('#e7c49a')+'" '+s+'/><circle cx="38" cy="48" r="4" fill="'+K+'"/><circle cx="62" cy="48" r="4" fill="'+K+'"/><ellipse cx="50" cy="61" rx="6" ry="4" fill="'+K+'"/>'; };
I.abeja = function(c){ return '<ellipse cx="40" cy="30" rx="14" ry="18" fill="'+c('#dff4ff')+'" '+s+'/><ellipse cx="62" cy="30" rx="14" ry="18" fill="'+c('#dff4ff')+'" '+s+'/><ellipse cx="50" cy="60" rx="34" ry="24" fill="'+c('#ffd84a')+'" '+s+'/><path d="M40 38 Q36 60 40 82 M58 37 Q54 60 58 83" fill="none" stroke="'+K+'" stroke-width="8"/><circle cx="76" cy="54" r="3.5" fill="'+K+'"/><path d="M16 60 L6 60" '+s+'/>'; };
I.conejo = function(c){ return '<ellipse cx="36" cy="26" rx="9" ry="22" fill="'+c('#ffffff')+'" '+s+'/><ellipse cx="64" cy="26" rx="9" ry="22" fill="'+c('#ffffff')+'" '+s+'/><ellipse cx="36" cy="28" rx="4" ry="14" fill="'+c('#ffb6c8')+'"/><ellipse cx="64" cy="28" rx="4" ry="14" fill="'+c('#ffb6c8')+'"/><circle cx="50" cy="62" r="28" fill="'+c('#ffffff')+'" '+s+'/><circle cx="40" cy="56" r="4" fill="'+K+'"/><circle cx="60" cy="56" r="4" fill="'+K+'"/><path d="M46 66 L54 66 L50 70Z" fill="'+c('#ff7a8a')+'" '+s+'/><path d="M50 70 L50 76" '+s+'/>'; };
I.vaca = function(c){ return '<path d="M18 30 L8 22 M82 30 L92 22" '+s+'/><path d="M22 28 Q50 14 78 28 L76 62 L24 62Z" fill="#fff" '+s+'/><path d="M30 30 Q40 34 36 44 Q28 46 26 38Z" fill="'+c('#3a3a3a')+'"/><path d="M66 26 Q74 32 72 40 Q64 40 62 32Z" fill="'+c('#3a3a3a')+'"/><ellipse cx="50" cy="70" rx="24" ry="16" fill="'+c('#ffb6c8')+'" '+s+'/><circle cx="40" cy="70" r="3.5" fill="'+K+'"/><circle cx="60" cy="70" r="3.5" fill="'+K+'"/><circle cx="38" cy="46" r="3.5" fill="'+K+'"/><circle cx="62" cy="46" r="3.5" fill="'+K+'"/>'; };
I.raton = function(c){ return '<path d="M84 70 Q98 76 92 88" fill="none" '+s+'/><circle cx="30" cy="30" r="16" fill="'+c('#c9ccd6')+'" '+s+'/><circle cx="30" cy="30" r="8" fill="'+c('#ffb6c8')+'"/><path d="M14 74 Q14 40 50 40 Q86 40 86 74Z" fill="'+c('#c9ccd6')+'" '+s+'/><circle cx="34" cy="58" r="3.5" fill="'+K+'"/><circle cx="16" cy="70" r="4" fill="'+c('#ff7a8a')+'" '+s+'/>'; };
I.mariposa = function(c){ return '<ellipse cx="30" cy="34" rx="20" ry="18" fill="'+c('#ff8fb8')+'" '+s+'/><ellipse cx="70" cy="34" rx="20" ry="18" fill="'+c('#ff8fb8')+'" '+s+'/><ellipse cx="32" cy="66" rx="16" ry="14" fill="'+c('#ffc83d')+'" '+s+'/><ellipse cx="68" cy="66" rx="16" ry="14" fill="'+c('#ffc83d')+'" '+s+'/><rect x="45" y="22" width="10" height="60" rx="5" fill="'+c('#7a4b28')+'" '+s+'/><path d="M48 22 L40 8 M52 22 L60 8" '+s+'/>'; };
I.caracol = function(c){ return '<path d="M6 84 L82 84 Q92 84 90 72 L78 72" fill="'+c('#a8e06a')+'" '+s+'/><path d="M86 74 L84 52 M78 72 L74 54" '+s+'/><circle cx="46" cy="54" r="30" fill="'+c('#ff9f2e')+'" '+s+'/><path d="M46 54 m0 0 q8 -2 6 -10 q-4 -10 -16 -4 q-12 8 -4 22 q10 14 28 4 q16 -10 8 -30" fill="none" '+s+'/>'; };
I.tortuga = function(c){ return '<circle cx="84" cy="62" r="10" fill="'+c('#a8e06a')+'" '+s+'/><path d="M24 74 L20 86 M64 74 L68 86" '+s+'/><path d="M12 74 Q14 30 50 30 Q86 30 86 74Z" fill="'+c('#5cbf5c')+'" '+s+'/><path d="M30 74 L36 50 L50 42 L64 50 L70 74 M36 50 L22 60 M64 50 L78 60" fill="none" '+s+'/><circle cx="87" cy="59" r="2.5" fill="'+K+'"/>'; };
I.rana = function(c){ return '<circle cx="30" cy="30" r="14" fill="'+c('#6cc95a')+'" '+s+'/><circle cx="70" cy="30" r="14" fill="'+c('#6cc95a')+'" '+s+'/><ellipse cx="50" cy="60" rx="40" ry="28" fill="'+c('#6cc95a')+'" '+s+'/><circle cx="30" cy="30" r="7" fill="#fff" '+s+'/><circle cx="70" cy="30" r="7" fill="#fff" '+s+'/><circle cx="31" cy="31" r="3" fill="'+K+'"/><circle cx="71" cy="31" r="3" fill="'+K+'"/><path d="M28 62 Q50 78 72 62" fill="none" '+s+'/>'; };
I.cerdo = function(c){ return '<path d="M22 32 L18 12 L38 24 M78 32 L82 12 L62 24" fill="'+c('#ffb6c8')+'" '+s+'/><circle cx="50" cy="54" r="34" fill="'+c('#ffb6c8')+'" '+s+'/><ellipse cx="50" cy="64" rx="14" ry="10" fill="'+c('#ff8fa8')+'" '+s+'/><circle cx="45" cy="64" r="2.6" fill="'+K+'"/><circle cx="55" cy="64" r="2.6" fill="'+K+'"/><circle cx="38" cy="46" r="3.5" fill="'+K+'"/><circle cx="62" cy="46" r="3.5" fill="'+K+'"/>'; };
I.pollito = function(c){ return '<ellipse cx="50" cy="62" rx="30" ry="26" fill="'+c('#ffe14d')+'" '+s+'/><circle cx="50" cy="34" r="18" fill="'+c('#ffe14d')+'" '+s+'/><path d="M44 38 L50 46 L56 38Z" fill="'+c('#ff9f2e')+'" '+s+'/><circle cx="43" cy="30" r="3" fill="'+K+'"/><circle cx="57" cy="30" r="3" fill="'+K+'"/><path d="M40 88 L38 96 M60 88 L62 96" '+s+'/>'; };
I.gallina = function(c){ return '<path d="M40 18 Q44 6 50 14 Q54 4 60 16" fill="'+c('#e8524a')+'" '+s+'/><path d="M86 40 Q96 30 92 54 Q92 86 52 88 Q16 88 18 60 Q20 40 40 40 Q36 18 56 18 Q70 20 68 40Z" fill="#fff" '+s+'/><path d="M40 28 L30 32 L40 36Z" fill="'+c('#ff9f2e')+'" '+s+'/><circle cx="50" cy="28" r="3" fill="'+K+'"/><path d="M46 38 Q44 48 50 46" fill="'+c('#e8524a')+'" '+s+'/><path d="M40 64 Q56 76 72 60" fill="none" '+s+'/>'; };
I.lapiz = function(c){ return '<path d="M20 74 L68 26 L80 38 L32 86 Z" fill="'+c('#ffc83d')+'" '+s+'/><path d="M20 74 L12 94 L32 86Z" fill="'+c('#ffe3b3')+'" '+s+'/><path d="M15 87 L12 94 L19 91Z" fill="'+K+'"/><path d="M68 26 L76 18 Q80 14 84 18 L88 22 Q92 26 88 30 L80 38Z" fill="'+c('#ff8fb8')+'" '+s+'/>'; };
I.libro = function(c){ return '<path d="M50 26 Q30 16 8 22 L8 82 Q30 76 50 86 Q70 76 92 82 L92 22 Q70 16 50 26Z" fill="'+c('#ffffff')+'" '+s+'/><path d="M50 26 L50 86" '+s+'/><path d="M16 36 L40 38 M16 48 L40 50 M16 60 L40 62 M60 38 L84 36 M60 50 L84 48 M60 62 L84 60" stroke="'+c('#4fa3e0')+'" stroke-width="3" stroke-linecap="round"/>'; };
I.taza = function(c){ return '<path d="M72 44 Q90 44 88 58 Q86 72 70 70" fill="none" '+s+'/><path d="M18 36 L76 36 L70 84 Q68 90 60 90 L34 90 Q26 90 24 84Z" fill="'+c('#4fa3e0')+'" '+s+'/><path d="M38 28 Q34 20 40 14 M52 28 Q48 20 54 14" fill="none" stroke="'+K+'" stroke-width="2.6" stroke-linecap="round"/>'; };
I.vaso = function(c){ return '<path d="M24 14 L76 14 L70 90 L30 90Z" fill="#fff" '+s+'/><path d="M27 40 L73 40 L70 90 L30 90Z" fill="'+c('#8fd3ff')+'" '+s+'/>'; };
I.zapato = function(c){ return '<path d="M8 72 L8 44 Q8 36 18 38 L30 40 Q42 52 58 54 L84 58 Q94 62 92 72 Q92 80 82 80 L14 80 Q8 80 8 72Z" fill="'+c('#e8524a')+'" '+s+'/><path d="M8 70 L92 70" '+s+'/><path d="M32 46 L38 40 M40 52 L46 46" '+s+'/>'; };
I.bota = function(c){ return '<path d="M26 10 L56 10 L58 58 L82 64 Q92 68 90 80 L90 88 L24 88 L26 10Z" fill="'+c('#3fae6a')+'" '+s+'/><path d="M24 78 L90 78" '+s+'/><path d="M26 22 L56 22" '+s+'/>'; };
I.gorro = function(c){ return '<circle cx="50" cy="16" r="9" fill="'+c('#ffffff')+'" '+s+'/><path d="M16 70 Q14 24 50 24 Q86 24 84 70Z" fill="'+c('#e8524a')+'" '+s+'/><rect x="10" y="66" width="80" height="18" rx="6" fill="'+c('#ffffff')+'" '+s+'/>'; };
I.camiseta = function(c){ return '<path d="M36 12 Q50 22 64 12 L92 28 L82 46 L72 40 L72 90 L28 90 L28 40 L18 46 L8 28Z" fill="'+c('#4fa3e0')+'" '+s+'/>'; };
I.pantalon = function(c){ return '<path d="M24 10 L76 10 L80 90 L58 90 L50 40 L42 90 L20 90Z" fill="'+c('#3b6fd1')+'" '+s+'/><path d="M24 22 L76 22" '+s+'/>'; };
I.llave = function(c){ return '<circle cx="28" cy="50" r="18" fill="'+c('#ffc83d')+'" '+s+'/><circle cx="28" cy="50" r="7" fill="#fff" '+s+'/><path d="M46 44 L92 44 L92 56 L84 56 L84 66 L74 66 L74 56 L46 56Z" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.reloj = function(c){ return '<circle cx="50" cy="52" r="38" fill="'+c('#ffffff')+'" '+s+'/><circle cx="50" cy="52" r="30" fill="#fff" stroke="'+c('#4fa3e0')+'" stroke-width="4"/><path d="M50 52 L50 30 M50 52 L64 60" fill="none" '+s+'/><circle cx="50" cy="52" r="3" fill="'+K+'"/>'; };
I.mesa = function(c){ return '<rect x="8" y="34" width="84" height="12" rx="3" fill="'+c('#a0693c')+'" '+s+'/><path d="M16 46 L16 88 M84 46 L84 88" stroke="'+K+'" stroke-width="'+SW+'"/><rect x="13" y="46" width="7" height="42" fill="'+c('#a0693c')+'" '+s+'/><rect x="80" y="46" width="7" height="42" fill="'+c('#a0693c')+'" '+s+'/>'; };
I.silla = function(c){ return '<rect x="26" y="10" width="10" height="80" fill="'+c('#e7a95c')+'" '+s+'/><rect x="26" y="50" width="50" height="10" fill="'+c('#e7a95c')+'" '+s+'/><rect x="66" y="60" width="10" height="30" fill="'+c('#e7a95c')+'" '+s+'/><path d="M36 22 L36 30" '+s+'/>'; };
I.cama = function(c){ return '<rect x="8" y="30" width="12" height="58" fill="'+c('#a0693c')+'" '+s+'/><rect x="80" y="48" width="12" height="40" fill="'+c('#a0693c')+'" '+s+'/><rect x="20" y="56" width="60" height="18" fill="'+c('#ff8fb8')+'" '+s+'/><rect x="22" y="44" width="20" height="12" rx="5" fill="#fff" '+s+'/>'; };
I.cuna = function(c){ return '<path d="M10 40 L90 40 L84 76 L16 76Z" fill="'+c('#8fd3ff')+'" '+s+'/><path d="M24 40 L22 76 M38 40 L37 76 M50 40 L50 76 M62 40 L63 76 M76 40 L78 76" '+s+'/><path d="M16 76 L12 90 M84 76 L88 90" '+s+'/>'; };
I.tijeras = function(c){ return '<circle cx="24" cy="72" r="13" fill="'+c('#ff5a6e')+'" '+s+'/><circle cx="24" cy="72" r="6" fill="#fff" '+s+'/><circle cx="56" cy="80" r="13" fill="'+c('#ff5a6e')+'" '+s+'/><circle cx="56" cy="80" r="6" fill="#fff" '+s+'/><path d="M32 62 L84 14 L78 30 L40 68Z" fill="#dfe3ea" '+s+'/><path d="M48 70 L92 32 L86 46 L54 76Z" fill="#dfe3ea" '+s+'/>'; };
I.paraguas = function(c){ return '<path d="M10 50 Q12 14 50 12 Q88 14 90 50 Q80 42 70 50 Q60 42 50 50 Q40 42 30 50 Q20 42 10 50Z" fill="'+c('#8e5bd6')+'" '+s+'/><path d="M50 50 L50 82 Q50 92 40 90 Q34 88 36 82" fill="none" '+s+'/>'; };
I.jabon = function(c){ return '<circle cx="34" cy="20" r="7" fill="#fff" '+s+'/><circle cx="52" cy="14" r="5" fill="#fff" '+s+'/><circle cx="64" cy="26" r="8" fill="#fff" '+s+'/><rect x="14" y="44" width="72" height="40" rx="18" fill="'+c('#ff9ec4')+'" '+s+'/>'; };
I.toalla = function(c){ return '<rect x="18" y="10" width="64" height="12" rx="4" fill="'+c('#7a7f8c')+'" '+s+'/><path d="M22 22 L78 22 L78 90 L22 90Z" fill="'+c('#5fcfbf')+'" '+s+'/><path d="M22 74 L78 74 M22 80 L78 80" '+s+'/><path d="M22 22 L78 22 L78 90 L22 90Z" fill="none" '+s+'/>'; };
I.grifo = function(c){ return '<path d="M14 30 L60 30 Q76 30 76 46 L76 56 L64 56 L64 46 Q64 42 60 42 L14 42Z" fill="'+c('#b8c0cc')+'" '+s+'/><rect x="34" y="18" width="12" height="12" fill="'+c('#b8c0cc')+'" '+s+'/><rect x="26" y="12" width="28" height="7" rx="3" fill="'+c('#e8524a')+'" '+s+'/><path d="M70 64 L70 72 M66 80 L66 88 M74 82 L74 92" stroke="'+c('#4fa3e0')+'" stroke-width="4" stroke-linecap="round"/>'; };
I.cuchara = function(c){ return '<ellipse cx="34" cy="32" rx="16" ry="22" transform="rotate(-35 34 32)" fill="'+c('#dfe3ea')+'" '+s+'/><path d="M44 46 L86 88" stroke="'+K+'" stroke-width="10" stroke-linecap="round"/><path d="M44 46 L86 88" stroke="'+c('#dfe3ea')+'" stroke-width="4" stroke-linecap="round"/>'; };
I.cepillo = function(c){ return '<rect x="8" y="58" width="70" height="12" rx="6" fill="'+c('#4fa3e0')+'" '+s+'/><rect x="60" y="40" width="26" height="18" fill="#fff" '+s+'/><path d="M64 40 L64 58 M70 40 L70 58 M76 40 L76 58 M82 40 L82 58" stroke="'+K+'" stroke-width="2"/>'; };
I.vela = function(c){ return '<path d="M50 10 Q60 24 50 34 Q40 24 50 10Z" fill="'+c('#ffc83d')+'" '+s+'/><rect x="36" y="38" width="28" height="52" fill="'+c('#ff8fb8')+'" '+s+'/><path d="M50 34 L50 38" '+s+'/>'; };
I.campana = function(c){ return '<path d="M50 12 Q76 14 76 50 L76 66 L86 76 L14 76 L24 66 L24 50 Q24 14 50 12Z" fill="'+c('#ffc83d')+'" '+s+'/><circle cx="50" cy="84" r="7" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.mochila = function(c){ return '<path d="M38 20 Q38 8 50 8 Q62 8 62 20" fill="none" '+s+'/><rect x="20" y="20" width="60" height="70" rx="14" fill="'+c('#ff9f2e')+'" '+s+'/><rect x="30" y="52" width="40" height="26" rx="6" fill="'+c('#ffc06e')+'" '+s+'/><path d="M30 60 L70 60" '+s+'/>'; };
I.peine = function(c){ var t=''; for(var x=16;x<=84;x+=8) t+='<path d="M'+x+' 52 L'+x+' 80" '+s+'/>'; return '<rect x="10" y="34" width="80" height="18" rx="6" fill="'+c('#4fa3e0')+'" '+s+'/>'+t; };
I.ojo = function(c){ return '<path d="M6 50 Q50 10 94 50 Q50 90 6 50Z" fill="#fff" '+s+'/><circle cx="50" cy="50" r="16" fill="'+c('#4fa3e0')+'" '+s+'/><circle cx="50" cy="50" r="7" fill="'+K+'"/>'; };
I.mano = function(c){ return '<path d="M30 92 L26 56 Q22 40 14 36 Q10 30 18 30 Q26 32 30 44 L30 16 Q30 8 36 8 Q42 8 42 16 L42 40 L42 10 Q42 4 48 4 Q54 4 54 10 L54 40 L54 14 Q54 8 60 8 Q66 8 66 14 L66 42 L66 24 Q66 18 72 18 Q78 18 78 24 L78 60 Q78 80 66 92Z" fill="'+c('#ffd2a8')+'" '+s+'/>'; };
I.pie = function(c){ return '<path d="M36 92 Q18 90 24 66 Q30 44 28 32 Q30 18 46 20 Q62 24 60 44 Q58 64 62 76 Q66 92 36 92Z" fill="'+c('#ffd2a8')+'" '+s+'/><circle cx="34" cy="12" r="6" fill="'+c('#ffd2a8')+'" '+s+'/><circle cx="48" cy="9" r="5" fill="'+c('#ffd2a8')+'" '+s+'/><circle cx="60" cy="12" r="4.5" fill="'+c('#ffd2a8')+'" '+s+'/><circle cx="69" cy="18" r="4" fill="'+c('#ffd2a8')+'" '+s+'/>'; };
I.oreja = function(c){ return '<path d="M40 90 Q28 92 30 80 Q32 70 26 58 Q16 40 24 22 Q34 6 54 8 Q78 12 78 38 Q78 54 64 62 Q56 68 56 78 Q54 90 40 90Z" fill="'+c('#ffd2a8')+'" '+s+'/><path d="M40 52 Q34 34 48 26 Q62 24 62 38" fill="none" '+s+'/>'; };
I.nino = function(c){ return '<circle cx="50" cy="20" r="13" fill="'+c('#ffd2a8')+'" '+s+'/><path d="M38 14 Q50 0 62 14 Q56 10 50 12 Q44 10 38 14Z" fill="'+c('#7a4b28')+'" '+s+'/><rect x="36" y="34" width="28" height="30" rx="5" fill="'+c('#4fa3e0')+'" '+s+'/><path d="M36 40 L22 56 M64 40 L78 56 M43 64 L40 92 M57 64 L60 92" fill="none" '+s+'/><circle cx="45" cy="20" r="2" fill="'+K+'"/><circle cx="55" cy="20" r="2" fill="'+K+'"/>'; };
I.nina = function(c){ return '<path d="M34 22 Q34 4 50 4 Q66 4 66 22 L68 40 L32 40Z" fill="'+c('#a0693c')+'" '+s+'/><circle cx="50" cy="22" r="13" fill="'+c('#ffd2a8')+'" '+s+'/><path d="M36 40 L64 40 L74 72 L26 72Z" fill="'+c('#ff8fb8')+'" '+s+'/><path d="M38 44 L22 58 M62 44 L78 58 M44 72 L42 92 M56 72 L58 92" fill="none" '+s+'/><circle cx="45" cy="22" r="2" fill="'+K+'"/><circle cx="55" cy="22" r="2" fill="'+K+'"/>'; };
I.circulo = function(c){ return '<circle cx="50" cy="50" r="38" fill="'+c('#4fa3e0')+'" '+s+'/>'; };
I.cuadrado = function(c){ return '<rect x="14" y="14" width="72" height="72" fill="'+c('#ff5a6e')+'" '+s+'/>'; };
I.triangulo = function(c){ return '<polygon points="50,10 92,86 8,86" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.rectangulo = function(c){ return '<rect x="6" y="28" width="88" height="44" fill="'+c('#5cbf5c')+'" '+s+'/>'; };
I.rombo = function(c){ return '<polygon points="50,6 90,50 50,94 10,50" fill="'+c('#8e5bd6')+'" '+s+'/>'; };
I.stop = function(c){ return '<polygon points="32,6 68,6 94,32 94,68 68,94 32,94 6,68 6,32" fill="'+c('#e8524a')+'" '+s+'/><text x="50" y="60" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="24" fill="#fff">STOP</text>'; };
I.moneda = function(c){ return '<circle cx="50" cy="50" r="40" fill="'+c('#ffd84a')+'" '+s+'/><circle cx="50" cy="50" r="31" fill="none" stroke="'+K+'" stroke-width="2"/>'; };

I.dado = function(c){ return '<rect x="14" y="14" width="72" height="72" rx="14" fill="'+c('#ffffff')+'" '+s+'/><g fill="'+K+'"><circle cx="34" cy="34" r="6"/><circle cx="66" cy="34" r="6"/><circle cx="50" cy="50" r="6"/><circle cx="34" cy="66" r="6"/><circle cx="66" cy="66" r="6"/></g>'; };
I.foca = function(c){ return '<path d="M14 84 Q20 50 44 40 Q50 22 66 22 Q82 22 82 38 Q82 50 70 54 Q72 74 92 84Z" fill="'+c('#8a94a6')+'" '+s+'/><circle cx="70" cy="34" r="3.5" fill="'+K+'"/><circle cx="80" cy="40" r="3" fill="'+K+'"/><path d="M40 74 Q30 70 26 80" fill="none" '+s+'/><circle cx="72" cy="12" r="9" fill="'+c('#e8524a')+'" '+s+'/>'; };
I.fuego = function(c){ return '<path d="M50 8 Q72 30 70 52 Q80 44 80 34 Q94 56 86 76 Q76 94 50 94 Q24 94 16 74 Q10 54 26 38 Q28 52 36 56 Q30 30 50 8Z" fill="'+c('#ff9f2e')+'" '+s+'/><path d="M50 50 Q64 64 60 78 Q56 88 50 88 Q42 88 40 78 Q38 66 50 50Z" fill="'+c('#ffd84a')+'" '+s+'/>'; };
I.pina = function(c){ return '<path d="M50 34 L36 6 L48 20 L50 4 L52 20 L64 6Z" fill="'+c('#5cbf5c')+'" '+s+'/><ellipse cx="50" cy="64" rx="26" ry="32" fill="'+c('#ffc83d')+'" '+s+'/><path d="M30 50 L70 82 M30 70 L60 40 M36 86 L74 56 M40 40 L72 68" stroke="'+K+'" stroke-width="2" fill="none"/>'; };
I.arana = function(c){ var p=''; [-1,1].forEach(function(d){ [0,1,2,3].forEach(function(i){ var y=40+i*10; p+='<path d="M50 '+(y+8)+' Q'+(50+d*30)+' '+(y-12)+' '+(50+d*44)+' '+(y+14)+'" fill="none" '+s+'/>'; }); });
  return '<path d="M50 4 L50 30" stroke="'+K+'" stroke-width="2"/>'+p+'<ellipse cx="50" cy="56" rx="18" ry="20" fill="'+c('#3a3a3a')+'" '+s+'/><circle cx="50" cy="34" r="11" fill="'+c('#3a3a3a')+'" '+s+'/><circle cx="46" cy="33" r="3" fill="#fff"/><circle cx="54" cy="33" r="3" fill="#fff"/>'; };
I.yoyo = function(c){ return '<path d="M50 6 L50 40" stroke="'+K+'" stroke-width="2.5"/><circle cx="50" cy="64" r="30" fill="'+c('#e8524a')+'" '+s+'/><circle cx="50" cy="64" r="12" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.plato = function(c){ return '<ellipse cx="50" cy="56" rx="44" ry="26" fill="'+c('#ffffff')+'" '+s+'/><ellipse cx="50" cy="54" rx="28" ry="15" fill="'+c('#dbeafe')+'" '+s+'/>'; };
I.pluma = function(c){ return '<path d="M20 88 Q30 60 48 40 Q66 18 88 10 Q84 34 66 54 Q48 74 20 88Z" fill="'+c('#8fd3ff')+'" '+s+'/><path d="M14 94 L70 30" fill="none" '+s+'/>'; };
I.planta = function(c){ return '<path d="M28 60 L72 60 L66 92 L34 92Z" fill="'+c('#e7a95c')+'" '+s+'/><path d="M50 60 L50 30" '+s+'/><path d="M50 44 Q30 30 22 40 Q34 54 50 44Z M50 36 Q70 20 80 30 Q66 46 50 36Z M50 30 Q42 12 50 6 Q58 12 50 30Z" fill="'+c('#5cbf5c')+'" '+s+'/>'; };
I.clavo = function(c){ return '<rect x="22" y="14" width="56" height="12" rx="4" fill="'+c('#b8c0cc')+'" '+s+'/><path d="M44 26 L56 26 L54 80 L50 92 L46 80Z" fill="'+c('#b8c0cc')+'" '+s+'/>'; };
I.flecha = function(c){ return '<path d="M12 86 L76 22" stroke="'+K+'" stroke-width="5" stroke-linecap="round"/><path d="M62 18 L88 12 L82 38Z" fill="'+c('#e8524a')+'" '+s+'/><path d="M12 86 L8 70 L20 74Z M12 86 L28 90 L24 78Z" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.trompeta = function(c){ return '<path d="M8 46 L56 46 L86 26 L86 74 L56 54 L8 54Z" fill="'+c('#ffc83d')+'" '+s+'/><rect x="30" y="32" width="6" height="14" fill="'+c('#ffc83d')+'" '+s+'/><rect x="40" y="32" width="6" height="14" fill="'+c('#ffc83d')+'" '+s+'/>'; };
I.dedo = function(c){ return '<path d="M38 92 L38 22 Q38 10 50 10 Q62 10 62 22 L62 92Z" fill="'+c('#ffd2a8')+'" '+s+'/><path d="M42 26 Q50 16 58 26 L58 34 L42 34Z" fill="'+c('#ffe9e4')+'" '+s+'/><path d="M42 60 L58 60 M42 76 L58 76" fill="none" stroke="'+K+'" stroke-width="2"/>'; };

/* Dibujos «de secuencia» con estado (0 … n-1) */
var SEQ = {
  vaso:   {n:4, txt:['lleno','casi lleno','casi vacío','vacío'], f:function(k){var h=[60,40,18,0][k];return '<path d="M24 10 L76 10 L70 90 L30 90Z" fill="#fff" '+s+'/>'+(h?'<path d="M'+(30-(h*0.075)).toFixed(1)+' '+(90-h)+' L'+(70+(h*0.075)).toFixed(1)+' '+(90-h)+' L70 90 L30 90Z" fill="#8fd3ff" '+s+'/>':'');}},
  vela:   {n:3, f:function(k){var h=[56,34,14][k];return '<path d="M50 '+(80-h-28)+' Q60 '+(80-h-14)+' 50 '+(80-h-4)+' Q40 '+(80-h-14)+' 50 '+(80-h-28)+'Z" fill="#ffc83d" '+s+'/><rect x="36" y="'+(84-h)+'" width="28" height="'+h+'" fill="#ff8fb8" '+s+'/><rect x="22" y="84" width="56" height="8" rx="3" fill="#b8c0cc" '+s+'/>';}},
  planta: {n:4, f:function(k){var g='<path d="M12 86 L88 86 L80 96 L20 96Z" fill="#a0693c" '+s+'/>';
            if(k===0) return g+'<ellipse cx="50" cy="80" rx="8" ry="5" fill="#a0693c" '+s+'/>';
            if(k===1) return g+'<path d="M50 86 L50 70" '+s+'/><path d="M50 72 Q38 62 34 70 Q42 78 50 72Z M50 72 Q62 62 66 70 Q58 78 50 72Z" fill="#5cbf5c" '+s+'/>';
            if(k===2) return g+'<path d="M50 86 L50 44" '+s+'/><path d="M50 66 Q34 52 28 62 Q38 74 50 66Z M50 54 Q66 40 72 50 Q62 62 50 54Z" fill="#5cbf5c" '+s+'/><circle cx="50" cy="40" r="7" fill="#5cbf5c" '+s+'/>';
            return g+'<path d="M50 86 L50 40" '+s+'/><path d="M50 66 Q34 52 28 62 Q38 74 50 66Z M50 56 Q66 42 72 52 Q62 64 50 56Z" fill="#5cbf5c" '+s+'/>'+[0,1,2,3,4].map(function(i){var a=-Math.PI/2+i*2*Math.PI/5;return '<circle cx="'+(50+12*Math.cos(a)).toFixed(1)+'" cy="'+(28+12*Math.sin(a)).toFixed(1)+'" r="8" fill="#ff8fb8" '+s+'/>';}).join('')+'<circle cx="50" cy="28" r="6" fill="#ffcd3c" '+s+'/>';}},
  helado: {n:4, f:function(k){var b='<path d="M30 52 L50 94 L70 52Z" fill="#e7a95c" '+s+'/>';var t=[[50,40,22],[50,44,17],[50,48,10]];return b+(k<3?'<circle cx="'+t[k][0]+'" cy="'+t[k][1]+'" r="'+t[k][2]+'" fill="#ff9ec4" '+s+'/>':'');}},
  globo:  {n:3, f:function(k){var r=[10,18,27][k];return '<path d="M50 64 Q46 76 52 84 Q58 92 50 98" fill="none" '+s+'/><ellipse cx="50" cy="'+(63-r*1.1)+'" rx="'+(r*0.85)+'" ry="'+(r*1.1)+'" fill="#ff5a6e" '+s+'/>';}},
  huevo:  {n:3, f:function(k){ if(k===0) return I.huevo(function(x){return x;});
            if(k===1) return '<path d="M22 58 Q22 92 50 92 Q78 92 78 58 L70 50 L62 60 L54 48 L46 60 L38 48 L30 60Z" fill="#fff6e0" '+s+'/><path d="M30 40 Q40 22 52 26 Q66 24 70 44" fill="#ffe14d" '+s+'/><circle cx="46" cy="38" r="2.5" fill="'+K+'"/>';
            return I.pollito(function(x){return x;});}},
  manzana:{n:3, f:function(k){ var base=I.manzana(function(x){return x;});
            if(k===0) return base;
            if(k===1) return base+'<circle cx="84" cy="52" r="16" fill="#fff"/><path d="M78 36 Q68 52 78 68" fill="none" '+s+'/>';
            return '<path d="M50 28 Q50 18 56 12" fill="none" '+s+'/><path d="M40 28 Q30 30 34 40 Q42 52 34 64 Q30 76 42 80 L58 80 Q70 76 66 64 Q58 52 66 40 Q70 30 60 28Z" fill="#fff6e0" '+s+'/><path d="M46 50 L48 54 M54 52 L52 56" '+s+'/>';}}
};

CQ.K = K; CQ.I = I; CQ.SEQ = SEQ;
/* dib(nombre, {outline, size, cls}) → <svg> */
CQ.dib = function(n, o){ o=o||{}; var f=I[n]; if(!f) return '';
  var c = o.outline ? function(){return '#ffffff';} : (o.color ? function(){return o.color;} : function(x){return x;});
  var sz = o.size||70;
  return '<svg class="dib'+(o.cls?' '+o.cls:'')+'" viewBox="0 0 100 100" width="'+sz+'" height="'+sz+'"'+(o.style?' style="'+o.style+'"':'')+'>'+f(c)+'</svg>'; };
CQ.dibSeq = function(n, k, sz){ return '<svg class="dib" viewBox="0 0 100 100" width="'+(sz||70)+'" height="'+(sz||70)+'">'+SEQ[n].f(k)+'</svg>'; };

/* ---------- Banco de palabras con dibujo ----------
   w: palabra · sy: sílabas · cat: categoría · g: género (m/f) */
var P = [
 ['sol','sol','sol',  'nat','m'],['luna','luna','lu-na','nat','f'],['estrella','estrella','es-tre-lla','nat','f'],['nube','nube','nu-be','nat','f'],
 ['corazon','corazón','co-ra-zón','obj','m'],['flor','flor','flor','nat','f'],['arbol','árbol','ár-bol','nat','m'],['hoja','hoja','ho-ja','nat','f'],['seta','seta','se-ta','nat','f'],
 ['globo','globo','glo-bo','jug','m'],['pelota','pelota','pe-lo-ta','jug','f'],['casa','casa','ca-sa','obj','f'],
 ['coche','coche','co-che','tra','m'],['autobus','autobús','au-to-bús','tra','m'],['barco','barco','bar-co','tra','m'],['avion','avión','a-vión','tra','m'],['bici','bici','bi-ci','tra','f'],['tren','tren','tren','tra','m'],
 ['manzana','manzana','man-za-na','com','f'],['platano','plátano','plá-ta-no','com','m'],['pera','pera','pe-ra','com','f'],['uvas','uvas','u-vas','com','f'],['naranja','naranja','na-ran-ja','com','f'],['fresa','fresa','fre-sa','com','f'],
 ['pan','pan','pan','com','m'],['queso','queso','que-so','com','m'],['huevo','huevo','hue-vo','com','m'],['leche','leche','le-che','com','f'],['zanahoria','zanahoria','za-na-ho-ria','com','f'],['helado','helado','he-la-do','com','m'],
 ['gato','gato','ga-to','ani','m'],['perro','perro','pe-rro','ani','m'],['pato','pato','pa-to','ani','m'],['pez','pez','pez','ani','m'],['pajaro','pájaro','pá-ja-ro','ani','m'],['oso','oso','o-so','ani','m'],
 ['abeja','abeja','a-be-ja','ani','f'],['conejo','conejo','co-ne-jo','ani','m'],['vaca','vaca','va-ca','ani','f'],['raton','ratón','ra-tón','ani','m'],['mariposa','mariposa','ma-ri-po-sa','ani','f'],
 ['caracol','caracol','ca-ra-col','ani','m'],['tortuga','tortuga','tor-tu-ga','ani','f'],['rana','rana','ra-na','ani','f'],['cerdo','cerdo','cer-do','ani','m'],['pollito','pollito','po-lli-to','ani','m'],['gallina','gallina','ga-lli-na','ani','f'],
 ['lapiz','lápiz','lá-piz','cla','m'],['libro','libro','li-bro','cla','m'],['taza','taza','ta-za','cas','f'],['vaso','vaso','va-so','cas','m'],['zapato','zapato','za-pa-to','rop','m'],['bota','bota','bo-ta','rop','f'],
 ['gorro','gorro','go-rro','rop','m'],['camiseta','camiseta','ca-mi-se-ta','rop','f'],['pantalon','pantalón','pan-ta-lón','rop','m'],['llave','llave','lla-ve','cas','f'],['reloj','reloj','re-loj','cas','m'],
 ['mesa','mesa','me-sa','cas','f'],['silla','silla','si-lla','cas','f'],['cama','cama','ca-ma','cas','f'],['cuna','cuna','cu-na','cas','f'],['tijeras','tijeras','ti-je-ras','cla','f'],['paraguas','paraguas','pa-ra-guas','cas','m'],
 ['jabon','jabón','ja-bón','hig','m'],['toalla','toalla','to-a-lla','hig','f'],['grifo','grifo','gri-fo','hig','m'],['cuchara','cuchara','cu-cha-ra','cas','f'],['cepillo','cepillo','ce-pi-llo','hig','m'],['peine','peine','pei-ne','hig','m'],
 ['vela','vela','ve-la','cas','f'],['campana','campana','cam-pa-na','cas','f'],['mochila','mochila','mo-chi-la','cla','f'],
 ['dado','dado','da-do','jug','m'],['foca','foca','fo-ca','ani','f'],['fuego','fuego','fue-go','nat','m'],['pina','piña','pi-ña','com','f'],['arana','araña','a-ra-ña','ani','f'],['yoyo','yoyó','yo-yó','jug','m'],['plato','plato','pla-to','cas','m'],['pluma','pluma','plu-ma','cla','f'],['planta','planta','plan-ta','nat','f'],['clavo','clavo','cla-vo','cas','m'],['flecha','flecha','fle-cha','jug','f'],['trompeta','trompeta','trom-pe-ta','jug','f'],['dedo','dedo','de-do','cue','m'],
 ['ojo','ojo','o-jo','cue','m'],['mano','mano','ma-no','cue','f'],['pie','pie','pie','cue','m'],['oreja','oreja','o-re-ja','cue','f'],['nino','niño','ni-ño','per','m'],['nina','niña','ni-ña','per','f']
].map(function(r){ return {id:r[0], w:r[1], sy:r[2].split('-'), cat:r[3], g:r[4], pl:(r[0]==='uvas'||r[0]==='tijeras')}; });
CQ.P = P;
CQ.CAT = {ani:'Animales',com:'Alimentos',tra:'Transportes',rop:'Ropa',nat:'Naturaleza',cas:'Cosas de casa',cla:'Cosas de clase',hig:'Aseo',cue:'Cuerpo',jug:'Juguetes',obj:'Cosas',per:'Personas'};
CQ.pal = function(id){ for(var i=0;i<P.length;i++) if(P[i].id===id) return P[i]; return null; };
CQ.sinTilde = function(t){ return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); };
/* Letras de una palabra para graduar la lectura (ch, ll, rr, qu cuentan como grupos) */
CQ.letrasDe = function(w){ var t=CQ.sinTilde(w).replace(/ch/g,'1').replace(/ll/g,'2').replace(/rr/g,'3').replace(/qu/g,'4'); return t.replace(/[aeiou]/g,'').split(''); };

/* ---------- Azar con semilla (reproducible) ---------- */
CQ.rng = function(seed){ var a=0; for(var i=0;i<seed.length;i++){a=(a<<5)-a+seed.charCodeAt(i);a|=0;}
  var r=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  r.int=function(n){return Math.floor(r()*n);}; r.pick=function(arr){return arr[Math.floor(r()*arr.length)];};
  r.shuf=function(arr){var b=arr.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=b[i];b[i]=b[j];b[j]=t;}return b;};
  r.take=function(arr,n){return r.shuf(arr).slice(0,n);};
  return r; };
})();
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, K = CQ.K;
var A = CQ.A = CQ.A || {};

/* ---------- Ayudas de maquetación ---------- */
var H = CQ.H = {};
H.grid = function(items, cols, gap, extra){ return '<div class="g" style="grid-template-columns:repeat('+cols+',1fr);gap:'+(gap==null?14:gap)+'px;'+(extra||'')+'">'+items.join('')+'</div>'; };
H.cel = function(html, extra){ return '<div class="c" style="'+(extra||'')+'">'+html+'</div>'; };
H.caja = function(html, extra){ return '<div class="caja" style="'+(extra||'')+'">'+html+'</div>'; };
H.modelo = function(html){ return '<div class="modelo">'+html+'</div>'; };
H.lineas = function(n, alto){ var h=''; for(var i=0;i<n;i++) h+='<div class="linea" style="height:'+(alto||34)+'px"></div>'; return '<div class="lineas">'+h+'</div>'; };
H.pauta = function(n){ var h=''; for(var i=0;i<n;i++) h+='<div class="pauta"><i></i></div>'; return h; };
H.cuadros = function(n, tam){ var h=''; for(var i=0;i<n;i++) h+='<span class="cuadro" style="width:'+(tam||34)+'px;height:'+(tam||34)+'px"></span>'; return '<span class="cuadros">'+h+'</span>'; };
H.circs = function(n, tam){ var h=''; for(var i=0;i<n;i++) h+='<span class="circ" style="width:'+(tam||30)+'px;height:'+(tam||30)+'px"></span>'; return '<span class="circs">'+h+'</span>'; };
H.punto = '<span class="pto"></span>';
H.inst = function(t){ return '<div class="inst">'+t+'</div>'; };
H.fila = function(items, extra){ return '<div class="fila" style="'+(extra||'')+'">'+items.join('')+'</div>'; };
H.sep = '<div class="sep">✂ · · · tapa o dobla por aquí · · · ✂</div>';
H.esc = function(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
H.may = function(t){ return t.charAt(0).toUpperCase()+t.slice(1); };
/* Dibujos utilizables (sin personas ni partes del cuerpo) */
H.pool = function(cats){ return CQ.P.filter(function(p){ return (cats?cats.indexOf(p.cat)>=0:['cue','per'].indexOf(p.cat)<0); }).map(function(p){return p.id;}); };
H.palabra = function(id){ var p=CQ.pal(id); return p?p.w:id; };
H.art = function(id, pl){ var p=CQ.pal(id); if(!p) return ''; return (pl||p.pl) ? (p.g==='f'?'las':'los') : (p.g==='f'?'la':'el'); };
H.un = function(id){ var p=CQ.pal(id); return p&&p.pl?(p.g==='f'?'unas':'unos'):(p&&p.g==='f'?'una':'un'); };
H.plural = function(id){ var p=CQ.pal(id), w=p?p.w:id; if(p&&p.pl) return w; if(/[aeiouáéó]$/.test(w)) return w+'s'; if(/z$/.test(w)) return w.slice(0,-1)+'ces'; return w.replace(/ó(n)$/,'o$1').replace(/ú(s)$/,'u$1').replace(/í(n)$/,'i$1')+'es'; };
H.es = function(id){ var p=CQ.pal(id); return p&&p.pl?'Son':'Es'; };
/* Tamaño de los dibujos según la cantidad */
H.tam = function(n){ return n<=6?110:n<=12?86:n<=20?72:n<=30?60:n<=42?50:42; };
CQ.COLORES = [['rojo','#e8524a'],['azul','#3b82f6'],['amarillo','#facc15'],['verde','#22c55e'],['naranja','#fb923c'],['morado','#8b5cf6'],['rosa','#f472b6'],['marrón','#92400e']];
H.colN = function(L){ return L<=0?3:L<=1?4:L<=2?5:7; };

/* ===================== ATENCIÓN ===================== */
A.rodeaModelo = function(x){ var L=x.L,r=x.r;
  var dims=[[3,4],[4,4],[5,5],[6,6],[6,7],[7,7]][L], rows=dims[0], cols=dims[1], n=rows*cols;
  var pool=H.pool(), tgt=r.pick(pool), otros=r.take(pool.filter(function(p){return p!==tgt;}), L<=1?3:L<=3?5:7);
  var nt=Math.max(3,Math.round(n*(L<=1?0.3:0.22))), items=[];
  for(var i=0;i<n;i++) items.push(i<nt?tgt:r.pick(otros)); items=r.shuf(items);
  var t=H.tam(n);
  return {tit:'Busca y rodea '+(CQ.pal(tgt).g==='f'?'todas las ':'todos los ')+H.plural(tgt), acc:'rodea',
    body:H.modelo(dib(tgt,{size:80}))+H.grid(items.map(function(d){return H.cel(dib(d,{size:t}));}),cols,L>=3?8:12)+'<div class="cuenta">He encontrado: '+H.cuadros(1,44)+'</div>',
    nota:'Hay '+nt+'. Que recorra la página fila a fila, de izquierda a derecha, señalando con el dedo.'};
};
A.tachaDiferente = function(x){ var L=x.L,r=x.r, filas=[4,5,5,6,7,7][L], por=[3,4,4,5,5,6][L], pool=H.pool(), sutil=L>=3, h='';
  for(var f=0;f<filas;f++){ var a=r.pick(pool), b=r.pick(pool.filter(function(p){return p!==a;})), k=r.int(por), it=[];
    for(var i=0;i<por;i++){ var d=(i===k&&!sutil)?b:a; it.push(H.cel(dib(d,{size:[90,80,74,66,60,56][L],style:(i===k&&sutil)?'transform:scaleX(-1)':''}))); }
    h+=H.fila(it,'justify-content:space-around;margin-bottom:'+(L>=3?8:14)+'px;border-bottom:2px dashed #e2e8f0;padding-bottom:6px'); }
  return {tit:sutil?'Tacha en cada fila el dibujo que mira hacia el otro lado':'Tacha en cada fila el dibujo que es diferente', acc:'tacha', body:h,
    nota:sutil?'Los dibujos son iguales, pero uno está girado. Hay que fijarse bien en hacia dónde mira.':'Antes de tachar, que nombre los dibujos de la fila.'};
};
A.parejas = function(x){ var L=x.L,r=x.r,n=[3,4,5,6,6,7][L], it=r.take(H.pool(),n), der=r.shuf(it), t=[96,84,74,64,64,56][L], h='';
  for(var i=0;i<n;i++) h+='<div class="fila par">'+dib(it[i],{size:t})+H.punto+'<span class="hueco"></span>'+H.punto+dib(der[i],{size:t})+'</div>';
  return {tit:'Une cada dibujo con su pareja', acc:'une', body:'<div class="parejas">'+h+'</div>', nota:'Que ponga el dedo en el punto de la izquierda y busque la pareja antes de trazar la línea.'};
};
A.diferencias = function(x){ var L=x.L,r=x.r, c=[3,3,3,4,4,4][L], f=[2,2,3,3,4,4][L], nd=[1,2,2,3,4,5][L], pool=H.pool(), it=[];
  for(var i=0;i<c*f;i++) it.push(r.pick(pool));
  var b=it.slice(), pos=r.take(it.map(function(_,i){return i;}),nd); pos.forEach(function(p){ b[p]=r.pick(pool.filter(function(q){return q!==it[p];})); });
  var t=[90,90,80,74,62,62][L];
  var pan=function(arr){ return H.caja(H.grid(arr.map(function(d){return H.cel(dib(d,{size:t}));}),c,6),'padding:10px'); };
  return {tit:'Mira los dos cuadros: rodea abajo lo que ha cambiado', acc:'mira', body:pan(it)+'<div style="height:14px"></div>'+pan(b)+'<div class="cuenta">Hay '+nd+' cambio'+(nd>1?'s':'')+'. He encontrado: '+H.circs(nd,30)+'</div>',
    nota:'Comparad casilla a casilla, de una en una. Cada vez que encuentre un cambio, que coloree un círculo.'};
};
A.laberinto = function(x){ var L=x.L,r=x.r,N=[4,5,6,8,10,12][L], W=600, cs=W/N, vis=[],wall=[];
  for(var i=0;i<N*N;i++){vis.push(false);wall.push([1,1,1,1]);} // N E S O
  var st=[0]; vis[0]=true;
  while(st.length){ var c=st[st.length-1],cx=c%N,cy=Math.floor(c/N),nb=[];
    if(cy>0&&!vis[c-N])nb.push([c-N,0,2]); if(cx<N-1&&!vis[c+1])nb.push([c+1,1,3]); if(cy<N-1&&!vis[c+N])nb.push([c+N,2,0]); if(cx>0&&!vis[c-1])nb.push([c-1,3,1]);
    if(!nb.length){st.pop();continue;} var p=r.pick(nb); wall[c][p[1]]=0; wall[p[0]][p[2]]=0; vis[p[0]]=true; st.push(p[0]); }
  var d='';
  for(var k=0;k<N*N;k++){ var X=(k%N)*cs,Y=Math.floor(k/N)*cs; if(wall[k][0]&&k>=N)d+='M'+X+' '+Y+'h'+cs; if(wall[k][3]&&k%N)d+='M'+X+' '+Y+'v'+cs; }
  var par=r.pick([['perro','casa'],['abeja','flor'],['conejo','zanahoria'],['raton','queso'],['pajaro','arbol'],['pollito','gallina'],['nino','pelota'],['nina','libro']]);
  var sz=Math.max(cs*0.8,34);
  var svg='<svg viewBox="-4 -4 '+(W+8)+' '+(W+8)+'" width="560" height="560"><rect x="0" y="0" width="'+W+'" height="'+W+'" fill="#fffbe8" stroke="#4b5b77" stroke-width="7" rx="6"/><path d="'+d+'" stroke="#4b5b77" stroke-width="'+(N>8?5:7)+'" stroke-linecap="round" fill="none"/>'+
    '<g transform="translate('+(cs*0.1)+','+(cs*0.1)+') scale('+(cs*0.8/100)+')">'+CQ.I[par[0]](function(c){return c;})+'</g>'+
    '<g transform="translate('+(W-cs*0.9)+','+(W-cs*0.9)+') scale('+(cs*0.8/100)+')">'+CQ.I[par[1]](function(c){return c;})+'</g></svg>';
  return {tit:'Ayuda '+(['nino','nina'].indexOf(par[0])>=0?'a'+(par[0]==='nina'?' la':'l')+' '+H.palabra(par[0]):(CQ.pal(par[0]).g==='f'?'a la ':'al ')+H.palabra(par[0]))+' a llegar '+(CQ.pal(par[1]).g==='f'?'a la ':'al ')+H.palabra(par[1]), acc:'repasa',
    body:'<div style="text-align:center">'+svg+'</div>', nota:'Primero que recorra el camino con el dedo; después, con el lápiz, sin levantarlo y sin tocar las paredes.'};
};
A.coloreaSolo = function(x){ var L=x.L,r=x.r, dims=[[3,3],[4,4],[5,4],[5,5],[6,5],[6,6]][L], n=dims[0]*dims[1], pool=H.pool(), tgt=r.pick(pool), otros=r.take(pool.filter(function(p){return p!==tgt;}),L<=1?2:4), it=[];
  var nt=Math.round(n*0.3); for(var i=0;i<n;i++) it.push(i<nt?tgt:r.pick(otros)); it=r.shuf(it);
  return {tit:'Colorea solo '+H.art(tgt,true)+' '+H.plural(tgt), acc:'colorea',
    body:H.modelo(dib(tgt,{size:70}))+H.grid(it.map(function(d){return H.cel(dib(d,{outline:1,size:H.tam(n)}));}),dims[1],10),
    nota:'Hay '+nt+'. Que busque primero el dibujo, lo señale y luego lo coloree.'};
};
A.goNoGo = function(x){ var L=x.L,r=x.r, pool=H.pool(), tgt=r.pick(pool), dis=r.take(pool.filter(function(p){return p!==tgt;}),3), filas=[3,4,5,5,6,6][L], por=[5,6,7,8,8,9][L], h='', tot=0;
  for(var f=0;f<filas;f++){ var it=[], stop=2+r.int(por-3);
    for(var i=0;i<por;i++){ var d=(i===stop)?'stop':(r()<0.45?tgt:r.pick(dis)); if(d===tgt&&i<stop)tot++; it.push(H.cel(dib(d,{size:[70,62,56,52,52,48][L]}))); }
    h+=H.fila(it,'justify-content:space-between;margin-bottom:16px;padding:6px 10px;background:#f8fafc;border-radius:12px'); }
  return {tit:'Rodea '+H.art(tgt,true)+' '+H.plural(tgt)+'… ¡pero para al llegar al STOP!', acc:'rodea', body:H.modelo(dib(tgt,{size:70})+'<span style="font-size:34px;margin:0 14px">→</span>'+dib('stop',{size:70}))+h,
    nota:'Trabaja el freno (inhibición): en cada fila se rodea solo hasta la señal de STOP. Lo que hay después, no se toca. En total hay '+tot+'.'};
};
A.buscaLetras = function(x){ var L=x.L,r=x.r, sets=[['b','d','p','q'],['m','n','u'],['a','o','e'],['6','9'],['p','q','b'],['l','i','t']], set=r.pick(L<=2?[['a','o','e'],['6','9','8']]:sets), tgt=set[0], n=L<=2?36:L<=3?48:63, cols=L<=2?6:L<=3?8:9, it=[], nt=0;
  for(var i=0;i<n;i++){ var c=r()<0.28?tgt:r.pick(set); if(c===tgt)nt++; it.push(c); }
  return {tit:'Rodea todas las «'+tgt+'»', acc:'rodea', body:H.modelo('<span class="letra-gde">'+tgt+'</span>')+H.grid(it.map(function(c){return H.cel('<span class="letra-m">'+c+'</span>');}),cols,10)+'<div class="cuenta">He encontrado: '+H.cuadros(1,44)+'</div>',
    nota:'Hay '+nt+'. Son letras o números que se parecen: que mire bien hacia dónde va cada palito o barriga.'};
};
A.codigo = function(x){ var L=x.L,r=x.r, n=L<=2?3:L<=3?4:5, sim=r.take(H.pool(),n), h='', clave='';
  sim.forEach(function(s,i){ clave+='<div class="clave">'+dib(s,{size:50})+'<b>= '+(i+1)+'</b></div>'; });
  var filas=L<=3?5:7, por=L<=3?5:6;
  for(var f=0;f<filas;f++){ var it=[]; for(var i=0;i<por;i++){ var k=r.int(n); it.push('<div class="cod">'+dib(sim[k],{size:44})+'<span class="cuadro" style="width:38px;height:38px"></span></div>'); } h+=H.fila(it,'justify-content:space-between;margin-bottom:12px'); }
  return {tit:'Escribe debajo de cada dibujo su número secreto', acc:'escribe', body:H.caja('<div class="fila" style="justify-content:center;gap:22px;flex-wrap:wrap">'+clave+'</div>','margin-bottom:16px')+h,
    nota:'Al principio puede mirar la clave cada vez; poco a poco, intentad que la recuerde sin mirar.'};
};
A.igualPrimero = function(x){ var L=x.L,r=x.r, filas=[4,5,5,6,6,7][L], op=[3,3,4,4,5,5][L], pool=H.pool(), h='';
  for(var f=0;f<filas;f++){ var m=r.pick(pool), o=r.take(pool.filter(function(p){return p!==m;}),op-1).concat([m]); o=r.shuf(o);
    h+=H.fila(['<div class="mod-fila">'+dib(m,{size:64})+'</div>'].concat(o.map(function(d){return H.cel(dib(d,{size:64}));})),'justify-content:space-between;margin-bottom:12px'); }
  return {tit:'Rodea el dibujo que es igual al primero', acc:'rodea', body:h, nota:'El primero de cada fila (en el recuadro) es el modelo.'};
};

/* ===================== MEMORIA ===================== */
A.miraTapa = function(x){ var L=x.L,r=x.r, n=[2,2,3,4,5,6][L], pan=L<=2?2:1, h='';
  for(var p=0;p<pan;p++){ var pool=H.pool(), vis=r.take(pool,n), op=r.shuf(vis.concat(r.take(pool.filter(function(q){return vis.indexOf(q)<0;}),n+(L>=3?2:1))));
    h+=H.caja(H.fila(vis.map(function(d){return dib(d,{size:L<=2?84:74});}),'justify-content:center;gap:26px')+H.sep+H.grid(op.map(function(d){return H.cel(dib(d,{size:L<=2?70:62}));}),Math.min(op.length,L<=2?4:6),8),'margin-bottom:14px'); }
  return {tit:'Mira, tapa y rodea lo que has visto', acc:'mira', body:h, nota:'Que mire los dibujos de arriba unos '+(L<=2?'10':'15')+' segundos y los nombre. Después, tapad esa parte y que rodee abajo los que ha visto.'};
};
A.queFalta = function(x){ var L=x.L,r=x.r, n=[3,3,4,4,5,6][L], pan=L<=2?2:3, h='';
  for(var p=0;p<pan;p++){ var it=r.take(H.pool(),n), k=r.int(n), b=it.map(function(d,i){return i===k?'<span class="interr">?</span>':dib(d,{size:58});});
    var op=r.shuf([it[k]].concat(r.take(H.pool().filter(function(q){return it.indexOf(q)<0;}),2)));
    h+=H.caja(H.fila(it.map(function(d){return dib(d,{size:58});}),'justify-content:center;gap:18px')+H.sep+H.fila(b,'justify-content:center;gap:18px')+'<div class="fila" style="justify-content:center;gap:30px;margin-top:8px"><small>¿Cuál falta? Rodéalo:</small>'+op.map(function(d){return dib(d,{size:50});}).join('')+'</div>','margin-bottom:12px'); }
  return {tit:'¿Qué dibujo se ha escondido?', acc:'piensa', body:h, nota:'Que mire la fila de arriba, la tape y diga qué falta en la de abajo. Después lo rodea.'};
};
A.escuchaHaz = function(x){ var L=x.L,r=x.r, n=L<=1?6:9, it=r.take(H.pool(),n), cols=CQ.COLORES.slice(0,H.colN(L)), ords=[], used=r.shuf(it);
  var pasos=[1,2,2,3,3,4][L], nOrd=[4,3,4,3,4,3][L];
  for(var o=0;o<nOrd;o++){ var p=[]; for(var k=0;k<pasos;k++){ var d=used[(o*pasos+k)%used.length], tipo=r.int(L<=0?1:3), c=r.pick(cols);
      p.push(tipo===0?'colorea '+H.art(d)+' '+H.palabra(d)+' de '+c[0]:tipo===1?'tacha '+H.art(d)+' '+H.palabra(d):'rodea '+H.art(d)+' '+H.palabra(d)); }
    ords.push(H.may(p.join(L>=3?', después ':' y '))+'.'); }
  var guion='<div class="guion"><b>Lee en voz alta, una sola vez cada orden:</b><ol>'+ords.map(function(o){return '<li>'+o+'</li>';}).join('')+'</ol></div>';
  return {tit:'Escucha y haz lo que te digo', acc:'escucha', body:H.grid(it.map(function(d){return H.cel(dib(d,{outline:1,size:n<=6?120:96}));}),3,18)+guion,
    nota:'Se lee cada orden completa y no se repite. Si se equivoca, se vuelve a dar con apoyo de gestos.'};
};
A.secuenciaAuditiva = function(x){ var L=x.L,r=x.r, k=[2,2,3,4,5,5][L], rondas=L<=2?2:3, h='', guion=[];
  for(var q=0;q<rondas;q++){ var it=r.take(H.pool(),k+2), sec=r.take(it,k);
    guion.push(sec.map(function(d){return H.palabra(d);}).join(' – '));
    h+=H.caja('<div class="mini">Ronda '+(q+1)+'</div>'+H.fila(it.map(function(d){return '<div class="cod">'+dib(d,{size:62})+'<span class="cuadro" style="width:34px;height:34px"></span></div>';}),'justify-content:space-around'),'margin-bottom:12px'); }
  return {tit:'Escucha y pon el número en orden: 1, 2'+(k>2?', 3…':''), acc:'escucha', body:h+'<div class="guion"><b>Di estas palabras despacio y una sola vez:</b><ol>'+guion.map(function(g){return '<li>'+g+'</li>';}).join('')+'</ol></div>',
    nota:'Que escriba 1 debajo de la primera palabra que oye, 2 debajo de la segunda… Si le cuesta, puede señalar antes de escribir.'};
};
A.memoriaPosiciones = function(x){ var L=x.L,r=x.r, N=L<=3?3:4, k=[2,2,3,3,4,5][L], pos=r.take(Array.from({length:N*N},function(_,i){return i;}),k), it=r.take(H.pool(),k);
  var g1=[],g2=[]; for(var i=0;i<N*N;i++){ var j=pos.indexOf(i); g1.push(H.cel(j>=0?dib(it[j],{size:60}):'','border:2px solid #cbd5e1;border-radius:8px;height:84px;width:84px;display:flex;align-items:center;justify-content:center')); g2.push(H.cel('','border:2px solid #cbd5e1;border-radius:8px;height:84px;width:84px')); }
  return {tit:'Mira dónde está cada dibujo, tapa y márcalo con una X', acc:'mira', body:'<div style="width:'+(N*95)+'px;margin:0 auto">'+H.grid(g1,N,6)+'</div>'+H.sep+'<div style="width:'+(N*95)+'px;margin:0 auto">'+H.grid(g2,N,6)+'</div>',
    nota:'Que mire la cuadrícula de arriba unos 15 segundos. Tapadla y que marque con una X en la de abajo las casillas donde había dibujos (y diga cuál era).'};
};
A.memoriaTrabajo = function(x){ var L=x.L,r=x.r, dig=L<=3?3:L<=4?4:5, h='', guion=[];
  for(var i=0;i<6;i++){ var s=[]; for(var j=0;j<dig-(i<3?1:0);j++) s.push(1+r.int(9)); guion.push(s.join(' – ')); h+='<div class="fila" style="gap:14px;margin-bottom:10px"><b style="width:30px">'+(i+1)+'.</b>'+H.cuadros(s.length,42)+'</div>'; }
  var cal=[]; for(var c=0;c<4;c++){ var a=2+r.int(L<=3?5:8), b=1+r.int(4), d=1+r.int(3); cal.push('Piensa en '+a+', súmale '+b+' y quítale '+d+'.'); }
  return {tit:'Escucha los números y escríbelos al revés', acc:'escucha', body:H.caja(h)+'<div class="guion"><b>Números (dilos despacio):</b><ol>'+guion.map(function(g){return '<li>'+g+'</li>';}).join('')+'</ol><b>Cálculo mental (sin escribir):</b><ol>'+cal.map(function(g){return '<li>'+g+' '+H.cuadros(1,30)+'</li>';}).join('')+'</ol></div>',
    nota:'Si escribirlos al revés le cuesta mucho, empezad escribiéndolos en el mismo orden.'};
};

/* ===================== PERCEPCIÓN ===================== */
A.coloresClave = function(x){ var L=x.L,r=x.r, cols=r.take(CQ.COLORES.slice(0,H.colN(L)),L<=0?3:L<=2?4:6), n=L<=1?6:9, it=r.take(H.pool(),n);
  return {tit:'Colorea cada dibujo del color de su punto', acc:'colorea', body:H.grid(it.map(function(d,i){var c=cols[i%cols.length];return H.cel(dib(d,{outline:1,size:n<=6?120:100})+'<span class="dot" style="background:'+c[1]+'"></span>'+(L>=3?'<div class="mini">'+c[0]+'</div>':''),'position:relative');}),3,22),
    nota:'Antes de colorear, que diga el nombre de cada color.'};
};
A.coloreaForma = function(x){ var L=x.L,r=x.r, fs=L<=1?['circulo','cuadrado','triangulo']:['circulo','cuadrado','triangulo','rectangulo'].concat(L>=4?['rombo']:[]), cols=r.take(CQ.COLORES.slice(0,5),fs.length), n=[9,12,16,20,20,25][L], it=[];
  for(var i=0;i<n;i++) it.push(fs[i%fs.length]); it=r.shuf(it);
  var clave=fs.map(function(f,i){return '<div class="clave">'+dib(f,{size:40,color:cols[i][1]})+'<b>'+cols[i][0]+'</b></div>';}).join('');
  return {tit:'Colorea cada forma de su color', acc:'colorea', body:H.caja('<div class="fila" style="justify-content:center;gap:24px">'+clave+'</div>','margin-bottom:16px')+H.grid(it.map(function(f){return H.cel(dib(f,{outline:1,size:H.tam(n)}));}),L<=1?3:L<=3?4:5,14),
    nota:'Que nombre cada forma: círculo, cuadrado, triángulo'+(L>=2?', rectángulo':'')+'.'};
};
A.formasRodea = function(x){ var L=x.L,r=x.r, fs=L<=1?['circulo','cuadrado','triangulo']:['circulo','cuadrado','triangulo','rectangulo','rombo'], tgt=r.pick(fs), n=[12,16,20,25,30,30][L], it=[], nt=0;
  var nom={circulo:'círculos',cuadrado:'cuadrados',triangulo:'triángulos',rectangulo:'rectángulos',rombo:'rombos'};
  for(var i=0;i<n;i++){ var f=r()<0.3?tgt:r.pick(fs); if(f===tgt)nt++; it.push(H.cel(dib(f,{size:H.tam(n)-10,color:r.pick(CQ.COLORES)[1]}))); }
  return {tit:'Rodea todos los '+nom[tgt], acc:'rodea', body:H.modelo(dib(tgt,{size:60,outline:1}))+H.grid(it,L<=1?4:5,14), nota:'Hay '+nt+'. Los colores no importan: nos fijamos solo en la forma.'};
};
A.grandePequeno = function(x){ var L=x.L,r=x.r, filas=[4,5,5,6,6,6][L], h='', tres=L>=1;
  for(var f=0;f<filas;f++){ var d=r.pick(H.pool()), sz=r.shuf(tres?[120,80,44]:[120,50]); h+=H.fila(sz.map(function(s){return H.cel(dib(d,{size:s}),'height:124px;display:flex;align-items:center;justify-content:center');}),'justify-content:space-around;border-bottom:2px dashed #e2e8f0'); }
  return {tit:'Rodea el GRANDE y tacha el PEQUEÑO', acc:'rodea', body:h, nota:'Que diga en voz alta «grande» o «pequeño» al señalar cada uno.'+(tres?' El mediano no se marca.':'')};
};
A.ordenaTamano = function(x){ var L=x.L,r=x.r, k=[2,3,3,4,5,5][L], filas=[3,4,4,4,4,4][L], h='', sizes=[40,62,84,106,124].slice(5-k);
  for(var f=0;f<filas;f++){ var d=r.pick(H.pool()), sz=r.shuf(sizes); h+=H.fila(sz.map(function(s){return '<div class="cod">'+H.cel(dib(d,{size:s}),'height:128px;display:flex;align-items:flex-end;justify-content:center')+'<span class="cuadro" style="width:36px;height:36px"></span></div>';}),'justify-content:space-around;margin-bottom:12px'); }
  return {tit:'Ordena del más pequeño (1) al más grande ('+k+')', acc:'ordena', body:h, nota:'Que señale primero el más pequeño de la fila y escriba 1, después el siguiente…'};
};
A.series = function(x){ var L=x.L,r=x.r, filas=[4,5,5,6,6,6][L], h='', pats=[[0,1],[0,0,1],[0,1,1],[0,1,2],[0,0,1,1],[0,1,2,1]];
  var maxP=[1,2,3,4,6,6][L];
  for(var f=0;f<filas;f++){ var pat=r.pick(pats.slice(0,maxP)), els=r.take(H.pool(),3), len=[6,7,8,9,10,10][L], it=[];
    for(var i=0;i<len;i++) it.push(els[pat[i%pat.length]]);
    var falta=L>=4?2:1, sol=it.slice(len-falta);
    var cel=it.map(function(d,i){return i>=len-falta?'<span class="interr pq">?</span>':dib(d,{size:[52,50,46,44,40,40][L]});});
    var op=L<=3?'<span class="ops">'+r.shuf(els.slice(0,Math.max(2,Math.max.apply(null,pat)+1))).map(function(d){return dib(d,{size:34});}).join('')+'</span>':'';
    h+=H.fila(cel.concat(op?[op]:[]),'justify-content:space-between;margin-bottom:12px;padding:6px 8px;background:#f8fafc;border-radius:12px'); }
  return {tit:'¿Qué viene después? '+(L<=3?'Rodea al final el que sigue':'Dibuja los que siguen'), acc:'piensa', body:h, nota:'Que lea la serie en voz alta («pez, sol, pez, sol…») para descubrir qué se repite.'};
};
A.copiaCuadricula = function(x){ var L=x.L,r=x.r, N=[3,3,4,5,6,7][L], k=[3,4,6,9,13,18][L], col=r.pick(CQ.COLORES.slice(0,4))[1], on=r.take(Array.from({length:N*N},function(_,i){return i;}),k), cs=Math.min(64,300/N);
  var g=function(fill){ var h='<svg viewBox="0 0 '+(N*cs)+' '+(N*cs)+'" width="'+(N*cs*1.15)+'" height="'+(N*cs*1.15)+'">'; for(var i=0;i<N*N;i++){ h+='<rect x="'+(i%N*cs)+'" y="'+(Math.floor(i/N)*cs)+'" width="'+cs+'" height="'+cs+'" fill="'+(fill&&on.indexOf(i)>=0?col:'#fff')+'" stroke="#64748b" stroke-width="2"/>'; } return h+'</svg>'; };
  return {tit:'Copia el dibujo en la cuadrícula de abajo', acc:'colorea', body:'<div style="text-align:center">'+g(true)+'</div><div style="height:30px"></div><div style="text-align:center">'+g(false)+'</div>',
    nota:'Que cuente las casillas: «en la primera fila, la segunda está pintada…». Se puede colorear o hacer un punto.'};
};
A.simetria = function(x){ var L=x.L,r=x.r, N=L<=3?6:8, cs=40, half=N/2, on=[];
  for(var y=0;y<N;y++) for(var xx=0;xx<half;xx++) if(r()<0.42) on.push([xx,y]);
  var h='<svg viewBox="0 0 '+(N*cs)+' '+(N*cs)+'" width="'+(N*cs*1.3)+'" height="'+(N*cs*1.3)+'">';
  for(var i=0;i<N*N;i++){ var X=i%N,Y=Math.floor(i/N),pt=on.some(function(p){return p[0]===X&&p[1]===Y;}); h+='<rect x="'+(X*cs)+'" y="'+(Y*cs)+'" width="'+cs+'" height="'+cs+'" fill="'+(pt?'#3b82f6':'#fff')+'" stroke="#94a3b8" stroke-width="1.5"/>'; }
  h+='<line x1="'+(half*cs)+'" y1="-4" x2="'+(half*cs)+'" y2="'+(N*cs+4)+'" stroke="#e8524a" stroke-width="5" stroke-dasharray="10 6"/></svg>';
  return {tit:'Completa el dibujo: la otra mitad es como un espejo', acc:'colorea', body:'<div style="text-align:center;margin-top:30px">'+h+'</div>', nota:'La línea roja es el espejo. La casilla pegada a la línea se colorea también pegada a la línea al otro lado.'};
};
A.detalles = A.igualPrimero;

/* ===================== RAZONAMIENTO ===================== */
var GRUPOS = {ani:'animales',com:'alimentos',tra:'transportes',rop:'ropa',cas:'cosas de casa',cla:'cosas de clase'}, GART = {ani:'los',com:'los',tra:'los',rop:'la',cas:'las',cla:'las'};
A.clasificar = function(x){ var L=x.L,r=x.r, ng=L<=2?2:3, cats=r.take(Object.keys(GRUPOS),ng), por=[3,3,4,4,5,5][L], it=[];
  cats.forEach(function(c){ it=it.concat(r.take(H.pool([c]),por)); }); it=r.shuf(it);
  var cajas=cats.map(function(c){return '<div class="cat">'+H.may(GRUPOS[c])+'</div>';}).join('');
  return {tit:'Une cada dibujo con su grupo', acc:'une', body:H.grid(it.map(function(d){return H.cel(dib(d,{size:H.tam(it.length)})+H.punto);}),L<=2?3:4,12)+'<div class="cats" style="margin-top:28px">'+cajas+'</div>',
    nota:'Antes de unir, que diga si cada dibujo es '+cats.map(function(c){return GRUPOS[c];}).join(', ').replace(/, ([^,]*)$/,' o $1')+'.'};
};
A.intruso = function(x){ var L=x.L,r=x.r, filas=[3,4,5,5,6,6][L], h='', cats=Object.keys(GRUPOS);
  for(var f=0;f<filas;f++){ var c=r.pick(cats), o=r.pick(cats.filter(function(q){return q!==c;})), it=r.shuf(r.take(H.pool([c]),3).concat([r.pick(H.pool([o]))]));
    h+=H.fila(it.map(function(d){return H.cel(dib(d,{size:[80,76,70,62,58,58][L]}));}).concat(L>=3?['<span class="porque">¿Por qué? '+'<i></i></span>']:[]),'justify-content:space-around;margin-bottom:12px;padding:6px;background:#f8fafc;border-radius:12px'); }
  return {tit:'Tacha el dibujo que no es del grupo', acc:'tacha', body:h, nota:'Que explique por qué sobra: «porque es un transporte y los otros son animales».'};
};
var PARES = [['llave','casa'],['lapiz','libro'],['jabon','mano'],['paraguas','nube'],['bota','pie'],['taza','leche'],['abeja','flor'],['conejo','zanahoria'],['raton','queso'],['peine','nina'],['cuchara','helado'],['pez','barco'],['cama','luna'],['gallina','huevo'],['vaca','leche'],['toalla','grifo']];
A.relaciones = function(x){ var L=x.L,r=x.r, n=[3,4,4,5,6,6][L], usados=[], ps=r.shuf(PARES).filter(function(p){ if(usados.indexOf(p[0])>=0||usados.indexOf(p[1])>=0) return false; usados.push(p[0],p[1]); return true; }).slice(0,n), der=r.shuf(ps.map(function(p){return p[1];})), h='';
  for(var i=0;i<n;i++) h+='<div class="fila par">'+dib(ps[i][0],{size:76})+H.punto+'<span class="hueco"></span>'+H.punto+dib(der[i],{size:76})+'</div>';
  return {tit:'¿Qué va con qué? Une cada pareja', acc:'une', body:'<div class="parejas">'+h+'</div>', nota:'Que explique la relación: «la llave abre la casa», «la abeja va a la flor».'};
};
A.analogias = function(x){ var L=x.L,r=x.r, filas=5, h='', ps=r.shuf(PARES);
  for(var f=0;f<filas;f++){ var a=ps[f], b=ps[(f+5)%ps.length], op=r.shuf([b[1]].concat(r.take(H.pool().filter(function(q){return q!==b[1];}),2)));
    h+=H.fila([dib(a[0],{size:56}),'<b class="flecha">→</b>',dib(a[1],{size:56}),'<span class="como">como</span>',dib(b[0],{size:56}),'<b class="flecha">→</b>','<span class="interr pq">?</span>','<span class="ops">'+op.map(function(d){return dib(d,{size:42});}).join('')+'</span>'],'justify-content:space-between;margin-bottom:14px;padding:8px;background:#f8fafc;border-radius:12px'); }
  return {tit:'Piensa: ¿cuál va en el hueco? Rodéalo', acc:'piensa', body:h, nota:'Leedlo así: «la llave va con la casa, como el lápiz va con…». Que explique por qué.'};
};
var ADIV = [['Tengo cuatro patas, digo «guau» y muevo la cola.','perro'],['Soy redondo y amarillo, salgo de día y doy calor.','sol'],['Vuelo de flor en flor y hago miel.','abeja'],['Me pones en los pies cuando llueve.','bota'],['Soy una fruta larga y amarilla.','platano'],['Tengo ruedas y llevo a muchos niños al cole.','autobus'],['Salgo de noche y a veces parezco una sonrisa.','luna'],['Sirvo para abrir la puerta de casa.','llave'],['Vivo en el agua y no tengo patas.','pez'],['Llevo mi casa a cuestas y voy muy despacio.','caracol'],['Me usas para escribir y dibujar.','lapiz'],['Soy blanca, doy leche y digo «muuu».','vaca'],['Me abres cuando llueve para no mojarte.','paraguas'],['Soy rojo, tengo un rabito y soy una fruta.','manzana'],['Salto mucho, tengo orejas largas y como zanahorias.','conejo'],['Vuelo por el cielo y llevo a muchas personas de viaje.','avion']];
A.adivinanzas = function(x){ var L=x.L,r=x.r, ad=r.take(ADIV,L<=2?4:5), h='';
  ad.forEach(function(a,i){ var op=r.shuf([a[1]].concat(r.take(H.pool().filter(function(q){return q!==a[1];}),2)));
    h+=H.caja('<div class="adiv">'+(i+1)+'. '+a[0]+'</div>'+H.fila(op.map(function(d){return dib(d,{size:L<=2?70:60});}),'justify-content:space-around')+(L>=3?'<div class="fila" style="gap:8px"><small>Se llama:</small><i class="lin"></i></div>':''),'margin-bottom:10px'); });
  return {tit:'Adivina, adivinanza: rodea la respuesta', acc:'piensa', body:h, nota:L<=2?'Leed la adivinanza en voz alta, despacio, dos veces.':'Que la lea él/ella y piense antes de mirar los dibujos.'};
};
A.seriesNum = function(x){ var L=x.L,r=x.r, h='', pasos=L<=3?[1,2]:L<=4?[2,5,10]:[2,3,5,10,-2,-5];
  for(var f=0;f<7;f++){ var p=r.pick(pasos), ini=p<0?40+r.int(40):r.int(L<=3?10:30), len=7, hu=r.take([2,3,4,5,6],L<=3?2:3), it=[];
    for(var i=0;i<len;i++) it.push(hu.indexOf(i)>=0?'<span class="cuadro" style="width:56px;height:48px"></span>':'<span class="num">'+(ini+p*i)+'</span>');
    h+=H.fila(it,'justify-content:space-between;margin-bottom:14px;padding:6px 10px;background:#f8fafc;border-radius:12px'); }
  return {tit:'Completa las series de números', acc:'escribe', body:h, nota:'Que descubra de cuánto en cuánto va la serie mirando los dos primeros números.'};
};

/* ===================== ESPACIO ===================== */
function escena(tipo, pos, d){ // tipo: mesa | caja | arbol ; pos: 0/1
  var o='<svg viewBox="0 0 140 130" width="150" height="140">';
  var ico=function(x,y,s){return '<g transform="translate('+x+','+y+') scale('+(s/100)+')">'+CQ.I[d](function(c){return c;})+'</g>';};
  if(tipo==='mesa') o+=(pos?ico(52,90,34):ico(50,40,38))+'<g transform="translate(15,40) scale(1.1)">'+CQ.I.mesa(function(c){return c;})+'</g>';
  if(tipo==='caja'){ var bx='<path d="M28 60 L112 60 L106 122 L34 122Z" fill="#e7a95c" stroke="'+K+'" stroke-width="3.6" stroke-linejoin="round"/><path d="M28 60 L10 40 M112 60 L130 40" stroke="'+K+'" stroke-width="3.6" stroke-linecap="round"/>';
    o+= pos ? bx+ico(0,82,42) : ico(48,24,44)+bx; }
  if(tipo==='arbol'){ var ar='<g transform="translate(20,0) scale(1.15)">'+CQ.I.arbol(function(c){return c;})+'</g>';
    o+= pos ? ico(62,66,42)+ar : ar+ico(36,78,46); }
  return o+'</svg>';
}
A.posiciones = function(x){ var L=x.L,r=x.r, tipo=x.tipo||r.pick(['mesa','caja','arbol']), txt={mesa:['ENCIMA de la mesa','DEBAJO de la mesa'],caja:['DENTRO de la caja','FUERA de la caja'],arbol:['DELANTE del árbol','DETRÁS del árbol']}[tipo], h='';
  for(var q=0;q<2;q++){ h+='<div class="sub">Rodea el que está '+txt[q]+'</div>';
    for(var f=0;f<2;f++){ var d=r.pick(['gato','pelota','pato','oso','conejo','globo','raton','pollito']), b=r.int(2);
      h+=H.fila([escena(tipo,b,d),escena(tipo,1-b,d)],'justify-content:space-around;margin-bottom:6px'); } }
  return {tit:{mesa:'ENCIMA y DEBAJO',caja:'DENTRO y FUERA',arbol:'DELANTE y DETRÁS'}[tipo], acc:'rodea', body:h, nota:'Jugad antes con objetos reales del aula: «pon el lápiz '+txt[0].toLowerCase()+'».'};
};
A.izqDer = function(x){ var L=x.L,r=x.r, h='';
  for(var f=0;f<5;f++){ var c=r.pick(['arbol','casa','nino','nina']), a=r.pick(H.pool()), b=r.pick(H.pool().filter(function(q){return q!==a;})), lado=r.int(2);
    h+='<div class="sub">Rodea lo que está a la '+(lado?'DERECHA':'IZQUIERDA')+' '+(c==='casa'?'de la casa':c==='nina'?'de la niña':c==='nino'?'del niño':'del árbol')+'</div>'+H.fila([dib(a,{size:66}),dib(c,{size:96}),dib(b,{size:66})],'justify-content:center;gap:50px;margin-bottom:4px'); }
  return {tit:'IZQUIERDA y DERECHA', acc:'rodea', body:'<div class="fila" style="justify-content:space-between;margin-bottom:6px"><span class="mano-izq">✋ izquierda</span><span class="mano-der">derecha ✋</span></div>'+h,
    nota:'Que levante la mano derecha antes de cada fila. Se puede poner una pulsera o un punto en la mano derecha.'};
};
A.caminos = function(x){ var L=x.L,r=x.r, n=[3,3,4,4,5,5][L], par=r.take(PARES,n), der=r.shuf(par.map(function(p,i){return i;})), W=620, Hh=n*120, svg='';
  for(var i=0;i<n;i++){ var y1=60+i*120, y2=60+der[i]*120, c1=180+r.int(120), c2=300+r.int(140);
    var dd='M90 '+y1+' C'+c1+' '+(y1+(r()-.5)*200)+' '+c2+' '+(y2+(r()-.5)*200)+' 530 '+y2; svg+='<path d="'+dd+'" fill="none" stroke="#d6e2f2" stroke-width="18" stroke-linecap="round"/><path d="'+dd+'" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 8"/>'; }
  var it='';
  for(var j=0;j<n;j++){ it+='<g transform="translate(10,'+(20+j*120)+') scale(.8)">'+CQ.I[par[j][0]](function(c){return c;})+'</g>'; it+='<g transform="translate(530,'+(20+der.indexOf(j)*120)+') scale(.8)">'+CQ.I[par[j][1]](function(c){return c;})+'</g>'; }
  return {tit:'Sigue el camino con el dedo y después con el lápiz', acc:'repasa', body:'<div style="text-align:center;margin-top:20px"><svg viewBox="0 0 '+W+' '+Hh+'" width="'+W+'" height="'+Hh+'">'+svg+it+'</svg></div>',
    nota:'Cada camino lleva a su pareja. Que lo siga sin saltar a otro camino cuando se cruzan. Usad un color distinto para cada uno.'};
};
A.coordenadas = function(x){ var L=x.L,r=x.r, N=L<=3?4:5, letras='ABCDE'.slice(0,N), cs=86, it=r.take(H.pool(),L<=3?4:6), ord=[];
  it.forEach(function(d){ ord.push('Dibuja '+H.un(d)+' '+H.palabra(d)+' en la casilla <b>'+r.pick(letras.split(''))+(1+r.int(N))+'</b>.'); });
  var g='<table class="coord"><tr><td></td>'+letras.split('').map(function(l){return '<th>'+l+'</th>';}).join('')+'</tr>';
  for(var y=1;y<=N;y++){ g+='<tr><th>'+y+'</th>'; for(var xx=0;xx<N;xx++) g+='<td style="width:'+cs+'px;height:'+cs+'px"></td>'; g+='</tr>'; }
  return {tit:'Lee y dibuja en la casilla que te digo', acc:'lee', body:'<div style="text-align:center">'+g+'</table></div><div class="guion"><ol>'+ord.map(function(o){return '<li>'+o+'</li>';}).join('')+'</ol></div>',
    nota:'Para encontrar la casilla: primero la letra (columna, de arriba abajo) y después el número (fila). Un dibujo sencillo vale.'};
};
A.flechas = function(x){ var L=x.L,r=x.r, N=6, cs=70, ar={'→':[1,0],'←':[-1,0],'↑':[0,-1],'↓':[0,1]}, h='';
  var codes=[]; for(var q=0;q<3;q++){ var px=r.int(N),py=r.int(N),seq=[],ox=px,oy=py; for(var k=0;k<(L<=3?4:6);k++){ var ops=Object.keys(ar).filter(function(a){var nx=px+ar[a][0],ny=py+ar[a][1];return nx>=0&&ny>=0&&nx<N&&ny<N;}), a=r.pick(ops); seq.push(a); px+=ar[a][0];py+=ar[a][1]; } codes.push({x:ox,y:oy,seq:seq}); }
  var svg='<svg viewBox="0 0 '+(N*cs)+' '+(N*cs)+'" width="'+(N*cs)+'" height="'+(N*cs)+'">';
  for(var i=0;i<N*N;i++) svg+='<rect x="'+(i%N*cs)+'" y="'+(Math.floor(i/N)*cs)+'" width="'+cs+'" height="'+cs+'" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>';
  var colsS=['#e8524a','#3b82f6','#22c55e'];
  codes.forEach(function(c,i){ svg+='<circle cx="'+(c.x*cs+cs/2)+'" cy="'+(c.y*cs+cs/2)+'" r="20" fill="'+colsS[i]+'"/><text x="'+(c.x*cs+cs/2)+'" y="'+(c.y*cs+cs/2+7)+'" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">'+(i+1)+'</text>'; });
  svg+='</svg>';
  h='<div style="text-align:center">'+svg+'</div>'+codes.map(function(c,i){return '<div class="fila codigo-fl"><span class="bola" style="background:'+colsS[i]+'">'+(i+1)+'</span> <b>'+c.seq.join(' ')+'</b></div>';}).join('');
  return {tit:'Sigue las flechas desde cada punto y pinta dónde terminas', acc:'repasa', body:h, nota:'Cada flecha es una casilla. Que vaya trazando el camino con el color del punto.'};
};

/* ===================== TIEMPO ===================== */
A.secuencias = function(x){ var L=x.L,r=x.r, k=[2,3,3,4,4,4][L], fams=Object.keys(CQ.SEQ), ok=fams.filter(function(f){return CQ.SEQ[f].n>=k;}), h='';
  if(ok.length<3) k=3, ok=fams.filter(function(f){return CQ.SEQ[f].n>=k;});
  var usadas=r.take(ok,3);
  usadas.forEach(function(fm){ var S=CQ.SEQ[fm], est=[]; if(k===S.n) est=Array.from({length:k},function(_,i){return i;}); else { est=[0,S.n-1]; if(k>2) est.splice(1,0,Math.floor(S.n/2)); if(k>3) est.splice(2,0,Math.floor(S.n/2)+1); }
    var mez=r.shuf(est); if(mez.join()===est.join()) mez=est.slice().reverse();
    h+=H.caja(H.fila(mez.map(function(e){return '<div class="cod">'+CQ.dibSeq(fm,e,[90,86,86,80,80,80][L])+'<span class="cuadro" style="width:38px;height:38px"></span></div>';}),'justify-content:space-around'),'margin-bottom:14px'); });
  return {tit:'¿Qué pasa primero? Ordena con '+(k===2?'1 y 2':k===3?'1, 2 y 3':'1, 2, 3 y 4'), acc:'ordena', body:h, nota:'Que cuente con sus palabras qué pasa: «primero el vaso está lleno, después…».'};
};
A.antesDespues = function(x){ var L=x.L,r=x.r, fams=r.take(Object.keys(CQ.SEQ),L<=2?4:5), h='';
  fams.forEach(function(fm){ var S=CQ.SEQ[fm], a=0, b=S.n-1, sw=r.int(2), o=sw?[b,a]:[a,b];
    h+=H.fila(o.map(function(e){return H.cel(CQ.dibSeq(fm,e,84),'border:2px solid #e2e8f0;border-radius:12px;padding:6px');}),'justify-content:center;gap:60px;margin-bottom:12px'); });
  return {tit:'¿Qué pasa ANTES? Rodéalo', acc:'rodea', body:h, nota:'Que diga la frase completa: «Antes el helado estaba entero y después se lo comió».'};
};
A.diaNoche = function(x){ var L=x.L,r=x.r, dia=['sol','pelota','mochila','bici','flor','autobus'], noche=['luna','estrella','cama','vela','cuna'], it=r.shuf(r.take(dia,L<=2?3:4).concat(r.take(noche,L<=2?3:4)));
  return {tit:'Une cada dibujo con el DÍA o con la NOCHE', acc:'une', body:'<div class="fila" style="justify-content:space-around;margin-bottom:28px"><div class="panel dia">'+dib('sol',{size:90})+'<b>DÍA</b></div><div class="panel noche">'+dib('luna',{size:90})+'<b>NOCHE</b></div></div>'+H.grid(it.map(function(d){return H.cel(dib(d,{size:84})+H.punto);}),4,14),
    nota:'Hablad de lo que hacemos de día (ir al cole, jugar) y de noche (dormir, mirar la luna).'};
};
var DIAS=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
A.diasSemana = function(x){ var L=x.L,r=x.r, hu=r.take([0,1,2,3,4,5,6],L<=3?3:4), h='<div class="dias">'+DIAS.map(function(d,i){return '<div class="dia-c">'+(hu.indexOf(i)>=0?'<i class="lin"></i>':d)+'</div>';}).join('')+'</div>';
  var q=''; for(var k=0;k<4;k++){ var i=r.int(7); q+='<div class="fila" style="gap:10px;margin:10px 0">Si hoy es <b>'+DIAS[i]+'</b>, ayer fue <i class="lin" style="width:150px"></i> y mañana será <i class="lin" style="width:150px"></i>.</div>'; }
  return {tit:'Los días de la semana', acc:'escribe', body:H.caja('<div class="sub">Completa los días que faltan</div>'+h)+H.caja('<div class="sub">Ayer, hoy y mañana</div>'+q,'margin-top:16px')+H.caja('<div class="sub">Hoy es <i class="lin" style="width:200px"></i></div>','margin-top:16px'),
    nota:'Cantad los días de la semana antes de empezar. Usad el calendario de clase como apoyo.'};
};
A.rutina = function(x){ var L=x.L,r=x.r, pasos=[['cama','Me despierto'],['jabon','Me lavo'],['camiseta','Me visto'],['taza','Desayuno'],['mochila','Me voy al cole']].slice(0,[3,4,4,5,5,5][L]), m=r.shuf(pasos);
  return {tit:'¿Qué hago primero por la mañana? Ordena', acc:'ordena', body:H.grid(m.map(function(p){return H.cel('<div class="cod">'+dib(p[0],{size:110})+'<div class="mini">'+p[1]+'</div><span class="cuadro" style="width:44px;height:44px"></span></div>','border:2px solid #e2e8f0;border-radius:16px;padding:10px');}),3,18),
    nota:'Que cuente su mañana con sus palabras usando «primero», «después» y «al final».'};
};
A.reloj = function(x){ var L=x.L,r=x.r, h='';
  var rel=function(hh,mm){ var a=(hh%12+mm/60)*30*Math.PI/180, b=mm*6*Math.PI/180, n='';
    for(var i=1;i<=12;i++){ var t=i*30*Math.PI/180; n+='<text x="'+(60+44*Math.sin(t)).toFixed(1)+'" y="'+(66-44*Math.cos(t)).toFixed(1)+'" text-anchor="middle" font-size="13" font-weight="700">'+i+'</text>'; }
    return '<svg viewBox="0 0 120 120" width="150" height="150"><circle cx="60" cy="60" r="56" fill="#fff" stroke="'+K+'" stroke-width="4"/>'+n+'<line x1="60" y1="60" x2="'+(60+26*Math.sin(a)).toFixed(1)+'" y2="'+(60-26*Math.cos(a)).toFixed(1)+'" stroke="#e8524a" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="'+(60+40*Math.sin(b)).toFixed(1)+'" y2="'+(60-40*Math.cos(b)).toFixed(1)+'" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4"/></svg>'; };
  var it=[]; for(var i=0;i<6;i++){ var hh=1+r.int(12), mm=L<=3?0:r.pick([0,30,0,15,45].slice(0,L<=4?2:5)); it.push(H.cel(rel(hh,mm)+'<div class="fila" style="justify-content:center;gap:6px">Son las <i class="lin" style="width:110px"></i></div>')); }
  return {tit:'¿Qué hora es?', acc:'escribe', body:H.grid(it,2,24), nota:'La aguja corta (roja) marca la hora; la larga (azul), los minutos. '+(L<=3?'Hoy solo trabajamos «en punto».':'«Y media» es cuando la larga mira hacia abajo, al 6.')};
};

/* ===================== FUNCIONES EJECUTIVAS ===================== */
var TAREAS=[['lavarme las manos',['jabon','toalla','grifo']],['ir al cole',['mochila','lapiz','libro']],['un día de lluvia',['paraguas','bota','gorro']],['dormir',['cama','luna']],['desayunar',['taza','leche','pan']],['peinarme',['peine']],['ir a la playa',['sol','pelota','barco']]];
A.queNecesito = function(x){ var L=x.L,r=x.r, ts=r.take(TAREAS,L<=2?2:3), h='';
  ts.forEach(function(t){ var dis=r.take(H.pool().filter(function(q){return t[1].indexOf(q)<0;}),L<=2?3:5), it=r.shuf(t[1].concat(dis));
    h+=H.caja('<div class="sub">Para '+t[0]+' necesito…</div>'+H.fila(it.map(function(d){return dib(d,{size:L<=2?70:58});}),'justify-content:space-around;flex-wrap:wrap;gap:6px'),'margin-bottom:14px'); });
  return {tit:'Piensa antes: rodea lo que necesitas', acc:'piensa', body:h, nota:'Que lo diga antes de rodear: «para lavarme las manos necesito jabón…». Trabaja la planificación.'};
};
A.cambiaRegla = function(x){ var L=x.L,r=x.r, c1=r.pick(['ani','com','tra']), c2=r.pick(['ani','com','tra'].filter(function(c){return c!==c1;})), h='';
  var bloque=function(regla,acc,filas){ var o='<div class="regla">'+regla+'</div>'; for(var f=0;f<filas;f++){ var it=r.shuf(r.take(H.pool([c1]),3).concat(r.take(H.pool([c2]),3))).slice(0,L<=2?5:6); o+=H.fila(it.map(function(d){return dib(d,{size:56});}),'justify-content:space-between;margin-bottom:8px'); } return H.caja(o,'margin-bottom:14px'); };
  h=bloque('① RODEA '+GART[c1]+' '+GRUPOS[c1],'rodea',2)+bloque('② ¡Cambio! Ahora TACHA '+GART[c1]+' '+GRUPOS[c1],'tacha',2)+bloque('③ ¡Otro cambio! RODEA '+GART[c2]+' '+GRUPOS[c2],'rodea',2);
  return {tit:'¡Atención, que cambia la regla!', acc:'piensa', body:h, nota:'Leed la regla de cada recuadro antes de empezarlo. Si se equivoca al cambiar, recordadle la regla nueva sin penalizar.'};
};
A.pasos = function(x){ var L=x.L,r=x.r, t=r.pick(['lavarme los dientes','hacer un dibujo','preparar la mochila','lavarme las manos','ponerme el abrigo']);
  var cajas=[1,2,3].concat(L>=4?[4]:[]).map(function(n){return '<div class="paso"><b>'+n+'</b><div class="dibujo-hueco"></div>'+(L>=3?H.lineas(1,30):'')+'</div>';}).join('');
  return {tit:'Pienso los pasos para '+t, acc:'dibuja', body:'<div class="pasos">'+cajas+'</div>', nota:'Hablad de la tarea antes de dibujar: «¿qué hago primero?». Puede dibujar o escribir cada paso.'};
};
A.revisa = function(x){ var L=x.L,r=x.r, it=[];
  for(var i=0;i<8;i++){ var a=r.int(L<=3?10:50)+1, b=r.int(L<=3?9:40)+1, s=r.int(2)?'+':'−'; if(s==='−'&&b>a){var t=a;a=b;b=t;} var res=s==='+'?a+b:a-b, mal=r()<0.4; it.push('<div class="op-rev"><span>'+a+' '+s+' '+b+' = '+(mal?res+(r.int(2)?1:-1):res)+'</span>'+H.circs(1,34)+'</div>'); }
  return {tit:'Soy el maestro: revisa y corrige', acc:'piensa', body:'<div class="mini" style="text-align:center;margin-bottom:10px">Pon ✔ si está bien y ✘ si está mal. Corrige las que estén mal.</div>'+H.grid(it,2,16),
    nota:'Revisar el trabajo es una estrategia: que compruebe cada operación con los dedos o con regletas si lo necesita.'};
};
A.autoeval = function(x){ var L=x.L, lista=(x.indsTrim||[]).slice(0,10);
  var fil=lista.map(function(t){return '<tr><td>'+H.esc(t)+'</td><td class="car">😀</td><td class="car">🙂</td><td class="car">😟</td></tr>';}).join('');
  return {tit:'¿Cómo lo hago? Pienso en lo que he aprendido', acc:'piensa', body:'<table class="autoev"><tr><th>Lo que hemos trabajado</th><th>Lo sé hacer</th><th>A veces</th><th>Me cuesta</th></tr>'+fil+'</table>'+H.caja('<div class="sub">Lo que más me ha gustado (dibújalo o escríbelo)</div><div class="dibujo-hueco" style="height:200px"></div>','margin-top:16px'),
    nota:'Leed cada frase y que rodee la cara que le parezca. Es su opinión: no se corrige; sirve para hablar de cómo aprende.'};
};
A.juegoAdulto = function(x){ var t=x.juego||{}, pasos=t.pasos||['Preparad el material y explicad el juego con un ejemplo.','Jugad varias veces, primero con ayuda y luego sin ella.','Felicitad cada logro con palabras concretas.'];
  return {tit:t.tit||('Jugamos: '+x.ind.toLowerCase()), acc:'juega', body:H.caja('<div class="sub">'+(t.dib?t.dib.map(function(d){return dib(d,{size:80});}).join(' '):dib('estrella',{size:70}))+'</div><ol class="juego">'+pasos.map(function(p){return '<li>'+p+'</li>';}).join('')+'</ol>')+
    '<table class="registro"><tr><th>Día</th><th>¿Cómo ha ido?</th></tr>'+[1,2,3,4].map(function(){return '<tr><td></td><td class="car">😀 &nbsp; 🙂 &nbsp; 😟</td></tr>';}).join('')+'</table>',
    nota:'Esta ficha es para jugar con el adulto. Anotad el día y rodead cómo ha ido para ver la evolución.'};
};
A.completaDibujo = function(x){ var L=x.L,r=x.r, f=r.pick(['circulo','triangulo','cuadrado']), it=[]; for(var i=0;i<6;i++) it.push(H.cel(dib(f,{outline:1,size:110})));
  return {tit:'Convierte cada forma en un dibujo distinto', acc:'dibuja', body:H.grid(it,2,40)+'<div class="mini" style="text-align:center;margin-top:10px">Por ejemplo: un círculo puede ser un sol, una pelota, una cara…</div>', nota:'No hay respuesta correcta: valoramos que invente y que explique qué ha dibujado.'};
};
A.dibujaLibre = function(x){ var r=x.r, t=r.pick(['Dibújate jugando con tus amigos','Dibuja lo que más te gusta hacer','Dibuja tu familia','Dibuja tu animal favorito y su casa']);
  return {tit:t, acc:'dibuja', body:'<div class="dibujo-hueco" style="height:600px"></div>'+(x.L>=3?H.lineas(3):''), nota:'Al terminar, que cuente su dibujo. Apuntad sus palabras debajo si no escribe todavía.'};
};
/* ---------- Entorno ---------- */
A.rodeaCategoria = function(x){ var L=x.L,r=x.r, c=x.cat||r.pick(['ani','com','tra','rop']), n=[9,12,16,16,20,20][L], si=r.take(H.pool([c]),Math.min(H.pool([c]).length,Math.round(n*0.4))), no=r.take(H.pool().filter(function(q){return CQ.pal(q).cat!==c;}),n-si.length), it=r.shuf(si.concat(no));
  return {tit:'Rodea '+GART[c]+' '+GRUPOS[c], acc:'rodea', body:H.grid(it.map(function(d){return H.cel(dib(d,{size:H.tam(n)}));}),L<=1?3:4,14), nota:'Que nombre todos los dibujos: los que no son '+GRUPOS[c]+', ¿qué son?'};
};
A.transporteMedio = function(x){ var r=x.r, it=r.shuf(['coche','autobus','bici','tren','barco','avion']).slice(0,x.L<=2?4:6);
  var medio=function(t,cl,svg){return '<div class="medio '+cl+'">'+H.punto+'<b>'+t+'</b>'+svg+'</div>';};
  return {tit:'¿Por dónde va? Une cada transporte', acc:'une', body:'<div class="fila" style="align-items:stretch;gap:40px"><div style="flex:1">'+it.map(function(d){return '<div class="fila" style="justify-content:space-between;margin-bottom:14px">'+dib(d,{size:76})+H.punto+'</div>';}).join('')+'</div><div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">'+medio('por la tierra','tierra','')+medio('por el aire','aire','')+medio('por el agua','agua','')+'</div></div>',
    nota:'Hablad de por dónde va cada transporte y si lo ha usado alguna vez.'};
};
A.cuerpo = function(x){ var partes=['ojo','mano','pie','oreja'], h='<div class="fila" style="justify-content:space-between;align-items:center"><div>'+partes.slice(0,2).map(function(p){return '<div style="margin:60px 0">'+dib(p,{size:80})+H.punto+'</div>';}).join('')+'</div>'+dib(x.r.int(2)?'nino':'nina',{size:360,outline:1})+'<div>'+partes.slice(2).map(function(p){return '<div style="margin:60px 0">'+H.punto+dib(p,{size:80})+'</div>';}).join('')+'</div></div>';
  return {tit:'Mi cuerpo: une cada parte con su sitio', acc:'une', body:h+(x.L>=3?'<div class="mini">Escribe: ojo, mano, pie, oreja.</div>':''), nota:'Que toque en su cuerpo cada parte antes de unir. Después puede colorear el dibujo.'};
};
A.cuentaRodea = function(x){ var L=x.L,r=x.r, max=[3,5,6,9,10,10][L], h='';
  for(var f=0;f<5;f++){ var d=r.pick(H.pool()), n=1+r.int(max), ops=r.shuf([n].concat(r.take(Array.from({length:max},function(_,i){return i+1;}).filter(function(q){return q!==n;}),2)));
    h+=H.fila(['<div class="cuenta-box">'+Array.from({length:n},function(){return dib(d,{size:n>6?34:44});}).join('')+'</div>','<span class="ops num-ops">'+ops.map(function(o){return '<span class="nc">'+o+'</span>';}).join('')+'</span>'],'justify-content:space-between;margin-bottom:12px'); }
  return {tit:'Cuenta y rodea el número', acc:'cuenta', body:h, nota:'Que cuente tocando cada dibujo con el dedo y diga el último número fuerte: «¡tres!».'};
};
A.muchosPocos = function(x){ var r=x.r, h='';
  for(var f=0;f<4;f++){ var d=r.pick(H.pool()), a=1+r.int(2), b=6+r.int(4), o=r.int(2)?[a,b]:[b,a];
    h+=H.fila(o.map(function(n){return '<div class="cuenta-box" style="width:300px">'+Array.from({length:n},function(){return dib(d,{size:40});}).join('')+'</div>';}),'justify-content:space-around;margin-bottom:12px'); }
  return {tit:'Rodea donde hay MUCHOS y tacha donde hay POCOS', acc:'rodea', body:h, nota:'Usad también objetos reales: «¿dónde hay muchos lápices?».'};
};
CQ.ADIV = ADIV; CQ.GRUPOS = GRUPOS; CQ.PARES = PARES; CQ.DIAS = DIAS;
})();
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A;

/* Nivel lector de una palabra en 1.º (orden de consonantes del centro):
   1 = m p l s t d n · 2 = + f r(suave) c(ca,co,cu) b v ñ · 3 = el resto y trabadas */
CQ.nivelLector = function(w){ var t0=String(w).toLowerCase(), t=t0.normalize('NFD').replace(/[\u0300-\u036f]/g,''); if(/ñ/.test(t0)) t+='Ñ';
  if(/[bcdfgpt][lr]/.test(t)||/[gjhzxkwyq]/.test(t)||/ll|ch|rr|^r/.test(t)||/c[ei]/.test(t)) return 3;
  if(/[frcbvÑ]/.test(t)) return 2; return 1; };
/* Palabras con dibujo que puede leer: L<3 todas (las lee el adulto) · 1.º según trimestre */
H.leibles = function(x){ return CQ.P.filter(function(p){ return x.L!==3 || CQ.nivelLector(p.w)<=x.T; }).map(function(p){return p.id;}); };
H.trazo = function(t, h, fam){ var w=Math.round(h*0.8*Math.max(1,t.length*0.75)), hv=Math.round(h*(fam?1.3:1.2)); return '<svg viewBox="0 0 '+w+' '+hv+'" width="'+w+'" height="'+hv+'" overflow="visible"><text x="'+(w/2)+'" y="'+(h*0.8)+'" text-anchor="middle" font-family="'+(fam||'Andika,Fredoka,Arial')+'" font-size="'+(h*(fam?0.62:0.92))+'" '+(fam?'fill="#e2e8f0" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"':'fill="#f8fafc" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 6"')+'>'+t+'</text></svg>'; };
H.frases = function(x){ if(x.L===3&&x.T===1) return FRASES_T1; if(x.L===3) return FRASES.concat(FRASES_T1).filter(function(f){return f.split(' ').every(function(w){return CQ.nivelLector(w)<=x.T;});}).concat(FRASES_T1); return FRASES; };
H.pauta1 = function(txt){ return '<div class="modelo-ligada">'+H.esc(txt)+'</div>'; };

/* ===================== LENGUAJE ORAL ===================== */
A.lamina = function(x){ var L=x.L,r=x.r, an=r.take(['gato','perro','pato','conejo','pajaro','oso','pollito','raton'],3), ob=r.take(['pelota','globo','flor','bici','seta'],2), q=[];
  var g=function(id,xx,y,s){return '<g transform="translate('+xx+','+y+') scale('+(s/100)+')">'+CQ.I[id](function(c){return c;})+'</g>';};
  var svg='<svg viewBox="0 0 640 420" width="640" height="420" class="lam"><rect width="640" height="420" rx="18" fill="#dff1ff"/><rect y="270" width="640" height="150" fill="#bfe8a6"/>'+
    g('sol',520,20,90)+g('nube',90,30,110)+g('nube',300,10,90)+g('casa',380,120,170)+g('arbol',60,110,170)+g(an[0],230,250,100)+g(an[1],460,300,90)+g(an[2],120,300,80)+g(ob[0],330,320,70)+g(ob[1],560,300,60)+(x.r.int(2)?g('nino',250,140,120):g('nina',250,140,120))+'</svg>';
  q=['¿Qué ves en el dibujo?','¿Qué animales hay? ¿Cuántos?','¿Qué hace '+(svg.indexOf('nina')>0?'la niña':'el niño')+'?','¿Qué tiempo hace? ¿Cómo lo sabes?','¿Qué hay al lado de la casa?','Inventa un nombre para '+H.art(an[0])+' '+H.palabra(an[0])+'.'];
  return {tit:'Mira la lámina y habla', acc:'habla', body:'<div style="text-align:center">'+svg+'</div>'+(L>=3?H.caja('<div class="sub">Escribe una frase sobre la lámina</div>'+H.pauta(2),'margin-top:12px'):'')+'<div class="guion"><b>Preguntas para conversar:</b><ol>'+q.slice(0,L<=1?4:6).map(function(t){return '<li>'+t+'</li>';}).join('')+'</ol></div>',
    nota:'Si contesta con una palabra, repetid su respuesta en una frase completa («Sí, el gato está en la hierba») para que la imite.'};
};
A.siNo = function(x){ var L=x.L,r=x.r, it=r.take(H.pool(),6), cart=it.map(function(d){ var v=r.int(2), w=v?d:r.pick(H.pool().filter(function(q){return q!==d;}));
    return H.cel(dib(d,{size:100})+'<div class="pregunta">¿'+H.es(w)+' '+H.un(w)+' '+H.palabra(w)+'?</div><div class="sino"><span>SÍ</span><span>NO</span></div>','border:2px solid #e2e8f0;border-radius:16px;padding:8px'); });
  return {tit:'Escucha la pregunta y rodea SÍ o NO', acc:'escucha', body:H.grid(cart,2,16), nota:'Leed cada pregunta en voz alta. Animad a responder con la palabra («sí, es un gato»), no solo con la cabeza.'};
};
A.silabas = function(x){ var L=x.L,r=x.r, max=L<=1?3:4, ps=r.take(CQ.P.filter(function(p){return p.sy.length<=max&&['cue','per'].indexOf(p.cat)<0;}),L<=1?5:6), h='';
  ps.forEach(function(p){ h+='<div class="fila sil">'+dib(p.id,{size:66})+'<span class="sil-pal">'+(L<=2?p.sy.join('-').toUpperCase():'')+'</span>'+H.circs(max,40)+(L>=3?'<span class="sil-esc">'+H.cuadros(1,40)+'</span>':'')+'</div>'; });
  return {tit:'Da palmadas y colorea un círculo por cada palmada', acc:'cuenta', body:h, nota:'Decid la palabra despacio dando una palmada por sílaba: «ga-to» (dos palmadas). '+(L>=3?'En el cuadrado, que escriba el número.':'')};
};
var RIMAS=[['gato','pato'],['casa','taza'],['raton','jabon'],['mesa','fresa'],['bota','pelota'],['luna','cuna'],['seta','camiseta'],['gato','zapato']];
A.rimas = function(x){ var L=x.L,r=x.r, n=L<=1?3:L<=3?4:5, us=[], ps=r.shuf(RIMAS).filter(function(p){if(us.indexOf(p[0])>=0)return false;us.push(p[0]);return true;}).slice(0,n), der=r.shuf(ps.map(function(p){return p[1];})), h='';
  for(var i=0;i<n;i++) h+='<div class="fila par">'+dib(ps[i][0],{size:80})+H.punto+'<span class="hueco"></span>'+H.punto+dib(der[i],{size:80})+'</div>';
  return {tit:'Une los que suenan igual al final', acc:'une', body:'<div class="parejas">'+h+'</div>', nota:'Decid las dos palabras alargando el final: «ga-TOOO, pa-TOOO». Riman porque terminan igual.'};
};
A.sonidoInicial = function(x){ var L=x.L,r=x.r, ini=function(p){return CQ.sinTilde(p.w).charAt(0);};
  var cand=L<=2?['a','o','e','u','m','p','s']:['m','p','l','s','t','c','b','g','f','r','n','v'];
  var pool=CQ.P.filter(function(p){return ['per'].indexOf(p.cat)<0;}), letras=cand.filter(function(l){return pool.filter(function(p){return ini(p)===l;}).length>=3;}), l=r.pick(letras);
  var si=r.take(pool.filter(function(p){return ini(p)===l;}),Math.min(5,pool.filter(function(p){return ini(p)===l;}).length)), no=r.take(pool.filter(function(p){return ini(p)!==l;}),12-si.length), it=r.shuf(si.concat(no));
  var fon=l==='c'?'/k/':'/'+l+'/';
  return {tit:'Rodea los dibujos que empiezan por '+fon, acc:'rodea', body:H.modelo('<span class="letra-gde trazo">'+l.toUpperCase()+' '+l+'</span>')+H.grid(it.map(function(p){return H.cel(dib(p.id,{size:96})+(L>=3?'<div class="mini">'+p.w+'</div>':''));}),4,14),
    nota:'Decid cada palabra alargando el primer sonido: «mmmmano». No miramos cómo se escribe, sino cómo suena.'};
};
A.letraRepasa = function(x){ var L=x.L,r=x.r, l=x.letra||r.pick(L<=1?['a','o','i','u','e']:['a','e','i','o','u','m','p','l','s']);
  var dibs=CQ.P.filter(function(p){return CQ.sinTilde(p.w).charAt(0)===l;}).slice(0,4).map(function(p){return dib(p.id,{size:80});});
  return {tit:'La '+l.toUpperCase()+': repasa y rodea los dibujos que empiezan por '+l.toUpperCase(), acc:'repasa', body:'<div class="fila" style="justify-content:center;gap:40px">'+H.trazo(l.toUpperCase(),170)+H.trazo(l,170)+'</div><div class="fila" style="justify-content:center;gap:14px;margin:10px 0 20px">'+Array.from({length:6},function(){return H.trazo(l,90);}).join('')+'</div>'+H.grid(r.shuf(dibs.concat(r.take(H.pool(),8-dibs.length)).map(function(h){return typeof h==='string'&&h.indexOf('<svg')===0?h:dib(h,{size:80});})).map(function(h){return H.cel(h);}),4,14),
    nota:'Repasad la letra con el dedo en el aire y en la mesa antes del lápiz. Empezad por el punto verde.'};
};
A.escrituraDibujo = function(x){ var r=x.r, it=[];
  ['A','m','sol','3','P','casa','5','o','E'].forEach(function(t){ it.push({t:t,es:1}); }); r.take(H.pool(),7).forEach(function(d){ it.push({d:d}); });
  it=r.take(it,12);
  return {tit:'Rodea lo que está ESCRITO (letras y palabras)', acc:'rodea', body:H.grid(it.map(function(o){return H.cel(o.d?dib(o.d,{size:86}):'<span class="letra-m" style="font-size:'+(o.t.length>1?40:60)+'px">'+o.t+'</span>','height:110px;display:flex;align-items:center;justify-content:center');}),4,14),
    nota:'Diferenciamos dibujo y escritura. Si rodea un número, hablad de que también es escritura, pero de números.'};
};
A.nombre = function(x){ return {tit:'Escribo mi nombre', acc:'escribe', body:H.caja('<div class="sub">El adulto escribe aquí el nombre en '+(x.L<=2?'MAYÚSCULAS':'letra de clase')+':</div><div class="nombre-modelo"></div>')+H.caja('<div class="sub">Ahora lo copio yo:</div>'+H.pauta(5),'margin-top:16px')+H.caja('<div class="sub">Dibujo mi cara</div><div class="dibujo-hueco" style="height:180px"></div>','margin-top:16px'),
  nota:'Escribid el nombre con letra grande. Que diga cada letra mientras la escribe.'}; };
var VERBOS=[['come','com',2],['tiene','*',1],['toma','com',1],['pide','*',1],['mira','*',2],['coge','*',3]];
A.frasePicto = function(x){ var L=x.L,r=x.r, h='', T=L===3?x.T:3, leib=H.leibles(x);
  var suj=['nino','nina','gato','perro','oso','pato'].filter(function(q){return L!==3||leib.indexOf(q)>=0;}), vb=VERBOS.filter(function(v){return L!==3||v[2]<=T;});
  for(var f=0;f<(L<=2?4:5);f++){ var s=r.pick(suj), v=r.pick(vb), po=H.pool(v[1]==='com'?['com']:['jug','cla','rop','com']).filter(function(q){return L!==3||leib.indexOf(q)>=0;}), o=r.pick(po.length?po:H.pool(['com']));
    var frase=H.may(H.art(s))+' '+H.palabra(s)+' '+v[0]+' '+H.un(o)+' '+H.palabra(o)+'.';
    h+=H.caja(H.fila([dib(s,{size:70}),'<span class="verbo">'+v[0]+'</span>',dib(o,{size:70})],'justify-content:center;gap:28px')+(L>=3?H.pauta(1):'<div class="mini" style="text-align:center">('+frase+')</div>'),'margin-bottom:10px'); }
  return {tit:L>=3?'Lee los dibujos y escribe la frase':'Lee la frase con los dibujos', acc:L>=3?'escribe':'habla', body:h, nota:'Que diga la frase completa señalando cada dibujo: «El niño come una manzana». Cuidad que no se salte el artículo.'};
};
var FRASES_T1=['Mi mamá me mima','La mesa es de Lola','El pato nada','Toni pide sopa','Lola tiene un oso','Papá toma té','El sol sale','Pepe pinta la mesa','Mi tío pasea','Lola pela la patata','Ana toma la sopa','El mono salta'];
var FRASES=['El gato toma la leche','Mi mamá me lee un cuento','La niña salta a la comba','El perro corre por el parque','Hoy hace mucho sol','Me gusta comer fresas','El pato nada en el lago','Mi amigo tiene una bici roja','Vamos al cole en autobús','La abeja vuela sobre la flor','Por la noche sale la luna','Me lavo las manos con jabón'];
A.ordenaFrase = function(x){ var L=x.L,r=x.r, fs=r.take(H.frases(x),4), h='';
  fs.forEach(function(f){ var w=f.split(' '), m=r.shuf(w); if(m.join(' ')===f) m=w.slice().reverse(); h+=H.caja('<div class="fila" style="gap:8px;flex-wrap:wrap;justify-content:center">'+m.map(function(p){return '<span class="tarjeta">'+p+'</span>';}).join('')+'</div>'+H.pauta(1),'margin-bottom:10px'); });
  return {tit:'Ordena las palabras y escribe la frase', acc:'ordena', body:h, nota:'Si le cuesta, que recorte las palabras y las mueva hasta que la frase «suene bien». Recordad: mayúscula al principio y punto al final.'};
};
A.articulos = function(x){ var L=x.L,r=x.r, it=r.take(H.pool(['ani','com','jug','cla','rop','cas']),6), cel=it.map(function(d){ var pl=r.int(2), n=pl?3:1;
    return H.cel('<div class="cuenta-box" style="height:110px">'+Array.from({length:n},function(){return dib(d,{size:pl?54:84});}).join('')+'</div>'+(L<=2?'<div class="sino"><span>uno</span><span>muchos</span></div>':'<div class="sino art"><span>el</span><span>la</span><span>los</span><span>las</span></div><div class="mini">'+H.palabra(d)+(pl?'…':'')+'</div>'),'border:2px solid #e2e8f0;border-radius:16px;padding:8px'); });
  return {tit:L<=2?'¿Hay UNO o MUCHOS? Rodéalo y dilo':'Rodea la palabra que va delante', acc:'rodea', body:H.grid(cel,2,16), nota:L<=2?'Que lo diga en voz alta: «el gato» / «los gatos». Exagerad la -s final del plural.':'Que lea en voz alta la palabra con el artículo para comprobar si suena bien: «las manzanas».'};
};
A.preguntas = function(x){ var L=x.L,r=x.r, s=r.pick(['nino','nina']), an=r.pick(['gato','perro','conejo','pato']), lug=r.pick(['casa','arbol','mesa']), ob=r.pick(['pelota','globo','libro','helado']);
  var g=function(id,xx,y,sz){return '<g transform="translate('+xx+','+y+') scale('+(sz/100)+')">'+CQ.I[id](function(c){return c;})+'</g>';};
  var svg='<svg viewBox="0 0 600 300" width="600" height="300"><rect width="600" height="300" rx="16" fill="#eef7ff"/><rect y="220" width="600" height="80" fill="#c9ecb2"/>'+g(lug,360,70,180)+g(s,140,80,150)+g(ob,230,150,60)+g(an,60,190,80)+'</svg>';
  var Q=[['¿Quién juega?',[s,an==='gato'?'perro':'gato','vaca']],['¿Qué tiene en la mano?',[ob,'lapiz','zapato']],['¿Qué animal está cerca?',[an,'pez','abeja']],['¿Qué hay detrás?',[lug,'coche','barco']]];
  var h=Q.map(function(q){ return '<div class="fila" style="justify-content:space-between;margin:8px 0;padding:6px 12px;background:#f8fafc;border-radius:12px"><b>'+q[0]+'</b><span class="ops">'+r.shuf(q[1]).map(function(d){return dib(d,{size:54});}).join('')+'</span></div>'; }).join('');
  return {tit:'Mira, escucha la pregunta y rodea la respuesta', acc:'escucha', body:'<div style="text-align:center">'+svg+'</div>'+h, nota:'Después de rodear, que responda con una frase: «Juega '+(s==='nina'?'la niña':'el niño')+'».'};
};
/* ---------- Cuentos y textos ---------- */
var CUENTOS_INF=[
 {t:'El gato Lolo',x:'Lolo es un gato naranja. Un día encontró una pelota roja en el jardín. Jugó con la pelota toda la tarde. Por la noche, se durmió en su cama.',q:[['¿Quién es Lolo?',['gato','perro','pato']],['¿Qué encontró?',['pelota','globo','libro']],['¿Dónde se durmió?',['cama','mesa','barco']]]},
 {t:'La abeja Pita',x:'La abeja Pita vuela de flor en flor. Tiene mucha sed y bebe agua de un vaso. Después vuelve a su casa, que está en un árbol.',q:[['¿Quién es Pita?',['abeja','mariposa','pajaro']],['¿Dónde vuela?',['flor','coche','cama']],['¿Dónde está su casa?',['arbol','barco','casa']]]},
 {t:'El conejo con hambre',x:'Un conejo blanco tenía mucha hambre. Buscó en el huerto y encontró una zanahoria muy grande. Se la comió y se fue a dormir bajo la luna.',q:[['¿Quién tenía hambre?',['conejo','oso','vaca']],['¿Qué encontró?',['zanahoria','manzana','queso']],['¿Qué había en el cielo al dormir?',['luna','sol','avion']]]},
 {t:'Un día de lluvia',x:'Hoy llueve mucho. Ana se pone las botas y coge el paraguas. Va al cole en autobús y llega muy contenta.',q:[['¿Qué se pone Ana en los pies?',['bota','gorro','camiseta']],['¿Qué coge para no mojarse?',['paraguas','pelota','libro']],['¿Cómo va al cole?',['autobus','bici','barco']]]},
 {t:'El pato Cuac',x:'El pato Cuac nada en el lago. Ve un pez azul y un barco pequeño. Por la tarde sale el sol y Cuac se seca las plumas.',q:[['¿Quién nada en el lago?',['pato','gato','perro']],['¿Qué ve en el agua?',['pez','vaca','coche']],['¿Qué sale por la tarde?',['sol','luna','estrella']]]}];
var TEXTOS=[
 /* 1.º · trimestre 1 (m p l s t d n) */
 {L:3,T:1,t:'Mi pato Tito',x:'Mi pato es Tito. Tito nada en la pila. Mamá mima a Tito. Tito pide pan.',q:[['¿Cómo se llama el pato?',['Tito','Pepe','Lolo']],['¿Dónde nada Tito?',['en la pila','en el mar','en la mesa']],['¿Qué pide Tito?',['pan','sal','leche']]]},
 {L:3,T:1,t:'La moto de Lola',x:'Lola tiene una moto. La moto es lila. Lola pasea en su moto. Lola mete la moto en su patio.',q:[['¿Qué tiene Lola?',['una moto','un pato','una mesa']],['¿De qué color es la moto?',['lila','roja','azul']],['¿Dónde mete la moto?',['en su patio','en la mesa','en la pila']]]},
 {L:3,T:1,t:'El oso Nono',x:'Nono es un oso. Nono pide miel. Su mamá le da la miel. Nono se la toma.',q:[['¿Quién es Nono?',['un oso','un pato','un tomate']],['¿Qué pide Nono?',['miel','pan','sopa']],['¿Quién le da la miel?',['su mamá','Tito','Lola']]]},
 {L:3,T:2,t:'La foca Fina',x:'Fina es una foca. Fina come peces en el mar. Un día vio un barco rojo. Fina saludó al barco con su aleta.',q:[['¿Qué es Fina?',['una foca','un pez','un barco']],['¿Qué come Fina?',['peces','fresas','pan']],['¿De qué color era el barco?',['rojo','azul','verde']]]},
 {L:3,T:2,t:'El cumple de Rubén',x:'Hoy es el cumple de Rubén. Su mamá hace una tarta. Vienen sus amigos al parque. Rubén sopla las velas y pide un deseo.',q:[['¿Qué día es hoy?',['el cumple de Rubén','lunes','Navidad']],['¿Qué hace su mamá?',['una tarta','una sopa','una cama']],['¿Qué sopla Rubén?',['las velas','el globo','la sopa']]]},
 {L:3,T:3,t:'La granja del abuelo',x:'Los domingos voy a la granja del abuelo. Allí hay una vaca, tres gallinas y un burro gris. Me gusta dar de comer a las gallinas. El abuelo me deja coger los huevos.',q:[['¿Cuándo va a la granja?',['los domingos','los lunes','en verano']],['¿Cuántas gallinas hay?',['tres','dos','cinco']],['¿Qué coge con el abuelo?',['los huevos','las flores','la leche']]]},
 /* 2.º */
 {L:4,t:'El dragón que no echaba fuego',x:'Había una vez un dragón pequeño llamado Bruno. Todos los dragones echaban fuego por la boca, pero Bruno solo echaba burbujas. Los otros dragones se reían de él. Un día, el bosque empezó a arder y nadie sabía qué hacer. Bruno sopló y sopló, y sus burbujas de agua apagaron el fuego. Desde entonces, todos los dragones quieren ser sus amigos.',q:[['¿Cómo se llamaba el dragón?',0],['¿Qué echaba Bruno por la boca?',0],['¿Qué pasó en el bosque?',0],['¿Por qué crees que ahora todos quieren ser sus amigos?',1]]},
 {L:4,t:'Las plantas de clase',x:'En nuestra clase tenemos tres macetas. En cada una plantamos una semilla de girasol. Todos los días las regamos con un poco de agua y las ponemos junto a la ventana para que les dé el sol. Al cabo de dos semanas salieron unas hojas verdes. ¡Ahora los girasoles son casi tan altos como nosotros!',q:[['¿Cuántas macetas hay en la clase?',0],['¿Qué plantaron?',0],['¿Por qué ponen las macetas junto a la ventana?',1],['¿Cuánto tardaron en salir las hojas?',0]]},
 {L:4,t:'El perro perdido',x:'Al volver del cole, Marta encontró un perro pequeño en la puerta de su casa. Tenía frío y estaba muy sucio. Marta le dio agua y lo tapó con una manta. En su collar había un número de teléfono. Su padre llamó y una señora vino a buscarlo. La señora estaba tan contenta que les regaló una caja de galletas.',q:[['¿Dónde encontró Marta al perro?',0],['¿Cómo estaba el perro?',0],['¿Cómo supieron de quién era?',1],['¿Por qué les regaló galletas la señora?',1]]},
 /* 3.º */
 {L:5,t:'El faro de la isla',x:'En una pequeña isla vivía Tomás, el farero. Cada noche subía los ciento veinte escalones del faro para encender la gran luz que guiaba a los barcos. Una noche de tormenta, la luz se apagó. Tomás buscó una linterna, subió corriendo y, con mucho esfuerzo, consiguió arreglar la bombilla justo cuando un barco de pescadores se acercaba a las rocas. Gracias a él, los pescadores llegaron sanos y salvos al puerto. Al día siguiente, todo el pueblo le preparó una fiesta para darle las gracias.',q:[['¿Dónde vivía Tomás?',0],['¿Cuántos escalones tenía el faro?',0],['¿Qué pasó la noche de la tormenta?',0],['¿Qué habría pasado si Tomás no hubiera arreglado la luz?',1],['Escribe un título diferente para el texto.',1]]},
 {L:5,t:'Las hormigas',x:'Las hormigas son insectos que viven en grupo en unas casas llamadas hormigueros. En un hormiguero puede haber miles de hormigas, y cada una tiene un trabajo: unas buscan comida, otras cuidan de los huevos y otras protegen la entrada. La reina es la única que pone huevos. Las hormigas son muy fuertes: pueden cargar objetos que pesan mucho más que ellas. Además, se comunican entre sí dejando un olor por el camino.',q:[['¿Cómo se llama la casa de las hormigas?',0],['Nombra dos trabajos que hacen las hormigas.',0],['¿Quién pone los huevos?',0],['¿Para qué crees que dejan un olor por el camino?',1],['¿Cuál es la idea más importante del texto?',1]]},
 {L:5,t:'La excursión',x:'El viernes, la clase de tercero fue de excursión al río. Llevaban mochilas con bocadillos, agua y una libreta para apuntar todo lo que vieran. La maestra les explicó que el agua del río venía de la nieve de las montañas. Vieron patos, ranas y hasta una garza. A la hora de comer empezó a nublarse, así que recogieron rápido. Justo cuando subían al autobús, empezó a llover con fuerza.',q:[['¿Qué día fue la excursión?',0],['¿De dónde venía el agua del río?',0],['¿Qué animales vieron?',0],['¿Por qué recogieron rápido?',1],['¿Qué crees que hicieron después en clase con la libreta?',1]]}];
A.cuento = function(x){ var L=x.L,r=x.r;
  if(L<=2){ var c=r.pick(CUENTOS_INF);
    return {tit:'Escucha el cuento: «'+c.t+'»', acc:'escucha', body:'<div class="guion" style="font-size:17px"><b>Lee el cuento en voz alta, despacio:</b><p>'+c.x+'</p></div>'+c.q.map(function(q,i){ return H.caja('<div class="sub">'+(i+1)+'. '+q[0]+'</div>'+H.fila(r.shuf(q[1]).map(function(d){return dib(d,{size:L<=1?90:80});}),'justify-content:space-around'),'margin-top:12px'); }).join(''),
      nota:'Leed el cuento dos veces. En la segunda, parad para que señale en los dibujos. Después, que lo cuente con sus palabras.'}; }
  var c2=r.pick(TEXTOS.filter(function(t){return t.L===L&&(!t.T||t.T<=x.T);}));
  var qs=c2.q.map(function(q,i){ return '<div class="preg">'+(i+1)+'. '+q[0]+(q[1]&&q[1].map?'<div class="fila" style="gap:16px;margin-top:6px">'+r.shuf(q[1]).map(function(o){return '<span class="opc">'+o+'</span>';}).join('')+'</div>':(q[1]===1?' <span class="inf">pienso</span>':'')+H.pauta(1))+'</div>'; }).slice(0,4).join('');
  return {tit:'Leo y comprendo: «'+c2.t+'»', acc:'lee', body:'<div class="texto">'+c2.x+'</div>'+qs, nota:L===3?'Que lea el texto dos veces (la segunda, más seguido). En las preguntas, rodea la respuesta correcta.':'Las preguntas con «pienso» no están escritas en el texto: hay que deducirlas. Que vuelva al texto para buscar pistas.'};
};
A.describe = function(x){ var L=x.L,r=x.r, d=r.pick(H.pool(['ani','com','tra','jug','cas'])), q=['¿Qué es?','¿De qué color es?','¿Es grande o pequeño?','¿Dónde lo podemos encontrar?','¿Para qué sirve? / ¿Qué hace?','¿En qué se parece a otra cosa?'];
  return {tit:'Describe el dibujo: ¿cómo es?', acc:'habla', body:'<div style="text-align:center">'+dib(d,{size:220})+'</div>'+q.slice(0,L<=1?3:L<=2?5:6).map(function(t){return '<div class="preg">'+t+(L>=3?H.pauta(1):'')+'</div>';}).join(''),
    nota:'Que responda con frases completas. Si dice una palabra, ampliadla vosotros: «Sí, es rojo y redondo».'};
};
var SALUDOS=[['Llegas al cole por la mañana.','Buenos días'],['Te vas a casa.','Adiós'],['Un amigo te presta un lápiz.','Gracias'],['Quieres que te pasen el agua.','Por favor'],['Le das un golpe sin querer a un compañero.','Perdón'],['Ves a tu maestra en la calle.','Hola'],['Es el cumpleaños de tu prima.','Felicidades']];
A.saludos = function(x){ var L=x.L,r=x.r, s=r.take(SALUDOS,5), ops=['Hola','Adiós','Gracias','Por favor','Perdón','Buenos días','Felicidades'];
  return {tit:'¿Qué dices? Rodea la palabra mágica', acc:'habla', body:s.map(function(q,i){ return H.caja('<div class="sub">'+(i+1)+'. '+q[0]+'</div><div class="fila" style="gap:12px;justify-content:center;flex-wrap:wrap">'+r.shuf([q[1]].concat(r.take(ops.filter(function(o){return o!==q[1];}),2))).map(function(o){return '<span class="opc bocadillo">'+o+'</span>';}).join('')+'</div>','margin-bottom:10px'); }).join(''),
    nota:'Representad cada situación como un pequeño teatro, con turnos: primero habla uno y luego el otro.'};
};
A.narraVinetas = function(x){ var L=x.L,r=x.r, fm=r.pick(Object.keys(CQ.SEQ).filter(function(f){return CQ.SEQ[f].n>=3;})), S=CQ.SEQ[fm], est=Array.from({length:Math.min(S.n,L<=2?3:4)},function(_,i){return i;}), m=r.shuf(est);
  return {tit:'Ordena las viñetas y cuenta la historia', acc:'ordena', body:H.grid(m.map(function(e){return H.cel(CQ.dibSeq(fm,e,150)+'<span class="cuadro" style="width:42px;height:42px"></span>','border:3px solid #cbd5e1;border-radius:16px;padding:10px');}),2,20)+(L>=3?H.caja('<div class="sub">Escribe la historia: Primero… Después… Al final…</div>'+H.pauta(L>=4?4:3),'margin-top:14px'):''),
    nota:'Que use «primero», «después» y «al final». Si cuenta poco, haced preguntas: «¿y qué pasó luego?».'};
};

/* ===================== LECTURA Y ESCRITURA ===================== */
A.leeUneSilaba = function(x){ var L=x.L,r=x.r, ps=r.take(CQ.P.filter(function(p){return H.leibles(x).indexOf(p.id)>=0&&p.sy.length>=2;}),5), der=r.shuf(ps.map(function(p){return p.sy[0];})), h='';
  for(var i=0;i<ps.length;i++) h+='<div class="fila par">'+dib(ps[i].id,{size:74})+H.punto+'<span class="hueco"></span>'+H.punto+'<span class="silaba">'+der[i]+'</span></div>';
  return {tit:'Lee la sílaba y únela con el dibujo que empieza así', acc:'une', body:'<div class="parejas">'+h+'</div>', nota:'Que diga el nombre del dibujo dando palmadas y se fije en la primera palmada.'};
};
A.leeUnePalabra = function(x){ var L=x.L,r=x.r, ps=r.take(H.leibles(x).filter(function(id){return ['per','cue'].indexOf(CQ.pal(id).cat)<0;}),L<=3?5:6), der=r.shuf(ps.map(function(id){return H.palabra(id);})), h='';
  for(var i=0;i<ps.length;i++) h+='<div class="fila par">'+dib(ps[i],{size:70})+H.punto+'<span class="hueco"></span>'+H.punto+'<span class="palabra">'+der[i]+'</span></div>';
  return {tit:'Lee y une cada palabra con su dibujo', acc:'une', body:'<div class="parejas">'+h+'</div>', nota:'Primero que lea todas las palabras en voz alta; luego busca los dibujos.'};
};
A.leeFrase = function(x){ var L=x.L,r=x.r, ps=L>=4&&CQ.ADIV?r.take(CQ.ADIV.map(function(q){return q[1];}),4):r.take(H.leibles(x).filter(function(id){return ['per','cue'].indexOf(CQ.pal(id).cat)<0;}),4), h='';
  ps.forEach(function(id){ var t=r.int(3), f=t===0?H.es(id)+' '+H.un(id)+' '+H.palabra(id)+'.':t===1?'Mi '+H.palabra(id)+' es de Lola.':(L===3&&x.T<2?'Es '+H.un(id)+' '+H.palabra(id)+'.':'Mira '+H.art(id)+' '+H.palabra(id)+'.');
    if(L>=4){ var ad=(CQ.ADIV||[]).filter(function(q){return q[1]===id;})[0]; f=ad?ad[0]:H.es(id)+' '+H.un(id)+' '+H.palabra(id)+'.'; }
    var op=r.shuf([id].concat(r.take(H.pool().filter(function(q){return q!==id;}),2)));
    h+=H.caja('<div class="frase">'+f+'</div>'+H.fila(op.map(function(d){return dib(d,{size:70});}),'justify-content:space-around'),'margin-bottom:12px'); });
  return {tit:'Lee la frase y rodea el dibujo', acc:'lee', body:h, nota:'Que lea la frase entera antes de mirar los dibujos.'};
};
A.fluidez = function(x){ var L=x.L,r=x.r, ws;
  if(L<=2) ws=r.shuf(['a','e','i','o','u','A','E','I','O','U','ma','pa','mo','pe','su']).slice(0,15);
  else { var base=H.leibles(x).map(function(id){return H.palabra(id);}); var extra=x.L===3&&x.T===1?['mamá','papá','sopa','pato','mesa','pala','lata','dedo','nido','topo','misa','mono']:['bonito','cuaderno','fresa','sábado','camino','pelota','ventana','dibujo','trompeta','planeta','bufanda','tortuga']; ws=r.shuf(base.concat(extra)).slice(0,L<=3?20:30); }
  var cols=L<=2?5:5;
  var tab='<table class="flu"><tr><th>Intento</th><th>Fecha</th><th>Tiempo</th><th>Errores</th></tr>'+[1,2,3].map(function(i){return '<tr><td>'+i+'.º</td><td></td><td></td><td></td></tr>';}).join('')+'</table>';
  return {tit:'Leo cada vez más rápido y mejor', acc:'lee', body:H.grid(ws.map(function(w){return H.cel('<span class="pal-flu">'+w+'</span>');}),cols,8,'border:3px solid #e2e8f0;border-radius:16px;padding:14px')+'<div style="height:20px"></div>'+tab,
    nota:'Cronometrad la lectura de toda la tabla, de izquierda a derecha. Se repite en días distintos: ¡el objetivo es mejorar su propia marca!'};
};
A.separaPalabras = function(x){ var r=x.r, fs=r.take(H.frases(x),5);
  return {tit:'Separa las palabras con una raya y copia la frase', acc:'escribe', body:fs.map(function(f){return H.caja('<div class="frase junta">'+f.replace(/ /g,'').toLowerCase()+'</div>'+H.pauta(1),'margin-bottom:10px');}).join(''),
    nota:'Que lea en voz alta y dé una palmada en cada palabra. Al copiar, que deje un espacio de un dedo entre palabras.'};
};
A.dictado = function(x){ var L=x.L,r=x.r, ws=r.take(H.leibles(x).map(function(id){return H.palabra(id);}),L<=3?6:5), fs=r.take(H.frases(x),L>=4?3:1);
  return {tit:'Dictado: escucha y escribe', acc:'escribe', body:'<div class="mini">Palabras</div>'+ws.map(function(_,i){return '<div class="fila" style="gap:10px"><b>'+(i+1)+'.</b><div style="flex:1">'+H.pauta(1)+'</div></div>';}).join('')+'<div class="mini" style="margin-top:12px">Frases</div>'+fs.map(function(){return H.pauta(1);}).join('')+'<div class="guion"><b>Para dictar:</b> '+ws.join(', ')+'. <br><b>Frases:</b> '+fs.map(function(f){return f.replace(/\.?$/,'.');}).join(' ')+'</div>',
    nota:'Dictad despacio, en sílabas si hace falta. Al terminar, que revise con el modelo y corrija con otro color.'};
};
A.copia = function(x){ var L=x.L,r=x.r, fs=r.take(H.frases(x),L<=3?3:4);
  return {tit:'Copia la frase con tu mejor letra', acc:'escribe', body:fs.map(function(f){return H.caja(H.pauta1(f.replace(/\.?$/,'.'))+H.pauta(2),'margin-bottom:12px');}).join(''), nota:'Fijaos en la postura, cómo coge el lápiz y en enlazar bien las letras. Mejor poco y bien hecho.'};
};
A.completaLetra = function(x){ var L=x.L,r=x.r, ps=r.take(H.leibles(x).filter(function(id){return ['per','cue'].indexOf(CQ.pal(id).cat)<0&&H.palabra(id).length>=3;}),6);
  return {tit:'Escribe la letra que falta', acc:'escribe', body:H.grid(ps.map(function(id){ var w=H.palabra(id), k=r.int(w.length), m=w.split('').map(function(c,i){return i===k?'<span class="cuadro" style="width:38px;height:44px;vertical-align:middle"></span>':c;}).join('');
      return H.cel(dib(id,{size:100})+'<div class="palabra" style="margin-top:6px">'+m+'</div>','border:2px solid #e2e8f0;border-radius:16px;padding:10px'); }),2,18), nota:'Que diga la palabra despacio, sonido a sonido, para descubrir qué letra falta.'};
};
A.mayuscula = function(x){ var r=x.r, fs=r.take(['mi perro se llama toby.','lola vive en santa fe.','el lunes vamos a granada.','pedro y ana juegan.','mi maestra se llama rosa.','vivo en andalucía.','el gato de marta es gris.'],5);
  return {tit:'Escribe bien: mayúscula al empezar y en los nombres', acc:'escribe', body:fs.map(function(f){return H.caja('<div class="frase" style="text-align:left">'+f+'</div>'+H.pauta(1),'margin-bottom:10px');}).join(''), nota:'Recordad: mayúscula al principio de la frase y en los nombres de personas, animales y lugares.'};
};
var ORTO={
 'b/v':[['_aca','v'],['_arco','b'],['_ici','b'],['nu_e','b'],['_ela','v'],['li_ro','b'],['hier_a','b'],['_aso','v'],['a_ión','v'],['_ota','b']],
 'r/rr':[['pe_o','rr'],['ca_o','r'],['pe_a','r'],['go_o','rr'],['to_e','rr'],['ma_iposa','r'],['ca_eta','rr'],['tie_a','rr'],['lo_o','r'],['ca_acol','r']],
 'c/qu':[['_eso','qu'],['_asa','c'],['bar_o','c'],['_ilo','qu'],['mos_ito','qu'],['_ola','c'],['pa_ete','qu'],['_ubo','c']],
 'g/j':[['_ato','g'],['_irafa','j'],['ore_a','j'],['ami_o','g'],['_ugar','j'],['to_a','g'],['_ente','g'],['_amón','j']],
 'h':[['_oja','h'],['_uevo','h'],['_elado','h'],['_ielo','h'],['_oso','-'],['_ola','h'],['_ilo','h'],['_uva','-']],
 'mp/mb':[['ca_o','mp'],['ta_or','mb'],['co_rar','mp'],['ho_re','mb'],['li_io','mp'],['so_rero','mb'],['ca_ana','mp'],['a_ulancia','mb']]};
A.ortografia = function(x){ var L=x.L,r=x.r, k=x.orto||r.pick(L<=3?['r/rr','c/qu']:L<=4?['b/v','r/rr','c/qu','mp/mb']:['b/v','g/j','h','mp/mb']), ws=r.shuf(ORTO[k]).slice(0,8);
  return {tit:'Completa con '+(k==='h'?'h (o nada)':k), acc:'escribe', body:H.grid(ws.map(function(w){return H.cel('<span class="palabra">'+w[0].replace('_','<span class="cuadro" style="width:46px;height:44px;vertical-align:middle"></span>')+'</span>','padding:10px;border-bottom:2px dashed #e2e8f0');}),2,14)+H.caja('<div class="sub">Escribe una frase con dos de estas palabras</div>'+H.pauta(2),'margin-top:18px'),
    nota:'Soluciones: '+ws.map(function(w){return w[0].replace('_',w[1]==='-'?'':w[1]);}).join(', ')+'.'};
};
var SINON=[['contento','feliz'],['bonito','precioso'],['empezar','comenzar'],['rápido','veloz'],['hablar','charlar'],['enfadado','enojado'],['casa','hogar'],['mirar','observar']], ANTON=[['alto','bajo'],['frío','caliente'],['día','noche'],['abrir','cerrar'],['subir','bajar'],['lleno','vacío'],['rápido','lento'],['grande','pequeño']];
A.sinonimos = function(x){ var r=x.r, t=r.int(2), ps=r.take(t?ANTON:SINON,5), der=r.shuf(ps.map(function(p){return p[1];})), h='';
  for(var i=0;i<5;i++) h+='<div class="fila par"><span class="palabra">'+ps[i][0]+'</span>'+H.punto+'<span class="hueco"></span>'+H.punto+'<span class="palabra">'+der[i]+'</span></div>';
  return {tit:t?'Une cada palabra con su CONTRARIO (antónimo)':'Une las palabras que significan lo mismo (sinónimos)', acc:'une', body:'<div class="parejas">'+h+'</div>'+H.caja('<div class="sub">Escribe una frase con una de las parejas</div>'+H.pauta(2),'margin-top:12px'), nota:'Comprobad cambiando una palabra por otra en una frase: si se entiende igual, son sinónimos.'};
};
A.familia = function(x){ var r=x.r, fams=[['pan','panadero','panadería','empanada'],['flor','florero','floristería','florecer'],['mar','marinero','marino','marea'],['libro','librería','librero','librito']], f=r.pick(fams.slice(0,4));
  return {tit:'Familias de palabras: '+f[0], acc:'escribe', body:'<div class="familia"><span class="raiz">'+f[0]+'</span><div class="fila" style="justify-content:space-around;margin-top:20px">'+f.slice(1).map(function(w){return '<span class="tarjeta">'+w+'</span>';}).join('')+'</div></div>'+H.caja('<div class="sub">Busca tú la familia de «'+r.pick(['zapato','agua','casa','jardín'])+'»</div>'+H.pauta(3),'margin-top:20px')+H.caja('<div class="sub">Escribe una frase con dos palabras de la familia</div>'+H.pauta(2),'margin-top:14px'),
    nota:'Las palabras de una familia comparten un trozo (la raíz) y tienen significados relacionados.'};
};
A.ideaPrincipal = function(x){ var r=x.r, t=r.pick(TEXTOS.filter(function(z){return z.L>=4;}));
  return {tit:'¿De qué trata el texto?', acc:'lee', body:'<div class="texto">'+t.x+'</div><div class="preg">1. ¿De qué trata el texto? Escríbelo en una frase.'+H.pauta(2)+'</div><div class="preg">2. Subraya en el texto las dos frases más importantes.</div><div class="preg">3. Ponle otro título.'+H.pauta(1)+'</div>',
    nota:'La idea principal responde a «¿de qué va?» en pocas palabras. Que lo diga en voz alta antes de escribir.'};
};
A.escribeFrase = function(x){ var L=x.L,r=x.r, it=r.take(H.pool(['ani','jug','tra','com']),L<=3?3:4);
  return {tit:'Mira el dibujo y escribe una frase', acc:'escribe', body:it.map(function(d){return H.caja('<div class="fila" style="gap:16px">'+dib(d,{size:90})+'<div style="flex:1"><div class="mini">¿Quién/qué es? ¿Cómo es? ¿Qué hace?</div>'+H.pauta(L>=4?2:1)+'</div></div>','margin-bottom:12px');}).join(''),
    nota:'Primero que diga la frase en voz alta; si suena bien, la escribe. Mayúscula al principio y punto al final.'};
};
A.redaccion = function(x){ var r=x.r, tema=r.pick(['Un día en la playa','Mi mascota imaginaria','La excursión más divertida','El día que encontré un tesoro','Mi superpoder']);
  return {tit:'Escribo una historia: «'+tema+'»', acc:'escribe', body:'<div class="plan"><div><b>Inicio</b><small>¿Quién? ¿Dónde? ¿Cuándo?</small></div><div><b>Desarrollo</b><small>¿Qué pasó?</small></div><div><b>Final</b><small>¿Cómo terminó?</small></div></div>'+H.pauta(9),
    nota:'Primero rellenad juntos el plan con palabras sueltas; después, que escriba. Revisad mayúsculas y puntos al final.'};
};
A.describeEscrito = function(x){ var r=x.r, d=r.pick(['gato','perro','oso','conejo','tortuga','vaca']);
  return {tit:'Describo a '+H.art(d)+' '+H.palabra(d), acc:'escribe', body:'<div class="fila" style="gap:20px;align-items:flex-start">'+dib(d,{size:170})+'<div class="plan vert" style="flex:1"><div><b>¿Cómo es por fuera?</b><small>tamaño, color, cuerpo</small></div><div><b>¿Cómo es por dentro?</b><small>carácter</small></div><div><b>¿Qué hace?</b><small>costumbres</small></div></div></div>'+H.pauta(7),
    nota:'Usad adjetivos variados. Una descripción va ordenada: de arriba abajo, o de lo general a lo particular.'};
};
A.opinion = function(x){ var r=x.r, t=r.pick(['¿Es mejor el verano o el invierno?','¿Deberíamos tener más recreo?','¿Qué es mejor, leer un libro o ver una película?','¿Es buena idea tener una mascota en casa?','¿Deberían los niños tener móvil antes de los 12 años?','¿Es mejor estudiar solo o en grupo?','¿Debería haber uniforme en el colegio?','¿Es mejor vivir en un pueblo o en una ciudad?','¿Deberían durar menos las vacaciones de verano?','¿Es bueno hacer deberes todos los días?']);
  return {tit:'Doy mi opinión: '+t, acc:'escribe', body:H.caja('<div class="sub">Yo pienso que…</div>'+H.pauta(2))+H.caja('<div class="sub">porque… (razón 1)</div>'+H.pauta(2),'margin-top:10px')+H.caja('<div class="sub">Además… (razón 2)</div>'+H.pauta(2),'margin-top:10px')+H.caja('<div class="sub">Otras personas pueden pensar que… pero yo…</div>'+H.pauta(2),'margin-top:10px'),
    nota:'Una opinión siempre va con razones. Debatid antes en voz alta, escuchando la opinión contraria.'};
};
A.funcional = function(x){ var r=x.r, t=r.int(2);
  if(t) return {tit:'Escribo una carta', acc:'escribe', body:'<div class="carta"><div style="text-align:right">Santa Fe, <i class="lin" style="width:200px"></i></div><div>Querido/a <i class="lin" style="width:260px"></i>:</div>'+H.pauta(6)+'<div style="text-align:right">Un abrazo,<br><i class="lin" style="width:200px"></i></div></div>', nota:'Repasad las partes de una carta: lugar y fecha, saludo, cuerpo, despedida y firma.'};
  return {tit:'Escribo instrucciones: cómo lavarse los dientes', acc:'escribe', body:'<div class="mini">Usa: primero, después, luego, por último.</div>'+[1,2,3,4,5].map(function(n){return '<div class="fila" style="gap:10px"><b class="bola" style="background:#3b82f6">'+n+'</b><div style="flex:1">'+H.pauta(1)+'</div></div>';}).join('')+H.caja('<div class="sub">Material que necesito</div>'+H.pauta(1),'margin-top:12px'),
    nota:'Las instrucciones van en orden y con verbos de acción: coge, pon, frota, enjuaga…'};
};
A.exposicion = function(x){ var r=x.r, t=r.pick(['Mi animal favorito','Mi juego preferido','Mi familia','Lo que hago el fin de semana']);
  return {tit:'Preparo mi exposición: «'+t+'»', acc:'habla', body:'<div class="pasos">'+[1,2,3].map(function(n){return '<div class="paso"><b>Idea '+n+'</b><div class="dibujo-hueco" style="height:150px"></div>'+(x.L>=3?H.lineas(2,28):'')+'</div>';}).join('')+'</div>'+H.caja('<div class="sub">Mi lista para hablar bien</div><div class="check">☐ Miro a quien me escucha &nbsp; ☐ Hablo alto y claro &nbsp; ☐ No corro &nbsp; ☐ Uso mis dibujos</div>','margin-top:16px'),
    nota:'Ensayad la exposición dos veces. Después, que la cuente al grupo o a la familia usando la ficha como guion.'};
};
A.registroLector = function(x){ return {tit:'Mi registro de lectura', acc:'lee', body:'<table class="registro lector"><tr><th>Fecha</th><th>Título</th><th>Me ha gustado</th></tr>'+[1,2,3,4,5,6].map(function(){return '<tr><td></td><td></td><td class="car">😀 🙂 😟</td></tr>';}).join('')+'</table>'+H.caja('<div class="sub">El libro que más me ha gustado y por qué</div>'+H.pauta(3),'margin-top:16px'),
  nota:'Leed cada día un rato juntos. Lo importante es disfrutar: que elija lo que le apetece leer.'}; };
CQ.TEXTOS=TEXTOS; CQ.FRASES=FRASES;
})();
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A;
var CU = {UM:['UM','#eab308'],C:['C','#16a34a'],D:['D','#dc2626'],U:['U','#2563eb']};
var cab = function(ks){ return ks.map(function(k){return '<th style="color:'+CU[k][1]+'">'+CU[k][0]+'</th>';}).join(''); };
var ord = function(n){ return n>=1000?['UM','C','D','U']:n>=100?['C','D','U']:['D','U']; };

A.numCDU = function(x){ var L=x.L,r=x.r, mil=/mil|9999/.test(CQ.sinTilde(x.ind+' '+x.obj)), max=L<=3?99:(mil?9999:999), min=L<=3?10:100, ks=ord(max), ns=[]; for(var i=0;i<5;i++) ns.push(min+r.int(max-min+1));
  var t1='<table class="cdu"><tr><th>Número</th>'+cab(ks)+'</tr>'+ns.map(function(n){return '<tr><td class="n">'+n+'</td>'+ks.map(function(){return '<td></td>';}).join('')+'</tr>';}).join('')+'</table>';
  var t2='<table class="cdu"><tr>'+cab(ks)+'<th>Número</th></tr>'+[0,1,2,3].map(function(){var n=min+r.int(max-min+1),d=String(n).padStart(ks.length,'0').split('');return '<tr>'+d.map(function(c){return '<td class="n">'+c+'</td>';}).join('')+'<td></td></tr>';}).join('')+'</table>';
  return {tit:'Descompongo y compongo números', acc:'escribe', body:'<div class="sub">Escribe cada cifra en su casilla</div>'+t1+'<div class="sub" style="margin-top:20px">Escribe el número</div>'+t2,
    nota:'Colores del cole: '+ks.map(function(k){return CU[k][0]+' '+{UM:'amarillo',C:'verde',D:'rojo',U:'azul'}[k];}).join(', ')+'. Se colorean las letras, no los números. Podéis usar regletas o bloques.'};
};
A.comparar = function(x){ var L=x.L,r=x.r, max=L<=3?99:/mil|9999/.test(CQ.sinTilde(x.ind+' '+x.obj))?9999:999, it=[];
  for(var i=0;i<10;i++){ var a=r.int(max), b=r()<0.15?a:r.int(max); if(L>=4&&r()<0.5) b=a+(r.int(2)?10:-10)*(1+r.int(3)); it.push('<div class="cmp"><span class="num">'+a+'</span><span class="circ" style="width:46px;height:46px"></span><span class="num">'+Math.max(0,b)+'</span></div>'); }
  var lista=[]; for(var j=0;j<(L<=3?5:6);j++) lista.push(r.int(max));
  return {tit:'Compara con >, < o =', acc:'escribe', body:H.grid(it,2,16)+H.caja('<div class="sub">Ordena de menor a mayor: '+lista.join(' · ')+'</div>'+H.pauta(1),'margin-top:20px'),
    nota:'La boca del cocodrilo (>) siempre se abre hacia el número mayor. Comparad primero las cifras de la izquierda.'};
};
function opV(a,b,s){ var w=Math.max(String(a).length,String(b).length)+1, la=String(a).padStart(w,' '), lb=String(b).padStart(w,' ');
  var fila=function(t,sig){ return '<tr>'+'<td class="sg">'+(sig||'')+'</td>'+t.split('').map(function(c){return '<td>'+(c===' '?'':c)+'</td>';}).join('')+'</tr>'; };
  return '<table class="opv"><tr><td></td>'+Array.from({length:w},function(){return '<td class="lleva"></td>';}).join('')+'</tr>'+fila(la)+fila(lb,s)+'<tr class="res"><td></td>'+Array.from({length:w},function(){return '<td></td>';}).join('')+'</tr></table>'; }
A.sumas = function(x){ var L=x.L,r=x.r, it=[];
  for(var i=0;i<8;i++){ var a,b; if(L<=3){ a=10+r.int(60); b=r.int(30); if(a%10+b%10>9) b-=b%10; } else if(L<=4){ a=15+r.int(70); b=5+r.int(25); } else { a=100+r.int(800); b=50+r.int(200); }
    if(L>=5&&i>=6){ var c=10+r.int(90); it.push(opV(a,b,'+').replace('<tr class="res">','<tr><td class="sg">+</td>'+String(c).padStart(String(a).length+1,' ').split('').map(function(q){return '<td>'+(q===' '?'':q)+'</td>';}).join('')+'</tr><tr class="res">')); continue; }
    it.push(opV(a,b,'+')); }
  return {tit:'Sumas'+(L>=4?' (con llevadas)':''), acc:'cuenta', body:H.grid(it,4,22), nota:L>=4?'Empezamos siempre por las unidades. Si pasa de 9, «me llevo una» y la escribo arriba, en las decenas.':'Empezamos por las unidades (azul) y seguimos con las decenas (rojo).'};
};
A.restas = function(x){ var L=x.L,r=x.r, it=[];
  for(var i=0;i<8;i++){ var a,b; if(L<=3){ a=20+r.int(70); b=r.int(a%10+1)+10*r.int(Math.floor(a/10)); } else if(L<=4){ a=30+r.int(60); b=r.int(a-10); } else { a=200+r.int(700); b=20+r.int(a-100); } it.push(opV(a,b,'−')); }
  return {tit:'Restas'+(L>=4?' (con llevadas)':''), acc:'cuenta', body:H.grid(it,4,22)+H.caja('<div class="sub">Comprueba una resta con una suma</div><div style="height:110px"></div>','margin-top:14px'),
    nota:'Si arriba hay menos unidades que abajo, las unidades «le piden una al vecino» (a las decenas). Comprobad: resultado + lo que quito = lo de arriba.'};
};
A.tablas = function(x){ var L=x.L,r=x.r, tbs=L<=4?[2,5,10]:[2,3,4,5,10], t=r.pick(tbs), h='';
  var arr=''; for(var i=0;i<3;i++){ var n=2+r.int(4), dots=''; for(var k=0;k<n;k++) dots+='<div class="fila" style="gap:4px;justify-content:center">'+Array.from({length:t},function(){return '<span class="pto" style="width:14px;height:14px"></span>';}).join('')+'</div>';
    arr+=H.cel('<div style="margin-bottom:6px">'+dots+'</div>'+n+' veces '+t+' = <span class="cuadro" style="width:44px;height:36px"></span>','border:2px solid #e2e8f0;border-radius:12px;padding:8px'); }
  var tabla='<div class="tabla-mult">'+Array.from({length:10},function(_,i){return '<div>'+t+' × '+(i+1)+' = <span class="cuadro" style="width:52px;height:34px"></span></div>';}).join('')+'</div>';
  return {tit:'La tabla del '+t, acc:'cuenta', body:H.grid([arr],1)+'<div class="sub" style="margin-top:14px">Completa la tabla</div>'+tabla, nota:'Multiplicar es sumar el mismo número varias veces: 3 × '+t+' = '+t+' + '+t+' + '+t+'. Recitad la tabla contando de '+t+' en '+t+'.'};
};
var NOM=['Ana','Leo','Sara','Hugo','Lucía','Omar','Nora','Iker','Aya','Pablo'];
A.problemas = function(x){ var L=x.L,r=x.r, ps=[];
  for(var i=0;i<(L<=3?3:3);i++){ var n=r.pick(NOM), it=r.pick([['canicas','canica'],['cromos','cromo'],['caramelos','caramelo'],['lápices','lápiz'],['pegatinas','pegatina']]), a=L<=3?3+r.int(10):12+r.int(L<=4?40:300), b=L<=3?1+r.int(6):5+r.int(L<=4?30:150), tipo=r.int(L>=5?4:2), txt;
    if(tipo===0) txt=n+' tiene '+a+' '+it[0]+'. Le regalan '+b+' más. ¿Cuántos '+it[0]+' tiene ahora?';
    else if(tipo===1) txt=n+' tenía '+(a+b)+' '+it[0]+' y ha perdido '+b+'. ¿Cuántos '+it[0]+' le quedan?';
    else if(tipo===2) txt='En clase hay '+(3+r.int(4))+' mesas y en cada mesa hay '+(2+r.int(4))+' '+it[0]+'. ¿Cuántos '+it[0]+' hay en total?';
    else txt=n+' tiene '+a+' '+it[0]+' y su hermana '+b+' más que '+(n==='Ana'||n==='Sara'||n==='Lucía'||n==='Nora'||n==='Aya'?'ella':'él')+'. ¿Cuántos tiene su hermana?';
    ps.push(H.caja('<div class="texto" style="margin:0 0 8px;font-size:18px">'+(i+1)+'. '+txt+'</div><div class="prob"><div><b>Datos</b></div><div><b>Operación</b></div><div><b>Solución</b></div></div>','margin-bottom:12px')); }
  return {tit:'Resuelvo problemas', acc:'piensa', body:ps.join(''), nota:'Pasos: 1) leo dos veces, 2) subrayo los datos, 3) ¿qué me preguntan?, 4) ¿junto o quito?, 5) opero y compruebo si tiene sentido.'};
};
var mon=function(v){ var cent=v<1, t=cent?Math.round(v*100)+'':''+v, col=cent?(v>=0.1?'#facc15':'#d97706'):'#cbd5e1', w=cent?56:66;
  return '<svg viewBox="0 0 100 100" width="'+w+'" height="'+w+'"><circle cx="50" cy="50" r="44" fill="'+col+'" stroke="#2b2d42" stroke-width="4"/>'+(cent?'':'<circle cx="50" cy="50" r="30" fill="#facc15" stroke="#2b2d42" stroke-width="2"/>')+'<text x="50" y="'+(cent?52:56)+'" text-anchor="middle" font-family="Fredoka,Arial" font-weight="700" font-size="'+(cent?30:36)+'">'+t+'</text>'+(cent?'<text x="50" y="74" text-anchor="middle" font-size="14" font-family="Arial">cént.</text>':'<text x="50" y="80" text-anchor="middle" font-size="13" font-family="Arial">€</text>')+'</svg>'; };
A.monedas = function(x){ var L=x.L,r=x.r, vals=L<=4?[1,2]:[0.1,0.2,0.5,1,2], h='';
  for(var i=0;i<5;i++){ var n=2+r.int(L<=4?3:4), ms=[]; for(var k=0;k<n;k++) ms.push(r.pick(vals));
    h+=H.fila(['<div class="fila" style="gap:6px;flex-wrap:wrap;width:440px">'+ms.map(mon).join('')+'</div>','<span>Hay <span class="cuadro" style="width:80px;height:40px"></span> €</span>'],'justify-content:space-between;margin-bottom:12px;padding:6px 10px;background:#f8fafc;border-radius:12px'); }
  return {tit:'¿Cuánto dinero hay?', acc:'cuenta', body:h+(L>=5?H.caja('<div class="sub">Compras un helado de 1,50 € y pagas con 2 €. ¿Cuánto te devuelven?</div><div style="height:60px"></div>','margin-top:10px'):''),
    nota:'Cuenta primero las monedas más grandes. Usad monedas de juguete para hacer la compra de verdad.'};
};
A.medir = function(x){ var L=x.L,r=x.r, cols=['#e8524a','#3b82f6','#22c55e','#f59e0b','#8b5cf6','#ec4899'], h='';
  for(var i=0;i<6;i++){ var cm=3+r.int(12); h+='<div class="fila" style="gap:14px;margin:14px 0"><span style="display:inline-block;width:'+cm+'cm;height:9px;border-radius:5px;background:'+cols[i]+'"></span><span style="margin-left:auto">mide <span class="cuadro" style="width:56px;height:38px"></span> cm</span></div>'; }
  return {tit:'Mide con la regla y escribe cuántos centímetros', acc:'cuenta', body:h+H.caja('<div class="sub">Dibuja una línea de 8 cm y otra de 5 cm</div><div style="height:120px"></div>','margin-top:10px'),
    nota:'Importante: imprimir a tamaño real (100 %, sin «ajustar a la página») para que las medidas sean exactas. Se empieza a medir desde el 0 de la regla.'};
};
A.fracciones = function(x){ var L=x.L,r=x.r, it=[];
  for(var i=0;i<6;i++){ var p=r.pick([2,4,3]), c=1+r.int(p-1), tipo=r.int(2), svg;
    if(tipo){ svg='<svg viewBox="0 0 120 120" width="130" height="130"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#2b2d42" stroke-width="3"/>'; for(var k=0;k<p;k++){ var a=k*2*Math.PI/p-Math.PI/2; svg+='<line x1="60" y1="60" x2="'+(60+54*Math.cos(a)).toFixed(1)+'" y2="'+(60+54*Math.sin(a)).toFixed(1)+'" stroke="#2b2d42" stroke-width="3"/>'; } svg+='</svg>'; }
    else { svg='<svg viewBox="0 0 160 80" width="170" height="85">'; for(var j=0;j<p;j++) svg+='<rect x="'+(4+j*152/p)+'" y="4" width="'+(152/p)+'" height="72" fill="#fff" stroke="#2b2d42" stroke-width="3"/>'; svg+='</svg>'; }
    it.push(H.cel(svg+'<div class="frac"><span>'+c+'</span><span>'+p+'</span></div><div class="mini">Colorea '+(c===1?{2:'la mitad',3:'un tercio',4:'un cuarto'}[p]:c+'/'+p)+'</div>','border:2px solid #e2e8f0;border-radius:12px;padding:8px')); }
  return {tit:'Colorea la fracción', acc:'colorea', body:H.grid(it,3,16), nota:'El número de abajo dice en cuántas partes iguales está partido; el de arriba, cuántas coloreo.'};
};
A.pictograma = function(x){ var L=x.L,r=x.r, fr=r.take(['manzana','platano','pera','fresa','naranja','uvas'],4), ns=fr.map(function(){return 1+r.int(6);});
  var t='<table class="picto">'+fr.map(function(f,i){return '<tr><td>'+dib(f,{size:44})+'</td><td>'+Array.from({length:ns[i]},function(){return dib('corazon',{size:30});}).join('')+'</td></tr>';}).join('')+'</table>';
  var q=['¿Cuál es la fruta favorita de la clase?','¿Cuántos niños prefieren '+H.palabra(fr[0])+'?','¿Cuántos votos hay en total?','¿Cuántos votos más tiene '+H.art(fr[1])+' '+H.palabra(fr[1])+' que '+H.art(fr[2])+' '+H.palabra(fr[2])+'?'];
  return {tit:'Leo un gráfico: la fruta favorita', acc:'lee', body:'<div class="mini">Cada ❤ es un voto</div>'+t+q.slice(0,L<=3?3:4).map(function(z,i){return '<div class="preg">'+(i+1)+'. '+z+H.pauta(1)+'</div>';}).join('')+(L>=5?H.caja('<div class="sub">Dibuja un gráfico de barras con estos datos</div><div style="height:150px"></div>','margin-top:8px'):''),
    nota:'Contad juntos los votos de cada fila antes de responder.'};
};
A.geometria = function(x){ var fs=['triangulo','cuadrado','rectangulo','rombo','circulo'];
  return {tit:'Las formas: cuento lados y vértices', acc:'cuenta', body:'<table class="geo"><tr><th>Forma</th><th>Nombre</th><th>Lados</th><th>Vértices</th></tr>'+fs.map(function(f){return '<tr><td>'+dib(f,{size:66})+'</td><td></td><td></td><td></td></tr>';}).join('')+'</table>'+H.caja('<div class="sub">Busca en clase algo con forma de rectángulo y dibújalo</div><div style="height:110px"></div>','margin-top:10px'),
    nota:'Los lados son las líneas; los vértices, las esquinas donde se juntan. Marcadlos con colores distintos al contarlos.'};
};
A.dobles = function(x){ var r=x.r, it=[]; for(var i=0;i<12;i++){ var n=1+r.int(i<6?10:20); it.push('<div class="cmp">'+(i<6?'El doble de '+n+' es':'La mitad de '+(n*2)+' es')+' <span class="cuadro" style="width:54px;height:40px"></span></div>'); }
  return {tit:'Dobles y mitades', acc:'cuenta', body:H.grid(it,2,16), nota:'Doble: sumar el número dos veces. Mitad: repartir en dos partes iguales. Usad los dedos o regletas.'};
};

/* ===================== JUEGOS CON EL ADULTO ===================== */
CQ.JUEGOS = {
 sonidos:{tit:'Jugamos: ¿qué suena?',dib:['vaca','perro','campana','coche'],pasos:['Imitad o haced sonar objetos y animales (campana, coche, perro…) con los ojos del niño/a cerrados.','Que diga qué ha sonado y lo señale en los dibujos.','Después, que diga si el sonido está cerca o lejos y de dónde viene.','Terminad con «sonido o silencio»: se mueve cuando suena y se queda quieto en el silencio.']},
 puzzle:{tit:'Jugamos: hacemos puzles',dib:['estrella','casa'],pasos:['Recortad el dibujo de la página siguiente en 4 piezas (luego 6).','Mirad juntos el dibujo entero antes de recortar.','Que lo vuelva a montar; si se atasca, dejad una pieza puesta como pista.','Pegadlo en una hoja cuando lo consiga.']},
 escondite:{tit:'Jugamos: ¿dónde está?',dib:['pelota','taza'],pasos:['Esconded un juguete bajo una taza delante de él/ella.','Moved las tazas despacio (2 tazas; luego 3).','Que busque el juguete y diga dónde estaba: «debajo de la taza roja».','Esconded objetos en el aula y dad pistas: «está cerca de la puerta».']},
 turnos:{tit:'Jugamos: ahora tú, ahora yo',dib:['pelota','stop'],pasos:['Usad un juego de mesa sencillo o pasaros una pelota diciendo «mi turno», «tu turno».','Usad una tarjeta de turno: solo juega quien la tiene.','Jugad a «semáforo»: verde, se mueve; rojo, se para.','Felicitad cada vez que espera sin tocar.']},
 simbolico:{tit:'Jugamos a ser otros',dib:['nino','gato','taza'],pasos:['Jugad a las cocinitas, a los médicos o a la tienda con objetos de clase.','Usad un objeto como si fuera otro: un bloque es un teléfono, una caja es un coche.','Imitad acciones de casa: barrer, comer, dormir al muñeco.','Al final, que haga con plastilina algo de lo que ha jugado.']},
 generaliza:{tit:'Lo hago también en casa y en clase',dib:['casa','mochila'],pasos:['Elegid juntos lo aprendido en esta unidad que se puede hacer en casa.','La familia lo practica 5 minutos al día y rodea la cara en la tabla.','En clase, la tutora o el tutor lo observa y lo anota.','Celebrad cuando lo haga sin que se lo recuerden.']},
 atencionConjunta:{tit:'Jugamos a mirar juntos',dib:['globo','pajaro'],pasos:['Sentaos frente a frente. Señalad un objeto llamativo y decid «¡mira!».','Esperad a que mire el objeto y después a vosotros. Celebradlo.','Cambiad: que sea él/ella quien señale algo para enseñároslo.','Llamadle por su nombre desde distintos sitios y reforzad cuando se gire.']},
 comunicacion:{tit:'Jugamos a pedir',dib:['pelota','globo','helado'],pasos:['Poned un juguete que le guste a la vista, pero fuera de su alcance.','Esperad a que lo pida (mirada, gesto, señalar o palabra).','Dadle el modelo: «¿quieres la pelota? Pelota».','Poco a poco, pedid un poco más: de la mirada al gesto, del gesto a la palabra.']},
 praxias:{tit:'Jugamos con la boca y la lengua',dib:['ojo','sol'],pasos:['Delante del espejo: sacar la lengua, llevarla a un lado y a otro, arriba y abajo.','Soplar velas, molinillos y pompas de jabón.','Repetir sílabas con el sonido que se trabaja: «ma, me, mi, mo, mu».','Decir palabras con ese sonido mirando los dibujos del cuadernillo.']},
 conversacion:{tit:'Jugamos a conversar',dib:['nino','nina'],pasos:['Elegid un tema (el fin de semana, la comida favorita).','Usad un objeto que se pasa: quien lo tiene, habla; los demás escuchan.','Haced una pregunta y esperad la respuesta; después, que pregunte él/ella.','Practicad saludar y despedirse al entrar y salir del aula.']}
};
})();
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A;

/* Nivel mínimo de cada ficha (0=3 años … 5=3.º) */
var MIN = CQ.MIN = {memoriaTrabajo:3,simetria:3,coordenadas:3,flechas:4,reloj:3,diasSemana:3,revisa:3,ortografia:3,sinonimos:4,familia:5,ideaPrincipal:4,redaccion:4,describeEscrito:4,opinion:5,funcional:5,registroLector:3,
  leeUneSilaba:2,leeUnePalabra:3,leeFrase:3,dictado:3,copia:3,separaPalabras:3,completaLetra:3,mayuscula:3,ordenaFrase:3,analogias:3,seriesNum:3,adivinanzas:1,codigo:2,memoriaPosiciones:2,
  numCDU:3,comparar:3,sumas:3,restas:3,tablas:4,problemas:3,monedas:4,medir:4,fracciones:5,pictograma:3,geometria:4,dobles:4,escrituraDibujo:0,izqDer:3,cambiaRegla:1,diferencias:1};
var MAX = CQ.MAX = {coloresClave:3,posiciones:3,grandePequeno:3,muchosPocos:2,cuentaRodea:3,escrituraDibujo:2,siNo:2,diaNoche:3,cuerpo:3,transporteMedio:4,letraRepasa:3,articulos:4,frasePicto:4,lamina:5,coloreaForma:3,silabas:4,rimas:4,sonidoInicial:4};

/* Reglas: palabras clave del indicador/objetivo → fichas posibles (de más a menos específica) */
var R = [
 [/pictograma|\bgrafico|datos en tabla/, ['pictograma']],
 [/valor posicional|numeracion|lee y escribe numeros|c-d-u|ordena numeros|mayor a menor|compara usando/, ['numCDU','comparar','seriesNum','problemas']],
 [/resta|prestar/, ['restas']],
 [/suma|llevada|sumandos|combinaciones basicas/, ['sumas']],
 [/multiplic|tablas? de|tablas del|dobles|triples|propiedad conmutativa/, ['tablas','dobles']],
 [/reparto/, ['tablas','problemas']],
 [/moneda|billete|vueltas|dinero/, ['monedas']],
 [/usa regla|regla para|longitud|medida|centimetro|\bmetro/, ['medir']],
 [/fraccion|mitad|cuarto|partes iguales/, ['fracciones']],
 [/lados|vertices|formas en el entorno|dibuja formas/, ['geometria','formasRodea']],
 [/series? numeric/, ['seriesNum']],
 [/mentalmente|opera con numeros|calculo mental|retiene|memoria de trabajo|recuerda inicio|mantiene informacion|recuerda informacion mientras|mantiene el hilo/, ['memoriaTrabajo','secuenciaAuditiva','escuchaHaz','codigo','memoriaPosiciones']],
 [/problema|operacion/, ['problemas','queNecesito']],
 [/estima cantidad|estrategias (de )?calculo|calculo en situaciones|cotidianos|confianza con numeros/, ['sumas','problemas','monedas']],
 [/acertijo/, ['adivinanzas','analogias']],
 [/laberint/, ['laberinto']],
 [/sigue caminos|sigue con (la )?mirada|sigue objetos/, ['caminos','laberinto']],
 [/figura.?fondo/, ['coloreaSolo','rodeaModelo']],
 [/dia.?noche/, ['diaNoche']],
 [/rutina/, ['rutina','secuencias']],
 [/dias (de la )?semana|ayer|hoy|manana/, ['diasSemana']],
 [/duracion|reloj|hora/, ['reloj']],
 [/antes.?despues/, ['antesDespues','secuencias']],
 [/viñeta|vineta|ordena secuencia|secuencias? (de )?imagen|secuencias? tempor|secuencia \d eventos|secuencia eventos|narra inicio|ordena .*imagen/, ['secuencias','narraVinetas']],
 [/atiende a cuentos|atiende cuentos/, ['cuento','escuchaHaz']],
 [/expone|exposicion/, ['exposicion']],
 [/carta|email|instrucciones claras|formulario|toma notas/, ['funcional']],
 [/inicio-desarrollo|estructura inicio/, ['redaccion']],
 [/planifica textos|revisa escrito|revisa y corrige textos/, ['redaccion','escribeFrase']],
 [/responde a su nombre|comparte atencion|mira donde|senala objeto|busca atencion/, ['juego:atencionConjunta','lamina']],
 [/rima/, ['rimas']],
 [/lee silab|silabas directas|lee palabras|automatiza (palabras )?frecuentes|silabeo|decodific/, ['leeUneSilaba','leeUnePalabra','fluidez']],
 [/segmenta|silaba|palmad/, ['silabas']],
 [/sonido inicial|fonema inicial|empiezan por/, ['sonidoInicial']],
 [/discrimina sonido|sonidos del entorno|identifica sonido|discrimina auditiv/, ['juego:sonidos','sonidoInicial']],
 [/conciencia fonologica/, ['silabas','rimas','sonidoInicial']],
 [/letras? (similar|parecid)|discrimina letras/, ['buscaLetras']],
 [/reconoce nombre escrito|nombre escrito/, ['nombre','letraRepasa']],
 [/dibujo.?escritura/, ['escrituraDibujo']],
 [/identifica letras|reconoce letras/, ['letraRepasa','buscaLetras']],
 [/reconoce palabras globalmente/, ['leeUnePalabra','fluidez']],
 [/copia figuras|reproduce en cuadricula|copia .*precision/, ['copiaCuadricula','simetria']],
 [/plano|cuadricula/, ['coordenadas','flechas']],
 [/izquierda|derecha/, ['izqDer']],
 [/\barriba\b|\babajo\b|encima|debajo/, ['posiciones:mesa']],
 [/dentro/, ['posiciones:caja']],
 [/delante|detras/, ['posiciones:arbol']],
 [/describe posicion|\bposiciones\b/, ['coordenadas','izqDer']],
 [/colores?/, ['coloresClave','coloreaForma']],
 [/formas? geometric|reconoce formas/, ['formasRodea','coloreaForma']],
 [/ordena por tamano|ordena .*tamano/, ['ordenaTamano']],
 [/grande.?pequen|compara tamano|tamano/, ['grandePequeno','ordenaTamano']],
 [/serie|patron/, ['series','seriesNum']],
 [/clasifica|agrupa|categori|criterios/, ['clasificar','intruso']],
 [/diferente en|intruso|sobra/, ['intruso','tachaDiferente']],
 [/localiza diferencias|diferencias|detalles/, ['diferencias','tachaDiferente']],
 [/empareja|iguales|parejas/, ['parejas','igualPrimero']],
 [/puzzle|puzle/, ['juego:puzzle','copiaCuadricula']],
 [/causa.?efecto|relaciona causa/, ['relaciones','adivinanzas']],
 [/busca objeto|no visible|escond/, ['queFalta','juego:escondite']],
 [/herramienta|pide ayuda|varias soluciones|intenta/, ['queNecesito','laberinto']],
 [/recuerda .*imagen|memoria visual/, ['miraTapa','queFalta']],
 [/encuentra objeto/, ['queFalta','memoriaPosiciones']],
 [/repite secuencia|memoria auditiva|ritmos?/, ['secuenciaAuditiva','escuchaHaz']],
 [/nombres? (de )?compan/, ['juego:conversacion','secuenciaAuditiva']],
 [/instruccion|ordenes|sigue pasos|sigue .*paso|rutina 2 pasos|consigna/, ['escuchaHaz','pasos']],
 [/recuerda contenidos|evoca|relaciona con previo|aplica procedimientos|recuerda|memoria/, ['miraTapa','memoriaPosiciones','adivinanzas']],
 [/inhib|stop|espera turno|impuls|semaforo|freno/, ['goNoGo','juego:turnos']],
 [/acepta cambios|flexib|alternativa|adapta estrategia|cambia actividad|cambios de plan/, ['cambiaRegla','completaDibujo']],
 [/corrige errores|revisa su trabajo|revisa/, ['revisa','autoeval']],
 [/organiza material|anticipa lo que|necesita|planific/, ['queNecesito','pasos']],
 [/divide tarea|pasos en orden|sigue pasos/, ['pasos','rutina']],
 [/atencion sostenida|mantiene atencion|finaliza tareas|sin distraerse|permanece sentado|atiende a cuentos|trabaja sin/, ['rodeaModelo','codigo','tachaDiferente']],
 [/selectiva|localiza objetos|busca elementos|filtra|distractor|selecciona/, ['rodeaModelo','coloreaSolo','goNoGo']],
 [/atencion|concentracion/, ['rodeaModelo','tachaDiferente','igualPrimero']],
 [/ser otro personaje|simbolico|como si fuera|imita acciones|plastilina|representa con/, ['juego:simbolico','completaDibujo']],
 [/garabatea|creativ|construye|experimenta|propone juegos|dibuja/, ['completaDibujo','dibujaLibre']],
 [/animales/, ['rodeaCategoria:ani','clasificar']],
 [/alimentos/, ['rodeaCategoria:com','clasificar']],
 [/transportes?/, ['transporteMedio','rodeaCategoria:tra']],
 [/partes del cuerpo|cuerpo/, ['cuerpo']],
 [/entorno/, ['clasificar','rodeaCategoria']],
 /* comunicativo */
 [/intencion comunicativa|usa (la )?mirada|gestos?|pide mediante|pide lo que|senala para|muestra objetos/, ['juego:comunicacion','siNo','preguntas','queNecesito','lamina']],
 [/vocaliz|primeras palabras|produce \d|comprende \d|palabras familiares/, ['lamina','siNo','rodeaCategoria','parejas','silabas','describe']],
 [/responde si.?no|si\/no/, ['siNo','preguntas']],
 [/nombra objetos|identifica objetos|nombres cercanos|aprende nuevas/, ['rodeaCategoria','describe','clasificar','lamina','adivinanzas','intruso']],
 [/articula|vocales|consonantes|inteligib|pronuncia|sonidos? trabajad/, ['juego:praxias','sonidoInicial','silabas']],
 [/sinonim|antonim/, ['sinonimos']],
 [/familias? de palabras/, ['familia']],
 [/diccionario|significado por contexto|comprende en contexto|define palabras|vocabulario/, ['sinonimos','describe','leeUnePalabra']],
 [/combina dos palabras|frases? (de )?\d|frases? (cortas|propias|completas)|incorpora verbos|estructura (de )?frase/, ['frasePicto','ordenaFrase','escribeFrase']],
 [/articulos?|plural|genero y numero|concordancia/, ['articulos']],
 [/negacion/, ['siNo','escuchaHaz']],
 [/que.?quien|pregunta|responde (preguntas|abiertas|literales)|por que/, ['preguntas','cuento','siNo']],
 [/saluda|saludos|intercambios|mantiene tema|interlocutor|registro|turno|conversa|pragmat|adapta comunicacion/, ['saludos','juego:conversacion']],
 [/anticipa eventos|identifica personajes|cuento|predice/, ['cuento','narraVinetas']],
 [/inferenc|implicit|deduce|figurad|relaciona causa/, ['cuento','ideaPrincipal']],
 [/idea principal|ideas principales|tema/, ['ideaPrincipal','cuento']],
 [/comprende (frases|textos|explicaciones)|comprension|literal|informacion explicita|datos concretos|personajes y hechos|capta/, ['cuento','leeFrase']],
 [/fluidez|velocidad|regresion|lee frases|lee con|entonacion|pausas|expresiv|lee para otros|lee .*ante/, ['fluidez','leeFrase','cuento','separaPalabras']],
 [/copia/, ['copia']],
 [/dictado/, ['dictado']],
 [/separa palabras/, ['separaPalabras']],
 [/mayuscula/, ['mayuscula','copia']],
 [/ortograf|reglas|omision|sustitucion|acentua|b\/v|g\/j/, ['ortografia','completaLetra']],
 [/relatos?|narrativ|escribe .*historia|finales|dialogos/, ['redaccion','narraVinetas']],
 [/describe (personas|lugares|personajes)|descriptiv|adjetivos/, ['describeEscrito','describe']],
 [/describe|descripcion|compara tamano\/color/, ['describe','lamina']],
 [/narra|cuenta experiencias|discurso|conectores|coherencia|secuencia 2 eventos/, ['narraVinetas','lamina']],
 [/expone|exposicion|explica procedimientos|apoyo visual|organiza discurso/, ['exposicion']],
 [/opinion|argument|defiende|razones|contrarios|hecho de opinion/, ['opinion']],
 [/carta|email|instrucciones claras|formulario|notas/, ['funcional']],
 [/planifica textos|revisa escrito|redacta|textos? de|escribe \d|oraciones|completa textos|produccion|presenta legibles|escribe/, ['escribeFrase','redaccion']],
 [/placer|libros|disfruta|lecturas realizadas|recomienda/, ['registroLector']],
 [/lee|lectura|lector/, ['leeFrase','fluidez']],
 [/comunica eficazmente|competencia comunicativa/, ['lamina','exposicion']],
 /* generalización (al final para no tapar lo anterior) */
 [/generaliz|transfiere|otros contextos|otras areas|a casa|vacaciones|progreso|autonomia creciente|mantiene logros|valora su esfuerzo|identifica que sabe|pide aclaracion/, ['autoeval','juego:generaliza']]
];
CQ.REGLAS = R;
CQ.clasifica = function(ind, obj, area){ var t=CQ.sinTilde(ind), o=CQ.sinTilde(obj||''), res=[];
  R.forEach(function(rr){ if(rr[0].test(t)) res=res.concat(rr[1]); });
  if(!res.length) R.forEach(function(rr){ if(rr[0].test(o)) res=res.concat(rr[1]); });
  if(!res.length) res = /comunic|lengua|al_|tel|lecto/.test(area||'') ? ['lamina','describe','cuento'] : ['rodeaModelo','intruso','series'];
  if(/comunic|lengua|al_|tel|lecto/.test(area||'')) res=res.map(function(v){return v==='revisa'?'ortografia':v;});
  return res.filter(function(v,i){return res.indexOf(v)===i;}); };

/* ---------- Iconos de acción ---------- */
var ACC = {
 rodea:'<ellipse cx="20" cy="20" rx="14" ry="10" fill="none" stroke="currentColor" stroke-width="3.5"/>',
 tacha:'<path d="M9 9 L31 31 M31 9 L9 31" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
 colorea:'<path d="M10 32 L13 24 L28 9 L33 14 L18 29Z" fill="currentColor"/>',
 une:'<circle cx="8" cy="20" r="4" fill="currentColor"/><circle cx="32" cy="20" r="4" fill="currentColor"/><path d="M8 20 Q20 6 32 20" fill="none" stroke="currentColor" stroke-width="3"/>',
 mira:'<path d="M4 20 Q20 4 36 20 Q20 36 4 20Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="currentColor"/>',
 escucha:'<path d="M14 30 Q8 30 9 22 Q8 8 20 8 Q31 8 30 19 Q30 25 24 28 Q20 30 20 34" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
 repasa:'<path d="M5 26 Q12 10 19 26 Q26 42 34 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="4 4" stroke-linecap="round"/>',
 cuenta:'<text x="20" y="27" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor" font-family="Arial">123</text>',
 habla:'<path d="M6 10 H34 V27 H16 L9 33 V27 H6Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 escribe:'<path d="M6 32 H34 M10 26 L26 8 L31 12 L15 30 L9 31Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 lee:'<path d="M20 12 Q12 7 5 9 V31 Q12 29 20 33 Q28 29 35 31 V9 Q28 7 20 12Z M20 12 V33" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 piensa:'<path d="M14 26 Q7 20 10 13 Q14 5 22 6 Q31 8 31 17 Q31 22 26 26 V30 H14Z M15 34 H25" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 ordena:'<text x="20" y="27" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor" font-family="Arial">1·2·3</text>',
 dibuja:'<path d="M8 30 Q14 16 20 24 Q26 32 32 12" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>',
 juega:'<rect x="7" y="7" width="26" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="14" cy="14" r="2.6" fill="currentColor"/><circle cx="26" cy="26" r="2.6" fill="currentColor"/><circle cx="20" cy="20" r="2.6" fill="currentColor"/>'
};
var accIco = function(a){ return '<svg viewBox="0 0 40 40" width="30" height="30">'+(ACC[a]||ACC.mira)+'</svg>'; };
var ACC_TXT = {rodea:'Rodea',tacha:'Tacha',colorea:'Colorea',une:'Une',mira:'Mira',escucha:'Escucha',repasa:'Repasa',cuenta:'Cuenta',habla:'Habla',escribe:'Escribe',lee:'Lee',piensa:'Piensa',ordena:'Ordena',dibuja:'Dibuja',juega:'Juega'};
var PAL = ['#3b82f6','#8b5cf6','#f59e0b','#10b981','#ec4899','#06b6d4','#f97316','#6366f1','#84cc16','#ef4444','#0ea5e9','#a855f7','#14b8a6','#eab308','#64748b'];
var NIVELES = ['Infantil 3 años','Infantil 4 años','Infantil 5 años','1.º de Primaria','2.º de Primaria','3.º de Primaria','4.º de Primaria','5.º de Primaria','6.º de Primaria'];
CQ.NIVELES = NIVELES;
CQ.nivelDeCurso = function(c){ c=CQ.sinTilde(c||''); if(/3 anos/.test(c))return 0; if(/4 anos/.test(c))return 1; if(/5 anos|infantil/.test(c))return 2; var m=c.match(/(\d)/); if(m){var n=+m[1]; return Math.min(8,Math.max(3,n+2));} return 2; };

/* Nombre corto de un objetivo para la cabecera */
CQ.corto = function(t){ t=String(t||'').replace(/^(mejorar|desarrollar|ampliar|consolidar|dominar|iniciar|comprender|manejar|reconocer|interpretar|generalizar|fomentar|preparar|producir|resolver|usar|trabajar|potenciar|estimular|favorecer|adquirir|afianzar|reforzar)\s+(la |el |los |las |de |del )?/i,''); t=t.charAt(0).toUpperCase()+t.slice(1); return t.length>34?t.slice(0,32).replace(/\s+\S*$/,'')+'…':t; };

/* ---------- Páginas ---------- */
function pagina(o){ var col=o.color||'#3b82f6';
  return '<section class="pag" style="--c:'+col+'"><div class="marco">'+
   '<header class="cab"><span class="chip">'+accIco(o.acc)+'<span>'+H.esc(o.sec)+'</span></span><span class="nom">Nombre: <i></i></span></header>'+
   '<div class="tit">'+accIco(o.acc)+'<h2>'+o.tit+'</h2></div>'+
   '<div class="cuerpo"><div class="cont">'+o.body+'</div></div>'+
   '<footer class="pie"><div class="adulto"><b>Para el adulto:</b> '+o.nota+(o.ind?' <span class="ind">· Indicador: '+H.esc(o.ind)+'</span>':'')+'</div><div class="estr">¿Cómo me ha salido? <span>☆ ☆ ☆</span></div><span class="np">'+o.num+'</span></footer>'+
   '</div></section>'; }

CQ._pagina = function(o){ return pagina(o); };
/* ---------- Construcción del cuadernillo ---------- */
CQ.construir = function(op){
  var a=op.alumno||{}, p=op.programa||{}, T=+op.trimestre||1, L=op.nivel, area=p.tipo||'', porInd=op.porIndicador||2;
  var r=CQ.rng((op.semilla||'')+'|'+(a.siglas||'')+'|'+(op.pid||'')+'|'+T+'|'+L+'|'+porInd);
  var objs=(p.objetivos||[]).map(function(o,oi){return {o:o,oi:oi};}).filter(function(x){return +(x.o.trimestre||1)===T;});
  var ev=a.evaluaciones||{}, usos={}, pags=[], resumen=[], indsTrim=[];
  objs.forEach(function(ob, k){ var col=PAL[k%PAL.length], sec=CQ.corto(ob.o.descripcion), inds=[];
    (ob.o.indicadores||[]).forEach(function(ind, ii){ var e=ev[op.pid+'_'+ob.oi+'_'+ii+'_T'+T]; if(op.soloPendientes&&e==='C') return; inds.push(ind); indsTrim.push(ind); });
    if(!inds.length) return;
    var paginasObj=[];
    inds.forEach(function(ind){
      var cand=CQ.clasifica(ind, ob.o.descripcion, area).filter(function(c){ var id=c.split(':')[0]; if(id==='juego') return true; if(!A[id]) return false; return L>=(MIN[id]||0) && L<=(MAX[id]==null?9:MAX[id]); });
      if(!cand.length) cand=CQ.clasifica('', ob.o.descripcion, area).filter(function(c){var id=c.split(':')[0];return id==='juego'||(A[id]&&L>=(MIN[id]||0)&&L<=(MAX[id]==null?9:MAX[id]));});
      if(!cand.length) cand=/comunic|lengua|al_/.test(area)?['lamina','describe']:['rodeaModelo','intruso'];
      if(L>=6) cand.sort(function(x,y){ return ((MIN[y.split(':')[0]]||0)>=6?1:0)-((MIN[x.split(':')[0]]||0)>=6?1:0); });
      var n=Math.min(porInd, cand.filter(function(c){return c.indexOf('juego')!==0;}).length||1), elegidas=[];
      var orden=cand.map(function(c,i){return {c:c,p:i+2.6*(usos[c]||0)};}).sort(function(x,y){return x.p-y.p;}).map(function(o){return o.c;});
      for(var i=0;i<orden.length&&elegidas.length<n;i++){ if(orden[i].indexOf('juego')===0 && elegidas.some(function(e){return e.indexOf('juego')===0;})) continue; elegidas.push(orden[i]); }
      elegidas.forEach(function(c){ usos[c]=(usos[c]||0)+1; var sp=c.split(':'), id=sp[0], arg=sp[1], fx={L:Math.min(L,5),LL:L,r:CQ.rng(r()+'|'+c+'|'+ind),ind:ind,obj:ob.o.descripcion,T:T,indsTrim:indsTrim};
        var res;
        try{
          if(id==='juego') res=A.juegoAdulto(Object.assign(fx,{juego:CQ.JUEGOS[arg]}));
          else { if(arg){ if(id==='posiciones') fx.tipo=arg; if(id==='rodeaCategoria') fx.cat=arg; } res=A[id](fx); }
        }catch(err){ console.warn('Cuadernillo: error en la ficha',id,err); res=A.rodeaModelo(fx); }
        paginasObj.push({sec:sec,color:col,acc:res.acc,tit:res.tit,body:res.body,nota:res.nota,ind:ind}); });
    });
    resumen.push({sec:ob.o.descripcion,color:col,inds:inds,desde:pags.length,n:paginasObj.length});
    pags=pags.concat(paginasObj);
  });
  return {paginas:pags, resumen:resumen, indsTrim:indsTrim};
};

var ORD=['1.er','2.º','3.er'];
CQ.html = function(op){
  var a=op.alumno||{}, p=op.programa||{}, T=+op.trimestre||1, L=op.nivel, nomArea=op.nombreArea||'Programa específico';
  var b=CQ.construir(op), logo=op.logo||'', curso=op.curso||'', primera=op.incluirAsiSoy!==false&&T===1;
  var html='', num=1, inicio=primera?2:1;
  /* Portada */
  var deco=['sol','nube','pajaro','arbol','casa','flor','gato','pato','globo'];
  html+='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+
    '<h1>Mi cuadernillo<br><span>de trabajo</span></h1><div class="port-area">'+H.esc(nomArea)+'</div><div class="port-trim">'+ORD[T-1]+' trimestre · '+H.esc(NIVELES[L])+'</div>'+
    '<div class="port-deco">'+deco.map(function(d,i){return dib(d,{size:[60,70,50,110,120,60,64,58,70][i]});}).join('')+'</div>'+
    '<div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones'+(curso?' · Curso '+H.esc(curso):'')+'</div></div></div></section>';
  /* Guía para el adulto */
  var pg=inicio;
  var filas=b.resumen.map(function(rs){ var t='<tr><td><span class="tag" style="background:'+rs.color+'">'+H.esc(CQ.corto(rs.sec))+'</span></td><td>'+rs.inds.map(H.esc).join(' · ')+'</td><td class="pp">'+(rs.n?'pág. '+(pg)+'–'+(pg+rs.n-1):'')+'</td></tr>'; pg+=rs.n; return t; }).join('');
  html+='<section class="pag guia"><div class="marco"><h2 class="gtit">Para la maestra, el maestro y la familia</h2>'+
    '<p>Este cuadernillo se ha preparado a partir del <b>programa específico</b> («'+H.esc(nomArea)+'») del '+ORD[T-1]+' trimestre. Está pensado para un nivel de <b>'+H.esc(NIVELES[L])+'</b> y trabaja, con fichas cortas y mucho apoyo visual, los indicadores de este trimestre'+(op.soloPendientes?' que todavía no están conseguidos':'')+':</p>'+
    '<table class="gtab">'+filas+'</table>'+
    '<h3>Cómo usarlo</h3><ul><li>Una o dos fichas por sesión, cortas y con descansos. Mejor terminar con ganas que cansados.</li><li>Leer siempre la orden en voz alta y señalar el dibujo de la acción.</li><li>Pedir que nombre los dibujos antes de empezar: así trabajamos también el lenguaje.</li><li>Al terminar cada ficha, colorear las estrellas que se ha ganado. ¡Celebrar el esfuerzo!</li><li>Abajo, en cada página, hay una nota para el adulto con ideas y el indicador que se trabaja.</li></ul>'+
    '<div class="leyenda">'+Object.keys(ACC_TXT).map(function(k){return '<span>'+accIco(k)+ACC_TXT[k]+'</span>';}).join('')+'</div></div></section>';
  /* Así soy yo */
  if(primera) html+=pagina({sec:'Mi cuadernillo',color:'#3b82f6',acc:'dibuja',tit:'¡Hola! Así soy yo',num:num++,body:'<div class="yo"><div class="dibujo-hueco" style="height:380px;border-color:#facc15;border-width:6px;border-style:solid"><span class="mini">Dibuja tu cara</span></div><div class="fila" style="gap:14px;margin-top:20px;font-size:22px">Me llamo: <i class="lin" style="flex:1"></i></div><div class="fila" style="gap:14px;margin-top:20px;font-size:22px"><span style="white-space:nowrap">Tengo estos años (rodea):</span> '+[3,4,5,6,7,8,9].map(function(n){return '<span class="nc">'+n+'</span>';}).join('')+'</div><div class="fila" style="gap:14px;margin-top:24px;font-size:22px">Mi color favorito: '+dib('corazon',{outline:1,size:60})+'</div></div>',nota:'Ayudad a escribir su nombre y animadle a dibujarse con ojos, nariz, boca y pelo.'});
  else num=1;
  /* Fichas */
  b.paginas.forEach(function(pq){ pq.num=num++; html+=pagina(pq); });
  /* Autoevaluación y diploma */
  var ae=A.autoeval({L:L,indsTrim:b.indsTrim}); html+=pagina({sec:'Pienso en lo que aprendo',color:'#64748b',acc:ae.acc,tit:ae.tit,body:ae.body,nota:ae.nota,num:num++});
  html+='<section class="pag diploma"><div class="marco"><div class="dip">'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<h1>¡Lo he conseguido!</h1><div class="estrellas">★ ★ ★ ★ ★</div><p>Este diploma es para</p><i class="lin" style="width:70%;display:block;margin:30px auto"></i><p>por terminar su cuadernillo del '+ORD[T-1]+' trimestre<br>con mucho esfuerzo.</p><div class="port-deco">'+['sol','globo','globo','estrella','corazon'].map(function(d){return dib(d,{size:64});}).join('')+'</div><div class="firmas"><span>Fecha: <i class="lin"></i></span><span>Firma: <i class="lin"></i></span></div></div></div></section>';
  return {html:html, total:b.paginas.length, resumen:b.resumen};
};

/* ---------- Hoja de estilos del cuadernillo ---------- */
CQ.CSS = '@page{size:A4 portrait;margin:0}*{box-sizing:border-box}body{margin:0;background:#e2e8f0;font-family:Fredoka,"Andika","Segoe UI",Arial,sans-serif;color:#1e293b;-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
'.barra{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #cbd5e1;padding:10px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-family:system-ui,Arial}.barra b{font-size:15px}.barra button{border:0;border-radius:10px;padding:10px 16px;font-size:15px;font-weight:700;cursor:pointer;background:#2563eb;color:#fff}.barra .sec{background:#e2e8f0;color:#1e293b}.barra small{color:#64748b}'+
'.pag{width:210mm;height:297mm;margin:12px auto;background:#fff;padding:7mm;page-break-after:always;break-after:page;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.12)}'+
'.marco{height:100%;border:2.5px solid color-mix(in srgb,var(--c,#3b82f6) 45%,#fff);border-radius:22px;padding:14px 18px 10px;display:flex;flex-direction:column;position:relative}'+
'.cab{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.chip{display:inline-flex;align-items:center;gap:6px;background:var(--c);color:#fff;border-radius:20px;padding:3px 12px 3px 6px;font-weight:600;font-size:13px}.chip svg{width:20px;height:20px;background:#fff;color:var(--c);border-radius:50%;padding:2px}'+
'.nom{font-size:13px;font-weight:600}.nom i{display:inline-block;width:200px;border-bottom:2px dotted #94a3b8}'+
'.tit{display:flex;align-items:center;gap:12px;background:color-mix(in srgb,var(--c) 12%,#fff);border-radius:14px;padding:8px 14px;margin-bottom:12px}.tit svg{color:var(--c);flex:none;background:#fff;border-radius:50%;padding:2px;width:36px;height:36px}.tit h2{margin:0;font-size:21px;line-height:1.2;font-weight:600}'+
'.cuerpo{flex:1;overflow:hidden;font-size:17px;display:flex;flex-direction:column;justify-content:center;min-height:0}.cont{transform-origin:top left}'+
'.pie{display:flex;align-items:flex-end;gap:12px;border-top:1.5px solid #e2e8f0;padding-top:6px;margin-top:6px;font-size:10.5px;color:#475569}.adulto{flex:1;line-height:1.3}.adulto b{color:var(--c)}.ind{color:#94a3b8}.estr{white-space:nowrap}.estr span{font-size:20px;color:#94a3b8;letter-spacing:2px}.np{flex:none;width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px}'+
'.g{display:grid;align-items:center;justify-items:center}svg.dib,.fila>svg{flex-shrink:0}.c{text-align:center}.dib{display:inline-block;vertical-align:middle}'+
'.fila{display:flex;align-items:center}.caja{border:2.5px solid color-mix(in srgb,var(--c) 35%,#fff);border-radius:16px;padding:10px 14px}'+
'.modelo{width:max-content;margin:0 auto 14px;border:3px dashed var(--c);border-radius:16px;padding:6px 14px;display:flex;align-items:center}'+
'.sep{text-align:center;color:#94a3b8;font-size:12px;border-top:2px dashed #cbd5e1;margin:10px 0;padding-top:2px}'+
'.cuenta{margin-top:14px;text-align:center;font-weight:600;display:flex;align-items:center;justify-content:center;gap:10px}'+
'.cuadros,.circs{display:inline-flex;gap:8px;vertical-align:middle}.cuadro{display:inline-block;border:2.5px solid #64748b;border-radius:8px;background:#fff}.circ{display:inline-block;border:2.5px solid #64748b;border-radius:50%;background:#fff}'+
'.pto{display:inline-block;width:16px;height:16px;border-radius:50%;background:var(--c);margin:0 8px}'+
'.parejas{display:flex;flex-direction:column;gap:12px;margin-top:6px}.par{justify-content:space-between}.hueco{flex:1}'+
'.mod-fila{border:3px solid var(--c);border-radius:12px;padding:4px;background:color-mix(in srgb,var(--c) 8%,#fff)}'+
'.interr{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border:3px dashed var(--c);border-radius:12px;font-size:34px;font-weight:700;color:var(--c)}.interr.pq{width:48px;height:48px;font-size:26px}'+
'.ops{display:inline-flex;gap:6px;border-left:3px solid #e2e8f0;padding-left:10px;align-items:center}'+
'.clave{display:flex;align-items:center;gap:6px;font-size:20px}.cod{display:inline-flex;flex-direction:column;align-items:center;gap:4px}'+
'.fila small{white-space:nowrap}.mini{font-size:13px;color:#64748b;text-align:center}.sub{font-weight:600;font-size:16px;margin:4px 0 8px;text-align:center}'+
'.guion{margin-top:14px;background:#fffbeb;border:2px solid #fde68a;border-radius:14px;padding:8px 14px;font-size:14px;line-height:1.45;font-family:Andika,Arial}.guion ol{margin:4px 0 0 18px;padding:0}.guion p{margin:4px 0}'+
'.dot{position:absolute;top:4px;right:16%;width:24px;height:24px;border-radius:50%;border:2px solid #334155}'+
'.letra-gde{font-family:Andika,Arial;font-size:64px;font-weight:700;color:var(--c);line-height:1}.letra-m{font-family:Andika,Arial;font-size:44px;line-height:1}'+
'.num{font-family:Andika,Arial;font-size:28px;font-weight:700;min-width:56px;text-align:center}.flecha{font-size:28px;color:#64748b}.como{font-size:14px;color:#64748b}'+
'.adiv{font-family:Andika,Arial;font-size:17px;margin-bottom:6px}.lin{display:inline-block;border-bottom:2px solid #94a3b8;min-width:120px;height:26px;flex:1}'+
'.cats{display:flex;justify-content:space-around;gap:14px}.cat{border:3px solid var(--c);border-radius:16px;padding:40px 10px 12px;min-width:170px;text-align:center;font-weight:700;font-size:18px;position:relative}.cat:before{content:"";position:absolute;top:10px;left:50%;margin-left:-9px;width:18px;height:18px;border-radius:50%;background:var(--c)}'+
'.porque{font-size:13px;display:flex;flex-direction:column;width:150px;color:#64748b}.porque i{border-bottom:2px solid #94a3b8;height:24px}'+
'.panel{width:260px;height:190px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:22px;position:relative}.panel:before{content:"";position:absolute;top:-8px;left:50%;margin-left:-9px;width:18px;height:18px;border-radius:50%;background:var(--c)}.dia{background:#fef9c3;border:3px solid #facc15}.noche{background:#1e3a8a;color:#fff;border:3px solid #1e3a8a}'+
'.dias{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.dia-c{border:2px solid #cbd5e1;border-radius:12px;padding:12px 6px;text-align:center;font-weight:600;min-height:50px;display:flex;align-items:center;justify-content:center}'+
'.op-rev{display:flex;align-items:center;justify-content:space-between;width:100%;font-family:Andika,Arial;font-size:24px;border:2px solid #e2e8f0;border-radius:12px;padding:8px 14px}'+
'table{border-collapse:collapse}.autoev,.registro,.flu,.geo,.cdu,.gtab,.picto{width:100%}.autoev td,.autoev th,.registro td,.registro th,.flu td,.flu th,.geo td,.geo th,.cdu td,.cdu th{border:2px solid #cbd5e1;padding:8px;text-align:center}.autoev td:first-child{text-align:left;font-size:15px}.car{font-size:26px}.registro td{height:52px}.flu td{height:40px}.geo td{height:76px}'+
'.cdu td,.cdu th{font-size:26px;height:52px;font-family:Andika,Arial}.cdu th{font-weight:800}.cdu .n{font-weight:700}'+
'.juego{font-size:17px;line-height:1.5;font-family:Andika,Arial}.juego li{margin-bottom:8px}'+
'.pasos{display:flex;gap:12px}.paso{flex:1;border:2.5px solid color-mix(in srgb,var(--c) 35%,#fff);border-radius:16px;padding:10px}.paso b{display:inline-flex;width:30px;height:30px;border-radius:50%;background:var(--c);color:#fff;align-items:center;justify-content:center;margin-bottom:6px;font-size:14px;padding:0 6px;width:auto;min-width:30px}'+
'.dibujo-hueco{border:2.5px dashed #cbd5e1;border-radius:16px;height:240px;display:flex;align-items:flex-end;justify-content:center;padding:6px}'+
'.lineas{margin-top:6px}.linea{border-bottom:2px solid #cbd5e1}.pauta{height:50px;border-bottom:2.5px solid #94a3b8;position:relative;margin:4px 0}.pauta i{position:absolute;left:0;right:0;top:50%;border-top:1.5px dashed #cbd5e1}'+
'.medio{height:150px;border-radius:16px;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:20px}.tierra{background:linear-gradient(#fff 55%,#d6c3a5 55%)}.aire{background:#dbeafe}.agua{background:linear-gradient(#fff 35%,#93c5fd 35%)}'+
'.cuenta-box{width:330px;min-height:90px;border:2.5px solid #e2e8f0;border-radius:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;padding:6px}'+
'.nc{flex:none;display:inline-flex;width:48px;height:48px;border:2.5px solid #64748b;border-radius:50%;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:0 4px;font-family:Andika,Arial}'+
'.mano-izq,.mano-der{background:#f1f5f9;border-radius:10px;padding:4px 12px;font-weight:600}'+
'.coord{margin:0 auto;border-collapse:collapse}.coord td{border:2px solid #94a3b8}.coord th{font-size:22px;padding:6px 10px;color:var(--c)}'+
'.codigo-fl{gap:12px;font-size:26px;margin:8px 0;justify-content:center}.bola{display:inline-flex;width:34px;height:34px;border-radius:50%;color:#fff;align-items:center;justify-content:center;font-weight:700;font-size:18px}'+
'.pregunta{font-family:Andika,Arial;font-size:18px;margin:6px 0}.sino{display:flex;justify-content:center;gap:16px}.sino span{border:2.5px solid #64748b;border-radius:14px;padding:4px 16px;font-weight:700;font-size:20px}.sino.art span{padding:4px 10px;font-size:18px}'+
'.sil{gap:16px;margin:10px 0}.sil-pal{font-family:Andika,Arial;font-size:22px;font-weight:700;min-width:150px;letter-spacing:2px}'+
'.tarjeta{border:2.5px solid var(--c);border-radius:10px;padding:4px 12px;font-family:Andika,Arial;font-size:22px;background:color-mix(in srgb,var(--c) 6%,#fff)}.verbo{border:3px solid #f59e0b;border-radius:14px;padding:6px 18px;font-family:Andika,Arial;font-size:26px;font-weight:700;background:#fffbeb}'+
'.silaba,.palabra{font-family:Andika,Arial;font-size:30px;font-weight:700}.frase{font-family:Andika,Arial;font-size:26px;text-align:center;margin:2px 0 8px}.frase.junta{letter-spacing:1px;word-break:break-all}'+
'.pal-flu{font-family:Andika,Arial;font-size:26px}.lig{font-family:"Playwrite ES",Andika,cursive;line-height:1.5;display:inline-block}.modelo-ligada{font-family:"Playwrite ES","Playwrite ES Deco",Andika,cursive;font-size:30px;margin:4px 0 6px}'+
'.texto{font-family:Andika,Arial;font-size:18.5px;line-height:1.55;background:#f8fafc;border-left:5px solid var(--c);border-radius:10px;padding:10px 16px;margin-bottom:10px}'+
'.preg{font-family:Andika,Arial;font-size:17px;margin:8px 0}.opc{border:2px solid #94a3b8;border-radius:12px;padding:3px 12px}.inf{font-size:12px;background:#ede9fe;color:#6d28d9;border-radius:8px;padding:1px 8px}.bocadillo{border-radius:20px;font-size:20px;padding:6px 16px}'+
'.plan{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:8px}.plan div{border:2.5px solid color-mix(in srgb,var(--c) 35%,#fff);border-radius:14px;padding:8px;min-height:120px;display:flex;flex-direction:column}.plan small{color:#64748b}.plan.vert{grid-template-columns:1fr}.plan.vert div{min-height:70px}'+
'.familia{text-align:center;margin-top:10px}.raiz{display:inline-block;background:var(--c);color:#fff;border-radius:16px;padding:10px 30px;font-size:34px;font-weight:700}'+
'.carta{font-family:Andika,Arial;font-size:18px;display:flex;flex-direction:column;gap:12px}.check{font-size:16px;line-height:2}'+
'.cmp{display:flex;align-items:center;gap:10px;justify-content:center;font-family:Andika,Arial;font-size:20px}'+
'.opv{border-collapse:collapse;font-family:Andika,Arial;font-size:30px;margin:0 auto}.opv td{width:34px;height:40px;text-align:center}.opv .lleva{height:22px;font-size:16px}.opv .sg{width:24px;color:#64748b}.opv .res td{border-top:3px solid #1e293b;height:48px}'+
'.tabla-mult{display:grid;grid-template-columns:1fr 1fr;gap:10px 30px;font-family:Andika,Arial;font-size:24px}'+
'.prob{display:grid;grid-template-columns:1fr 1.2fr 1fr;gap:8px}.prob div{border:2px solid #cbd5e1;border-radius:10px;min-height:110px;padding:4px 8px;font-size:14px;color:#64748b}'+
'.frac{display:inline-flex;flex-direction:column;align-items:center;font-family:Andika,Arial;font-size:24px;font-weight:700;margin-top:4px}.frac span:first-child{border-bottom:3px solid #1e293b;padding:0 8px}'+
'.picto td{border-bottom:2px solid #e2e8f0;padding:4px}.picto td:first-child{width:70px}'+
'.lam{border-radius:18px}.yo{padding:10px 20px}'+
'.portada .marco,.guia .marco,.diploma .marco{border-color:#bfdbfe}.port-in{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;background:linear-gradient(#eff6ff,#fff 60%,#fefce8);border-radius:18px;padding:30px 20px}.logo{height:120px}'+
'.portada h1{font-size:60px;margin:10px 0 0;color:#1d4ed8;line-height:1.05;font-weight:700}.portada h1 span{font-size:40px;color:#f59e0b}.port-area{font-size:24px;font-weight:600;background:#fff;border:2.5px solid #bfdbfe;border-radius:30px;padding:8px 26px}.port-trim{font-size:19px;color:#475569}'+
'.port-deco{display:flex;align-items:flex-end;justify-content:center;gap:8px;flex-wrap:nowrap}.port-deco svg{max-width:11%}.port-nom{font-size:26px;width:85%;display:flex;gap:10px}.port-nom i{flex:1;border-bottom:3px dotted #64748b}.port-pie{font-size:13px;color:#64748b}'+
'.guia .marco{padding:24px 28px;font-family:Andika,Arial;font-size:14.5px;line-height:1.45}.gtit{font-family:Fredoka,Arial;color:#1d4ed8;margin:0 0 10px}.gtab td{border-bottom:1px solid #e2e8f0;padding:5px 6px;vertical-align:top;font-size:12.5px}.gtab .pp{white-space:nowrap;color:#64748b}.tag{display:inline-block;color:#fff;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:700;font-family:Fredoka,Arial}'+
'.leyenda{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:10px}.leyenda span{display:flex;align-items:center;gap:6px;font-weight:600;color:#1d4ed8}.leyenda svg{color:#2563eb;width:26px;height:26px}'+
'.dip{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-around;text-align:center;background:#fffbeb;border:4px solid #facc15;border-radius:18px;padding:30px;font-size:22px}.dip h1{font-size:54px;color:#e11d48;margin:0}.estrellas{font-size:64px;color:#facc15;letter-spacing:10px;-webkit-text-stroke:2px #b45309}.firmas{display:flex;gap:40px;width:100%}.firmas span{flex:1;display:flex;gap:8px}'+
'@media print{body{background:#fff}.barra{display:none}.pag{margin:0;box-shadow:none}}';

var AJUSTE = 'function ajustar(){document.querySelectorAll(".cuerpo").forEach(function(c){var k=c.firstChild;if(!k)return;k.style.zoom=1;k.style.width="100%";var H=c.clientHeight,W=c.clientWidth,h=k.scrollHeight;if(!h)return;var z=Math.min(1.7,H/h);for(var i=0;i<14;i++){k.style.zoom=z;var ok=k.scrollHeight*z<=H+1&&k.scrollWidth<=k.clientWidth+1;if(ok)break;z*=0.94;}if(z<1.03&&z>0.97){k.style.zoom=1;k.style.width="100%";}});}'+
  'window.addEventListener("load",function(){(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){ajustar();setTimeout(ajustar,400);});});window.addEventListener("beforeprint",ajustar);';
CQ.documento = function(op, cuerpo){ return '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>'+H.esc(op.titulo||'Cuadernillo')+'</title>'+
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Fredoka:wght@400;500;600;700&family=Playwrite+ES:wght@300&display=swap" rel="stylesheet">'+
  '<style>'+CQ.CSS+'</style><script>'+AJUSTE+'<\/script></head><body><div class="barra"><b>'+H.esc(op.titulo||'Cuadernillo')+'</b><small>'+(op.info||'')+'</small><span style="flex:1"></span><button onclick="window.print()">🖨️ Imprimir o guardar en PDF</button><button class="sec" onclick="window.close()">Cerrar</button></div>'+cuerpo+'</body></html>'; };
})();
(function(){
'use strict';
var CQ = window.CQ, H = CQ.H;
var ORD = ['1.er','2.º','3.er'];
function g(n){ try{ return eval(n); }catch(e){ return undefined; } } // variables globales de la app (let/const)
function cfgDe(id, a){ var c={}; try{ c=JSON.parse(localStorage.getItem('cq_'+id)||'{}'); }catch(e){}
  if(c.nivel==null) c.nivel=CQ.nivelDeCurso(a&&a.curso); if(!c.porInd) c.porInd=2; if(c.pend==null) c.pend=false; if(!c.ver) c.ver=1; return c; }
function cfgGuarda(id, c){ try{ localStorage.setItem('cq_'+id, JSON.stringify(c)); }catch(e){} }
function lzDef(a,c){ var m=CQ.sinTilde((a&&a.curso)||'').match(/([4-6])\s*(º|o|\.)/); if(m&&!/anos/.test(CQ.sinTilde(a.curso))) return +m[1]+5; return [1,1,1,2,5,8][c.nivel]||1; }
function nombreProg(p){ var AR=g('AREAS')||{}; return (p&&p.nombre)||(AR[p&&p.tipo]&&AR[p.tipo].nombre)||'Programa específico'; }
function aviso(t,tipo){ var f=g('toast'); if(typeof f==='function') f(t,tipo||'info'); else alert(t); }

CQ.renderTab = function(){
  if(!document.getElementById('cq-tapas-css')){ var st=document.createElement('style'); st.id='cq-tapas-css'; st.textContent='.cq-tapa{position:relative;width:118px;height:160px;padding:10px 8px 8px 14px;border:1px solid #e2e8f0;border-radius:6px 12px 12px 6px;background:linear-gradient(160deg,#fff 55%,color-mix(in srgb,var(--cqc) 14%,#fff));box-shadow:0 4px 10px rgba(15,23,42,.12),3px 3px 0 #f1f5f9,5px 5px 0 #e2e8f0;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;font-family:inherit;color:#1e293b;transition:transform .18s,box-shadow .18s;overflow:hidden}\n.cq-tapa:hover{transform:translateY(-5px) rotate(-1.5deg);box-shadow:0 12px 22px rgba(15,23,42,.2),3px 3px 0 #f1f5f9,5px 5px 0 #e2e8f0}\n.cq-tapa:active{transform:translateY(-1px)}\n.cq-lomo{position:absolute;left:0;top:0;bottom:0;width:7px;background:var(--cqc)}\n.cq-logo{height:20px;max-width:70px;object-fit:contain;margin-bottom:3px}\n.cq-tit{font-weight:800;font-size:.8rem;line-height:1.05;color:var(--cqc)}\n.cq-sub{font-size:.62rem;font-weight:700;color:#f97316;margin-bottom:4px}\n.cq-trim{font-size:.62rem;font-weight:700;background:var(--cqc);color:#fff;border-radius:999px;padding:1px 8px}\n.cq-dib{font-size:1.35rem;margin:auto 0;letter-spacing:1px;white-space:nowrap}\n.cq-pie{font-size:.6rem;color:#64748b;margin-top:auto}\n.cq-abrir{position:absolute;right:0;bottom:0;background:#f97316;color:#fff;font-size:.6rem;font-weight:800;padding:3px 7px;border-radius:8px 0 0 0;opacity:0;transition:opacity .18s}\n.cq-tapa:hover .cq-abrir{opacity:1}\n.cq-off{filter:grayscale(1);opacity:.45;cursor:not-allowed;box-shadow:0 2px 5px rgba(15,23,42,.08)}\n.cq-off:hover{transform:none}'; document.head.appendChild(st); }
  var el=document.getElementById('tabCuadernillos'); if(!el) return;
  var id=g('alumnoActual'), al=g('alumnos')||{}, a=al[id]; if(!a){ el.innerHTML=''; return; }
  var c=cfgDe(id,a), progs=a.programas||{}, ids=Object.keys(progs);
  ids.sort(function(x,y){ var px=/cognitivo|comunicativo/.test(progs[x].tipo)?0:1, py=/cognitivo|comunicativo/.test(progs[y].tipo)?0:1; return px-py; });
  var h='<div class="card"><div class="card-header"><h3 class="card-title">📒 Cuadernillos de trabajo</h3></div>'+
    '<p style="font-size:.82rem;color:var(--text-light);margin-bottom:12px">Cuadernillos imprimibles hechos con los objetivos e indicadores del programa específico de '+H.esc(a.siglas||'')+', por trimestre. Se abren en una ventana nueva para imprimirlos o guardarlos en PDF.</p>'+
    '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin-bottom:14px">'+
      '<label style="font-size:.78rem;font-weight:600">Nivel de trabajo<br><select class="form-select" style="min-width:190px" onchange="CQ.cambia(\'nivel\',+this.value)">'+CQ.NIVELES.map(function(n,i){return '<option value="'+i+'"'+(i===c.nivel?' selected':'')+'>'+n+'</option>';}).join('')+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Fichas por indicador<br><select class="form-select" onchange="CQ.cambia(\'porInd\',+this.value)"><option value="1"'+(c.porInd===1?' selected':'')+'>1 (más corto)</option><option value="2"'+(c.porInd===2?' selected':'')+'>2</option><option value="3"'+(c.porInd===3?' selected':'')+'>3 (más fichas)</option></select></label>'+
      '<label style="font-size:.8rem;display:flex;gap:6px;align-items:center;padding-bottom:8px"><input type="checkbox"'+(c.pend?' checked':'')+' onchange="CQ.cambia(\'pend\',this.checked)"> Quitar los indicadores ya conseguidos (C)</label>'+
      '<button class="btn btn-sm" style="margin-bottom:4px" onclick="CQ.cambia(\'ver\','+(c.ver+1)+')" title="Cambia los dibujos y el orden de las fichas">🔀 Otra versión</button>'+
    '</div>';
  (function(){ var T=c.triT||1, S=c.triS||10, M=c.triM||'mz', Lz=c.triL!==0;
    h+='<div style="border:2px solid #7c3aed;background:#faf5ff;border-radius:12px;padding:10px 12px;margin-bottom:14px"><div style="font-weight:700;font-size:.95rem;margin-bottom:4px">📚 Cuadernillo completo del trimestre</div>'+
      '<div style="font-size:.76rem;color:var(--text-light);margin-bottom:8px">Junta en un solo cuadernillo las fichas de sus programas, las lecturas y las matemáticas en el nivel de cada apartado de abajo, repartidas por semanas.</div><div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">'+
      '<label style="font-size:.78rem;font-weight:600">Trimestre<br><select class="form-select" onchange="CQ.cambia(\'triT\',+this.value)">'+[1,2,3].map(function(t){return '<option value="'+t+'"'+(t===T?' selected':'')+'>'+t+'.º</option>';}).join('')+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Semanas<br><select class="form-select" onchange="CQ.cambia(\'triS\',+this.value)">'+[8,10,12].map(function(t){return '<option value="'+t+'"'+(t===S?' selected':'')+'>'+t+'</option>';}).join('')+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Matemáticas<br><select class="form-select" onchange="CQ.cambia(\'triM\',this.value)"><option value="mz"'+(M==='mz'?' selected':'')+'>Paso a paso</option><option value="oa"'+(M==='oa'?' selected':'')+'>OAOA</option><option value="no"'+(M==='no'?' selected':'')+'>Sin matemáticas</option></select></label>'+
      '<label style="font-size:.8rem;display:flex;gap:6px;align-items:center;padding-bottom:8px"><input type="checkbox"'+(Lz?' checked':'')+' onchange="CQ.cambia(\'triL\',this.checked?1:0)"> Incluir lecturas</label>'+
      '<button class="btn btn-sm btn-primary" style="background:#7c3aed;border-color:#7c3aed" onclick="CQ.abrirTrimestre()">📚 Abrir cuadernillo del trimestre</button></div></div>';
    var EI=CQ.EI, k=c.eiC!=null?c.eiC:EI.cursoDe(c.nivel), vl=EI.VL[k], vm=EI.VM[k], opt=function(a,b,nm){ var o='<option value="0">—</option>'; for(var x=a;x<=b;x++) o+='<option value="'+x+'">'+x+' · '+H.esc(nm(x))+'</option>'; return o; };
    h+='<div style="border:2px solid #0891b2;background:#ecfeff;border-radius:12px;padding:10px 12px;margin-bottom:14px"><div style="font-weight:700;font-size:.95rem;margin-bottom:4px">📋 Evaluación inicial</div>'+
      '<div style="font-size:.76rem;color:var(--text-light);margin-bottom:8px">Prueba corta de lectura y matemáticas por escalones. Con el último escalón superado, la app pone sola el nivel de los cuadernillos.'+(c.ei?' <b>Última aplicada: '+H.esc(c.ei.fecha)+' (lectura '+(c.ei.lz||'—')+', matemáticas '+(c.ei.mz||'—')+').</b>':'')+'</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end"><label style="font-size:.78rem;font-weight:600">Prueba de<br><select class="form-select" onchange="CQ.cambia(\'eiC\',+this.value)">'+EI.CURSOS.map(function(n,i){return '<option value="'+i+'"'+(i===k?' selected':'')+'>'+n+'</option>';}).join('')+'</select></label>'+
      '<button class="btn btn-sm btn-primary" style="background:#0891b2;border-color:#0891b2" onclick="CQ.abrirEI()">📋 Abrir prueba</button></div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-top:10px;padding-top:10px;border-top:1px dashed #67e8f9"><label style="font-size:.78rem;font-weight:600">Lectura: último escalón superado<br><select id="eiLz" class="form-select" style="min-width:220px">'+opt(vl[0],vl[1],function(x){return CQ.LZ.NIVELES[x-1].nom;})+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Matemáticas: último escalón superado<br><select id="eiMz" class="form-select" style="min-width:220px">'+opt(vm[0],vm[1],function(x){return CQ.MZ.NIVELES[x-1].nom;})+'</select></label>'+
      '<button class="btn btn-sm" onclick="CQ.aplicarEI()">✅ Aplicar niveles</button></div></div>'; })();
  if(!ids.length){ h+='<div class="empty-state" style="padding:20px">Este alumno/a todavía no tiene programas. Añade uno en la pestaña «Programas».</div>'; }
  ids.forEach(function(pid){ var p=progs[pid], AR=g('AREAS')||{}, inf=AR[p.tipo]||{}, col=inf.color||'#3b82f6';
    h+='<div style="border:1px solid var(--border);border-left:5px solid '+col+';border-radius:10px;padding:10px 12px;margin-bottom:10px">'+
      '<div style="font-weight:700;font-size:.9rem;margin-bottom:8px">'+(inf.icon||'📄')+' '+H.esc(nombreProg(p))+'</div><div style="display:flex;flex-wrap:wrap;gap:16px;padding:4px 0 6px">';
    var DIB=['🌳🐦🏠','☀️🌷🐞','⛵🐟🌊'];
    [1,2,3].forEach(function(T){ var n=(p.objetivos||[]).filter(function(o){return +(o.trimestre||1)===T;}).length;
      h+='<button class="cq-tapa'+(n?'':' cq-off')+'" style="--cqc:'+col+'" '+(n?'':'disabled ')+'onclick="CQ.abrir(\''+pid+'\','+T+')" title="'+(n?'Abrir el cuadernillo del '+ORD[T-1]+' trimestre':'Sin objetivos en este trimestre')+'">'+
        '<span class="cq-lomo"></span>'+(window.__G_LOGO__?'<img class="cq-logo" src="'+window.__G_LOGO__+'" alt="">':'')+
        '<span class="cq-tit">Mi cuadernillo</span><span class="cq-sub">de trabajo</span>'+
        '<span class="cq-trim">'+T+'.º trim.</span><span class="cq-dib">'+DIB[T-1]+'</span>'+
        '<span class="cq-pie">'+(n?n+' objetivo'+(n>1?'s':''):'Sin objetivos')+'</span>'+(n?'<span class="cq-abrir">Abrir ➜</span>':'')+'</button>'; });
    h+='</div></div>'; });
  if(CQ.LZ){ var LZ=CQ.LZ, lzn=c.lz||lzDef(a,c), nv=LZ.NIVELES[lzn-1];
    h+='<div style="border:1px solid var(--border);border-left:5px solid #e11d48;border-radius:10px;padding:10px 12px;margin:14px 0 10px"><div style="font-weight:700;font-size:.9rem;margin-bottom:4px">📖 Lecturas comprensivas por niveles</div>'+
      '<div style="font-size:.76rem;color:var(--text-light);margin-bottom:8px">Cuadernillo de lectura propio, por sílabas y textos (letra ligada), en el orden de letras del cole. No depende del programa.</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">'+
      '<label style="font-size:.78rem;font-weight:600">Nivel<br><select class="form-select" style="min-width:260px" onchange="CQ.cambia(\'lz\',+this.value);CQ.cambia(\'lzg\',-1)">'+LZ.NIVELES.map(function(n){return '<option value="'+n.n+'"'+(n.n===lzn?' selected':'')+'>'+n.n+' · '+n.nom+' ('+n.curso+')</option>';}).join('')+'</select></label>'+
      (nv.grupos?'<label style="font-size:.78rem;font-weight:600">Sílabas<br><select class="form-select" onchange="CQ.cambia(\'lzg\',+this.value)"><option value="-1">Todas</option>'+nv.grupos.map(function(g,i){return '<option value="'+i+'"'+(c.lzg===i?' selected':'')+'>'+H.esc(g[1])+'</option>';}).join('')+'</select></label>':'')+
      '<button class="btn btn-sm btn-primary" onclick="CQ.abrirLecturas()">📖 Abrir lecturas '+lzn+'</button></div></div>'; }
  if(CQ.MZ){ var MZ=CQ.MZ, mzn=c.mz||([1,1,1,2,4,5,6,7,7][c.nivel]||1);
    h+='<div style="border:1px solid var(--border);border-left:5px solid #2563eb;border-radius:10px;padding:10px 12px;margin:14px 0 10px"><div style="font-weight:700;font-size:.9rem;margin-bottom:4px">🔢 Matemáticas paso a paso</div>'+
      '<div style="font-size:.76rem;color:var(--text-light);margin-bottom:8px">Cuadernillo de matemáticas por niveles (numeración, cálculo mental, operaciones y problemas), en la línea de Matemáticas fáciles y comprensivas de GEU. No depende del programa.</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">'+
      '<label style="font-size:.78rem;font-weight:600">Nivel<br><select class="form-select" style="min-width:260px" onchange="CQ.cambia(\'mz\',+this.value)">'+MZ.NIVELES.map(function(n){return '<option value="'+n.n+'"'+(n.n===mzn?' selected':'')+'>'+n.n+' · '+n.nom+' ('+n.curso+')</option>';}).join('')+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Fichas<br><select class="form-select" onchange="CQ.cambia(\'mzt\',+this.value)">'+[30,40,50].map(function(v){return '<option value="'+v+'"'+(v===(c.mzt||30)?' selected':'')+'>'+v+'</option>';}).join('')+'</select></label>'+
      '<button class="btn btn-sm btn-primary" onclick="CQ.abrirMates()">🔢 Abrir matemáticas '+mzn+'</button></div></div>'; }
  if(CQ.OA){ var OA=CQ.OA, oan=c.oa||([10,11,12,1,2,3,4,5,6][c.nivel]||1), oaN=OA.NIVELES.filter(function(x){return x.n===oan;})[0]||OA.NIVELES[0];
    h+='<div style="border:1px solid var(--border);border-left:5px solid #16a34a;border-radius:10px;padding:10px 12px;margin:14px 0 10px"><div style="font-weight:700;font-size:.9rem;margin-bottom:4px">🧮 Matemáticas OAOA</div>'+
      '<div style="font-size:.76rem;color:var(--text-light);margin-bottom:8px">Fichas al estilo OAOA: vestidos del número, sumas en árbol, parte-parte-todo, panel del 100, acertijos, cálculo mental en 1 minuto, retos en pareja y en equipo… Por curso, de Infantil 3 años a 6.º.</div>'+
      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">'+
      '<label style="font-size:.78rem;font-weight:600">Curso<br><select class="form-select" style="min-width:180px" onchange="CQ.cambia(\'oa\',+this.value)">'+OA.NIVELES.map(function(n){return '<option value="'+n.n+'"'+(n.n===oan?' selected':'')+'>'+n.nom+'</option>';}).join('')+'</select></label>'+
      '<label style="font-size:.78rem;font-weight:600">Fichas<br><select class="form-select" onchange="CQ.cambia(\'oat\',+this.value)">'+[30,40,50].map(function(v){return '<option value="'+v+'"'+(v===(c.oat||30)?' selected':'')+'>'+v+'</option>';}).join('')+'</select></label>'+
      '<button class="btn btn-sm btn-primary" onclick="CQ.abrirOAOA()">🧮 Abrir OAOA '+oaN.nom+'</button></div></div>'; }
  h+='<p style="font-size:.72rem;color:var(--text-light);margin-top:8px">Consejo: al imprimir, elige tamaño A4 y escala 100 % («tamaño real») para que las fichas de medir con regla salgan exactas.</p></div>';
  el.innerHTML=h;
};
CQ.abrirLecturas = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]||{}; var c=cfgDe(id,a), lzn=c.lz||lzDef(a,c), meta=g('cursosMeta')||{}, CUR=g('CURSO')||'', curso=(meta[CUR]&&meta[CUR].nombre)||String(CUR).replace('-','/');
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var op={nivel:lzn, grupos:(c.lzg!=null&&c.lzg>=0)?[c.lzg]:null, semilla:'v'+c.ver, logo:window.__G_LOGO__||'', curso:curso};
  var r=CQ.LZ.html(op); op.titulo='Lecturas comprensivas '+lzn+' · '+r.nivel.nom+(a.siglas?' · '+a.siglas:''); op.info=r.total+' fichas';
  w.document.open(); w.document.write(CQ.documento(op, r.html)); w.document.close(); };
CQ.abrirOAOA = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]||{}; var c=cfgDe(id,a), n=c.oa||([10,11,12,1,2,3,4,5,6][c.nivel]||1), meta=g('cursosMeta')||{}, CUR=g('CURSO')||'', curso=(meta[CUR]&&meta[CUR].nombre)||String(CUR).replace('-','/');
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var op={nivel:n, total:c.oat||30, semilla:'v'+c.ver, logo:window.__G_LOGO__||'', curso:curso};
  var r=CQ.OA.html(op); op.titulo='Matemáticas OAOA · '+r.nivel.nom+(a.siglas?' · '+a.siglas:''); op.info=r.total+' fichas';
  w.document.open(); w.document.write(CQ.documento(op, r.html)); w.document.close(); };
CQ.abrirMates = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]||{}; var c=cfgDe(id,a), mzn=c.mz||([1,1,1,2,4,5,6,7,7][c.nivel]||1), meta=g('cursosMeta')||{}, CUR=g('CURSO')||'', curso=(meta[CUR]&&meta[CUR].nombre)||String(CUR).replace('-','/');
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var op={nivel:mzn, total:c.mzt||30, semilla:'v'+c.ver, logo:window.__G_LOGO__||'', curso:curso};
  var r=CQ.MZ.html(op); op.titulo='Matemáticas paso a paso '+mzn+' · '+r.nivel.nom+(a.siglas?' · '+a.siglas:''); op.info=r.total+' fichas';
  w.document.open(); w.document.write(CQ.documento(op, r.html)); w.document.close(); };
/* ===== Cuadernillo completo del trimestre (programa + lecturas + matemáticas, por semanas) ===== */
CQ.abrirTrimestre = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]; if(!a) return;
  var c=cfgDe(id,a), T=c.triT||1, sem=c.triS||10, tipoM=c.triM||'mz', conLz=c.triL!==0, meta=g('cursosMeta')||{}, CUR=g('CURSO')||'', curso=(meta[CUR]&&meta[CUR].nombre)||String(CUR).replace('-','/');
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var progs=a.programas||{}, prog=[];
  Object.keys(progs).forEach(function(pid){ var p=progs[pid]; if(!(p.objetivos||[]).some(function(o){return +(o.trimestre||1)===T;})) return;
    var b=CQ.construir({alumno:a, programa:p, pid:pid, trimestre:T, nivel:c.nivel, porIndicador:c.porInd, soloPendientes:c.pend, semilla:'v'+c.ver});
    b.paginas.forEach(function(pg){ pg.origen=nombreProg(p); prog.push(pg); }); });
  var lz=[]; if(conLz&&CQ.LZ&&CQ.LZ.paginas){ var lzn=c.lz||lzDef(a,c); lz=CQ.LZ.paginas({nivel:lzn, grupos:(c.lzg!=null&&c.lzg>=0)?[c.lzg]:null, semilla:'v'+c.ver+'T'+T}).map(function(p){ p.origen='Lecturas '+lzn; return p; }); }
  var mt=[]; if(tipoM==='mz'&&CQ.MZ){ var mzn=c.mz||([1,1,1,2,4,5,6,7,7][c.nivel]||1), nv=CQ.MZ.NIVELES[mzn-1]; mt=CQ.MZ.fichas(nv,CQ.rng('v'+c.ver+'|mzT'+T+'|'+mzn),sem*2).map(function(p){p.origen='Matemáticas '+mzn; return p;}); }
  else if(tipoM==='oa'&&CQ.OA){ var oan=c.oa||([10,11,12,1,2,3,4,5,6][c.nivel]||1), on=CQ.OA.NIVELES.filter(function(x){return x.n===oan;})[0]||CQ.OA.NIVELES[0]; mt=CQ.MZ.fichas(on,CQ.rng('v'+c.ver+'|oaT'+T+'|'+oan),sem*2).map(function(p){p.origen='OAOA '+on.nom; return p;}); }
  lz=lz.slice(0,sem*2);
  var reparte=function(arr,s){ var out=[]; for(var i=0;i<sem;i++) out.push(arr.slice(Math.round(i*arr.length/sem),Math.round((i+1)*arr.length/sem))); return out; };
  var P=reparte(prog), Lz=reparte(lz), M=reparte(mt), html='', num=1, filas='', logo=window.__G_LOGO__||'', ORDn=['1.er','2.º','3.er'];
  var semanas=[]; for(var s=0;s<sem;s++){ var lista=[].concat(P[s]||[],Lz[s]||[],M[s]||[]); semanas.push(lista); }
  var pg=3; semanas.forEach(function(l,s){ var o={}; l.forEach(function(x){ o[x.origen]=(o[x.origen]||0)+1; }); filas+='<tr><td><b>Semana '+(s+1)+'</b></td><td>'+Object.keys(o).map(function(k){return H.esc(k)+' ('+o[k]+')';}).join(' · ')+'</td><td class="pp">'+(l.length?'pág. '+pg+'–'+(pg+l.length-1):'')+'</td></tr>'; pg+=l.length; });
  html+='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+'<h1>Mi cuadernillo<br><span>del trimestre</span></h1><div class="port-area">'+H.esc(a.siglas||'')+'</div><div class="port-trim">'+ORDn[T-1]+' trimestre · '+sem+' semanas</div>'+
    '<div class="port-deco">'+['libro','lapiz','estrella','manzana','reloj','sol'].map(function(d){return CQ.dib(d,{size:64});}).join('')+'</div><div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones'+(curso?' · Curso '+H.esc(curso):'')+'</div></div></div></section>';
  html+='<section class="pag guia"><div class="marco"><h2 class="gtit">Plan de trabajo del trimestre</h2><p>Este cuadernillo reúne en un solo documento las fichas del <b>programa específico</b>'+(lz.length?', las <b>lecturas comprensivas</b>':'')+(mt.length?' y las <b>matemáticas</b>':'')+', repartidas en '+sem+' semanas. Cada ficha lleva arriba la semana a la que pertenece.</p><table class="gtab">'+filas+'</table><h3>Cómo usarlo</h3><ul><li>Una o dos fichas por sesión de PT; lo que no dé tiempo pasa a la semana siguiente.</li><li>Alternad fichas de lengua y de matemáticas para no cansar.</li><li>Marcad las estrellas del pie al terminar cada ficha: sirven para valorar los indicadores.</li></ul></div></section>';
  semanas.forEach(function(l,s){ l.forEach(function(p){ p.num=num++; p.sec='Semana '+(s+1)+' · '+(p.origen||p.sec||''); html+=CQ._pagina(p); }); });
  html+='<section class="pag diploma"><div class="marco"><div class="dip">'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<h1>¡Trimestre superado!</h1><div class="estrellas">★ ★ ★ ★ ★</div><p>Este diploma es para</p><i class="lin" style="width:70%;display:block;margin:30px auto"></i><p>por terminar el cuadernillo del '+ORDn[T-1]+' trimestre<br>con mucho esfuerzo.</p><div class="firmas"><span>Fecha: <i class="lin"></i></span><span>Firma: <i class="lin"></i></span></div></div></div></section>';
  var op={titulo:'Cuadernillo del '+ORDn[T-1]+' trimestre · '+(a.siglas||''), info:(num-1)+' fichas en '+sem+' semanas', logo:logo};
  w.document.open(); w.document.write(CQ.documento(op, html)); w.document.close(); };

/* ===== Evaluación inicial: lectura y matemáticas por escalones ===== */
var EI = CQ.EI = {};
CQ.CSS += '.ei-lee{display:flex;flex-wrap:wrap;gap:12px 26px;justify-content:center;font-family:Andika,Arial;font-size:30px;margin:8px 0}.ei-lee span{padding:2px 6px}.ei-marca{display:block;text-align:right;font-size:14px;color:#475569;margin-top:4px}';
EI.CURSOS=['Infantil 5 años','1.º de Primaria','2.º de Primaria','3.º de Primaria','4.º de Primaria','5.º de Primaria','6.º de Primaria'];
EI.VL=[[1,3],[1,5],[2,7],[4,8],[6,9],[7,10],[8,11]];   /* escalones de lectura (niveles de Lecturas comprensivas) */
EI.VM=[[1,2],[1,3],[2,4],[3,5],[4,6],[5,7],[5,7]];     /* escalones de matemáticas (niveles de Matemáticas paso a paso) */
EI.MZaOA=[0,12,1,1,2,3,4,5];
EI.cursoDe=function(nivel){ return Math.max(0,Math.min(6,(nivel||2)-2)); };
var bxe=function(w,h){ return '<span class="cuadro" style="width:'+(w||48)+'px;height:'+(h||38)+'px;vertical-align:middle"></span>'; };
var marca='<span class="ei-marca">☐ Bien &nbsp; ☐ Con ayuda &nbsp; ☐ No</span>';
function eiLectura(n, r){ var LZ=CQ.LZ, nv=LZ.NIVELES[n-1], sec='Lectura · escalón '+n;
  if(nv.grupos){ var codes=nv.grupos.map(function(g){return g[2];}), sil=[].concat.apply([],nv.grupos.map(function(g){return g[1].split(' ');}));
    var pals=LZ.PAL.filter(function(w){ return codes.some(function(cd){ return cd&&LZ.tieneObj(w,cd); }) && w.length<=7; }); if(n===1) pals=LZ.PAL.filter(function(w){return /^[mplstdaeiou]+$/.test(CQ.sinTilde(w))&&w.length<=5;});
    var fr=LZ.FR.filter(function(f){ return f.split(/\s+/).some(function(w){ return codes.some(function(cd){ return cd&&LZ.tieneObj(w.replace(/[.,¿?¡!]/g,''),cd); }); }); });
    var body='<div class="sub">1. Lee las sílabas</div><div class="ei-lee">'+r.take(sil,Math.min(10,sil.length)).map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>'+marca+
      '<div class="sub" style="margin-top:14px">2. Lee las palabras</div><div class="ei-lee">'+r.take(pals,8).map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>'+marca+
      (n>=2&&fr.length?'<div class="sub" style="margin-top:14px">3. Lee la frase</div><div class="texto" style="font-size:24px">'+r.pick(fr)+'</div>'+marca:'');
    return {sec:sec, acc:'lee', tit:'Lectura: '+H.esc(nv.nom), body:body, nota:'El alumno/a lee en voz alta y el adulto marca. Superado si lee «bien» casi todo (como mucho 2 errores por apartado) sin silabear en exceso. Anotad los errores típicos (inversiones, omisiones, letras que confunde).'}; }
  var tx=r.pick(LZ.TX.filter(function(t){return t.n===n;})||[])||r.pick(LZ.TX); var qs=(tx.q||[]).slice(0,3).map(function(q,i){ return '<div class="preg">'+(i+1)+'. '+H.esc(q[0])+H.pauta(1)+'</div>'; }).join('');
  return {sec:sec, acc:'lee', tit:'Lectura y comprensión: '+H.esc(tx.t||''), body:'<div class="texto">'+H.esc(tx.x||'')+'</div>'+qs+'<div style="margin-top:10px">Lectura en voz alta: '+marca+'</div><div>Comprensión: '+marca+'</div>',
    nota:'Lee el texto en voz alta (anotad si va despacio, silabea o se salta palabras) y después contesta por escrito o de palabra. Superado si lee con fluidez aceptable y acierta 2 de las 3 preguntas.'}; }
function eiMates(n, r){ var it=[], sec='Matemáticas · escalón '+n, op=function(t){ return '<div class="cmp" style="white-space:nowrap;font-size:22px">'+t+' = '+bxe(70,38)+'</div>'; };
  var prob=function(t){ return H.caja('<div class="texto" style="margin:0 0 6px">'+t+'</div><div class="mz-cuad" style="height:80px;border:2px solid #cbd5e1;border-radius:10px"></div><div class="mz-sol">Solución: <i style="width:180px"></i></div>','margin-top:12px'); };
  var cosas=['manzana','pelota','estrella','fresa'];
  if(n===1){ for(var i=0;i<3;i++){ var k=2+r.int(8), c=r.pick(cosas); it.push(H.cel('<div class="mz-ds">'+Array.from({length:k},function(){return CQ.dib(c,{size:30});}).join('')+'</div>'+bxe(56,40),'border:2px solid #e2e8f0;border-radius:12px;padding:6px')); }
    return {sec:sec,acc:'cuenta',tit:'Números hasta el 10',body:'<div class="sub">1. Cuenta y escribe cuántos hay</div>'+H.grid(it,3,12)+'<div class="sub" style="margin-top:14px">2. Escribe el número de antes y el de después</div>'+H.grid([3,6,8].map(function(x){return '<div class="cmp">'+bxe(46,38)+' '+x+' '+bxe(46,38)+'</div>';}),3,10)+'<div class="sub" style="margin-top:14px">3. Suma</div>'+H.grid([[2,3],[4,1],[5,4]].map(function(p){return op(p[0]+' + '+p[1]);}),3,10),nota:'Superado si acierta al menos 7 de los 9 apartados. Puede usar los dedos o material.'}; }
  if(n===2){ return {sec:sec,acc:'cuenta',tit:'Números hasta el 20',body:'<div class="sub">1. Anterior y posterior</div>'+H.grid([12,15,19].map(function(x){return '<div class="cmp">'+bxe(46,38)+' '+x+' '+bxe(46,38)+'</div>';}),3,10)+'<div class="sub" style="margin-top:14px">2. Calcula</div>'+H.grid([op((5+r.int(5))+' + '+(2+r.int(5))),op((10+r.int(5))+' + '+(1+r.int(4))),op((9+r.int(9))+' − '+(1+r.int(5))),op((10+r.int(8))+' − '+(1+r.int(4)))],2,10)+prob(r.pick(['Leo tiene 8 cromos y le dan 5. ¿Cuántos tiene ahora?','Sara tenía 15 globos y se le escapan 4. ¿Cuántos le quedan?'])),nota:'Superado si acierta 8 de los 11 apartados.'}; }
  if(n===3){ return {sec:sec,acc:'cuenta',tit:'Hasta el 99 sin llevar',body:'<div class="sub">1. Decenas y unidades</div>'+H.grid([47,62,35].map(function(x){return '<div class="cmp">'+x+' = '+bxe(40,34)+' D + '+bxe(40,34)+' U</div>';}),1,8)+'<div class="sub" style="margin-top:14px">2. Calcula</div>'+H.grid([op('34 + 25'),op('52 + 16'),op('68 − 25'),op('79 − 43')],2,10)+prob('En clase hay 24 niños y 13 niñas. ¿Cuántos hay en total?'),nota:'Superado si acierta 7 de los 8 apartados (descomposición, operaciones y problema).'}; }
  if(n===4){ return {sec:sec,acc:'cuenta',tit:'Sumas y restas llevando',body:'<div class="sub">1. Calcula (puede hacerlo en vertical)</div>'+H.grid([op('38 + 47'),op('56 + 29'),op('72 − 38'),op('91 − 46')],2,10)+'<div class="sub" style="margin-top:14px">2. ¿Cuánto falta para 100?</div>'+H.grid([op('100 − 70'),op('100 − 85')],2,10)+prob('Hugo tiene 83 céntimos y gasta 25. ¿Cuánto le queda?'),nota:'Superado si acierta 5 de los 7 apartados.'}; }
  if(n===5){ return {sec:sec,acc:'cuenta',tit:'Hasta el 999 y tablas',body:'<div class="sub">1. Centenas, decenas y unidades</div>'+H.grid([358,704].map(function(x){return '<div class="cmp">'+x+' = '+bxe(36,32)+' C + '+bxe(36,32)+' D + '+bxe(36,32)+' U</div>';}),1,10)+'<div class="sub" style="margin-top:14px">2. Calcula</div>'+H.grid([op('245 + 378'),op('602 − 257'),op('4 × 6'),op('7 × 5'),op('3 × 8'),op('9 × 2')],2,10)+prob('En cada caja hay 6 lápices. ¿Cuántos lápices hay en 4 cajas?'),nota:'Superado si acierta 7 de los 9 apartados.'}; }
  if(n===6){ return {sec:sec,acc:'cuenta',tit:'Multiplicar y dividir',body:'<div class="sub">1. Calcula</div>'+H.grid([op('326 × 4'),op('158 × 7'),op('96 : 3'),op('245 : 5')],2,10)+'<div class="sub" style="margin-top:14px">2. Fracciones</div>'+H.grid([op('La mitad de 40'),op('1/4 de 20')],2,10)+prob('Reparte 84 caramelos entre 4 amigos a partes iguales. ¿Cuántos le tocan a cada uno?'),nota:'Superado si acierta 5 de los 7 apartados.'}; }
  return {sec:sec,acc:'cuenta',tit:'Números grandes y problemas',body:'<div class="sub">1. Escribe con cifras</div><div class="preg">Cuarenta y cinco mil doscientos ocho'+H.pauta(1)+'</div><div class="sub" style="margin-top:12px">2. Calcula</div>'+H.grid([op('3.456 + 2.879'),op('7.003 − 2.458'),op('245 × 32'),op('1.536 : 12'),op('2,5 + 1,75'),op('el 50 % de 80')],2,10)+prob('Compra 3 cuadernos a 2 € y una mochila de 15 €. Paga con 50 €. ¿Cuánto le devuelven?'),nota:'Superado si acierta 6 de los 8 apartados.'}; }
EI.html = function(op){ var k=op.curso, r=CQ.rng('ei|'+k+'|'+(op.semilla||'')), vl=EI.VL[k], vm=EI.VM[k], pags=[], logo=op.logo||'';
  for(var n=vl[0];n<=vl[1];n++) pags.push(eiLectura(n,r)); for(var m=vm[0];m<=vm[1];m++) pags.push(eiMates(m,r));
  var html='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+'<h1>Evaluación<br><span>inicial</span></h1><div class="port-area">'+H.esc(op.siglas||'')+'</div><div class="port-trim">'+EI.CURSOS[k]+' · Lectura y matemáticas</div><div class="port-deco">'+['libro','lapiz','estrella','reloj'].map(function(d){return CQ.dib(d,{size:64});}).join('')+'</div><div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones · Fecha: ____________</div></div></div></section>';
  html+='<section class="pag guia"><div class="marco"><h2 class="gtit">Cómo pasar la prueba</h2><ul><li>Se pasa en 2 o 3 sesiones cortas: primero la lectura y otro día las matemáticas.</li><li>Los escalones van de más fácil a más difícil. <b>Se para</b> cuando el alumno/a no supera dos escalones seguidos o se nota cansado/a.</li><li>Cada ficha indica abajo cuándo se considera <b>superada</b>.</li><li>Al terminar, rellenad la hoja de resultados (última página) y anotad en el Gestor el último escalón superado de cada parte: la app pondrá solos los niveles de los cuadernillos.</li></ul></div></section>';
  pags.forEach(function(p,i){ p.num=i+1; p.color=p.sec.indexOf('Lectura')===0?'#e11d48':'#2563eb'; html+=CQ._pagina(p); });
  var fila=function(t,a,b){ var s=''; for(var x=a;x<=b;x++) s+='<tr><td>'+t+' '+x+'</td><td>'+H.esc(t==='Lectura'?CQ.LZ.NIVELES[x-1].nom:CQ.MZ.NIVELES[x-1].nom)+'</td><td>☐</td><td></td></tr>'; return s; };
  html+=CQ._pagina({sec:'Resultados',color:'#64748b',acc:'escribe',tit:'Hoja de resultados',num:pags.length+1,body:'<table class="geo"><tr><th>Escalón</th><th>Contenido</th><th>Superado</th><th>Observaciones</th></tr>'+fila('Lectura',vl[0],vl[1])+fila('Matemáticas',vm[0],vm[1])+'</table><div class="sub" style="margin-top:16px">Último escalón superado</div><div>Lectura: '+bxe(60,36)+' &nbsp;&nbsp; Matemáticas: '+bxe(60,36)+'</div><div class="sub" style="margin-top:16px">Observaciones generales (atención, estrategias, actitud)</div>'+H.pauta(4),nota:'Ese «último escalón superado» es el nivel en el que conviene empezar a trabajar: se anota en el Gestor, en la pestaña Cuadernillos, apartado Evaluación inicial.'});
  return {html:html,total:pags.length}; };
CQ.abrirEI = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]||{}; var c=cfgDe(id,a), k=c.eiC!=null?c.eiC:EI.cursoDe(c.nivel);
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var op={curso:k, siglas:a.siglas||'', semilla:'v'+c.ver, logo:window.__G_LOGO__||''}; var r=EI.html(op); op.titulo='Evaluación inicial · '+EI.CURSOS[k]+(a.siglas?' · '+a.siglas:''); op.info=r.total+' fichas';
  w.document.open(); w.document.write(CQ.documento(op, r.html)); w.document.close(); };
CQ.aplicarEI = function(){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]; if(!a) return; var c=cfgDe(id,a), el=document.getElementById('eiLz'), em=document.getElementById('eiMz'), lz=+(el&&el.value)||0, mz=+(em&&em.value)||0;
  if(!lz&&!mz){ aviso('Elige al menos un escalón superado.','error'); return; }
  if(lz){ c.lz=lz; c.lzg=-1; } if(mz){ c.mz=mz; c.oa=EI.MZaOA[mz]||c.oa; }
  c.ei={lz:lz,mz:mz,fecha:new Date().toLocaleDateString('es-ES')}; cfgGuarda(id,c); CQ.renderTab(); aviso('Niveles aplicados: los cuadernillos de lecturas y matemáticas ya empiezan en el nivel de la evaluación inicial.','success'); };
CQ.cambia = function(k, v){ var id=g('alumnoActual'), a=(g('alumnos')||{})[id]; var c=cfgDe(id,a); c[k]=v; cfgGuarda(id,c); CQ.renderTab(); };
CQ.abrir = function(pid, T){
  var id=g('alumnoActual'), a=(g('alumnos')||{})[id]; if(!a) return; var p=(a.programas||{})[pid]; if(!p) return;
  var c=cfgDe(id,a), meta=g('cursosMeta')||{}, CUR=g('CURSO')||'', curso=(meta[CUR]&&meta[CUR].nombre)||String(CUR).replace('-','/');
  var w=window.open('','_blank'); if(!w){ aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes para esta app.','error'); return; }
  var op={alumno:a, programa:p, pid:pid, trimestre:T, nivel:c.nivel, porIndicador:c.porInd, soloPendientes:c.pend, semilla:'v'+c.ver,
    logo:window.__G_LOGO__||'', curso:curso, nombreArea:nombreProg(p), titulo:'Cuadernillo · '+(a.siglas||'')+' · '+nombreProg(p)+' · '+ORD[T-1]+' trimestre'};
  var r=CQ.html(op);
  op.info=r.total+' fichas · '+CQ.NIVELES[c.nivel];
  w.document.open(); w.document.write(CQ.documento(op, r.html)); w.document.close();
};
})();
/* ==========================================================================
   Lecturas comprensivas por niveles (material propio del CEIP Capitulaciones,
   con una estructura parecida a los cuadernillos de lectura por niveles)
   ========================================================================== */
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H;
var LZ = CQ.LZ = {};

/* ---------- Palabras (sin dibujo) para leer ---------- */
var PAL = ('mamá papá mimo ama mío mía amo eme uno una ola oso ala ojo ave uva '+
 'mesa misa mono mano mapa mima moto muela miel mula mimos malo mal mar más mes '+
 'pato pala pelo pipa pila puma papel paloma pepino pomada patio pasa pesa piso puso '+
 'lata lima loma lupa lobo lomo lado lana lila lote luna limón loro lápiz lima '+
 'sopa seta sapo silla sala saco suma sol sal salto sello sumo sapo '+
 'tomate tapa taza tela tío tía toma tela topo tuna tela tiza tiene todo tapón pato '+
 'dedo dado duna dama diente día dos dime dulce nido nudo nada nadie dime '+
 'nene nena nata nido nudo nota noche nube nuevo mono pino tina luna '+
 'foca fila fama feo fuma fino fuego feliz fresa falda faro sofá café '+
 'pera loro mira para cara toro duro moreno pájaro pirata cereza marino perejil '+
 'casa cama coche cosa cuna cubo cola copa caja cuna saco poco boca vaca taco '+
 'queso quino paquete quema quita tequila máquina raqueta mosquito '+
 'boca bota bote bebé bolo beso bata bonito cabeza lobo sabe nube bebida '+
 'vaso vaca vela vino vida uva nave nevera vaso pavo lava ave volar '+
 'niño niña caña moño baño paño año uña araña muñeca piña leña '+
 'ratón rana ropa rosa rueda rata rey radio perro carro torre burro gorro tierra '+
 'llave lluvia llama pollo silla calle bello toalla gallina olla sello '+
 'chino coche leche noche chupa chocolate mochila techo hucha chaqueta '+
 'gato goma gusano lago agua amigo gota juego guitarra guiso guerra hoguera '+
 'jirafa ojo caja jamón jarra joya hoja abeja oreja gente gigante general girasol '+
 'zapato zumo taza pozo cereza cielo cine cena cerdo azul pez lápiz luz '+
 'yoyó yate payaso playa rayo mayo hoyo yema '+
 'hoja hola humo hada hielo hueso huevo hilo búho ahora '+
 'alto árbol palma sal sol caracol papel miel col '+
 'ancho canto pan tren pantalón jamón ratón limón tambor campo dientes '+
 'isla pasta fiesta cesta mosca lista gusto costa mesas dos más '+
 'arco barco carta puerta tarde verde mar flor jugar comer saltar pintar '+
 'plato pluma planta playa blusa bloque clavo clase flan flor flecha globo regla '+
 'prado premio primo brazo brocha broma crema cromo fresa frío fruta grifo gracias grande trapo tren trigo trompeta dragón ladrillo').split(' ');
PAL = PAL.filter(function(w,i){ return w && PAL.indexOf(w)===i; });

/* ---------- Frases cortas ---------- */
var FR = ['Mi mamá me mima.','Memo ama a su mamá.','El mono toma la mano de papá.','La mesa es de Pepe.','Mi papá tiene una moto.','Lola pela la patata.','El pato nada en el lago.','La niña toma la sopa.','Toni pasea a su perro.','El sapo salta.','Mi tía tiene un sombrero.','La luna sale de noche.','El oso come miel.','Susi pinta una casa.','El dedo de Dani.','Nino toma la tila.','Mi abuela teje una bufanda.',
 'La foca juega con la pelota.','Fani toma café.','El loro habla mucho.','La pera es amarilla.','Paco come queso.','La vaca da leche.','El bebé bebe agua.','La niña tiene una muñeca.','La araña sube por la pared.','Mi casa tiene un patio.','Ramón tiene un ratón.','El perro corre por la calle.','La rana salta al río.','Mi gorro es rojo.','La llave abre la puerta.','La gallina pone un huevo.','Me gusta el chocolate.','El gato duerme en la silla.','La jirafa es muy alta.','Mi abuelo come jamón.','El zapato es azul.','La cereza es roja.','El payaso hace reír.','El búho sale de noche.','La hoja cae del árbol.','Hoy hace mucho sol.',
 'El tren llega a la estación.','La planta necesita agua.','Mi primo juega con un globo.','La fresa es dulce.','El dragón vive en una cueva.','Hay un plato de flan en la mesa.','La clase está muy limpia.','El grifo gotea.','Bruno lleva una blusa azul.','Mi hermana toca la trompeta.','La flor tiene muchos colores.'];
/* ---------- Textos de comprensión (propios) ---------- */
var TX = [
 {n:6,t:'El patio',x:'Hoy salimos al patio. Ana salta a la comba. Pepe juega con la pelota. Yo me siento en el banco y como una manzana.',q:[['¿Quién salta a la comba?',['Ana','Pepe','yo']],['¿Con qué juega Pepe?',['con la pelota','con la comba','con un globo']],['¿Qué como yo?',['una manzana','un pan','un queso']]],vf:['Pepe salta a la comba.','Yo como una manzana.']},
 {n:6,t:'Mi gato Lolo',x:'Tengo un gato que se llama Lolo. Es negro y tiene los ojos verdes. Le gusta dormir en el sofá. Por la noche juega con una pelota de lana.',q:[['¿Cómo se llama el gato?',['Lolo','Tito','Nono']],['¿De qué color es?',['negro','blanco','gris']],['¿Dónde le gusta dormir?',['en el sofá','en la cama','en la mesa']]],vf:['El gato tiene los ojos azules.','Lolo juega con una pelota de lana.']},
 {n:6,t:'La lluvia',x:'Hoy llueve mucho. Marta se pone las botas y el chubasquero. En la calle hay charcos. Marta salta en los charcos y se ríe.',q:[['¿Qué tiempo hace?',['llueve','hace sol','nieva']],['¿Qué se pone Marta?',['las botas','las sandalias','el gorro']],['¿Qué hace Marta en los charcos?',['salta','duerme','lee']]],vf:['Hoy hace mucho calor.','Marta se ríe.']},
 {n:7,t:'La merienda',x:'Cuando Hugo llega del cole, tiene mucha hambre. Su abuela le prepara un bocadillo de queso y un vaso de leche. Después de merendar, Hugo hace los deberes en la mesa de la cocina. Cuando termina, sale a jugar al parque con su primo Leo.',q:[['¿Quién le prepara la merienda a Hugo?',0],['¿Qué merienda Hugo?',0],['¿Dónde hace los deberes?',0],['¿Por qué crees que Hugo tiene hambre al llegar?',1]],vf:['Hugo merienda un bocadillo de jamón.','Hugo juega con su primo Leo.']},
 {n:7,t:'El huerto del cole',x:'En el cole tenemos un huerto pequeño. Cada clase cuida una parte. Nosotros hemos plantado lechugas, tomates y fresas. Los lunes quitamos las malas hierbas y los viernes regamos. En primavera recogimos las primeras fresas y las repartimos entre todos.',q:[['¿Qué han plantado?',0],['¿Qué hacen los lunes?',0],['¿Cuándo riegan?',0],['¿Qué habría pasado si nadie regara el huerto?',1]],vf:['Cada clase cuida una parte del huerto.','Las fresas se las comió la maestra sola.']},
 {n:7,t:'La bicicleta nueva',x:'Por su cumpleaños, Lucía recibió una bicicleta roja. Al principio se caía mucho, pero su padre la sujetaba por detrás. Cada tarde practicaban en el parque. Una semana después, Lucía ya montaba sola y daba vueltas alrededor de la fuente.',q:[['¿Qué le regalaron a Lucía?',0],['¿Quién la ayudaba?',0],['¿Dónde practicaban?',0],['¿Cómo crees que se sintió Lucía al montar sola?',1]],vf:['La bicicleta era azul.','Lucía practicaba cada tarde.']},
 {n:7,t:'El búho Ramón',x:'En el bosque vivía un búho llamado Ramón. Durante el día dormía en el hueco de un árbol y por la noche salía a volar. Tenía unos ojos enormes que veían muy bien en la oscuridad. Los demás animales le pedían consejo porque era muy sabio.',q:[['¿Dónde dormía Ramón?',0],['¿Cuándo salía a volar?',0],['¿Cómo eran sus ojos?',0],['¿Por qué le pedían consejo los animales?',1]],vf:['Ramón dormía por la noche.','Ramón veía bien en la oscuridad.']},
 {n:8,t:'El reciclaje',x:'En nuestra clase hemos aprendido a reciclar. Tenemos tres papeleras de colores: la azul es para el papel y el cartón, la amarilla para los envases y plásticos, y la verde para el vidrio. Al principio nos equivocábamos, pero ahora lo hacemos muy bien. La maestra dice que, si todos reciclamos, el planeta estará más limpio y habrá menos basura en los ríos y en el mar.',q:[['¿Cuántas papeleras tienen?',0],['¿Para qué es la papelera amarilla?',0],['¿Dónde se tira una botella de cristal?',1],['¿Por qué es importante reciclar?',1]],vf:['La papelera azul es para el vidrio.','Al principio se equivocaban.']},
 {n:8,t:'El viaje de la gota',x:'Una gota de agua vivía en el mar. Un día de mucho calor, el sol la calentó tanto que subió al cielo convertida en vapor. Allí se juntó con otras gotas y formaron una nube gris. Cuando la nube se enfrió, las gotas cayeron en forma de lluvia sobre una montaña. La gota bajó por un río y, después de un largo viaje, volvió al mar.',q:[['¿Dónde vivía la gota al principio?',0],['¿Qué pasó cuando el sol la calentó?',0],['¿Qué formaron las gotas en el cielo?',0],['¿Por qué se dice que el agua hace un viaje que se repite?',1]],vf:['La gota subió al cielo convertida en hielo.','La gota volvió al mar por un río.']},
 {n:8,t:'Un nuevo compañero',x:'El lunes llegó a clase un niño nuevo. Se llamaba Karim y venía de otro país. No hablaba mucho español y estaba un poco asustado. En el recreo, Sara le enseñó el patio y Pablo le invitó a jugar al fútbol. Poco a poco, Karim fue aprendiendo palabras nuevas. Ahora es uno más del grupo y nos ha enseñado a decir «hola» en su idioma.',q:[['¿Cómo se llamaba el niño nuevo?',0],['¿Qué hizo Sara en el recreo?',0],['¿Cómo se sentía Karim el primer día?',0],['¿Qué podemos hacer cuando llega alguien nuevo a clase?',1]],vf:['Karim hablaba muy bien español el primer día.','Karim les enseñó a decir «hola» en su idioma.']},
 {n:8,t:'La Alhambra',x:'La Alhambra es un palacio muy antiguo que está en Granada, cerca de Santa Fe. La construyeron los reyes nazaríes hace muchos siglos. Tiene patios con fuentes, jardines llenos de flores y paredes decoradas con dibujos y letras. Cada año la visitan miles de personas de todo el mundo. Desde sus torres se ve toda la ciudad y, en invierno, la nieve de Sierra Nevada.',q:[['¿Dónde está la Alhambra?',0],['¿Quiénes la construyeron?',0],['¿Qué se ve desde sus torres?',0],['¿Por qué crees que la visitan personas de todo el mundo?',1]],vf:['La Alhambra es un palacio moderno.','La Alhambra tiene jardines y fuentes.']}
,
 {n:6,t:'El mono Pepito',x:'Pepito es un mono. Vive en un árbol muy alto. Le gusta comer plátanos. Por la tarde salta de rama en rama.',q:[['¿Qué es Pepito?',['un mono','un gato','un pato']],['¿Dónde vive?',['en un árbol','en una casa','en el mar']],['¿Qué le gusta comer?',['plátanos','peces','queso']]],vf:['Pepito vive en una cueva.','Pepito salta de rama en rama.']},
 {n:6,t:'La fiesta',x:'Hoy es la fiesta del cole. Hay globos de colores y música. Mi mamá ha hecho una tarta de chocolate. Todos bailamos en el patio.',q:[['¿Qué hay en la fiesta?',['globos','coches','camas']],['¿Qué ha hecho mamá?',['una tarta','una sopa','un dibujo']],['¿Dónde bailamos?',['en el patio','en la clase','en la calle']]],vf:['La tarta es de fresa.','Todos bailamos.']},
 {n:6,t:'El caracol',x:'Un caracol sale cuando llueve. Lleva su casa encima. Va muy despacio por la hierba. Cuando sale el sol, se esconde en su concha.',q:[['¿Cuándo sale el caracol?',['cuando llueve','por la noche','en verano']],['¿Qué lleva encima?',['su casa','una hoja','una piedra']],['¿Dónde se esconde?',['en su concha','en un árbol','en el agua']]],vf:['El caracol va muy rápido.','El caracol lleva su casa encima.']},
 {n:7,t:'El cumpleaños de la abuela',x:'El domingo fue el cumpleaños de la abuela Carmen. Cumplía setenta años. Toda la familia se reunió en su casa del pueblo. Mi hermana y yo le hicimos una tarjeta con dibujos de flores. La abuela se emocionó tanto que lloró de alegría. Después comimos paella y soplamos las velas todos juntos.',q:[['¿Cuántos años cumplía la abuela?',0],['¿Dónde se reunió la familia?',0],['¿Qué le regalaron las nietas?',0],['¿Por qué lloró la abuela?',1]],vf:['La abuela cumplía sesenta años.','Comieron paella.']},
 {n:7,t:'El perro bombero',x:'Toby es un perro que trabaja con los bomberos de la ciudad. Tiene un olfato muy fino y puede encontrar a personas perdidas. Un día, después de una tormenta, un niño se perdió en el monte. Toby siguió su rastro durante horas hasta encontrarlo debajo de un árbol. El niño estaba asustado, pero bien. Ese día, Toby recibió una medalla.',q:[['¿Con quién trabaja Toby?',0],['¿Qué tiene Toby muy fino?',0],['¿Dónde encontró al niño?',0],['¿Por qué crees que le dieron una medalla?',1]],vf:['Toby trabaja con los médicos.','El niño estaba debajo de un árbol.']},
 {n:7,t:'La excursión al zoo',x:'La clase de segundo fue de excursión al zoo. Primero vieron los elefantes, que se echaban agua con la trompa. Después visitaron a los monos, que no paraban de saltar. Lo que más les gustó fue ver comer a los pingüinos. Al final, compraron un recuerdo y volvieron al cole en autobús, cansados pero muy contentos.',q:[['¿Adónde fueron de excursión?',0],['¿Qué hacían los elefantes?',0],['¿Qué fue lo que más les gustó?',0],['¿Por qué volvieron cansados?',1]],vf:['Los monos estaban quietos.','Volvieron en autobús.']},
 {n:8,t:'Las abejas',x:'Las abejas son insectos muy importantes para la naturaleza. Viven en colmenas, donde cada una tiene su tarea: la reina pone los huevos, las obreras buscan néctar y los zánganos acompañan a la reina. Al volar de flor en flor, las abejas llevan el polen de unas plantas a otras, y así nacen frutas y semillas. Sin abejas, muchos de los alimentos que comemos desaparecerían. Por eso es importante cuidar las flores y no usar productos que les hagan daño.',q:[['¿Dónde viven las abejas?',0],['¿Qué hacen las obreras?',0],['¿Por qué son importantes las abejas para las frutas?',1],['¿Qué podemos hacer para cuidar a las abejas?',1]],vf:['La reina busca el néctar.','Las abejas llevan el polen de unas plantas a otras.']},
 {n:8,t:'El inventor despistado',x:'Don Matías era un inventor muy listo, pero también muy despistado. Un día inventó una máquina para atarse los cordones de los zapatos, pero se le olvidó ponerse los zapatos. Otro día creó un paraguas que se abría solo cuando llovía, pero lo dejó en casa. Sus vecinos se reían con cariño de sus despistes. Al final, su nieta Elena le regaló una libreta para apuntarlo todo, y desde entonces Don Matías no ha vuelto a olvidar nada… casi nada.',q:[['¿Cómo era Don Matías?',0],['¿Qué hacía su paraguas?',0],['¿Qué le regaló su nieta?',0],['¿Qué quiere decir «casi nada» al final?',1]],vf:['Don Matías era muy ordenado.','Los vecinos se reían con cariño.']},
 {n:8,t:'Santa Fe',x:'Santa Fe es un pueblo de la Vega de Granada con mucha historia. Se construyó hace más de quinientos años con forma de campamento, y por eso sus calles principales forman una cruz. En el centro está la plaza de España, con la iglesia de la Encarnación. En Santa Fe se firmaron las Capitulaciones, unos acuerdos muy importantes antes del primer viaje de Cristóbal Colón. Por eso nuestro cole se llama así.',q:[['¿Dónde está Santa Fe?',0],['¿Qué forma tienen sus calles principales?',0],['¿Qué se firmó en Santa Fe?',0],['¿Por qué crees que el cole se llama Capitulaciones?',1]],vf:['Santa Fe se construyó con forma de campamento.','La iglesia está en las afueras del pueblo.']}
];

/* ---------- Niveles ---------- */
var VOC='aeiou';
LZ.NIVELES = [
 {n:1,nom:'Vocales y sílabas directas I',curso:'Infantil 5 años · 1.º',grupos:[['vocales','a e i o u',''],['m','ma me mi mo mu','m'],['p','pa pe pi po pu','p'],['l','la le li lo lu','l'],['s','sa se si so su','s'],['t','ta te ti to tu','t'],['d','da de di do du','d'],['n','na ne ni no nu','n']]},
 {n:2,nom:'Sílabas directas II',curso:'1.º de Primaria',grupos:[['f','fa fe fi fo fu','f'],['r','ra re ri ro ru','r'],['c / qu','ca co cu que qui','c'],['b','ba be bi bo bu','b'],['v','va ve vi vo vu','v'],['ñ','ña ñe ñi ño ñu','ñ']]},
 {n:3,nom:'Sílabas directas III',curso:'1.º de Primaria',grupos:[['rr','rra rre rri rro rru','rr'],['ll','lla lle lli llo llu','ll'],['ch','cha che chi cho chu','ch'],['g / gu','ga go gu gue gui','g'],['j / ge-gi','ja je ji jo ju','j'],['z / ce-ci','za ce ci zo zu','z'],['y','ya ye yi yo yu','y'],['h','ha he hi ho hu','h']]},
 {n:4,nom:'Sílabas inversas y mixtas',curso:'1.º · 2.º de Primaria',grupos:[['al el il ol ul','al el il ol ul','INV:l'],['an en in on un','an en in on un','INV:n'],['as es is os us','as es is os us','INV:s'],['ar er ir or ur','ar er ir or ur','INV:r']]},
 {n:5,nom:'Sílabas trabadas',curso:'2.º de Primaria',grupos:[['pl · bl','pla ple pli blo blu','TR:pl|bl'],['cl · fl · gl','cla fle cli flo glo','TR:cl|fl|gl'],['pr · br','pra pre bri bro bru','TR:pr|br'],['cr · fr · gr','cra fre gri fro gru','TR:cr|fr|gr'],['tr · dr','tra tre dri tro dru','TR:tr|dr']]},
 {n:6,nom:'Frases y textos cortos',curso:'1.º de Primaria',textos:6},
 {n:7,nom:'Textos I',curso:'2.º de Primaria',textos:7},
 {n:8,nom:'Textos II',curso:'3.º de Primaria',textos:8}
];
/* Letras que ya se conocen al llegar a un grupo (orden del centro) */
var ORDEN=['m','p','l','s','t','d','n','f','r','c','b','v','ñ','rr','ll','ch','g','j','z','y','h'];
function letrasOk(w, hasta){ var t=String(w).toLowerCase(), u=t.normalize('NFD').replace(/[\u0300-\u036f]/g,''); if(/ñ/.test(t)) u=u.replace(/n/g,function(m,i){return t.charAt(i)==='ñ'?'ñ':'n';});
  var con=u.replace(/rr/g,'R').replace(/ll/g,'L').replace(/ch/g,'C').replace(/qu/g,'c').replace(/gu(?=[ei])/g,'g').replace(/[aeiou\s.,¿?¡!«»]/g,'');
  var map={R:'rr',L:'ll',C:'ch',k:'c',x:'z',w:'b'}, ok=ORDEN.slice(0,hasta+1);
  for(var i=0;i<con.length;i++){ var c=map[con[i]]||con[i]; if(c==='g'&&/g[ei]/.test(u)) c='j'; if(c==='c'&&/c[ei]/.test(u)) c='z'; if(ok.indexOf(c)<0) return false; }
  return true; }
function tieneObj(w, g){ var t=CQ.sinTilde(w).replace(/ñ/g,'ñ'), tw=String(w).toLowerCase();
  if(g==='') return true;
  if(g.indexOf('INV:')===0){ var l=g.slice(4); return new RegExp('[aeiou]'+l+'(?![aeiou])').test(t) && !(l==='r'&&/rr/.test(t)); }
  if(g.indexOf('TR:')===0){ return new RegExp('('+g.slice(3)+')[aeiou]').test(t); }
  if(g==='ñ') return /ñ/.test(tw);
  if(g==='r') return /[aeiou]r[aeiou]/.test(t) && !/rr/.test(t);
  if(g==='rr') return /rr/.test(t)||/^r/.test(t);
  if(g==='c') return /c[aou]|qu[ei]/.test(t);
  if(g==='g') return /g[aou]|gu[ei]/.test(t);
  if(g==='j') return /j|g[ei]/.test(t);
  if(g==='z') return /z|c[ei]/.test(t);
  if(g==='y') return /y/.test(t);
  if(g==='h') return /h/.test(t.replace(/ch/g,''));
  if(g==='l') return /(^|[^pbcgf])l[aeiou]/.test(t.replace(/ll/g,''));
  if(g==='n') return /n[aeiou]/.test(t);
  if(g==='s') return /s[aeiou]/.test(t);
  if(g==='t') return /t[aeiou]/.test(t);
  return new RegExp(g+'[aeiou]').test(t);
}
/* Separador de sílabas sencillo */
LZ.silabas = function(w){ var V='aeiouáéíóúü', F='aeoáéíóú', s=w.toLowerCase(), u=[];
  for(var i=0;i<s.length;){ var d=s.substr(i,2); if(['ch','ll','rr','qu'].indexOf(d)>=0||(d==='gu'&&/[eiéí]/.test(s.charAt(i+2)))){u.push(d);i+=2;} else {u.push(s.charAt(i));i++;} }
  var isV=function(x){return x.length===1&&V.indexOf(x)>=0;}, out=[], cur='';
  var nucleos=[]; for(var k=0;k<u.length;k++) if(isV(u[k])) nucleos.push(k);
  var cortes=[];
  for(var a=0;a<nucleos.length-1;a++){ var x=nucleos[a], y=nucleos[a+1], cons=y-x-1;
    if(cons===0){ if(F.indexOf(u[x])>=0&&F.indexOf(u[y])>=0) cortes.push(y); continue; }
    if(cons===1){ cortes.push(x+1); continue; }
    var par=u[y-2]+u[y-1];
    if(cons===2){ cortes.push(/^(pl|bl|cl|gl|fl|kl|pr|br|cr|gr|fr|tr|dr)$/.test(par)?x+1:x+2); continue; }
    cortes.push(/^(pl|bl|cl|gl|fl|kl|pr|br|cr|gr|fr|tr|dr)$/.test(par)?y-2:y-1); }
  var j=0; cortes.push(u.length); cortes.forEach(function(c){ out.push(u.slice(j,c).join('')); j=c; });
  return out.filter(Boolean); };

/* Variantes con un fallo (para «rodea la palabra correcta») */
var SIM={m:'n',n:'m',p:'b',b:'d',d:'b',l:'r',r:'l',s:'z',z:'s',t:'d',c:'q',q:'c',f:'v',v:'f',g:'j',j:'g',ñ:'n',a:'o',o:'a',e:'i',i:'e',u:'o'};
function variantes(w, r){ var out=[], tries=0; while(out.length<3&&tries<40){ tries++; var i=r.int(w.length), c=w.charAt(i), s=SIM[c]; if(!s) continue; var v=w.slice(0,i)+s+w.slice(i+1); if(v!==w&&out.indexOf(v)<0) out.push(v); }
  if(out.length<3){ var sy=LZ.silabas(w); if(sy.length>1){ out.push(sy.slice().reverse().join('')); } } return out.slice(0,3); }

var lig = function(t, size){ return '<span class="lig" style="font-size:'+(size||30)+'px">'+H.esc(t)+'</span>'; };
var ord = function(g){ var i=ORDEN.indexOf(g.replace(/^(INV|TR):.*/,'')); return i<0?ORDEN.length-1:i; };

/* ---------- Fichas de un grupo de sílabas ---------- */
function fichasGrupo(niv, gr, r, idxNivel){
  var nom=gr[0], sil=gr[1].split(' '), g=gr[2], hasta = niv.n===1 ? Math.max(0,ord(g)) : (niv.n>=4?ORDEN.length-1:ord(g));
  if(g==='') hasta=-1;
  var palsTxt=PAL.filter(function(w){ return tieneObj(w,g) && (niv.n>=4 || g==='' ? true : letrasOk(w,hasta)); });
  if(g==='') palsTxt=PAL.filter(function(w){return /^[aeiou]/.test(CQ.sinTilde(w));});
  var conDib=CQ.P.filter(function(p){ return ['per'].indexOf(p.cat)<0 && (g===''?/^[aeiou]/.test(CQ.sinTilde(p.w)):tieneObj(p.w,g)); });
  var fr=FR.filter(function(f){ return f.split(/\s+/).some(function(w){return tieneObj(w.replace(/[.,¿?¡!]/g,''),g);}) && (niv.n>=4||g===''||f.split(/\s+/).every(function(w){return letrasOk(w.replace(/[.,¿?¡!]/g,''),Math.max(hasta,0));})); });
  if(fr.length<2||g==='') fr=r.take(palsTxt.filter(function(w){return w.length>2;}),4);
  var sec='Lectura '+niv.n+' · '+nom, out=[];
  /* 1. Vocabulario */
  var voc=r.take(conDib,Math.min(12,conDib.length));
  if(voc.length) out.push({sec:sec,acc:'lee',tit:'Vocabulario: '+sil.join(' – '),body:H.grid(voc.map(function(p){return H.cel(dib(p.id,{size:96})+'<div>'+lig(p.w,30)+'</div>','padding:6px');}),voc.length>9?4:3,14),
    nota:'Leed juntos cada palabra señalando el dibujo. Que dé una palmada por sílaba y diga cuál lleva '+sil[0]+'…'});
  /* 2. Repasa y lee */
  var prev=[]; LZ.NIVELES.slice(0,idxNivel+1).forEach(function(nv){ (nv.grupos||[]).forEach(function(q){ if(q!==gr) prev=prev.concat(q[1].split(' ')); else prev.push('__'); }); });
  var hasta2=prev.indexOf('__'); prev=prev.slice(0,hasta2).filter(function(x){return x!=='__';});
  var tabla=[]; for(var k=0;k<24;k++) tabla.push(k%2===0||!prev.length?r.pick(sil):r.pick(prev.slice(-15)));
  var mez=r.shuf(r.take(palsTxt,Math.min(7,palsTxt.length)).concat(r.take(PAL.filter(function(w){return !tieneObj(w,g)&&letrasOk(w,Math.max(hasta,0));}),5)));
  out.push({sec:sec,acc:'repasa',tit:'Repasa y lee: '+sil.join(' · '),body:'<div class="fila" style="justify-content:center;gap:14px;flex-wrap:wrap">'+sil.map(function(s){return H.trazo(s,s.length>2?100:120,'Playwrite ES,cursive');}).join('')+'</div>'+
    '<div class="sub" style="margin-top:12px">'+(g?'Lee las sílabas':'Lee las vocales')+'</div>'+H.grid(tabla.map(function(s){return H.cel('<span class="pal-flu">'+s+'</span>');}),6,6,'border:3px solid #e2e8f0;border-radius:14px;padding:10px')+
    (g?'<div class="sub" style="margin-top:12px">Rodea las palabras que llevan '+sil.slice(0,3).join(', ')+'…</div>'+H.grid(mez.map(function(w){return H.cel(lig(w,28));}),4,10,'border:3px dashed #fda4af;border-radius:16px;padding:12px'):''),
    nota:'Repasad las sílabas con el dedo antes que con el lápiz. Leed la tabla de izquierda a derecha, varias veces, cada vez un poco más rápido.'});
  /* 3. Rodea la palabra correcta */
  var rc=r.take(conDib,Math.min(6,conDib.length));
  if(rc.length>=3) out.push({sec:sec,acc:'rodea',tit:'Rodea la palabra que corresponde al dibujo',body:rc.map(function(p){ var lg=p.w.length>6, ops=r.shuf([p.w].concat(variantes(p.w,r).slice(0,lg?2:3))); return H.fila([dib(p.id,{size:84})].concat(['<span style="flex:1;display:flex;justify-content:space-around;gap:10px">'+ops.map(function(o){return lig(o,lg?24:30);}).join('<span style="color:#94a3b8">·</span>')+'</span>']),'gap:16px;margin-bottom:14px;border-bottom:2px dashed #e2e8f0;padding-bottom:6px'); }).join(''),
    nota:'Solo una está bien escrita. Que lea las cuatro en voz alta antes de rodear.'});
  /* 4. Une y escribe */
  var ue=r.take(conDib,Math.min(5,conDib.length));
  if(ue.length>=3){ var der=r.shuf(ue.map(function(p){return p.w;}));
    out.push({sec:sec,acc:'une',tit:'Une cada palabra con su dibujo y escríbela',body:'<div class="parejas">'+ue.map(function(p,i){return '<div class="fila par">'+dib(p.id,{size:72})+H.punto+'<span class="hueco"></span>'+H.punto+lig(der[i],30)+'</div>';}).join('')+'</div><div class="sub" style="margin-top:14px">Escribe las palabras</div>'+H.pauta(3),
      nota:'Primero une; después copia las palabras con buena letra, enlazando bien.'}); }
  /* 5. Completa la sílaba */
  var cp=r.take(palsTxt.filter(function(w){return LZ.silabas(w).length>=2;}),Math.min(8,palsTxt.length)), cel=cp.map(function(w){ var sy=LZ.silabas(w), k=sy.findIndex(function(s){return tieneObj(s,g)||sil.indexOf(CQ.sinTilde(s))>=0;}); if(k<0) k=0; return H.cel(lig(sy.map(function(s,i){return i===k?'___':s;}).join(''),30),'padding:8px;border-bottom:2px dashed #e2e8f0'); });
  if(cp.length>=4) out.push({sec:sec,acc:'escribe',tit:'Completa con la sílaba que falta',body:H.modelo('<span style="font-size:26px">'+sil.map(function(s){return lig(s,30);}).join(' · ')+'</span>')+H.grid(cel,2,12)+'<div class="guion"><b>Soluciones:</b> '+cp.join(', ')+'</div>',
    nota:'Que diga la palabra entera en voz alta para descubrir qué sílaba falta.'});
  /* 6. Lee y dibuja */
  var fd=r.take(fr,4);
  if(fd.length>=2) out.push({sec:sec,acc:'dibuja',tit:'Lee y dibuja',body:H.grid(fd.map(function(f){return '<div style="width:100%"><div class="dibujo-hueco" style="height:190px"></div><div style="text-align:center;margin-top:6px">'+lig(f,24)+'</div></div>';}),2,18),
    nota:'Que lea la frase entera antes de dibujar. Si dibuja bien, ¡ha comprendido!'});
  /* 7. Lee las palabras (fluidez) */
  var fl=r.take(palsTxt,Math.min(20,palsTxt.length));
  if(fl.length>=8) out.push({sec:sec,acc:'lee',tit:'Leo palabras cada vez más rápido',body:H.grid(fl.map(function(w){return H.cel(lig(w,28));}),4,8,'border:3px solid #e2e8f0;border-radius:14px;padding:12px')+'<div style="height:16px"></div><table class="flu"><tr><th>Intento</th><th>Fecha</th><th>Tiempo</th><th>Errores</th></tr>'+[1,2,3].map(function(i){return '<tr><td>'+i+'.º</td><td></td><td></td><td></td></tr>';}).join('')+'</table>',
    nota:'Cronometrad la lectura de todas las palabras. Repetidla otro día: el objetivo es mejorar su propia marca.'});
  /* 8. Rodea la sílaba */
  var otras=[]; LZ.NIVELES.forEach(function(nv){(nv.grupos||[]).forEach(function(q){ if(q!==gr) otras=otras.concat(q[1].split(' ')); });});
  var obj=r.pick(sil), sop=[]; for(var k2=0;k2<35;k2++) sop.push(r()<0.3?obj:r.pick(otras.concat(sil)));
  out.push({sec:sec,acc:'rodea',tit:'Busca y rodea todas las «'+obj+'»',body:H.modelo(lig(obj,40))+H.grid(sop.map(function(x){return H.cel('<span class="pal-flu" style="font-size:30px">'+x+'</span>');}),7,10,'border:3px dashed #e2e8f0;border-radius:16px;padding:14px')+'<div class="cuenta">He encontrado: '+H.cuadros(1,44)+'</div>',
    nota:'Hay '+sop.filter(function(x){return x===obj;}).length+'. Que lea en voz baja cada sílaba mientras busca.'});
  /* 9. Ordena las sílabas */
  var os=r.take(palsTxt.filter(function(w){return LZ.silabas(w).length>=2;}),6);
  if(os.length>=4) out.push({sec:sec,acc:'ordena',tit:'Ordena las sílabas y escribe la palabra',body:os.map(function(w){ var sy=LZ.silabas(w), m=r.shuf(sy); if(m.join('')===sy.join('')) m=sy.slice().reverse(); return H.fila(['<span style="display:flex;gap:8px;min-width:230px">'+m.map(function(x){return '<span class="tarjeta">'+x+'</span>';}).join('')+'</span>','<div style="flex:1">'+H.pauta(1)+'</div>'],'gap:14px;margin-bottom:8px'); }).join('')+'<div class="guion"><b>Soluciones:</b> '+os.join(', ')+'</div>',
    nota:'Que pruebe en voz alta varios órdenes hasta que la palabra «suene» y tenga sentido.'});
  /* 10. Escribe el nombre del dibujo */
  var en=r.take(conDib,Math.min(6,conDib.length));
  if(en.length>=3) out.push({sec:sec,acc:'escribe',tit:'Escribe el nombre de cada dibujo',body:H.grid(en.map(function(p){return '<div style="width:100%;text-align:center">'+dib(p.id,{size:90})+'<div>'+H.cuadros(p.w.length,34)+'</div></div>';}),2,22),
    nota:'Un cuadro para cada letra. Que diga la palabra despacio, sonido a sonido, mientras la escribe.'});
  /* 11. Copia */
  var cf=r.take(fr,3);
  out.push({sec:sec,acc:'escribe',tit:'Copia con tu mejor letra',body:cf.map(function(f){return H.caja('<div style="margin-bottom:4px">'+lig(f,28)+'</div>'+H.pauta(2),'margin-bottom:12px');}).join(''),
    nota:'Fijaos en enlazar bien las letras y en dejar espacio entre palabras.'});
  /* 12. Dictado */
  var dc=r.take(palsTxt,6), dfr=g?r.take(fr.filter(function(f){return f.indexOf(' ')>0;}),2):[];
  out.push({sec:sec,acc:'escucha',tit:'Dictado: escucha y escribe',body:dc.map(function(_,i){return '<div class="fila" style="gap:10px"><b>'+(i+1)+'.</b><div style="flex:1">'+H.pauta(1)+'</div></div>';}).join('')+(dfr.length?'<div class="mini" style="margin-top:10px">Frases</div>'+H.pauta(dfr.length):'')+'<div class="guion"><b>Para dictar:</b> '+dc.join(', ')+'.'+(dfr.length?'<br><b>Frases:</b> '+dfr.join(' '):'')+'</div>',
    nota:'Dictad despacio, sílaba a sílaba si hace falta. Después, que compare con el modelo y corrija con otro color.'});
  return out;
}
/* ---------- Fichas de textos ---------- */
function fichasTextos(niv, r){ var out=[], sec='Lectura '+niv.n+' · '+niv.nom;
  var lista=LZ.TX.filter(function(t){return t.n===niv.n;}).concat((CQ.TEXTOS||[]).filter(function(t){return t.L===niv.n-3;}).map(function(t){return {n:niv.n,t:t.t,x:t.x,q:t.q};}));
  if(niv.n===6){ var fr=r.take(FR,8);
    out.push({sec:sec,acc:'lee',tit:'Leo frases y dibujo',body:H.grid(fr.slice(0,4).map(function(f){return '<div style="width:100%"><div class="dibujo-hueco" style="height:180px"></div><div style="text-align:center;margin-top:6px">'+lig(f,24)+'</div></div>';}),2,18),nota:'Que lea cada frase dos veces antes de dibujar.'});
    out.push({sec:sec,acc:'lee',tit:'Lee y contesta SÍ o NO',body:fr.slice(4).map(function(f){ var neg=r.int(2); return H.caja('<div class="frase">'+f+'</div>','margin-bottom:10px'); }).join('')+'<div class="guion">Después de leer cada frase, el adulto hace una pregunta (¿quién?, ¿qué?, ¿dónde?) y se responde con una frase completa.</div>',nota:'Comprensión oral de lo leído: preguntad por quién, qué hace y dónde.'}); }
  lista.forEach(function(t){
    var qs=t.q.map(function(q,i){ return '<div class="preg">'+(i+1)+'. '+q[0]+(q[1]&&q[1].map?'<div class="fila" style="gap:14px;margin-top:6px">'+r.shuf(q[1]).map(function(o){return '<span class="opc">'+o+'</span>';}).join('')+'</div>':(q[1]===1?' <span class="inf">pienso</span>':'')+H.pauta(1))+'</div>'; }).join('');
    var vf=(t.vf||[]).map(function(v){return '<div class="fila" style="justify-content:space-between;margin:6px 0"><span class="preg" style="margin:0">'+v+'</span><span class="sino"><span>V</span><span>F</span></span></div>';}).join('');
    var etq=(t.tipo?' <small style="font-size:13px;color:#64748b">· Texto '+t.tipo.toLowerCase()+'</small>':'');
    if(niv.n>=9){
      out.push({sec:sec,acc:'lee',tit:'Leo: «'+t.t+'»'+etq,body:'<div class="texto" style="font-size:21px;line-height:1.7">'+t.x+'</div>'+(vf?H.caja('<div class="sub">Verdadero o falso</div>'+vf,'margin-top:10px'):''),
        nota:'Primera lectura en silencio y segunda en voz alta. Que subraye las palabras que no conozca y las comente con el adulto.'});
      out.push({sec:sec,acc:'piensa',tit:'Comprendo: «'+t.t+'»',body:t.q.map(function(q,i){return '<div class="preg">'+(i+1)+'. '+q[0]+(q[1]===1?' <span class="inf">pienso</span>':'')+H.pauta(q[1]===1?3:2)+'</div>';}).join(''),
        nota:'Puede volver a mirar el texto. Las preguntas con «pienso» no están escritas: hay que deducirlas o dar su opinión con razones.'});
    } else
    out.push({sec:sec,acc:'lee',tit:'Leo y comprendo: «'+t.t+'»'+etq,body:'<div class="texto" style="font-size:'+(niv.n===6?24:20)+'px">'+t.x+'</div>'+qs+(vf?H.caja('<div class="sub">Verdadero o falso</div>'+vf,'margin-top:8px'):''),
      nota:'Lectura en voz alta dos veces (la segunda, más seguida). Las preguntas con «pienso» no están en el texto: hay que deducirlas.'});
    var fs=t.x.match(/[^.!?]+[.!?]/g)||[]; fs=fs.map(function(f){return f.trim();}).slice(0,Math.min(5,fs.length));
    if(fs.length>=3){ var mz=r.shuf(fs.map(function(f,i){return i;})); if(mz.join()===fs.map(function(f,i){return i;}).join()) mz.reverse();
      var pl=(t.x.match(niv.n>=9?/[a-záéíóúñ]{7,}/gi:/[a-záéíóúñ]{4,}/gi)||[]).filter(function(w,i,arr){return arr.indexOf(w)===i&&['para','pasa','como','cada','pero','todos','desde','cuando','porque','también','después','entonces'].indexOf(w.toLowerCase())<0;}), bus=r.take(pl,Math.min(6,pl.length));
      out.push({sec:sec,acc:'ordena',tit:'«'+t.t+'»: ordeno y busco',body:H.caja('<div class="sub">Ordena las frases como en el texto (1, 2, 3…)</div>'+mz.map(function(i){return '<div class="fila" style="gap:12px;margin:8px 0">'+H.cuadros(1,38)+'<span class="preg" style="margin:0">'+fs[i]+'</span></div>';}).join(''))+
        H.caja('<div class="sub">Busca en el texto estas palabras y rodéalas. Después elige dos y escribe una frase con cada una.</div><div class="fila" style="gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:8px">'+bus.map(function(w){return '<span class="tarjeta">'+w.toLowerCase()+'</span>';}).join('')+'</div>'+H.pauta(2),'margin-top:12px'),
        nota:'Que vuelva al texto para comprobar el orden. Buscar palabras ayuda a releer con atención.'}); }
    if(niv.n>=9) out.push({sec:sec,acc:'escribe',tit:'«'+t.t+'»: vocabulario e idea principal',body:H.caja('<div class="sub">Busca en el texto la palabra que significa…</div>'+(t.voc||[]).map(function(v,i){return '<div class="fila" style="gap:10px;margin:8px 0"><span class="preg" style="margin:0;flex:1">'+(i+1)+'. '+v[0]+'</span><i class="lin" style="max-width:220px"></i></div>';}).join(''))+
      H.caja('<div class="sub">¿Cuál es la idea principal del texto? Escríbela en una o dos frases</div>'+H.pauta(2),'margin-top:12px')+H.caja('<div class="sub">Haz un resumen del texto (inicio, desarrollo y final o ideas más importantes)</div>'+H.pauta(4),'margin-top:12px')+
      '<div class="guion"><b>Soluciones de vocabulario:</b> '+(t.voc||[]).map(function(v){return v[1];}).join(', ')+'.</div>',
      nota:'Para el resumen: subrayad antes las ideas importantes de cada párrafo y unidlas con vuestras palabras.'});
    if(niv.n>=6) out.push({sec:sec,acc:'dibuja',tit:niv.n>=9?'«'+t.t+'»: opino y escribo':'«'+t.t+'»: dibujo y escribo',body:niv.n>=9?H.caja('<div class="sub">¿Qué opinas de lo que cuenta el texto? Da al menos dos razones</div>'+H.pauta(5))+H.caja('<div class="sub">Inventa otro final o escribe qué habrías hecho tú</div>'+H.pauta(5),'margin-top:12px')+H.caja('<div class="sub">Ilustra una escena</div><div class="dibujo-hueco" style="height:170px"></div>','margin-top:12px'):H.caja('<div class="sub">Dibuja lo que más te ha gustado del texto</div><div class="dibujo-hueco" style="height:330px"></div>')+H.caja('<div class="sub">Cuéntalo con tus palabras</div>'+H.pauta(5),'margin-top:12px'),
      nota:'Que vuelva a leer el texto antes de escribir. Valoramos que use sus propias palabras.'});
  });
  return out; }

/* ---------- Construcción ---------- */
var PALS=['#e11d48','#2563eb','#16a34a','#f59e0b','#7c3aed','#0891b2','#ea580c','#db2777'];
LZ.html = function(op){ var niv=LZ.NIVELES[op.nivel-1]||LZ.NIVELES[0], r=CQ.rng((op.semilla||'')+'|lz|'+niv.n), pags=[];
  if(niv.grupos){ var sel=op.grupos&&op.grupos.length?op.grupos:niv.grupos.map(function(_,i){return i;});
    niv.grupos.forEach(function(g,i){ if(sel.indexOf(i)<0) return; fichasGrupo(niv,g,r,op.nivel-1).forEach(function(p){ p.color=PALS[i%PALS.length]; pags.push(p); }); }); }
  else fichasTextos(niv,r).forEach(function(p,i){ p.color=PALS[Math.floor(i/2)%PALS.length]; pags.push(p); });
  var logo=op.logo||'', html='';
  html+='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+
    '<h1>Lecturas<br><span>comprensivas</span></h1><div class="port-area" style="font-size:40px;padding:4px 30px">'+niv.n+'</div><div class="port-area">'+H.esc(niv.nom)+'</div><div class="port-trim">'+H.esc(niv.curso)+'</div>'+
    '<div class="port-deco">'+['libro','lapiz','sol','arbol','casa','gato','flor'].map(function(d,i){return dib(d,{size:[70,60,60,110,110,60,60][i]});}).join('')+'</div>'+
    '<div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones'+(op.curso?' · Curso '+H.esc(op.curso):'')+'</div></div></div></section>';
  var CQp=CQ._pagina;
  pags.forEach(function(p,i){ p.num=i+1; html+=CQp(p); });
  html+='<section class="pag diploma"><div class="marco"><div class="dip">'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<h1>¡Ya leo mejor!</h1><div class="estrellas">★ ★ ★ ★ ★</div><p>Este diploma es para</p><i class="lin" style="width:70%;display:block;margin:30px auto"></i><p>por terminar las Lecturas comprensivas '+niv.n+'<br>con mucho esfuerzo.</p><div class="firmas"><span>Fecha: <i class="lin"></i></span><span>Firma: <i class="lin"></i></span></div></div></div></section>';
  return {html:html,total:pags.length,nivel:niv};
};
LZ.paginas = function(op){ var niv=LZ.NIVELES[op.nivel-1]||LZ.NIVELES[0], r=CQ.rng((op.semilla||'')+'|lz|'+niv.n), pags=[];
  if(niv.grupos){ var sel=op.grupos&&op.grupos.length?op.grupos:niv.grupos.map(function(_,i){return i;});
    niv.grupos.forEach(function(g,i){ if(sel.indexOf(i)<0) return; fichasGrupo(niv,g,r,op.nivel-1).forEach(function(p){ p.color=PALS[i%PALS.length]; pags.push(p); }); }); }
  else fichasTextos(niv,r).forEach(function(p,i){ p.color=PALS[Math.floor(i/2)%PALS.length]; pags.push(p); });
  return pags; };
LZ.PAL=PAL; LZ.FR=FR; LZ.TX=TX.slice(); LZ.letrasOk=letrasOk; LZ.tieneObj=tieneObj;
})();
/* Textos propios para 4.º, 5.º y 6.º (niveles 9, 10 y 11 de Lecturas comprensivas) */
(function(){
'use strict';
var LZ = window.CQ.LZ;
var T = [
 /* ===== Nivel 9 · 4.º ===== */
 {n:9,tipo:'Narrativo',t:'La biblioteca secreta',x:'Una tarde de lluvia, Irene se quedó en la biblioteca del cole esperando a su madre. Mientras colocaba unos libros, vio que una de las estanterías se movía un poco. Detrás encontró una pequeña sala llena de libros antiguos y polvorientos. En uno de ellos había una nota escrita a mano: «Este libro es para quien tenga curiosidad». Irene se lo llevó a casa con permiso de la bibliotecaria y lo leyó en dos días. Desde entonces, cada semana descubre un libro nuevo en la sala secreta.',q:[['¿Por qué se quedó Irene en la biblioteca?',0],['¿Qué encontró detrás de la estantería?',0],['¿Qué decía la nota?',0],['¿Qué significa que el libro era «para quien tenga curiosidad»?',1],['¿Te gustaría encontrar una sala así? ¿Por qué?',1]],vf:['Irene encontró la sala un día de sol.','Irene pidió permiso para llevarse el libro.','Leyó el libro en una semana.'],voc:[['Cubiertos de polvo','polvorientos'],['Muebles con baldas para poner libros','estanterías']]},
 {n:9,tipo:'Expositivo',t:'Los delfines',x:'Los delfines son mamíferos que viven en el mar. Aunque parecen peces, respiran aire por un orificio que tienen en la parte de arriba de la cabeza, y por eso suben a la superficie cada pocos minutos. Viven en grupos llamados manadas y se comunican con silbidos y chasquidos. Son animales muy inteligentes: pueden aprender juegos, reconocerse en un espejo y ayudarse entre ellos cuando uno está herido. Se alimentan sobre todo de peces y calamares.',q:[['¿Por qué los delfines no son peces?',0],['¿Por dónde respiran?',0],['¿Cómo se comunican?',0],['¿Qué demuestra que son inteligentes?',0],['¿Por qué crees que necesitan subir a la superficie?',1]],vf:['Los delfines respiran bajo el agua.','Viven en grupos llamados manadas.','Comen hierbas del mar.'],voc:[['Agujero pequeño','orificio'],['Parte de arriba del agua','superficie']]},
 {n:9,tipo:'Narrativo',t:'El partido',x:'Faltaba un minuto para acabar el partido y el equipo de Samuel perdía por un gol. Samuel recibió el balón cerca del área, pero en vez de tirar, vio que su compañero Adrián estaba solo y se lo pasó. Adrián marcó y el partido terminó en empate. Todos corrieron a abrazar a Adrián. En el vestuario, el entrenador dijo: «Hoy el mejor jugador ha sido Samuel, porque ha pensado en el equipo». Samuel sonrió: no había marcado, pero se sentía orgulloso.',q:[['¿Cómo iba el partido cuando faltaba un minuto?',0],['¿Qué hizo Samuel con el balón?',0],['¿Cómo terminó el partido?',0],['¿Por qué dijo el entrenador que Samuel era el mejor?',1],['¿Qué valor muestra Samuel?',1]],vf:['Samuel marcó el gol del empate.','El equipo de Samuel perdía por un gol.','El entrenador felicitó a Samuel.'],voc:[['Resultado igualado','empate'],['Lugar donde se cambian los jugadores','vestuario']]},
 {n:9,tipo:'Instructivo',t:'Cómo plantar una semilla',x:'Para plantar una semilla necesitas una maceta, tierra, una semilla y agua. Primero, llena la maceta de tierra hasta casi arriba. Después, haz un agujero pequeño con el dedo, de unos dos centímetros. A continuación, pon la semilla dentro y tápala con un poco de tierra. Luego, riégala con cuidado para no encharcarla. Por último, coloca la maceta en un lugar con luz. En pocos días verás salir el primer brote.',q:[['¿Qué materiales necesitas?',0],['¿Qué profundidad debe tener el agujero?',0],['¿Qué se hace justo después de poner la semilla?',0],['¿Por qué hay que regar con cuidado?',1],['¿Para qué sirven palabras como «primero» o «después»?',1]],vf:['La maceta se coloca en un lugar oscuro.','El agujero se hace con el dedo.','La semilla se deja sin tapar.'],voc:[['Llenar de agua en exceso','encharcar'],['Primera parte que sale de una planta','brote']]},
 {n:9,tipo:'Narrativo',t:'La abuela y el móvil',x:'La abuela Rosario quería aprender a usar el móvil para hablar con su nieta, que vivía en otro país. Al principio se ponía nerviosa: tocaba botones sin querer y se le apagaba la pantalla. Su vecino Álvaro, que tenía diez años, se ofreció a enseñarle. Cada tarde practicaban un poco: hacer fotos, enviar mensajes y hacer videollamadas. Un domingo, la abuela llamó sola a su nieta y las dos se vieron en la pantalla. Rosario lloró de alegría y, al día siguiente, le llevó a Álvaro un bizcocho.',q:[['¿Por qué quería la abuela aprender a usar el móvil?',0],['¿Qué le pasaba al principio?',0],['¿Quién la ayudó?',0],['¿Por qué le llevó un bizcocho a Álvaro?',1],['¿Qué aprendemos de esta historia?',1]],vf:['La nieta vivía en el mismo pueblo.','Álvaro tenía diez años.','La abuela no consiguió llamar sola.'],voc:[['Llamada en la que las personas se ven','videollamada'],['Dulce esponjoso hecho al horno','bizcocho']]},
 {n:9,tipo:'Expositivo',t:'El agua',x:'El agua es imprescindible para la vida. Las personas, los animales y las plantas la necesitamos para vivir. Aunque gran parte de la Tierra está cubierta de agua, casi toda es salada y no se puede beber. Solo una pequeña parte es agua dulce, y está en ríos, lagos y bajo la tierra. Por eso debemos cuidarla: cerrar el grifo al lavarnos los dientes, ducharnos en lugar de bañarnos y no tirar basura a los ríos son gestos sencillos que ayudan mucho.',q:[['¿Por qué es importante el agua?',0],['¿Cómo es casi toda el agua de la Tierra?',0],['¿Dónde está el agua dulce?',0],['Escribe dos gestos para ahorrar agua.',0],['¿Por qué crees que no se puede beber el agua del mar?',1]],vf:['Casi toda el agua de la Tierra es dulce.','Ducharse gasta menos agua que bañarse.','El agua dulce está en ríos y lagos.'],voc:[['Que no se puede dejar de tener','imprescindible'],['Acciones pequeñas','gestos']]},
 {n:9,tipo:'Narrativo',t:'El zorro y la cigüeña',x:'Un zorro invitó a comer a una cigüeña y le sirvió la sopa en un plato muy plano. El zorro la bebía sin problemas, pero la cigüeña, con su pico largo, no podía tomar nada. Días después, la cigüeña invitó al zorro y le sirvió la comida en una jarra alta y estrecha. Esta vez era el zorro quien no podía comer. Entonces comprendió que no está bien burlarse de los demás, porque cada uno tiene sus propias necesidades.',q:[['¿En qué le sirvió el zorro la sopa a la cigüeña?',0],['¿Por qué no podía comer la cigüeña?',0],['¿Qué hizo la cigüeña después?',0],['¿Qué aprendió el zorro?',1],['¿Por qué este texto es una fábula?',1]],vf:['El zorro sirvió la sopa en una jarra.','La cigüeña tiene el pico largo.','Al final el zorro comió muy bien.'],voc:[['Reírse de alguien','burlarse'],['Angosta, poco ancha','estrecha']]},
 {n:9,tipo:'Narrativo',t:'La mudanza',x:'Cuando Nadia supo que su familia se mudaba a otra ciudad, se puso muy triste. Iba a echar de menos a sus amigas, su cole y su parque. El primer día en el nuevo colegio no conocía a nadie y se sentó sola en el recreo. Pero una niña llamada Lucía se acercó y le preguntó si quería jugar. Poco a poco, Nadia fue haciendo nuevos amigos. Ahora habla con sus amigas de antes por videollamada y les cuenta todo lo que hace en su nueva ciudad.',q:[['¿Por qué estaba triste Nadia?',0],['¿Qué pasó el primer día en el nuevo cole?',0],['¿Quién se acercó a Nadia?',0],['¿Cómo crees que se sintió cuando Lucía la invitó a jugar?',1],['¿Qué puedes hacer tú si llega alguien nuevo?',1]],vf:['Nadia estaba contenta de mudarse.','Lucía invitó a Nadia a jugar.','Nadia ya no habla con sus amigas de antes.'],voc:[['Cambio de casa','mudanza'],['Sentir la falta de alguien','echar de menos']]},
 /* ===== Nivel 10 · 5.º ===== */
 {n:10,tipo:'Narrativo',t:'El mapa del abuelo',x:'Al ordenar el desván de la casa del pueblo, Marcos encontró una caja de madera con un mapa dibujado a lápiz. Tenía una cruz roja junto a un olivo y unas palabras casi borradas: «Lo más valioso está bajo las raíces». Marcos y su prima Sofía siguieron las indicaciones: cruzaron el arroyo, contaron cien pasos hacia el norte y buscaron el olivo más viejo. Allí cavaron hasta encontrar una lata oxidada. Dentro no había monedas de oro, sino fotografías de su abuelo de niño, cartas y una nota: «Los mejores tesoros son los recuerdos compartidos». Esa noche, toda la familia se reunió para mirar las fotos y escuchar historias de otros tiempos.',q:[['¿Dónde encontró Marcos el mapa?',0],['¿Qué indicaba la cruz roja?',0],['¿Qué había dentro de la lata?',0],['¿Qué quiere decir la nota del abuelo?',1],['¿Crees que Marcos se decepcionó? Razona tu respuesta.',1]],vf:['El mapa estaba dibujado con rotulador.','Encontraron monedas de oro.','La familia se reunió para ver las fotos.'],voc:[['Parte alta de una casa, bajo el tejado','desván'],['Río pequeño','arroyo'],['Cubierta de óxido','oxidada']]},
 {n:10,tipo:'Expositivo',t:'Los volcanes',x:'Un volcán es una abertura en la corteza terrestre por la que sale magma, una roca fundida a muy alta temperatura que procede del interior de la Tierra. Cuando el magma llega a la superficie se llama lava. Las erupciones pueden expulsar lava, cenizas y gases. Algunos volcanes están activos y pueden entrar en erupción en cualquier momento; otros están dormidos o apagados. En España, las islas Canarias tienen origen volcánico, y en 2021 el volcán de La Palma estuvo en erupción durante casi tres meses. Los científicos que estudian los volcanes se llaman vulcanólogos.',q:[['¿Qué es un volcán?',0],['¿Qué diferencia hay entre magma y lava?',0],['¿Qué puede expulsar una erupción?',0],['¿Por qué es importante el trabajo de los vulcanólogos?',1],['¿Qué consecuencias crees que tuvo la erupción de La Palma para sus habitantes?',1]],vf:['El magma se llama lava al llegar a la superficie.','Todos los volcanes están activos.','Las islas Canarias tienen origen volcánico.'],voc:[['Derretida por el calor','fundida'],['Capa exterior de la Tierra','corteza'],['Salida violenta de lava y gases','erupción']]},
 {n:10,tipo:'Narrativo',t:'La carrera solidaria',x:'El colegio organizó una carrera solidaria para recaudar dinero para un comedor social. Cada alumno buscaba patrocinadores que donaban una cantidad por cada vuelta que diera al circuito. Elena se había lesionado el tobillo y no podía correr, así que se sintió excluida. Sin embargo, su tutor le propuso otra tarea: llevar el recuento de vueltas de toda su clase. Elena se tomó el encargo muy en serio, animó a sus compañeros y apuntó cada vuelta sin equivocarse. Al final se recaudaron mil doscientos euros, y la directora le dio las gracias a Elena delante de todo el colegio.',q:[['¿Para qué se organizó la carrera?',0],['¿Cómo conseguían el dinero los alumnos?',0],['¿Por qué no podía correr Elena?',0],['¿Cómo crees que cambió lo que sentía Elena a lo largo del día?',1],['¿Por qué es importante que todos puedan participar?',1]],vf:['Elena corrió muchas vueltas.','Se recaudaron mil doscientos euros.','El dinero era para un viaje de fin de curso.'],voc:[['Conseguir dinero','recaudar'],['Persona que paga para apoyar algo','patrocinador'],['Apartada, que no participa','excluida']]},
 {n:10,tipo:'Periodístico',t:'Noticia: nace un lince en Andalucía',x:'JAÉN. Los técnicos del programa de conservación del lince ibérico han confirmado el nacimiento de tres crías en Sierra Morena. El lince ibérico es un felino que solo vive en la península ibérica y que hace unos veinte años estuvo a punto de desaparecer: quedaban menos de cien ejemplares. Gracias a la cría en cautividad, a la protección de su hábitat y a la recuperación del conejo, su principal alimento, hoy ya hay más de dos mil linces. Los expertos advierten de que todavía hay peligros, como los atropellos en las carreteras.',q:[['¿Qué ha ocurrido en Sierra Morena?',0],['¿Cuántos linces quedaban hace unos veinte años?',0],['¿Qué medidas han ayudado al lince?',0],['¿Por qué es importante que haya conejos?',1],['¿Qué se podría hacer para evitar los atropellos?',1]],vf:['El lince ibérico vive en toda Europa.','Hoy hay más de dos mil linces.','Los atropellos ya no son un problema.'],voc:[['Animal de la familia del gato','felino'],['Lugar donde vive un animal','hábitat'],['Cada uno de los individuos de una especie','ejemplar']]},
 {n:10,tipo:'Narrativo',t:'El examen',x:'La noche antes del examen de matemáticas, Hugo no podía dormir. Se había pasado la tarde jugando a la consola y no había repasado. A la mañana siguiente, su amigo Pedro le ofreció dejarle copiar. Hugo dudó un momento, pero decidió hacer el examen solo. Contestó lo que sabía y dejó en blanco dos problemas. Al día siguiente sacó un cinco, menos que otras veces. Sin embargo, por la tarde habló con su madre y organizaron un horario de estudio. En el siguiente examen, Hugo sacó un ocho y se sintió orgulloso de haberlo conseguido por sí mismo.',q:[['¿Por qué no podía dormir Hugo?',0],['¿Qué le ofreció Pedro?',0],['¿Qué nota sacó en el primer examen?',0],['¿Por qué se sintió orgulloso al final?',1],['¿Qué habrías hecho tú en el lugar de Hugo?',1]],vf:['Hugo copió en el examen.','Hugo organizó un horario de estudio.','En el segundo examen sacó un cinco.'],voc:[['Volver a estudiar algo','repasar'],['Sin escribir nada','en blanco']]},
 {n:10,tipo:'Expositivo',t:'Los sentidos',x:'Gracias a los sentidos recibimos información de lo que nos rodea. Tenemos cinco: la vista, el oído, el olfato, el gusto y el tacto. Cada uno funciona con un órgano: los ojos, los oídos, la nariz, la lengua y la piel. Los órganos recogen la información y la envían al cerebro a través de los nervios; el cerebro la interpreta y decide cómo debemos reaccionar. Por ejemplo, si tocamos algo muy caliente, la piel avisa al cerebro y apartamos la mano en una fracción de segundo. Cuidar los sentidos es importante: usar gafas de sol, no escuchar música muy alta y mantener una buena higiene.',q:[['¿Para qué sirven los sentidos?',0],['¿Qué órgano corresponde al tacto?',0],['¿Qué hace el cerebro con la información?',0],['Explica con tus palabras qué pasa al tocar algo caliente.',1],['¿Por qué no es bueno escuchar música muy alta?',1]],vf:['Tenemos seis sentidos.','La nariz es el órgano del olfato.','La información llega al cerebro por los nervios.'],voc:[['Parte del cuerpo con una función','órgano'],['Entender, dar sentido','interpretar']]},
 {n:10,tipo:'Narrativo',t:'La estrella de la obra',x:'Lucía había conseguido el papel principal en la obra de teatro de fin de curso. Llevaba semanas ensayando, pero el día del estreno, al ver el salón lleno de familias, se quedó en blanco: no recordaba ni la primera frase. Entonces miró a Daniel, su compañero, que le susurró la primera palabra. Lucía respiró hondo y el resto del texto le salió solo. Al terminar, el público aplaudió de pie. Después, Lucía le dijo a Daniel: «Sin ti no lo habría conseguido». Él sonrió: «Para eso estamos los compañeros».',q:[['¿Qué papel tenía Lucía?',0],['¿Qué le pasó el día del estreno?',0],['¿Cómo la ayudó Daniel?',0],['¿Qué significa «quedarse en blanco»?',1],['¿Qué quiere decir Daniel con su última frase?',1]],vf:['Lucía tenía un papel secundario.','Daniel le susurró la primera palabra.','El público no aplaudió.'],voc:[['Primera representación de una obra','estreno'],['Hablar muy bajito','susurrar'],['Practicar antes de actuar','ensayar']]},
 {n:10,tipo:'Expositivo',t:'Las Capitulaciones de Santa Fe',x:'En abril de 1492, en el campamento de Santa Fe, los Reyes Católicos firmaron con Cristóbal Colón un acuerdo llamado las Capitulaciones de Santa Fe. En él se establecían las condiciones del viaje que Colón quería hacer por el océano Atlántico para llegar a Asia navegando hacia el oeste. Los reyes le concedían títulos como el de almirante y una parte de las riquezas que encontrara. Gracias a ese acuerdo, Colón partió en agosto con tres barcos: la Pinta, la Niña y la Santa María. En octubre llegó a unas islas que los europeos no conocían: era América.',q:[['¿Quiénes firmaron las Capitulaciones?',0],['¿Dónde y cuándo se firmaron?',0],['¿Qué quería hacer Colón?',0],['¿Cómo se llamaban los tres barcos?',0],['¿Por qué crees que este acuerdo fue tan importante para la historia?',1]],vf:['Las Capitulaciones se firmaron en Granada capital.','Colón quería llegar a Asia navegando hacia el oeste.','Colón partió con cinco barcos.'],voc:[['Acuerdo escrito con condiciones','capitulación'],['Jefe de una flota de barcos','almirante']]},
 /* ===== Nivel 11 · 6.º ===== */
 {n:11,tipo:'Narrativo',t:'El último faro',x:'Desde que su padre había enfermado, Mateo se encargaba cada noche de encender el faro de la pequeña isla donde vivían. Era el último faro de la costa que aún funcionaba con un farero; todos los demás eran automáticos. Una mañana llegó una carta de la autoridad portuaria: el faro iba a automatizarse y la familia tendría que mudarse al continente. Mateo sintió que le arrancaban una parte de sí mismo. Aquella última noche, subió los escalones despacio, encendió la luz y se quedó mirando cómo el haz recorría el mar. Un pesquero respondió con tres toques de sirena, la señal de agradecimiento de los marineros. Mateo comprendió que, aunque se marchara, la luz seguiría protegiendo a otros, y que eso era lo verdaderamente importante.',q:[['¿Por qué se encargaba Mateo del faro?',0],['¿Qué decía la carta?',0],['¿Qué significaban los tres toques de sirena?',0],['¿Qué siente Mateo cuando le dicen que tienen que irse? Busca la expresión en el texto.',1],['¿Qué comprende Mateo al final? ¿Estás de acuerdo?',1]],vf:['Todos los faros de la costa funcionaban con farero.','La familia tenía que mudarse al continente.','Nadie respondió a la luz del faro.'],voc:[['Que funciona solo, sin personas','automático'],['Rayo de luz','haz'],['Barco de pesca','pesquero']]},
 {n:11,tipo:'Argumentativo',t:'¿Deberían prohibirse los deberes?',x:'Muchas familias y docentes debaten si los deberes son útiles. Quienes están a favor de mantenerlos argumentan que ayudan a afianzar lo aprendido en clase, crean el hábito de estudio y enseñan responsabilidad. En cambio, quienes están en contra sostienen que el alumnado ya pasa muchas horas en el colegio y que necesita tiempo para jugar, descansar y estar con la familia. Además, señalan que no todos los niños tienen en casa a alguien que pueda ayudarles, lo que puede crear desigualdades. Una postura intermedia propone deberes breves, variados y adaptados, que no ocupen más de media hora al día y que puedan hacerse de forma autónoma.',q:[['¿Sobre qué tema trata el texto?',0],['Escribe dos argumentos a favor de los deberes.',0],['Escribe dos argumentos en contra.',0],['¿Qué propone la postura intermedia?',0],['¿Cuál es tu opinión? Defiéndela con al menos dos razones.',1]],vf:['El texto solo da argumentos a favor de los deberes.','Algunos niños no tienen ayuda en casa.','La postura intermedia propone deberes largos.'],voc:[['Consolidar, hacer más firme','afianzar'],['Diferencias injustas','desigualdades'],['Sin ayuda de otros','autónoma']]},
 {n:11,tipo:'Expositivo',t:'El cambio climático',x:'El clima de la Tierra siempre ha cambiado, pero en los últimos cien años la temperatura media ha subido más rápido que nunca. La causa principal son los gases de efecto invernadero, como el dióxido de carbono, que se liberan al quemar petróleo, carbón y gas. Estos gases retienen el calor en la atmósfera como si fueran una manta. Las consecuencias ya se notan: olas de calor más frecuentes, sequías, deshielo de los polos y subida del nivel del mar. Para frenarlo, los países se han comprometido a reducir sus emisiones y a usar energías renovables, como la solar y la eólica. También cada persona puede contribuir: usar el transporte público, reciclar y no desperdiciar energía.',q:[['¿Qué ha ocurrido con la temperatura en los últimos cien años?',0],['¿Cuál es la causa principal del cambio climático?',0],['Nombra tres consecuencias.',0],['Explica la comparación de los gases con una manta.',1],['¿Qué podríais hacer en el cole para ayudar?',1]],vf:['El clima de la Tierra nunca había cambiado.','La energía eólica es renovable.','El deshielo de los polos hace bajar el nivel del mar.'],voc:[['Capa de gases que rodea la Tierra','atmósfera'],['Gases que se expulsan al aire','emisiones'],['Largo tiempo sin llover','sequía']]},
 {n:11,tipo:'Narrativo',t:'Las dos amigas',x:'Carla y Aisha eran inseparables desde primero. Pero en sexto, Carla empezó a juntarse con un grupo nuevo y a dejar a Aisha de lado. Un día, en el recreo, una chica del grupo se rio de la ropa de Aisha y Carla no dijo nada. Esa tarde, Aisha le escribió una carta en la que le contaba cómo se había sentido. Carla la leyó varias veces. Al día siguiente buscó a Aisha y le pidió perdón: reconoció que había tenido miedo de quedarse sin su nuevo grupo y que eso no justificaba haberse callado. Aisha la perdonó, aunque le dijo que necesitaba tiempo. Poco a poco recuperaron la confianza, y Carla aprendió que una amistad de verdad se demuestra en los momentos difíciles.',q:[['¿Desde cuándo eran amigas?',0],['¿Qué ocurrió en el recreo?',0],['¿Cómo le explicó Aisha a Carla lo que sentía?',0],['¿Por qué crees que Carla no dijo nada en el recreo?',1],['¿Qué significa que «una amistad de verdad se demuestra en los momentos difíciles»?',1]],vf:['Carla defendió a Aisha en el recreo.','Aisha escribió una carta.','Aisha perdonó a Carla, aunque necesitaba tiempo.'],voc:[['Que siempre están juntos','inseparables'],['Dar razones que hagan aceptable algo','justificar'],['Seguridad en otra persona','confianza']]},
 {n:11,tipo:'Biografía',t:'Marie Curie',x:'Marie Curie nació en Varsovia (Polonia) en 1867. En aquella época, las mujeres no podían estudiar en la universidad de su país, así que se trasladó a París, donde estudió Física y Matemáticas con muy pocos recursos. Allí conoció a Pierre Curie, con quien investigó la radiactividad. Juntos descubrieron dos elementos nuevos: el polonio, llamado así en honor a su país, y el radio. Marie fue la primera mujer en ganar un Premio Nobel y la única persona que lo ha ganado en dos ciencias distintas: Física y Química. Durante la Primera Guerra Mundial organizó unidades móviles de rayos X para atender a los heridos. Su esfuerzo abrió el camino a muchas mujeres científicas.',q:[['¿Dónde y cuándo nació Marie Curie?',0],['¿Por qué se fue a estudiar a París?',0],['¿Qué elementos descubrió?',0],['¿Por qué se dice que «abrió el camino» a otras mujeres?',1],['¿Qué cualidades de Marie Curie destacarías?',1]],vf:['Marie Curie estudió en la universidad de Varsovia.','Ganó dos Premios Nobel.','El polonio recibe su nombre de Polonia.'],voc:[['Medios, dinero o material','recursos'],['Que se pueden mover de un sitio a otro','móviles']]},
 {n:11,tipo:'Narrativo',t:'El huerto de la azotea',x:'En el barrio de Daniel no había parques ni zonas verdes, solo bloques de pisos y asfalto. Un día, en clase de Ciencias, aprendieron que las plantas ayudan a limpiar el aire y a refrescar las ciudades. Daniel tuvo una idea: convertir la azotea de su edificio en un huerto. Al principio los vecinos desconfiaban, pero cuando Daniel les presentó un plan con dibujos, presupuesto y turnos de riego, la mayoría aceptó. Utilizaron cajas de madera recicladas y tierra donada por un vivero. Meses después, la azotea estaba llena de tomates, lechugas y flores, y los vecinos, que antes apenas se saludaban, se reunían allí cada tarde.',q:[['¿Cómo era el barrio de Daniel?',0],['¿Qué aprendieron en clase de Ciencias?',0],['¿Cómo convenció Daniel a los vecinos?',0],['¿Qué cambió en la relación entre los vecinos?',1],['¿Qué proyecto parecido se podría hacer en el cole?',1]],vf:['El barrio tenía muchos parques.','Usaron cajas de madera recicladas.','Los vecinos aceptaron sin ver ningún plan.'],voc:[['Tejado plano de un edificio','azotea'],['Cálculo de lo que costará algo','presupuesto'],['Lugar donde se cultivan y venden plantas','vivero']]},
 {n:11,tipo:'Periodístico',t:'Entrevista a una bombera',x:'—¿Por qué decidió ser bombera? —Desde pequeña me gustaba ayudar a los demás y hacer deporte. Cuando vi a una bombera en una charla del colegio, supe que quería dedicarme a esto. —¿Es difícil la preparación? —Sí, hay que aprobar pruebas físicas muy exigentes y estudiar mucho: química, primeros auxilios, construcción… —¿Qué es lo más duro de su trabajo? —Las situaciones en las que no podemos llegar a tiempo. Pero también hay momentos muy bonitos, como cuando rescatamos a alguien. —¿Qué consejo daría a los niños? —Que sepan qué hacer ante un incendio: salir agachados, no usar el ascensor y llamar al 112.',q:[['¿Qué tipo de texto es? ¿Cómo lo sabes?',0],['¿Cuándo supo que quería ser bombera?',0],['¿Qué hay que estudiar para ser bombero o bombera?',0],['¿Por qué crees que hay que salir agachados en un incendio?',1],['Escribe una pregunta más que te gustaría hacerle.',1]],vf:['Para ser bombera no hace falta estudiar.','En un incendio no se debe usar el ascensor.','El teléfono de emergencias es el 112.'],voc:[['Que piden mucho esfuerzo','exigentes'],['Salvar a alguien de un peligro','rescatar']]},
 {n:11,tipo:'Narrativo',t:'La decisión de Omar',x:'Omar llevaba meses ahorrando para comprarse unas zapatillas de fútbol. Cuando por fin tuvo el dinero, fue con su padre a la tienda. Por el camino pasaron junto a una protectora de animales que pedía ayuda: no tenían pienso para el invierno. Omar se quedó pensativo. En la tienda, se probó las zapatillas, pero antes de pagar le dijo a su padre que quería volver a la protectora. Donó la mitad de sus ahorros y se compró unas zapatillas más sencillas. Esa noche le costó dormir pensando si había hecho bien, pero al día siguiente la protectora publicó una foto de los perros comiendo con un mensaje de agradecimiento, y Omar supo que no se había equivocado.',q:[['¿Para qué ahorraba Omar?',0],['¿Qué necesitaba la protectora?',0],['¿Qué decidió hacer con su dinero?',0],['¿Por qué le costó dormir esa noche?',1],['¿Te parece buena su decisión? Explica por qué.',1]],vf:['Omar se compró las zapatillas más caras.','Donó la mitad de sus ahorros.','La protectora no le dio las gracias.'],voc:[['Comida para animales','pienso'],['Asociación que cuida animales abandonados','protectora'],['Dinero guardado','ahorros']]}
];
LZ.TX = (LZ.TX||[]).concat(T);
LZ.NIVELES.push({n:9,nom:'Textos III',curso:'4.º de Primaria',textos:9},{n:10,nom:'Textos IV',curso:'5.º de Primaria',textos:10},{n:11,nom:'Textos V',curso:'6.º de Primaria',textos:11});
})();
/* Fichas para 4.º, 5.º y 6.º (nivel de trabajo 6, 7 y 8) */
(function(){
'use strict';
var CQ = window.CQ, H = CQ.H, A = CQ.A, dib = CQ.dib;
var MIN = CQ.MIN, R = CQ.REGLAS;
var LL = function(x){ return x.LL||x.L; };
var CU = [['DM','#334155'],['UM','#eab308'],['C','#16a34a'],['D','#dc2626'],['U','#2563eb']];
var NOMBRES=['Ana','Leo','Sara','Hugo','Lucía','Omar','Nora','Iker','Aya','Pablo','Rocío','Adam'];

/* ===================== MATEMÁTICAS ===================== */
A.numGrandes = function(x){ var r=x.r, L=LL(x), max=L>=8?999999:99999, ks=L>=8?[['CM','#334155']].concat(CU):CU, ns=[];
  for(var i=0;i<4;i++) ns.push(1000+r.int(max-1000));
  var cab=ks.map(function(k){return '<th style="color:'+k[1]+'">'+k[0]+'</th>';}).join('');
  var t1='<table class="cdu"><tr><th>Número</th>'+cab+'</tr>'+ns.map(function(n){return '<tr><td class="n">'+n.toLocaleString('es-ES')+'</td>'+ks.map(function(){return '<td></td>';}).join('')+'</tr>';}).join('')+'</table>';
  var red=[]; for(var j=0;j<6;j++){ var n=100+r.int(9900); red.push('<tr><td class="n">'+n.toLocaleString('es-ES')+'</td><td></td><td></td></tr>'); }
  var lect=[]; for(var k=0;k<3;k++){ var m=1000+r.int(max-1000); lect.push('<div class="preg">'+m.toLocaleString('es-ES')+H.pauta(1)+'</div>'); }
  return {tit:'Números grandes: descompongo, redondeo y escribo', acc:'escribe', body:'<div class="sub">Coloca cada cifra en su casilla</div>'+t1+
    '<div class="sub" style="margin-top:14px">Redondea</div><table class="cdu"><tr><th>Número</th><th>A las decenas</th><th>A las centenas</th></tr>'+red.slice(0,4).join('')+'</table>'+
    '<div class="sub" style="margin-top:14px">Escribe con letras</div>'+lect.join(''),
    nota:'Para redondear, mira la cifra de la derecha: si es 5 o más, se sube; si es menor que 5, se queda igual.'};
};
function opV(a,b,s,filasExtra){ var w=Math.max(String(a).length,String(b).length)+1, la=String(a).padStart(w,' '), lb=String(b).padStart(w,' ');
  var fila=function(t,sig){ return '<tr><td class="sg">'+(sig||'')+'</td>'+t.split('').map(function(c){return '<td>'+(c===' '?'':c)+'</td>';}).join('')+'</tr>'; };
  var vac=function(){ return '<tr class="res"><td></td>'+Array.from({length:w+1},function(){return '<td></td>';}).join('')+'</tr>'; };
  var extra=''; for(var i=0;i<(filasExtra||0);i++) extra+='<tr><td></td>'+Array.from({length:w+1},function(){return '<td style="border-bottom:1px dashed #cbd5e1"></td>';}).join('')+'</tr>';
  return '<table class="opv">'+fila(' '+la)+fila(' '+lb,s)+extra+vac()+'</table>'; }
A.multiplicar = function(x){ var r=x.r, L=LL(x), it=[];
  for(var i=0;i<6;i++){ var a=L>=7?100+r.int(900):20+r.int(980), b=L>=7||i>=3?11+r.int(88):2+r.int(8); if(i===5) a=Number(String(a).slice(0,1)+'0'+String(a).slice(-1)); it.push(opV(a,b,'×',b>9?2:0)); }
  var m10=[]; for(var k=0;k<6;k++){ var n=2+r.int(98), f=r.pick([10,100,1000]); m10.push('<div class="cmp">'+n+' × '+f+' = <span class="cuadro" style="width:90px;height:40px"></span></div>'); }
  return {tit:'Multiplico', acc:'cuenta', body:H.grid(it,3,18)+'<div class="sub" style="margin-top:12px">Por 10, 100 y 1000: añade ceros</div>'+H.grid(m10,2,12),
    nota:'Con dos cifras: primero se multiplica por las unidades, después por las decenas dejando un hueco a la derecha, y al final se suma.'};
};
A.dividir = function(x){ var r=x.r, L=LL(x), it=[];
  for(var i=0;i<6;i++){ var d=L>=8&&i>=4?11+r.int(30):2+r.int(8), D=d*(5+r.int(L>=7?120:60))+(i%2?r.int(d):0);
    it.push('<table class="div"><tr><td class="dd">'+D+'</td><td class="ds">'+d+'</td></tr><tr><td class="hueco-div"></td><td class="cc"></td></tr></table><div class="mini">'+D+' = '+d+' × ___ + ___</div>'); }
  return {tit:'Divido y compruebo', acc:'cuenta', body:H.grid(it.map(function(t){return H.cel(t,'border:2px solid #e2e8f0;border-radius:12px;padding:10px');}),3,16)+
    H.caja('<div class="sub">Recuerda</div><div style="text-align:center">Dividendo = divisor × cociente + resto &nbsp;·&nbsp; El resto siempre es menor que el divisor. &nbsp;·&nbsp; Si el resto es 0, la división es <b>exacta</b>.</div>','margin-top:14px'),
    nota:'Cada división se comprueba multiplicando el divisor por el cociente y sumando el resto: tiene que salir el dividendo.'};
};
A.problemas2 = function(x){ var r=x.r, L=LL(x), ps=[], n=function(){return r.pick(NOMBRES);};
  var tpl=[function(){var a=3+r.int(6),b=4+r.int(9),c=2+r.int(9);return n()+' compra '+a+' cuadernos a '+b+' € cada uno y una mochila de '+(c*3)+' €. ¿Cuánto gasta en total?';},
    function(){var a=120+r.int(300),b=20+r.int(60),c=10+r.int(40);return 'Un autobús sale con '+a+' viajeros. En la primera parada bajan '+b+' y suben '+c+'. ¿Cuántos viajeros lleva ahora?';},
    function(){var a=4+r.int(6),b=12+r.int(13),c=10+r.int(30);return 'En el cole hay '+a+' clases de '+b+' alumnos. Si '+c+' alumnos van de excursión, ¿cuántos se quedan?';},
    function(){var a=(2+r.int(5))*6;return n()+' tiene '+a+' cromos. Regala la mitad a su hermano y reparte el resto entre 3 amigos a partes iguales. ¿Cuántos recibe cada amigo?';},
    function(){var a=3+r.int(5),b=2+r.int(4);return 'Una caja tiene '+a+' paquetes y cada paquete '+b+' docenas de huevos. ¿Cuántos huevos hay en la caja?';},
    function(){var a=200+r.int(500);return 'Un ciclista recorre '+a+' km en una semana. Si cada día recorre lo mismo, ¿cuántos km hace al día? ¿Y en 3 semanas?';}];
  r.take(tpl,4).forEach(function(f,i){ ps.push(H.caja('<div class="texto" style="margin:0 0 8px;font-size:17px">'+(i+1)+'. '+f()+'</div><div class="prob"><div><b>Datos</b></div><div><b>Operaciones</b></div><div><b>Solución</b></div></div>','margin-bottom:10px')); });
  return {tit:'Problemas de dos operaciones', acc:'piensa', body:ps.join(''), nota:'Plan: 1) ¿qué me preguntan?, 2) ¿qué necesito saber antes?, 3) primera operación, 4) segunda operación, 5) ¿tiene sentido la solución?'};
};
A.fracciones2 = function(x){ var r=x.r, it=[], cmp=[], q=[];
  for(var i=0;i<6;i++){ var d=r.pick([2,3,4,5,6,8,10]), n=1+r.int(d-1), t=d*(2+r.int(6)); it.push('<div class="cmp"><span class="frac" style="font-size:22px"><span>'+n+'</span><span>'+d+'</span></span> de '+t+' = <span class="cuadro" style="width:60px;height:40px"></span></div>'); }
  for(var j=0;j<6;j++){ var dd=r.pick([4,5,6,8,10]), a=1+r.int(dd-1), b=1+r.int(dd-1); cmp.push('<div class="cmp"><span class="frac"><span>'+a+'</span><span>'+dd+'</span></span><span class="circ" style="width:42px;height:42px"></span><span class="frac"><span>'+b+'</span><span>'+dd+'</span></span></div>'); }
  ['tres cuartos','dos quintos','cinco octavos','un medio'].forEach(function(t){ q.push('<div class="preg">'+t+': <span class="cuadro" style="width:44px;height:52px"></span></div>'); });
  return {tit:'Fracciones: de un número, comparar y escribir', acc:'cuenta', body:'<div class="sub">Calcula la fracción de un número</div>'+H.grid(it,2,12)+'<div class="sub" style="margin-top:12px">Compara con &gt;, &lt; o =</div>'+H.grid(cmp,3,12)+'<div class="sub" style="margin-top:12px">Escribe en número</div>'+H.grid(q,2,10),
    nota:'Para calcular 3/4 de 20: divido 20 entre 4 (abajo) y multiplico por 3 (arriba). Con el mismo denominador, es mayor la que tiene el numerador mayor.'};
};
A.medidas = function(x){ var r=x.r, L=LL(x), it=[], u=[['km','m',1000],['m','cm',100],['cm','mm',10],['kg','g',1000],['l','ml',1000],['m','mm',1000]];
  for(var i=0;i<8;i++){ var c=r.pick(u), n=1+r.int(9), inv=r.int(2); it.push('<div class="cmp">'+(inv?(n*c[2])+' '+c[1]+' = <span class="cuadro" style="width:70px;height:40px"></span> '+c[0]:n+' '+c[0]+' = <span class="cuadro" style="width:80px;height:40px"></span> '+c[1])+'</div>'); }
  var esc='<div class="escalera">'+['km','hm','dam','m','dm','cm','mm'].map(function(e,i){return '<span style="margin-top:'+(i*10)+'px">'+e+'</span>';}).join('')+'</div>';
  return {tit:'Unidades de medida: convierto', acc:'cuenta', body:esc+'<div class="mini" style="text-align:center">Bajar un escalón: × 10 · Subir un escalón: ÷ 10</div>'+H.grid(it,2,14)+
    H.caja('<div class="sub">Problema</div><div class="texto" style="font-size:17px;margin:0">'+r.pick(NOMBRES)+' recorre cada día 1 km y 250 m para ir al cole. ¿Cuántos metros recorre en una semana de clase (5 días)?</div><div style="height:90px"></div>','margin-top:12px'),
    nota:'Usad objetos reales: una botella de 1 litro, un paquete de 1 kg, la regla para los cm y mm.'};
};
A.perimetroArea = function(x){ var r=x.r, it=[];
  for(var i=0;i<4;i++){ var w=2+r.int(6), h=2+r.int(4), cs=22, svg='<svg viewBox="0 0 '+(9*cs)+' '+(7*cs)+'" width="'+(9*cs)+'" height="'+(7*cs)+'">';
    for(var X=0;X<=9;X++) svg+='<line x1="'+X*cs+'" y1="0" x2="'+X*cs+'" y2="'+7*cs+'" stroke="#e2e8f0"/>'; for(var Y=0;Y<=7;Y++) svg+='<line x1="0" y1="'+Y*cs+'" x2="'+9*cs+'" y2="'+Y*cs+'" stroke="#e2e8f0"/>';
    svg+='<rect x="'+cs+'" y="'+cs+'" width="'+w*cs+'" height="'+h*cs+'" fill="'+['#bfdbfe','#fde68a','#bbf7d0','#fbcfe8'][i]+'" stroke="#1e293b" stroke-width="2.5"/></svg>';
    it.push(H.cel(svg+'<div class="cmp" style="font-size:16px">Perímetro: <span class="cuadro" style="width:56px;height:32px"></span> u &nbsp; Área: <span class="cuadro" style="width:56px;height:32px"></span> u²</div>','border:2px solid #e2e8f0;border-radius:12px;padding:8px')); }
  return {tit:'Perímetro y área', acc:'cuenta', body:H.grid(it,2,14)+H.caja('<div class="sub">Recuerda</div><div style="text-align:center"><b>Perímetro</b>: suma de todos los lados (el borde). &nbsp; <b>Área</b>: cuadraditos que hay dentro (largo × ancho).</div>','margin-top:12px')+
    H.caja('<div class="sub">Problema</div><div class="texto" style="font-size:17px;margin:0">Un huerto rectangular mide 8 m de largo y 5 m de ancho. ¿Cuántos metros de valla hacen falta para rodearlo? ¿Cuántos metros cuadrados tiene?</div><div style="height:80px"></div>','margin-top:10px'),
    nota:'Que repase el perímetro con un color y coloree el área con otro: así ve la diferencia.'};
};
A.tiempo2 = function(x){ var r=x.r, eq=[], d=[];
  [['1 hora','minutos'],['2 horas','minutos'],['1 minuto','segundos'],['media hora','minutos'],['un cuarto de hora','minutos'],['1 día','horas'],['1 semana','días'],['1 año','meses']].forEach(function(e){ eq.push('<div class="cmp">'+e[0]+' = <span class="cuadro" style="width:60px;height:38px"></span> '+e[1]+'</div>'); });
  for(var i=0;i<3;i++){ var h=8+r.int(8), m=r.pick([0,15,30,45]), dur=r.pick([45,75,90,105,130]); d.push('<div class="preg">'+(i+1)+'. Una actividad empieza a las '+h+':'+String(m).padStart(2,'0')+' y dura '+dur+' minutos. ¿A qué hora termina?'+H.pauta(1)+'</div>'); }
  var dias=['L','M','X','J','V','S','D'], cal='<table class="cal"><tr>'+dias.map(function(q){return '<th>'+q+'</th>';}).join('')+'</tr>', ini=r.int(7), n=1;
  for(var f=0;f<6&&n<=31;f++){ cal+='<tr>'; for(var c=0;c<7;c++){ cal+='<td>'+((f>0||c>=ini)&&n<=31?n++:'')+'</td>'; } cal+='</tr>'; } cal+='</table>';
  return {tit:'El tiempo: equivalencias, duraciones y calendario', acc:'cuenta', body:H.grid(eq,2,10)+'<div class="sub" style="margin-top:10px">Duraciones</div>'+d.join('')+
    '<div class="fila" style="gap:16px;align-items:flex-start;margin-top:8px">'+cal+'<div style="flex:1"><div class="preg">¿Qué día de la semana es el 1?'+H.pauta(1)+'</div><div class="preg">¿Cuántos lunes tiene el mes?'+H.pauta(1)+'</div><div class="preg">Si hoy es día 12, ¿qué día será dentro de 10 días?'+H.pauta(1)+'</div></div></div>',
    nota:'Para calcular duraciones, contad primero las horas completas y después los minutos. Usad un reloj de juguete si hace falta.'};
};
A.graficos = function(x){ var r=x.r, cats=r.pick([['Fútbol','Baloncesto','Natación','Baile','Ajedrez'],['Lunes','Martes','Miércoles','Jueves','Viernes'],['Manzana','Plátano','Naranja','Fresa','Pera']]), v=cats.map(function(){return 2+r.int(9);});
  var W=420,Hh=220, bw=W/cats.length, svg='<svg viewBox="-34 -10 '+(W+44)+' '+(Hh+44)+'" width="'+(W+44)+'" height="'+(Hh+44)+'">';
  for(var g=0;g<=10;g+=2){ var y=Hh-g*Hh/10; svg+='<line x1="0" y1="'+y+'" x2="'+W+'" y2="'+y+'" stroke="#e2e8f0"/><text x="-8" y="'+(y+4)+'" text-anchor="end" font-size="12">'+g+'</text>'; }
  cats.forEach(function(c,i){ var h=v[i]*Hh/10; svg+='<rect x="'+(i*bw+bw*0.2)+'" y="'+(Hh-h)+'" width="'+bw*0.6+'" height="'+h+'" fill="#60a5fa"/><text x="'+(i*bw+bw/2)+'" y="'+(Hh+16)+'" text-anchor="middle" font-size="12">'+c+'</text>'; });
  svg+='<line x1="0" y1="0" x2="0" y2="'+Hh+'" stroke="#1e293b" stroke-width="2"/><line x1="0" y1="'+Hh+'" x2="'+W+'" y2="'+Hh+'" stroke="#1e293b" stroke-width="2"/></svg>';
  var mx=cats[v.indexOf(Math.max.apply(null,v))];
  var q=['¿Qué tiene el valor más alto?','¿Cuántos hay en total?','¿Cuál es la diferencia entre el más alto y el más bajo?','Calcula la media (suma ÷ número de datos).'];
  var datos=r.pick([['Rojo','Azul','Verde','Amarillo'],['Perro','Gato','Pez','Pájaro']]), dv=datos.map(function(){return 1+r.int(9);});
  return {tit:'Leo y construyo gráficos', acc:'lee', body:'<div style="text-align:center">'+svg+'</div>'+q.map(function(z,i){return '<div class="preg">'+(i+1)+'. '+z+H.pauta(1)+'</div>';}).join('')+
    H.caja('<div class="sub">Construye un gráfico de barras con estos datos: '+datos.map(function(d,i){return d+' '+dv[i];}).join(' · ')+'</div><div class="dibujo-hueco" style="height:170px;background-image:linear-gradient(#e2e8f0 1px,transparent 1px);background-size:100% 17px"></div>','margin-top:8px'),
    nota:'En un gráfico siempre miramos el título, lo que hay en cada eje y la escala. La media se calcula sumando todos los datos y dividiendo entre cuántos hay.'};
};
A.logica = function(x){ var r=x.r, n=r.take(NOMBRES,3);
  var acertijos=[n[0]+' es más alto que '+n[1]+'. '+n[1]+' es más alto que '+n[2]+'. ¿Quién es el más bajo?','Tengo un número de dos cifras. Mis cifras suman 9 y la de las decenas es el doble de la de las unidades. ¿Qué número soy?',n[0]+', '+n[1]+' y '+n[2]+' tienen un perro, un gato y un pez. '+n[0]+' no tiene perro. '+n[1]+' tiene el gato. ¿Qué mascota tiene cada uno?','Si ayer fue martes, ¿qué día será pasado mañana?'];
  var sud=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]], hue=r.take(Array.from({length:16},function(_,i){return i;}),9), tab='<table class="sudoku">';
  for(var i=0;i<4;i++){ tab+='<tr>'; for(var j=0;j<4;j++){ var k=i*4+j; tab+='<td>'+(hue.indexOf(k)>=0?'':sud[i][j])+'</td>'; } tab+='</tr>'; } tab+='</table>';
  var ser=[]; for(var s=0;s<3;s++){ var a=r.int(10)+1, p=r.pick([[2,'×'],[3,'+'],[5,'+']]), v=[a]; for(var t=1;t<6;t++) v.push(p[1]==='×'?v[t-1]*p[0]:v[t-1]+p[0]); ser.push('<div class="cmp">'+v.slice(0,4).join(', ')+', <span class="cuadro" style="width:60px;height:36px"></span>, <span class="cuadro" style="width:60px;height:36px"></span> &nbsp; Regla: <i class="lin" style="max-width:140px"></i></div>'); }
  return {tit:'Razonamiento lógico', acc:'piensa', body:acertijos.map(function(a,i){return '<div class="preg">'+(i+1)+'. '+a+H.pauta(1)+'</div>';}).join('')+'<div class="fila" style="gap:24px;align-items:flex-start;margin-top:8px"><div><div class="sub">Sudoku: del 1 al 4 sin repetir en filas, columnas ni cuadrados</div>'+tab+'</div><div style="flex:1"><div class="sub">Descubre la regla y continúa</div>'+ser.join('')+'</div></div>',
    nota:'Animad a dibujar o hacer una tabla para organizar los datos de los acertijos.'};
};
A.agenda = function(x){ var dias=['Lunes','Martes','Miércoles','Jueves','Viernes'];
  return {tit:'Me organizo: mi agenda de la semana', acc:'escribe', body:'<table class="registro"><tr><th>Día</th><th>Deberes y tareas</th><th>Exámenes / entregas</th><th>Material que necesito</th><th>✔</th></tr>'+dias.map(function(d){return '<tr><td><b>'+d+'</b></td><td></td><td></td><td></td><td></td></tr>';}).join('')+'</table>'+
    H.caja('<div class="sub">Mi plan de estudio para el próximo examen</div><div class="fila" style="gap:10px">Asignatura: <i class="lin"></i> Fecha: <i class="lin"></i></div>'+H.pauta(3),'margin-top:12px')+
    H.caja('<div class="sub">Antes de cerrar la mochila compruebo…</div><div class="check">☐ Agenda &nbsp; ☐ Libros de mañana &nbsp; ☐ Cuadernos &nbsp; ☐ Estuche completo &nbsp; ☐ Deberes hechos &nbsp; ☐ Notas para casa</div>','margin-top:12px'),
    nota:'Revisad juntos la agenda cada día al terminar. En el instituto habrá más profesores y materias: organizarse es clave.'};
};

/* ===================== LENGUA ===================== */
A.hechoOpinion = function(x){ var r=x.r, fr=r.shuf([['Granada está en Andalucía.','H'],['El fútbol es el deporte más divertido.','O'],['El agua hierve a 100 grados.','H'],['Los lunes son los peores días de la semana.','O'],['La Alhambra es un monumento de Granada.','H'],['El chocolate está riquísimo.','O'],['Las abejas fabrican miel.','H'],['Leer es más aburrido que ver la tele.','O'],['El curso tiene tres trimestres.','H'],['Creo que mañana lloverá.','O']]);
  return {tit:'¿Es un hecho o una opinión?', acc:'piensa', body:fr.map(function(f){return '<div class="fila" style="justify-content:space-between;margin:8px 0;padding:6px 10px;background:#f8fafc;border-radius:10px"><span class="preg" style="margin:0">'+f[0]+'</span><span class="sino"><span>H</span><span>O</span></span></div>';}).join('')+
    H.caja('<div class="sub">Escribe un hecho y una opinión sobre tu colegio</div>'+H.pauta(2),'margin-top:12px'),
    nota:'Un hecho se puede comprobar; una opinión es lo que alguien piensa o siente. Pistas de opinión: «creo», «me parece», «el mejor», «el peor». Soluciones: '+fr.map(function(f){return f[1];}).join(' ')+'.'};
};
A.esquema = function(x){ var r=x.r, t=r.pick((CQ.LZ&&CQ.LZ.TX||[]).filter(function(q){return q.tipo==='Expositivo';}));
  if(!t) return A.ideaPrincipal(x);
  return {tit:'Hago un esquema: «'+t.t+'»', acc:'escribe', body:'<div class="texto" style="font-size:17px">'+t.x+'</div>'+
    '<div class="mapa"><div class="mc-tema">'+t.t+'</div><div class="mc-ramas">'+[1,2,3].map(function(){return '<div class="mc-rama"><i class="lin"></i><div class="mc-sub"><i class="lin"></i><i class="lin"></i></div></div>';}).join('')+'</div></div>'+
    H.caja('<div class="sub">Resumen en tres o cuatro líneas</div>'+H.pauta(3),'margin-top:10px'),
    nota:'Pasos: 1) subraya la idea principal de cada parte, 2) ponla en una rama del esquema, 3) debajo, los detalles importantes, 4) con el esquema, escribe el resumen.'};
};
A.acentuacion = function(x){ var r=x.r, w=r.shuf([['camion','camión','aguda'],['arbol','árbol','llana'],['pajaro','pájaro','esdrújula'],['cafe','café','aguda'],['lapiz','lápiz','llana'],['musica','música','esdrújula'],['mesa','mesa','llana'],['reloj','reloj','aguda'],['telefono','teléfono','esdrújula'],['azucar','azúcar','llana'],['sofa','sofá','aguda'],['libro','libro','llana']]).slice(0,10);
  return {tit:'Acentuación: agudas, llanas y esdrújulas', acc:'escribe', body:H.caja('<div style="text-align:center"><b>Agudas</b>: fuerza en la última sílaba; tilde si acaban en vocal, n o s. &nbsp; <b>Llanas</b>: en la penúltima; tilde si NO acaban en vocal, n o s. &nbsp; <b>Esdrújulas</b>: en la antepenúltima; siempre con tilde.</div>')+
    '<table class="registro" style="margin-top:12px"><tr><th>Palabra</th><th>Sílabas</th><th>Tipo</th><th>¿Lleva tilde? Escríbela bien</th></tr>'+w.map(function(p){return '<tr><td class="n" style="font-size:20px">'+p[0]+'</td><td></td><td></td><td></td></tr>';}).join('')+'</table>',
    nota:'Soluciones: '+w.map(function(p){return p[1]+' ('+p[2]+')';}).join(', ')+'.'};
};
A.puntuacion = function(x){ var r=x.r, t=r.pick([['el sábado fuimos al campo mi hermana llevó una pelota mi padre preparó bocadillos y mi madre trajo fruta cuando llegamos empezó a llover qué mala suerte','El sábado fuimos al campo. Mi hermana llevó una pelota, mi padre preparó bocadillos y mi madre trajo fruta. Cuando llegamos, empezó a llover. ¡Qué mala suerte!'],['dónde están mis zapatillas preguntó Pablo mamá respondió están debajo de la cama Pablo las buscó y las encontró','—¿Dónde están mis zapatillas? —preguntó Pablo. Mamá respondió: —Están debajo de la cama. Pablo las buscó y las encontró.']]);
  return {tit:'Pongo los signos de puntuación', acc:'escribe', body:H.caja('<div class="sub">Este texto no tiene mayúsculas ni signos. Escríbelo bien: . , ¿? ¡! : —</div><div class="texto" style="font-size:19px">'+t[0]+'</div>'+H.pauta(6))+
    H.caja('<div class="sub">Recuerda</div><div style="text-align:center">Punto: al terminar una idea · Coma: en enumeraciones y pausas · ¿? y ¡! se abren y se cierran · Raya (—): cuando habla un personaje</div>','margin-top:10px'),
    nota:'Solución: '+t[1]};
};
A.polisemia = function(x){ var r=x.r, p=r.take([['banco','para sentarse / para guardar dinero'],['hoja','de un árbol / de papel'],['gato','animal / herramienta del coche'],['planta','vegetal / piso de un edificio'],['carta','para escribir / de la baraja'],['sierra','herramienta / montañas'],['cola','de un animal / fila de personas'],['ratón','animal / del ordenador'],['llama','animal / fuego']],5);
  return {tit:'Palabras con varios significados', acc:'escribe', body:p.map(function(q){return H.caja('<div class="sub" style="text-align:left">'+q[0]+' <small style="color:#64748b;font-weight:400">('+q[1]+')</small></div><div class="mini" style="text-align:left">Escribe una frase con cada significado</div>'+H.pauta(2),'margin-bottom:8px');}).join(''),
    nota:'Son palabras polisémicas: se escriben igual pero significan cosas distintas. El contexto (la frase) nos dice cuál es.'};
};
A.figurado = function(x){ var r=x.r, e=r.take([['Estar en las nubes','Estar distraído'],['Tomar el pelo','Engañar en broma'],['Costar un ojo de la cara','Ser muy caro'],['Ser pan comido','Ser muy fácil'],['Meter la pata','Equivocarse'],['Echar una mano','Ayudar'],['Tener la cabeza en otra parte','No prestar atención'],['Dormir como un tronco','Dormir profundamente']],6), der=r.shuf(e.map(function(q){return q[1];}));
  return {tit:'Lenguaje figurado: ¿qué quiere decir?', acc:'une', body:'<div class="parejas">'+e.map(function(q,i){return '<div class="fila par"><span class="preg" style="margin:0;width:46%">'+q[0]+'</span>'+H.punto+'<span class="hueco"></span>'+H.punto+'<span class="preg" style="margin:0;width:36%;text-align:right">'+der[i]+'</span></div>';}).join('')+'</div>'+
    H.caja('<div class="sub">Escribe una frase usando dos de estas expresiones</div>'+H.pauta(2),'margin-top:12px'),
    nota:'En el lenguaje figurado las palabras no significan lo que dicen al pie de la letra. Representadlas con gestos: ¡es divertido!'};
};
A.conectores = function(x){ var r=x.r, t='___ , preparamos la mochila con agua y bocadillos. ___ , salimos hacia la sierra en autobús. El camino era largo; ___ , nadie se quejó. A mitad de la subida empezó a hacer frío, ___ nos pusimos los abrigos. ___ , llegamos a la cima y vimos todo el valle. ___ , fue una excursión inolvidable.';
  var con=['Primero','Después','sin embargo','por eso','Finalmente','En resumen'];
  return {tit:'Uso conectores para unir ideas', acc:'escribe', body:H.caja('<div class="fila" style="gap:10px;flex-wrap:wrap;justify-content:center">'+r.shuf(con).map(function(c){return '<span class="tarjeta">'+c+'</span>';}).join('')+'</div>')+'<div class="texto" style="font-size:19px;line-height:2.1">'+t.replace(/___/g,'<i class="lin" style="max-width:150px;display:inline-block"></i>')+'</div>'+
    H.caja('<div class="sub">Escribe un párrafo sobre tu fin de semana usando al menos cuatro conectores</div>'+H.pauta(5),'margin-top:10px'),
    nota:'Orden: primero, después, luego, finalmente · Contraste: sin embargo, pero · Causa y consecuencia: porque, por eso, así que · Cierre: en resumen, en conclusión. Solución: '+con.join(', ')+'.'};
};
A.expositivo = function(x){ var r=x.r, tema=r.pick(['Un animal que me guste','Mi deporte favorito','Un lugar de Andalucía','Un invento importante']);
  return {tit:'Escribo un texto expositivo: «'+tema+'»', acc:'escribe', body:'<div class="plan vert"><div><b>Título</b><i class="lin"></i></div><div><b>Introducción</b><small>¿Qué es? Una definición</small><i class="lin"></i></div><div><b>Subtítulo 1 y desarrollo</b><small>Características, con un ejemplo</small><i class="lin"></i><i class="lin"></i></div><div><b>Subtítulo 2 y desarrollo</b><small>Otros datos interesantes</small><i class="lin"></i><i class="lin"></i></div><div><b>Conclusión y fuente</b><small>¿Por qué es importante? ¿Dónde lo he consultado?</small><i class="lin"></i></div></div>'+H.pauta(4),
    nota:'Un texto expositivo informa con datos, no con opiniones. Primero se planifica con el esquema y después se redacta.'};
};
A.apuntes = function(x){ var r=x.r, t=r.pick((CQ.LZ&&CQ.LZ.TX||[]).filter(function(q){return q.tipo==='Expositivo'&&q.n>=9;}))||{t:'El agua',x:''};
  return {tit:'Tomo apuntes: «'+t.t+'»', acc:'escucha', body:'<div class="cornell"><div class="c-izq"><b>Palabras clave</b></div><div class="c-der"><b>Mis apuntes</b></div><div class="c-res"><b>Resumen</b></div></div><div class="guion"><b>El adulto lee en voz alta (dos veces, despacio):</b><p>'+t.x+'</p></div>',
    nota:'No se copia todo: solo palabras clave y frases cortas. Se pueden usar abreviaturas (q = que, x = por, + = más).'};
};
A.digital = function(x){ var r=x.r, net=r.shuf([['Escribir todo en MAYÚSCULAS para que se note más.','✗'],['Saludar y despedirse en los mensajes.','✓'],['Compartir fotos de compañeros sin su permiso.','✗'],['Pensar antes de publicar algo.','✓'],['Dar mi dirección a alguien que no conozco.','✗'],['Contrastar la información en varias páginas.','✓'],['Usar contraseñas seguras y no compartirlas.','✓'],['Creerme todo lo que leo en internet.','✗']]);
  return {tit:'Comunicación digital: navego con cabeza', acc:'piensa', body:'<div class="sub">¿Está bien (✓) o mal (✗)?</div>'+net.map(function(n){return '<div class="fila" style="justify-content:space-between;margin:6px 0;padding:6px 10px;background:#f8fafc;border-radius:10px"><span class="preg" style="margin:0">'+n[0]+'</span><span class="sino"><span>✓</span><span>✗</span></span></div>';}).join('')+
    H.caja('<div class="sub">¿Es fiable esta página? Mi lista de comprobación</div><div class="check">☐ ¿Quién la ha escrito? &nbsp; ☐ ¿Es una institución, un experto o un periódico conocido? &nbsp; ☐ ¿Tiene fecha reciente? &nbsp; ☐ ¿Lo dicen también otras páginas? &nbsp; ☐ ¿Quiere venderme algo?</div>','margin-top:10px')+
    H.caja('<div class="sub">Escribe un correo a tu tutor o tutora pidiendo información sobre un trabajo (con saludo, mensaje y despedida)</div>'+H.pauta(4),'margin-top:10px'),
    nota:'Soluciones: '+net.map(function(n){return n[1];}).join(' ')+'.'};
};
var PARES_T=[['Noticia','El Ayuntamiento ha instalado veinte papeleras de reciclaje en el parque. Según los datos municipales, el año pasado se recogieron dos toneladas de envases en la zona.','Carta de un vecino','¡Por fin! Llevábamos años pidiendo papeleras. Aun así, creo que son pocas y que deberían poner también fuentes. El parque es de todos y merece cuidarse más.'],
 ['Texto informativo','El zumo de naranja natural contiene vitamina C, pero también azúcar. Los expertos recomiendan comer la fruta entera, porque tiene fibra y sacia más.','Anuncio','¡Nuevo ZUMOSOL! El zumo más rico del mundo. Con él tendrás energía para todo el día. ¡Tus amigos ya lo beben! Cómpralo hoy con un 20 % de descuento.'],
 ['Noticia','Esta semana se han registrado temperaturas de hasta 42 grados en la provincia. Sanidad recomienda beber agua, evitar el sol en las horas centrales y no hacer deporte al mediodía.','Mensaje en una red social','¡Qué calor más insoportable! Esto es lo peor del verano. Yo creo que deberían cerrar los colegios en junio, porque así no se puede aprender nada.']];
A.compararTextos = function(x){ var p=x.r.pick(PARES_T); return {tit:'Comparo dos textos sobre el mismo tema', acc:'lee', body:'<div class="fila" style="gap:12px;align-items:stretch"><div class="texto" style="flex:1;font-size:16px;margin:0"><b>Texto A · '+p[0]+'</b><br>'+p[1]+'</div><div class="texto" style="flex:1;font-size:16px;margin:0"><b>Texto B · '+p[2]+'</b><br>'+p[3]+'</div></div>'+
    '<table class="registro" style="margin-top:12px"><tr><th></th><th>Texto A</th><th>Texto B</th></tr><tr><td><b>¿Quién lo escribe?</b></td><td></td><td></td></tr><tr><td><b>¿Para qué?</b></td><td></td><td></td></tr><tr><td><b>¿Da datos u opiniones?</b></td><td></td><td></td></tr><tr><td><b>Palabras que lo demuestran</b></td><td></td><td></td></tr></table>'+
    H.caja('<div class="sub">¿Qué texto intenta convencerte? ¿Cómo lo hace?</div>'+H.pauta(3),'margin-top:10px'),
    nota:'Comparar textos ayuda a detectar la intención del autor: informar, opinar o convencer.'}; };
A.textoLargo = function(x){ var L=LL(x), r=x.r, t=r.pick((CQ.LZ&&CQ.LZ.TX||[]).filter(function(q){return q.n===Math.min(11,L+3);}));
  if(!t) return A.cuento(x);
  return {tit:'Leo y comprendo: «'+t.t+'»', acc:'lee', body:'<div class="texto" style="font-size:18px;line-height:1.6">'+t.x+'</div>'+t.q.slice(0,4).map(function(q,i){return '<div class="preg">'+(i+1)+'. '+q[0]+(q[1]===1?' <span class="inf">pienso</span>':'')+H.pauta(1)+'</div>';}).join(''),
    nota:'Primera lectura en silencio, segunda en voz alta. Las preguntas con «pienso» no están escritas en el texto.'};
};
A.leeExpresivo = function(x){ var r=x.r, t=r.pick((CQ.LZ&&CQ.LZ.TX||[]).filter(function(q){return q.n>=9&&q.tipo==='Narrativo';}))||{t:'',x:''};
  return {tit:'Leo con expresión: «'+t.t+'»', acc:'lee', body:'<div class="texto" style="font-size:20px;line-height:1.8">'+t.x+'</div><table class="flu"><tr><th>Lectura</th><th>Fecha</th><th>Tiempo</th><th>Palabras/min</th><th>Entonación</th></tr>'+[1,2,3].map(function(i){return '<tr><td>'+i+'.ª</td><td></td><td></td><td></td><td class="car">😀 🙂 😟</td></tr>';}).join('')+'</table>'+
    H.caja('<div class="check">Antes de leer en voz alta: ☐ marco las pausas (/) en los puntos y comas &nbsp; ☐ subrayo las preguntas y exclamaciones &nbsp; ☐ pienso cómo se siente el personaje</div>','margin-top:10px'),
    nota:'Palabras por minuto = palabras leídas ÷ minutos. En 4.º-6.º, el objetivo orientativo es 100-120 ppm, sin prisas y con buena entonación.'};
};

var cuento0=A.cuento, idea0=A.ideaPrincipal;
A.cuento=function(x){ return (x.LL||0)>=6 ? A.textoLargo(x) : cuento0(x); };
A.ideaPrincipal=function(x){ if((x.LL||0)<6) return idea0(x); var r=x.r, t=r.pick(CQ.LZ.TX.filter(function(q){return q.n>=9;}));
  return {tit:'Ideas principales y secundarias: «'+t.t+'»', acc:'lee', body:'<div class="texto" style="font-size:18px;line-height:1.6">'+t.x+'</div><div class="preg">1. Subraya en rojo la idea principal y en azul dos ideas secundarias.</div><div class="preg">2. Escribe la idea principal con tus palabras.'+H.pauta(2)+'</div><div class="preg">3. Escribe dos ideas secundarias.'+H.pauta(2)+'</div><div class="preg">4. Inventa otro título.'+H.pauta(1)+'</div>',
    nota:'La idea principal es lo más importante, sin lo que el texto no se entiende; las secundarias la explican o dan detalles.'}; };
/* ---------- Nivel mínimo y reglas ---------- */
['numGrandes','multiplicar','dividir','problemas2','fracciones2','medidas','perimetroArea','tiempo2','graficos','logica','agenda','hechoOpinion','esquema','acentuacion','puntuacion','polisemia','figurado','conectores','expositivo','apuntes','digital','compararTextos','textoLargo','leeExpresivo'].forEach(function(k){ MIN[k]=6; });
['coloreaSolo','describe','narraVinetas','preguntas','leeFrase','escribeFrase','completaDibujo','rodeaCategoria','clasificar','cambiaRegla','completaLetra','fluidez','separaPalabras','leeUnePalabra','dictado','copia','mayuscula','queNecesito'].forEach(function(k){ CQ.MAX[k]=Math.min(CQ.MAX[k]==null?9:CQ.MAX[k],5); });
[
 [/divid|division|cociente|resto/, ['dividir','problemas2']],
 [/multiplica por \d|ceros intermedios|propiedades de multiplicacion|domina todas las tablas|multiplica por 10/, ['multiplicar','tablas']],
 [/99\.999|redondea|descompone en u|numeracion hasta|lee y escribe numeros/, ['numGrandes','comparar','problemas2','logica']],
 [/dos operaciones|pasos del problema|elige operaciones|organiza datos|verifica la solucion|problemas contextualizados|vida real|problemas geometricos/, ['problemas2','logica']],
 [/fraccion/, ['fracciones2','fracciones']],
 [/km|kg|litro|conversion|unidades de medida|problemas de medida/, ['medidas']],
 [/perimetro|\barea de|calcula area|area y/, ['perimetroArea']],
 [/equivalencias h|duraciones|calendario|reloj analogico/, ['tiempo2','reloj']],
 [/\bgrafico|estadistic|datos y organiza|datos en tabla/, ['graficos']],
 [/\blogica\b|razonamiento|deductivo|patrones|series complejas/, ['logica','seriesNum']],
 [/autonom|agenda|organiza trabajo|gestiona materiales|transicion|\beso\b/, ['agenda','autoeval']],
 [/estrategias de estudio|evalua su propio|metacogn/, ['esquema','autoeval','revisa']],
 [/necesita|pide ayuda|planifica antes/, ['agenda','logica','pasos']],
 [/hechos? de opinion|distingue hechos/, ['hechoOpinion']],
 [/argumento|contraargumento|ejemplos y datos|concluye/, ['opinion','compararTextos','hechoOpinion','conectores']],
 [/fiabilidad|fuentes|internet|paginas web|comunicacion digital|textos digitales|netiqueta/, ['digital','compararTextos']],
 [/persuasiv|intenciones del autor|compara diferentes textos|multiples fuentes|relaciona informacion/, ['compararTextos','hechoOpinion']],
 [/esquema|mapa conceptual|subraya|resumen|tecnicas de estudio|libros de texto|textos de estudio/, ['esquema','apuntes']],
 [/apuntes/, ['apuntes']],
 [/acentuacion/, ['acentuacion']],
 [/ortograf|sin errores|autocorrige/, ['acentuacion','puntuacion','ortografia']],
 [/puntuacion/, ['puntuacion']],
 [/polisemic/, ['polisemia']],
 [/figurado/, ['figurado']],
 [/conectores|parrafos|estructura del discurso|10-15 oraciones|corrección y coherencia|coherencia/, ['conectores','redaccion']],
 [/expositivos|titulos y subtitulos|ejemplos y definiciones|cita fuentes|organiza informacion/, ['expositivo','esquema']],
 [/velocidad adecuada|ppm|modula voz|transmite emociones|lee en voz alta para otros|recursos expresivos/, ['leeExpresivo','fluidez']],
 [/ideas principales y secundarias|inferencias complejas|textos mas extensos|todo tipo de textos|textos orales extensos/, ['textoLargo','esquema']],
 [/vocabulario tecnico|vocabulario nuevo/, ['polisemia','sinonimos']]
].reverse().forEach(function(rr){ R.unshift(rr); });

CQ.CSS += '.div{border-collapse:collapse;font-family:Andika,Arial;font-size:26px;margin:0 auto}.div td{padding:4px 12px;min-width:70px;height:40px}.div .dd{text-align:right}.div .ds{border-left:3px solid #1e293b;border-bottom:3px solid #1e293b}.div .hueco-div{height:70px}.div .cc{border-left:3px solid #1e293b}'+
'.escalera{display:flex;justify-content:center;gap:10px;font-weight:700;color:#1d4ed8;margin:6px 0 2px}.escalera span{border:2px solid #bfdbfe;border-radius:8px;padding:2px 8px;background:#eff6ff}'+
'.cal{border-collapse:collapse;font-family:Andika,Arial}.cal td,.cal th{border:1px solid #cbd5e1;width:34px;height:28px;text-align:center;font-size:14px}.sudoku{border-collapse:collapse;margin:0 auto}.sudoku td{border:2px solid #64748b;width:52px;height:52px;text-align:center;font-size:26px;font-family:Andika,Arial}.sudoku tr:nth-child(2) td{border-bottom:4px solid #1e293b}.sudoku td:nth-child(2){border-right:4px solid #1e293b}'+
'.mapa{margin-top:10px;text-align:center}.mc-tema{display:inline-block;background:var(--c);color:#fff;border-radius:14px;padding:8px 24px;font-weight:700;font-size:20px}.mc-ramas{display:flex;gap:12px;margin-top:14px}.mc-rama{flex:1;border:2.5px solid color-mix(in srgb,var(--c) 40%,#fff);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:10px}.mc-sub{display:flex;flex-direction:column;gap:8px;padding-left:12px;border-left:3px dashed #cbd5e1}'+
'.cornell{display:grid;grid-template-columns:1fr 2.2fr;grid-template-rows:520px 150px;border:2.5px solid #64748b;border-radius:12px;overflow:hidden}.cornell>div{padding:8px;background-image:linear-gradient(transparent 31px,#e2e8f0 32px);background-size:100% 32px}.c-izq{border-right:2.5px solid #64748b}.c-res{grid-column:1/3;border-top:2.5px solid #64748b}';
})();
/* ==========================================================================
   MATEMÁTICAS POR NIVELES (inspirado en «Matemáticas fáciles» y
   «Matemáticas comprensivas» de GEU; fichas propias generadas)
   ========================================================================== */
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A;
var MZ = CQ.MZ = {};
var COL = {U:'#2563eb', D:'#dc2626', C:'#16a34a', UM:'#eab308', DM:'#7c3aed', CM:'#0891b2'};
var COSAS = [['manzana','manzanas'],['globo','globos'],['pez','peces'],['pelota','pelotas'],['estrella','estrellas'],['flor','flores'],['coche','coches'],['fresa','fresas'],['mariposa','mariposas'],['pollito','pollitos'],['helado','helados'],['lapiz','lápices']];
var NOM = ['Ana','Leo','Sara','Hugo','Lucía','Omar','Nora','Iker','Aya','Pablo','Marta','Adam','Rocío','Dani'];
var bx = function(w,h){ return '<span class="cuadro" style="width:'+(w||48)+'px;height:'+(h||40)+'px;vertical-align:middle"></span>'; };
var ci = function(t){ return '<span class="circ" style="width:'+(t||36)+'px;height:'+(t||36)+'px;vertical-align:middle"></span>'; };
var modelo = '<div class="mz-mod">'+bx(58,46)+ci(38)+bx(58,46)+'<b>=</b>'+bx(58,46)+'</div>';

/* ---------- Utilidades ---------- */
function romano(n){ var v=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']], s=''; v.forEach(function(p){ while(n>=p[0]){ s+=p[1]; n-=p[0]; } }); return s; }
var UN=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
var DE=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
var CE=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
function letras999(n){ if(n===0) return ''; if(n===100) return 'cien'; var c=Math.floor(n/100), r=n%100, t=[]; if(c) t.push(CE[c]);
  if(r){ if(r<30) t.push(UN[r]); else { var d=Math.floor(r/10), u=r%10; t.push(DE[d]+(u?' y '+UN[u]:'')); } } return t.join(' '); }
function enLetras(n){ if(n===0) return 'cero'; var m=Math.floor(n/1000), r=n%1000, t='';
  if(m) t=(m===1?'mil':letras999(m).replace(/uno$/,'un').replace(/veintiuno$/,'veintiún')+' mil');
  if(r) t+=(t?' ':'')+letras999(r); return t; }
var ORDI=['primero','segundo','tercero','cuarto','quinto','sexto','séptimo','octavo','noveno','décimo','undécimo','duodécimo','decimotercero','decimocuarto','decimoquinto','decimosexto','decimoséptimo','decimoctavo','decimonoveno','vigésimo'];
function cols(n){ var k=['U','D','C','UM','DM','CM']; return k.slice(0,Math.max(1,String(n).length)).reverse(); }
function cabCol(ks){ return ks.map(function(k){ return '<th style="color:'+COL[k]+'">'+k+'</th>'; }).join(''); }
/* Operación en vertical con cuadrícula y letras de colores */
function opC(a,b,sig,extraFilas){ var w=Math.max(String(a).length,String(b).length, sig==='+'?String(a+b).length:0, sig==='×'?String(a*b).length:0), ks=cols(Math.pow(10,w-1)),
    fila=function(n,s){ var t=String(n).padStart(w,' '); return '<tr><td class="sg">'+(s||'')+'</td>'+t.split('').map(function(c){return '<td>'+(c===' '?'':c)+'</td>';}).join('')+'</tr>'; },
    vac=function(cls){ return '<tr'+(cls?' class="'+cls+'"':'')+'><td class="sg"></td>'+Array.from({length:w},function(){return '<td></td>';}).join('')+'</tr>'; };
  var h='<table class="mz-op"><tr><td class="sg"></td>'+cabCol(ks)+'</tr><tr class="ll"><td class="sg"></td>'+Array.from({length:w},function(){return '<td></td>';}).join('')+'</tr>'+fila(a)+fila(b,sig);
  if(extraFilas){ h+=vac('res'); for(var i=1;i<extraFilas;i++) h+=vac(); h+=vac('res'); } else h+=vac('res');
  return h+'</table>'; }
/* División en caja */
function divC(D,d){ return '<div class="mz-div"><div class="dd">'+D+'</div><div class="ds">'+d+'</div><div class="rr"></div><div class="cc"></div></div>'; }
function flor(op, ok, r){ var opts=[ok]; while(opts.length<4){ var v=ok+(r.int(2)?1:-1)*(1+r.int(3)); if(v>=0&&opts.indexOf(v)<0) opts.push(v); } opts=r.shuf(opts);
  var p=[[100,38],[162,100],[100,162],[38,100]], s='<svg viewBox="0 0 200 200" width="190" height="190">';
  p.forEach(function(q,i){ s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="34" fill="#fff" stroke="#2b2d42" stroke-width="2.5"/><text x="'+q[0]+'" y="'+(q[1]+8)+'" text-anchor="middle" font-size="24" font-family="Andika,Arial">'+opts[i]+'</text>'; });
  s+='<circle cx="100" cy="100" r="36" fill="#fef3c7" stroke="#2b2d42" stroke-width="2.5"/><text x="100" y="107" text-anchor="middle" font-size="'+(op.length>7?17:21)+'" font-weight="700" font-family="Andika,Arial" fill="#b45309">'+op+'</text></svg>';
  return s; }
function rueda(centro, ns){ var s='<svg viewBox="0 0 250 250" width="230" height="230"><circle cx="125" cy="125" r="30" fill="#e0f2fe" stroke="#2b2d42" stroke-width="2.5"/><text x="125" y="134" text-anchor="middle" font-size="26" font-weight="700" font-family="Andika,Arial" fill="#1d4ed8">'+centro+'</text>';
  ns.forEach(function(n,i){ var a=i*2*Math.PI/ns.length-Math.PI/2, x1=125+60*Math.cos(a), y1=125+60*Math.sin(a), x2=125+102*Math.cos(a), y2=125+102*Math.sin(a);
    s+='<line x1="'+(125+30*Math.cos(a)).toFixed(1)+'" y1="'+(125+30*Math.sin(a)).toFixed(1)+'" x2="'+(125+80*Math.cos(a)).toFixed(1)+'" y2="'+(125+80*Math.sin(a)).toFixed(1)+'" stroke="#94a3b8" stroke-width="2"/>'+
      '<circle cx="'+x1.toFixed(1)+'" cy="'+y1.toFixed(1)+'" r="19" fill="#fff" stroke="#2b2d42" stroke-width="2"/><text x="'+x1.toFixed(1)+'" y="'+(y1+7).toFixed(1)+'" text-anchor="middle" font-size="19" font-family="Andika,Arial">'+n+'</text>'+
      '<rect x="'+(x2-22).toFixed(1)+'" y="'+(y2-17).toFixed(1)+'" width="44" height="34" rx="8" fill="#fff" stroke="#64748b" stroke-width="2.5"/>'; });
  return s+'</svg>'; }
function barra(total, pint, color){ var s='<div class="mz-barra">'; for(var i=0;i<total;i++) s+='<span style="'+(i<pint?'background:'+color:'')+'"></span>'; return s+'</div>'; }
function dibs(id,n,sz,tacha){ var h=''; for(var i=0;i<n;i++) h+='<span class="mz-d'+(tacha&&i>=n-tacha?' tx':'')+'">'+dib(id,{size:sz})+'</span>'; return '<span class="mz-ds">'+h+'</span>'; }

/* ---------- Fichas ---------- */
var F = {};
F.cuenta = function(r,max){ var it=[]; for(var i=0;i<6;i++){ var c=r.pick(COSAS), n=1+r.int(max); it.push(H.cel('<div class="mz-caja-d">'+dibs(c[0],n,n>6?34:42)+'</div><div style="margin-top:6px">'+bx(60,48)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:8px')); }
  return {tit:'Cuenta y escribe cuántos hay', acc:'cuenta', body:H.grid(it,2,16), nota:'Que toque cada dibujo al contar y diga el número en voz alta. El último número que dice es el total.'}; };
F.colorea = function(r,max){ var h=''; for(var i=0;i<6;i++){ var n=1+r.int(max), c=r.pick(COSAS); h+='<div class="fila" style="gap:14px;margin:8px 0"><span class="mz-num">'+n+'</span>'+dibs(c[0],max,max>8?36:44)+'</div>'; }
  return {tit:'Colorea tantos como dice el número', acc:'colorea', body:h, nota:'Antes de colorear, que cuente en voz alta señalando con el dedo. Si se pasa, tachamos y contamos otra vez.'}; };
F.falta = function(r,meta){ var it=[], cs=['#3b82f6','#e8524a','#22c55e','#f59e0b'];
  for(var i=0;i<8;i++){ var n=1+r.int(meta-1); it.push(H.cel(barra(meta,n,cs[i%4])+'<div class="mz-mod" style="margin-top:6px"><span class="mz-num" style="min-width:34px">'+n+'</span><b>+</b>'+bx(50,40)+'<b>=</b><span class="mz-num" style="min-width:34px">'+meta+'</span></div>')); }
  return {tit:'¿Cuánto falta para llegar al '+meta+'?', acc:'cuenta', body:H.grid(it,2,18), nota:'Que cuente los cuadros vacíos de cada barra. Podéis usar regletas: ¿qué regleta pongo al lado para que mida '+meta+'?'}; };
F.sumaDib = function(r,max){ var it=[]; for(var i=0;i<6;i++){ var c=r.pick(COSAS), a=1+r.int(Math.max(1,max/2)), b=1+r.int(Math.max(1,max-a-1)); if(a+b>max) b=max-a;
    it.push(H.cel('<div class="fila" style="gap:8px;justify-content:center;flex-wrap:wrap">'+dibs(c[0],a,30)+'<b style="font-size:26px">+</b>'+dibs(c[0],b,30)+'</div><div class="mz-mod">'+bx(44,38)+'<b>+</b>'+bx(44,38)+'<b>=</b>'+bx(44,38)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:'Juntamos: suma con dibujos', acc:'cuenta', body:H.grid(it,2,14), nota:'Sumar es juntar. Que cuente un grupo, después el otro, y al final todos juntos.'}; };
F.restaDib = function(r,max){ var it=[]; for(var i=0;i<6;i++){ var c=r.pick(COSAS), a=3+r.int(Math.max(1,max-2)), b=1+r.int(a-1);
    it.push(H.cel(dibs(c[0],a,30,b)+'<div class="mz-mod">'+bx(44,38)+'<b>−</b>'+bx(44,38)+'<b>=</b>'+bx(44,38)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:'Quitamos: resta con dibujos', acc:'tacha', body:H.grid(it,2,14), nota:'Restar es quitar. Cuenta todos, después los tachados, y por último los que quedan sin tachar.'}; };
F.serie = function(r,max,paso){ var h=''; for(var i=0;i<6;i++){ var p=paso||r.pick([1,2]), st=r.int(Math.max(1,max-p*7)), dir=(max>=50&&r()<0.3)?-1:1, it=[];
    if(dir<0) st=st+p*7; for(var k=0;k<8;k++){ var v=st+dir*p*k; it.push(r()<0.45||k===0?'<span class="mz-sb">'+v+'</span>':'<span class="mz-sb hueco"></span>'); }
    h+='<div class="mz-ser"><span class="mz-tag">'+(dir<0?'−':'+')+p+'</span>'+it.join('<span class="mz-fl">›</span>')+'</div>'; }
  return {tit:'Completa la serie', acc:'escribe', body:h, nota:'Mira el número de la etiqueta: dice de cuánto en cuánto se avanza. Podéis decir la serie en voz alta dando palmadas.'}; };
F.antPost = function(r,max){ var rows=''; for(var i=0;i<8;i++){ var n=1+r.int(max-1); rows+='<tr><td></td><td class="n">'+n+'</td><td></td></tr>'; }
  return {tit:'El número de antes y el de después', acc:'escribe', body:'<table class="cdu mz-ap"><tr><th>Anterior</th><th>Número</th><th>Posterior</th></tr>'+rows+'</table>', nota:'El anterior es uno menos (−1) y el posterior, uno más (+1). Se puede ayudar con la recta numérica o la tabla del 100.'}; };
F.flores = function(r,L){ var it=[]; for(var i=0;i<4;i++){ var a,b,s,ok;
    if(L<=1){ a=1+r.int(6); b=1+r.int(10-a); } else if(L<=2){ a=5+r.int(10); b=1+r.int(20-a); } else if(L<=3){ a=10*(1+r.int(7))+r.int(5); b=r.int(5)+10*r.int(2); } else if(L<=4){ a=90+r.int(9); b=3+r.int(9); } else { a=10*(5+r.int(40)); b=10*(1+r.int(9)); }
    s=r()<0.6||L<=1?'+':'−'; if(s==='−'){ if(b>a){ var t=a; a=b; b=t; } ok=a-b; } else ok=a+b;
    it.push(H.cel(flor(a+' '+s+' '+b,ok,r))); }
  return {tit:'Calcula mentalmente y colorea el resultado', acc:'colorea', body:H.grid(it,2,18), nota:'Calcula la operación del centro de cabeza (o con los dedos/regletas) y colorea el pétalo correcto. Solo hay uno bueno en cada flor.'}; };
F.ruedas = function(r,L){ var it=[]; for(var i=0;i<2;i++){ var k=L<=1?r.pick([1,2]):L<=2?r.pick([2,3,5]):L<=3?r.pick([10,5,9]):L<=4?r.pick([9,10,11]):r.pick([100,50,20]), sg=(i===1&&L>=2)?'−':'+', ns=[];
    var lim=L<=1?8:L<=2?15:L<=3?80:L<=4?90:800; for(var j=0;j<6;j++){ var v=(sg==='−'?k:0)+r.int(lim); if(L>=5) v=10*Math.round(v/10)+(sg==='−'?k:0); ns.push(v); }
    it.push(H.cel(rueda(sg+k,ns))); }
  return {tit:'La rueda de cálculo', acc:'escribe', body:H.grid(it,2,10), nota:'En el centro está lo que hay que hacer. Aplica la operación a cada número del círculo y escribe el resultado en su casilla de fuera.'}; };
F.colorOps = function(r,L){ var obj=L<=1?r.pick([5,7,8,10]):L<=2?r.pick([10,12,15]):L<=3?r.pick([20,30,50]):L<=4?r.pick([100,102,105]):r.pick([200,500]), ops=[];
  while(ops.length<12){ var ok=ops.filter(function(o){return o[1];}).length<5&&r()<0.5, s=r()<0.5?'+':'−', a,b,v;
    v=ok?obj:obj+(r.int(2)?1:-1)*(1+r.int(L<=2?3:L<=3?10:L<=4?5:50)); if(v<=0) continue;
    if(s==='+'){ a=r.int(v); if(L>=4&&L<5) a=v-(1+r.int(12)); b=v-a; } else { b=1+r.int(L<=1?3:L<=2?8:L<=4?15:200); a=v+b; }
    var t=a+' '+s+' '+b; if(ops.some(function(o){return o[0]===t;})) continue; ops.push([t,v===obj]); }
  return {tit:'Colorea las operaciones que dan '+obj, acc:'colorea', body:'<div class="mz-obj">'+obj+'</div>'+H.grid(r.shuf(ops).map(function(o){return '<div class="mz-tile">'+o[0]+'</div>';}),3,14),
    nota:'Calcula cada operación (puede usar papel). Solo se colorean las que dan exactamente '+obj+'.'}; };
F.vert = function(r,tipo,L,n){ var it=[]; n=n||8;
  for(var i=0;i<n;i++){ var a,b;
    if(L<=2){ a=10+r.int(10); b=1+r.int(8); if(tipo==='+'){ if(a%10+b>9) b=9-a%10; } else { if(b>a%10) b=a%10; } }
    else if(L<=3){ a=20+r.int(70); b=10+r.int(Math.max(1,a-20)); var au=a%10, bu=b%10; if(tipo==='+'){ b=b-bu+r.int(10-au); if(Math.floor(a/10)+Math.floor(b/10)>9) b=b%10+10; } else { b=b-bu+r.int(au+1); if(b>a) b=a%10; } }
    else if(L<=4){ if(tipo==='+'){ var u1=1+r.int(9), u2=10-u1+r.int(u1); a=10*(1+r.int(8))+u1; b=10*r.int(Math.min(9,18-Math.floor(a/10)))+u2; }
      else { var v1=r.int(8), v2=v1+1+r.int(8-v1); a=10*(3+r.int(16))+v1; b=10*r.int(Math.floor(a/10)-1)+v2; } }
    else if(L<=5){ a=120+r.int(780); b=30+r.int(tipo==='+'?Math.min(400,999-a):a-40); }
    else { a=1000+r.int(8900); b=100+r.int(tipo==='+'?Math.min(4000,9999-a):a-200); }
    it.push(opC(a,Math.max(0,b),tipo)); }
  var nom=tipo==='+'?'Sumas':'Restas', llev=L>=4;
  return {tit:nom+(llev?' llevando':L>=3?' sin llevar':''), acc:'cuenta', body:H.grid(it,4,20),
    nota:(tipo==='+'?'Empezamos siempre por las unidades (U, azul). ':'Empezamos por las unidades. ')+(llev?(tipo==='+'?'Si la suma pasa de 9, escribimos las unidades y «nos llevamos» la decena en la fila pequeña de arriba.':'Si arriba hay menos que abajo, pedimos una decena prestada a la columna de al lado.'):'Cada cifra va en su columna: U debajo de U, D debajo de D.')}; };
F.problemas = function(r,L,tipos){ var ps=[], usados={};
  for(var i=0;i<(L<=2?4:3);i++){ var n=r.pick(NOM), n2=r.pick(NOM.filter(function(x){return x!==n;})), c=r.pick(COSAS), t=r.pick(tipos), a,b,txt,sol;
    var mx=L<=1?6:L<=2?12:L<=3?50:L<=4?90:L<=6?(L<=5?500:900):(t==='compara'?900:5000);
    a=2+r.int(mx); b=1+r.int(Math.max(1,Math.floor(mx/2)));
    if(t==='junta'){ txt=n+' tiene '+a+' '+c[1]+' y le dan '+b+' más. ¿Cuántos '+c[1]+' tiene ahora?'; sol=n+' tiene ___ '+c[1]+'.'; }
    else if(t==='quita'){ a=a+b; txt=n+' tenía '+a+' '+c[1]+' y se le han perdido '+b+'. ¿Cuántos '+c[1]+' le quedan?'; sol=n+' tiene ___ '+c[1]+'.'; }
    else if(t==='compara'){ a=a+b; txt=n+' tiene '+a+' '+c[1]+' y '+n2+' tiene '+(a-b)+'. ¿Cuántos '+c[1]+' tiene '+n+' más que '+n2+'?'; sol=n+' tiene ___ '+c[1]+' más.'; }
    else if(t==='falta'){ a=a+b; txt=n+' quiere reunir '+a+' '+c[1]+'. Ya tiene '+(a-b)+'. ¿Cuántos '+c[1]+' le faltan?'; sol=n.split(' ')[0]+' le faltan ___ '+c[1]+'.'; sol='Le faltan ___ '+c[1]+'.'; }
    else if(t==='dinero'){ a=20+r.int(80); b=5+r.int(a-10); txt=n+' tiene '+a+' céntimos y gasta '+b+' céntimos en una chuchería. ¿Cuántos céntimos le quedan?'; sol='Le quedan ___ céntimos.'; }
    else if(t==='mult'){ a=2+r.int(L>=7?20:8); b=2+r.int(L>=7?12:8); txt='En cada caja hay '+a+' '+c[1]+'. ¿Cuántos '+c[1]+' hay en '+b+' cajas?'; sol='Hay ___ '+c[1]+'.'; }
    else if(t==='div'){ b=2+r.int(L>=7?8:4); a=b*(2+r.int(L>=7?15:8)); txt=n+' reparte '+a+' '+c[1]+' entre '+b+' amigos a partes iguales. ¿Cuántos '+c[1]+' le tocan a cada uno?'; sol='A cada uno le tocan ___ '+c[1]+'.'; }
    else if(t==='dosPasos'){ var p1=2+r.int(9), q=2+r.int(5), p2=3+r.int(15), pago=Math.ceil((p1*q+p2+5)/10)*10; txt=n+' compra '+q+' cuadernos a '+p1+' € cada uno y una mochila de '+p2+' €. Paga con '+pago+' €. ¿Cuánto dinero le devuelven?'; sol='Le devuelven ___ €.'; }
    var cara=t==='dosPasos'||t==='dinero'?'moneda':c[0];
    var trabajo = L<=3 ? modelo : '<div class="prob"><div><b>Datos</b></div><div class="mz-cuad"><b>Operación</b></div><div><b>Pienso</b><br>¿Junto, quito, reparto…?</div></div>';
    ps.push(H.caja('<div class="fila" style="gap:12px;align-items:flex-start"><div class="texto" style="flex:1;margin:0 0 8px;font-size:18.5px">'+(i+1)+'. '+txt+'</div>'+dib(cara,{size:64})+'</div>'+trabajo+'<div class="mz-sol"><b>Solución:</b> '+sol.replace('___','<i></i>')+'</div>','margin-bottom:12px')); }
  return {tit:'Lee, piensa y resuelve', acc:'piensa', body:ps.join(''), nota:'1) Leemos dos veces. 2) Subrayamos los números. 3) ¿Qué me preguntan? 4) ¿Junto, quito, repito o reparto? 5) Opero y compruebo que la solución tiene sentido.'}; };
F.inventa = function(r,L){ var s=[['Jorge tiene '+(20+r.int(70))+' céntimos y gasta '+(5+r.int(15))+' céntimos.','moneda'],['En el patio hay '+(10+r.int(20))+' niños y llegan '+(3+r.int(9))+' más.','pelota'],['En una caja hay '+(30+r.int(40))+' lápices. Se rompen '+(2+r.int(8))+'.','lapiz'],['En el autobús van '+(15+r.int(25))+' personas y se bajan '+(3+r.int(9))+'.','autobus']];
  s=r.take(s,2); return {tit:'Lee, escribe una pregunta y resuelve', acc:'escribe', body:s.map(function(x){ return H.caja('<div class="fila" style="gap:12px"><div class="texto" style="flex:1;margin:0">'+x[0]+'</div>'+dib(x[1],{size:60})+'</div><div class="mz-preg">¿<i></i>?</div><div class="prob" style="margin-top:8px"><div><b>¿Qué tengo que hacer?</b></div><div class="mz-cuad"><b>Operación</b></div><div><b>Solución</b></div></div>','margin-bottom:16px'); }).join(''),
    nota:'Primero inventa una pregunta que se pueda contestar con los datos. Después la resuelve. Hay varias preguntas posibles: todas valen si tienen sentido.'}; };
F.tabla100 = function(r,desde){ var h='<table class="mz-100">'; for(var f=0;f<10;f++){ h+='<tr>'; for(var c=0;c<10;c++){ var v=desde+f*10+c; h+='<td>'+(r()<0.55?v:'')+'</td>'; } h+='</tr>'; }
  return {tit:'Completa la tabla de los números', acc:'escribe', body:h+'</table>', nota:'Hacia la derecha se suma 1; hacia abajo se suma 10. Que busque la pista en la fila o en la columna.'}; };
F.cdu = function(r,max){ var x={L:max<=99?3:5,r:r,ind:max>999?'hasta 9999':'',obj:''}; return A.numCDU(x); };
F.descompone = function(r,max){ var rows=''; for(var i=0;i<6;i++){ var n=Math.floor(max/10)+r.int(max-Math.floor(max/10)), ks=cols(n);
    rows+='<div class="mz-desc"><span class="mz-num">'+n+'</span><b>=</b>'+ks.map(function(k){return bx(42,36)+'<span style="color:'+COL[k]+';font-weight:800">'+k+'</span>';}).join(' + ')+'<b>=</b>'+ks.map(function(){return bx(60,36);}).join(' + ')+'</div>'; }
  return {tit:'Descompón los números', acc:'escribe', body:rows, nota:'Ejemplo: 345 = 3 C + 4 D + 5 U = 300 + 40 + 5. Cada letra tiene su color del cole (U azul, D rojo, C verde, UM amarillo).'}; };
F.mult = function(r,cifB){ var it=[]; for(var i=0;i<(cifB>1?6:8);i++){ var a=cifB>1?100+r.int(900):12+r.int(cifB?300:80), b=cifB>1?12+r.int(80):2+r.int(8); it.push(opC(a,b,'×',cifB>1?2:0)); }
  return {tit:'Multiplica', acc:'cuenta', body:H.grid(it,cifB>1?3:4,22), nota:cifB>1?'Primero multiplicamos por las unidades; después por las decenas, dejando un hueco a la derecha. Al final sumamos.':'Multiplicamos empezando por las unidades. Si el resultado pasa de 9, nos llevamos las decenas a la columna siguiente.'}; };
F.repite = function(r){ var it=[]; for(var i=0;i<6;i++){ var c=r.pick(COSAS), g=2+r.int(2), n=2+r.int(3), grupos=''; for(var k=0;k<g;k++) grupos+='<span class="mz-grupo">'+dibs(c[0],n,30)+'</span>';
    it.push(H.cel('<div class="fila" style="gap:6px;justify-content:center;flex-wrap:wrap">'+grupos+'</div><div class="mz-mod" style="font-size:18px">'+Array.from({length:g},function(){return bx(36,32);}).join('<b>+</b>')+'<b>=</b>'+bx(40,32)+'</div><div class="mz-mod">'+bx(40,34)+'<b>×</b>'+bx(40,34)+'<b>=</b>'+bx(40,34)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:'Multiplicar es sumar lo mismo varias veces', acc:'cuenta', body:H.grid(it,2,14), nota:'Cuenta cuántos grupos hay y cuántos hay en cada grupo. 3 grupos de 4 = 4 + 4 + 4 = 3 × 4.'}; };
F.dobleTriple = function(r){ var it=[]; for(var i=0;i<12;i++){ var n=2+r.int(i<6?20:12), t=i%3; it.push('<div class="cmp" style="white-space:nowrap">'+(t===0?'El doble de '+n:t===1?'El triple de '+n:'La mitad de '+(n*2))+' es '+bx(60,40)+'</div>'); }
  var cad=''; var v=2+r.int(4); for(var k=0;k<6;k++){ cad+=(k===0?'<span class="mz-sb">'+v+'</span>':'<span class="mz-sb hueco"></span>')+(k<5?'<span class="mz-fl">×2 ›</span>':''); }
  return {tit:'Doble, triple y mitad', acc:'cuenta', body:H.grid(it,2,14)+H.caja('<div class="sub">Completa calculando siempre el doble</div><div class="mz-ser" style="justify-content:center">'+cad+'</div>','margin-top:16px'), nota:'Doble = × 2. Triple = × 3. Mitad = repartir entre 2.'}; };
F.reparte = function(r){ var c=r.pick(COSAS), p=2+r.int(3), n=p*(2+r.int(3));
  var platos=Array.from({length:p},function(){return '<span class="mz-plato"></span>';}).join('');
  var it=[]; for(var i=0;i<8;i++){ var d=2+r.int(4), q=1+r.int(9), D=d*q+(i>=4?1+r.int(d-1):0); it.push(divC(D,d)); }
  return {tit:'Repartir: la división', acc:'piensa', body:H.caja('<div class="fila" style="gap:12px"><div class="texto" style="flex:1;margin:0">Reparte '+n+' '+c[1]+' en '+p+' platos, poniendo los mismos en cada uno. Dibújalos.</div>'+dibs(c[0],Math.min(n,6),30)+'</div><div class="fila" style="gap:14px;justify-content:center;margin:10px 0">'+platos+'</div><div class="mz-sol">En cada plato hay <i></i> '+c[1]+'. ¿Sobra alguno? <i style="width:80px"></i></div>')+
    '<div class="sub" style="margin-top:14px">Divide. ¿Es exacta (resto 0) o inexacta?</div>'+H.grid(it,4,16),
    nota:'Dividendo dentro de la caja, divisor fuera. Buscamos en la tabla del divisor el número que más se acerca sin pasarse. Si el resto es 0, la división es exacta.'}; };
F.divs = function(r,cifD){ var it=[]; for(var i=0;i<6;i++){ var d=cifD>1?12+r.int(30):2+r.int(8), q=cifD>1?10+r.int(60):11+r.int(90), D=d*q+r.int(d); it.push('<div>'+divC(D,d)+'<div class="mz-prueba">Prueba: '+bx(34,26)+' × '+bx(34,26)+' + '+bx(28,26)+' = '+bx(50,26)+'</div></div>'); }
  return {tit:'Divide y haz la prueba', acc:'cuenta', body:H.grid(it,2,24), nota:'Prueba de la división: divisor × cociente + resto = dividendo. El resto siempre tiene que ser menor que el divisor.'}; };
F.por10 = function(r){ var it=[]; for(var i=0;i<14;i++){ var n=2+r.int(98), k=r.pick([10,100,1000]); it.push('<div class="cmp" style="white-space:nowrap">'+n+' × '+k+' = '+bx(80,40)+'</div>'); }
  return {tit:'Multiplico por 10, 100 y 1000', acc:'cuenta', body:H.grid(it,2,14), nota:'Para multiplicar por 10, 100 o 1000 añadimos uno, dos o tres ceros a la derecha del número.'}; };
F.grandes = function(r){ var rows=''; for(var i=0;i<5;i++){ var n=10000+r.int(890000); rows+='<tr><td class="n">'+n.toLocaleString('es-ES')+'</td>'+cols(n).map(function(){return '<td></td>';}).join('')+'</tr>'; }
  var ks=['CM','DM','UM','C','D','U'], esc=''; for(var j=0;j<3;j++){ var m=1000+r.int(98000); esc+='<div class="preg">'+(j+1)+'. '+H.may(enLetras(m))+'</div>'+H.pauta(1); }
  return {tit:'Números de cinco y seis cifras', acc:'escribe', body:'<table class="cdu"><tr><th>Número</th>'+cabCol(ks)+'</tr>'+rows+'</table><div class="sub" style="margin-top:14px">Escribe con cifras</div>'+esc,
    nota:'El punto separa los miles: 245.318 se lee «doscientos cuarenta y cinco mil trescientos dieciocho».'}; };
F.romanos = function(r){ var it=[]; var ns=r.take([4,6,9,11,14,19,24,29,36,40,45,49,52,64,90,99,101,150,500,1000],10);
  it=ns.map(function(n,i){ return '<div class="cmp" style="white-space:nowrap">'+(i<5?n+' = '+bx(90,40):romano(n)+' = '+bx(70,40))+'</div>'; });
  return {tit:'Números romanos', acc:'escribe', body:'<div class="mz-rom">'+[['I',1],['V',5],['X',10],['L',50],['C',100],['D',500],['M',1000]].map(function(p){return '<span><b>'+p[0]+'</b>'+p[1]+'</span>';}).join('')+'</div>'+H.grid(it,2,14)+
    H.caja('<div class="sub">Recuerda</div><div style="font-size:16px">Una letra a la derecha de otra mayor, suma (VI = 6). Una letra a la izquierda de otra mayor, resta (IV = 4). No se repite una letra más de tres veces.</div>','margin-top:14px'),
    nota:'Podéis buscar números romanos en relojes, capítulos de libros o nombres de reyes.'}; };
F.ordinales = function(r){ var ns=r.take([1,2,3,4,5,6,7,8,9,10,11,12,15,20],8), it=ns.map(function(n){ return '<div class="cmp" style="white-space:nowrap">'+n+'.º → '+bx(170,40)+'</div>'; });
  return {tit:'Los números ordinales', acc:'escribe', body:'<div class="texto">En una carrera, '+r.pick(NOM)+' llega en '+ORDI[2]+' lugar y su amiga, justo detrás. ¿En qué puesto llega su amiga?</div>'+H.pauta(1)+H.grid(it,2,14),
    nota:'Los ordinales dicen el orden o la posición: 1.º primero, 2.º segundo, 3.º tercero…'}; };
F.decimales = function(r){ var it=[]; for(var i=0;i<6;i++){ var a=(100+r.int(2000))/100, b=(50+r.int(900))/100; it.push('<div class="cmp" style="white-space:nowrap;font-size:18px">'+a.toFixed(2).replace('.',',')+' € + '+b.toFixed(2).replace('.',',')+' € = '+bx(90,40)+'</div>'); }
  var lista=[['cuaderno',1.25+r.int(4)*0.5],['lápiz',0.6+r.int(3)*0.1],['goma',0.8],['regla',1.5],['estuche',4.95]].map(function(p){return '<tr><td>'+p[0]+'</td><td>'+p[1].toFixed(2).replace('.',',')+' €</td></tr>';}).join('');
  return {tit:'Euros y céntimos', acc:'cuenta', body:H.grid(it,2,14)+H.caja('<div class="fila" style="gap:18px;align-items:flex-start"><table class="geo" style="width:auto">'+lista+'</table><div style="flex:1"><div class="sub">Compras un cuaderno y una regla. ¿Cuánto pagas? Si das 5 €, ¿cuánto te devuelven?</div><div class="mz-cuad" style="height:150px;border:2px solid #cbd5e1;border-radius:10px"></div></div></div>','margin-top:14px'),
    nota:'Al sumar euros con céntimos, colocamos las comas una debajo de otra. 1 € = 100 céntimos.'}; };
F.compara = function(r,L){ return A.comparar({L:L,r:r,ind:L>=6?'9999':'',obj:''}); };
F.tablas = function(r,L){ return A.tablas({L:L,r:r,ind:'',obj:''}); };
F.monedas = function(r,L){ return A.monedas({L:L,r:r,ind:'',obj:''}); };
F.fracciones = function(r){ return A.fracciones({L:6,r:r,ind:'',obj:''}); };
F.medir = function(r){ return A.medir({L:5,r:r,ind:'',obj:''}); };
F.geometria = function(r){ return A.geometria({L:5,r:r,ind:'',obj:''}); };
F.grafico = function(r,L){ return A.pictograma({L:L,r:r,ind:'',obj:''}); };

/* ---------- Más fichas ---------- */
F.recta = function(r,max,paso){ var h=''; for(var i=0;i<4;i++){ var p=paso||r.pick([1,2,5,10].filter(function(x){return x*10<=max*1.2;}))||1, st=r.int(Math.max(1,max-p*10)), svg='<svg viewBox="0 0 680 90" width="100%" height="90"><line x1="20" y1="40" x2="660" y2="40" stroke="#2b2d42" stroke-width="3"/>';
    for(var k=0;k<11;k++){ var x=20+k*64, v=st+k*p, ve=k===0||k===10||r()<0.35; svg+='<line x1="'+x+'" y1="30" x2="'+x+'" y2="50" stroke="#2b2d42" stroke-width="3"/>'+(ve?'<text x="'+x+'" y="78" text-anchor="middle" font-size="24" font-family="Andika,Arial" font-weight="700">'+v+'</text>':'<rect x="'+(x-24)+'" y="56" width="48" height="30" rx="6" fill="#fff" stroke="#64748b" stroke-width="2"/>'); }
    h+=svg+'</svg>'; }
  return {tit:'Completa la recta numérica', acc:'escribe', body:h, nota:'Mira de cuánto en cuánto avanza la recta comparando dos números seguidos. Podéis saltar con el dedo de marca en marca.'}; };
F.decenas = function(r,max){ var it=[]; for(var i=0;i<6;i++){ var d=1+r.int(Math.min(9,Math.floor(max/10))), u=r.int(10), s='';
    for(var k=0;k<d;k++){ s+='<span class="mz-dec">'+Array.from({length:10},function(){return '<i></i>';}).join('')+'</span>'; } for(var q=0;q<u;q++) s+='<span class="mz-uni"></span>';
    it.push(H.cel('<div class="fila" style="gap:4px;justify-content:center;align-items:flex-end;flex-wrap:wrap;min-height:120px">'+s+'</div><div class="mz-mod" style="font-size:18px">'+bx(40,34)+'<b style="color:'+COL.D+'">D</b>'+bx(40,34)+'<b style="color:'+COL.U+'">U</b><b>=</b>'+bx(54,34)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:'Decenas y unidades: ¿qué número es?', acc:'cuenta', body:H.grid(it,2,14), nota:'Cada barra es una decena (10) y cada cuadradito suelto, una unidad. Contad primero las barras de 10 en 10 y después los sueltos.'}; };
F.rapido = function(r,L){ var it=[]; for(var i=0;i<20;i++){ var a,b,s=r()<0.5?'+':'−';
    if(L<=1){ a=r.int(6); b=r.int(5); } else if(L<=2){ a=r.int(11); b=r.int(10); } else if(L<=3){ a=10*r.int(9); b=r()<0.5?10*r.int(5):r.int(10); } else if(L<=4){ a=r.int(100); b=r.int(20); } else if(L<=5){ a=10*r.int(90); b=10*r.int(30); } else { s=r.pick(['×','×','+','−']); a=s==='×'?2+r.int(9):100*r.int(90); b=s==='×'?2+r.int(9):100*r.int(30); }
    if(s==='−'&&b>a){ var t=a; a=b; b=t; } it.push('<div class="cmp" style="white-space:nowrap;font-size:22px">'+a+' '+s+' '+b+' = '+bx(66,38)+'</div>'); }
  return {tit:'Cálculo rápido', acc:'cuenta', body:H.grid(it,2,12)+'<div class="sub" style="margin-top:10px;text-align:center">Tiempo: '+bx(70,34)+' &nbsp; Aciertos: '+bx(50,34)+' / 20</div>', nota:'Se puede hacer con cronómetro y repetir otro día para ver si mejora el tiempo. Lo importante es acertar, no correr.'}; };
F.sumaTres = function(r,L){ var it=[]; for(var i=0;i<6;i++){ var mx=L<=4?40:L<=5?300:3000, a=5+r.int(mx), b=5+r.int(mx), c=5+r.int(mx), w=String(a+b+c).length, ks=cols(Math.pow(10,w-1));
    var f=function(n,sg){ return '<tr><td class="sg">'+(sg||'')+'</td>'+String(n).padStart(w,' ').split('').map(function(q){return '<td>'+(q===' '?'':q)+'</td>';}).join('')+'</tr>'; };
    it.push('<table class="mz-op"><tr><td class="sg"></td>'+cabCol(ks)+'</tr><tr class="ll"><td class="sg"></td>'+Array.from({length:w},function(){return '<td></td>';}).join('')+'</tr>'+f(a)+f(b)+f(c,'+')+'<tr class="res"><td class="sg"></td>'+Array.from({length:w},function(){return '<td></td>';}).join('')+'</tr></table>'); }
  return {tit:'Sumas de tres números', acc:'cuenta', body:H.grid(it,3,22), nota:'Sumamos columna a columna empezando por las unidades. Si la suma pasa de 9, nos llevamos las decenas.'}; };
F.mayorMenor = function(r,max){ var h=''; for(var i=0;i<6;i++){ var ns=[]; while(ns.length<5){ var v=r.int(max+1); if(ns.indexOf(v)<0) ns.push(v); } h+='<div class="fila" style="gap:10px;margin:10px 0;justify-content:center">'+ns.map(function(n){return '<span class="mz-sb">'+n+'</span>';}).join('')+'</div>'; }
  return {tit:'Rodea el número mayor y tacha el menor', acc:'rodea', body:h, nota:'Comparamos primero cuántas cifras tiene cada número; si tienen las mismas, miramos la de la izquierda.'}; };
var AX = function(n,L){ return function(r){ return A[n]({L:L,r:r,ind:'',obj:'',area:'cognitivo'}); }; };

/* ---------- Niveles (32 fichas por defecto; se recorren los tipos varias veces con otros números) ---------- */
MZ.NIVELES = [
 {n:1,nom:'Números hasta el 10',curso:'Infantil 5 años · 1.º',tipos:[function(r){return F.cuenta(r,10);},function(r){return F.colorea(r,8);},AX('cuentaRodea',1),function(r){return F.serie(r,10,1);},function(r){return F.antPost(r,10);},function(r){return F.falta(r,10);},function(r){return F.sumaDib(r,10);},function(r){return F.restaDib(r,9);},function(r){return F.recta(r,10,1);},function(r){return F.flores(r,1);},function(r){return F.colorOps(r,1);},function(r){return F.ruedas(r,1);},function(r){return F.rapido(r,1);},function(r){return F.mayorMenor(r,10);},AX('muchosPocos',1),AX('ordenaTamano',2),function(r){return F.problemas(r,1,['junta','quita']);}]},
 {n:2,nom:'Números hasta el 20',curso:'1.º de Primaria',tipos:[function(r){return F.cuenta(r,15);},function(r){return F.decenas(r,20);},function(r){return F.antPost(r,20);},function(r){return F.serie(r,20);},function(r){return F.recta(r,20,2);},function(r){return F.falta(r,20);},function(r){return F.sumaDib(r,15);},function(r){return F.restaDib(r,15);},function(r){return F.vert(r,'+',2,8);},function(r){return F.vert(r,'−',2,8);},function(r){return F.flores(r,2);},function(r){return F.ruedas(r,2);},function(r){return F.colorOps(r,2);},function(r){return F.rapido(r,2);},function(r){return F.compara(r,2);},function(r){return F.mayorMenor(r,20);},AX('reloj',2),function(r){return F.problemas(r,2,['junta','quita','falta']);}]},
 {n:3,nom:'Hasta el 99: sumas y restas sin llevar',curso:'1.º · 2.º de Primaria',tipos:[function(r){return F.decenas(r,99);},function(r){return F.cdu(r,99);},function(r){return F.tabla100(r,0);},function(r){return F.serie(r,99,10);},function(r){return F.recta(r,99,10);},function(r){return F.antPost(r,99);},function(r){return F.compara(r,3);},function(r){return F.vert(r,'+',3);},function(r){return F.vert(r,'−',3);},function(r){return F.flores(r,3);},function(r){return F.ruedas(r,3);},function(r){return F.colorOps(r,3);},function(r){return F.rapido(r,3);},function(r){return F.monedas(r,3);},AX('reloj',3),function(r){return F.problemas(r,3,['junta','quita','compara']);},function(r){return F.inventa(r,3);}]},
 {n:4,nom:'Sumas y restas llevando hasta el 199',curso:'2.º de Primaria',tipos:[function(r){return F.tabla100(r,100);},function(r){return F.falta(r,20);},function(r){return F.flores(r,4);},function(r){return F.vert(r,'+',4);},function(r){return F.vert(r,'−',4);},function(r){return F.sumaTres(r,4);},function(r){return F.colorOps(r,4);},function(r){return F.ruedas(r,4);},function(r){return F.rapido(r,4);},function(r){return F.recta(r,199,10);},function(r){return F.serie(r,199);},function(r){return F.mayorMenor(r,199);},function(r){return F.monedas(r,4);},AX('reloj',4),function(r){return F.problemas(r,4,['junta','quita','compara','dinero']);},function(r){return F.inventa(r,4);},function(r){return F.problemas(r,4,['falta','dinero','junta']);}]},
 {n:5,nom:'Hasta el 999 y empiezo a multiplicar',curso:'2.º · 3.º de Primaria',tipos:[function(r){return F.cdu(r,999);},function(r){return F.descompone(r,999);},function(r){return F.serie(r,999,100);},function(r){return F.recta(r,999,100);},function(r){return F.compara(r,5);},function(r){return F.vert(r,'+',5);},function(r){return F.vert(r,'−',5);},function(r){return F.sumaTres(r,5);},function(r){return F.flores(r,5);},function(r){return F.rapido(r,5);},function(r){return F.repite(r);},function(r){return F.tablas(r,4);},function(r){return F.tablas(r,5);},function(r){return F.dobleTriple(r);},function(r){return F.monedas(r,5);},AX('reloj',5),function(r){return F.geometria(r);},function(r){return F.problemas(r,5,['junta','quita','mult','compara']);}]},
 {n:6,nom:'Multiplicar y dividir',curso:'3.º · 4.º de Primaria',tipos:[function(r){return F.cdu(r,9999);},function(r){return F.compara(r,6);},function(r){return F.tablas(r,5);},function(r){return F.mult(r,1);},function(r){return F.mult(r,0);},function(r){return F.dobleTriple(r);},function(r){return F.reparte(r);},function(r){return F.divs(r,1);},function(r){return F.por10(r);},function(r){return F.rapido(r,6);},function(r){return F.vert(r,'+',6);},function(r){return F.vert(r,'−',6);},function(r){return F.fracciones(r);},function(r){return F.medir(r);},AX('medidas',6),AX('reloj',6),function(r){return F.grafico(r,5);},AX('perimetroArea',6),function(r){return F.problemas(r,6,['mult','div','quita','junta']);}]},
 {n:7,nom:'Números grandes y problemas',curso:'5.º · 6.º de Primaria',tipos:[function(r){return F.grandes(r);},AX('numGrandes',8),function(r){return F.romanos(r);},function(r){return F.ordinales(r);},function(r){return F.vert(r,'+',7);},function(r){return F.vert(r,'−',7);},function(r){return F.sumaTres(r,7);},function(r){return F.mult(r,2);},function(r){return F.divs(r,2);},function(r){return F.por10(r);},function(r){return F.rapido(r,7);},function(r){return F.decimales(r);},function(r){return F.fracciones(r);},AX('medidas',8),AX('perimetroArea',8),function(r){return F.geometria(r);},function(r){return F.grafico(r,6);},AX('logica',8),function(r){return F.problemas(r,7,['mult','div','dosPasos']);},function(r){return F.problemas(r,7,['dosPasos','compara','div']);}]}
];
MZ.fichas = function(niv, r, total){ var out=[], t=niv.tipos, vuelta=0; total=total||32;
  while(out.length<total){ for(var i=0;i<t.length&&out.length<total;i++){ var p=t[i](r); if(!p) continue; if(vuelta) p.tit=p.tit; out.push(p); } vuelta++; if(vuelta>8) break; }
  return out; };

MZ.html = function(op){ var niv=MZ.NIVELES[op.nivel-1]||MZ.NIVELES[0], r=CQ.rng((op.semilla||'')+'|mz|'+niv.n), pags=MZ.fichas(niv,r,op.total||30), logo=op.logo||'', html='';
  var sec='Matemáticas '+niv.n+' · '+niv.nom;
  html+='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+
    '<h1>Matemáticas<br><span>paso a paso</span></h1><div class="port-area" style="font-size:40px;padding:4px 30px">'+niv.n+'</div><div class="port-area">'+H.esc(niv.nom)+'</div><div class="port-trim">'+H.esc(niv.curso)+'</div>'+
    '<div class="mz-port">'+['1','+','2','=','3'].map(function(t,i){return '<span style="background:'+['#2563eb','#f59e0b','#dc2626','#64748b','#16a34a'][i]+'">'+t+'</span>';}).join('')+'</div>'+
    '<div class="port-deco">'+['lapiz','manzana','estrella','reloj','pelota','moneda'].map(function(d){return dib(d,{size:64});}).join('')+'</div>'+
    '<div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones'+(op.curso?' · Curso '+H.esc(op.curso):'')+'</div></div></div></section>';
  pags.forEach(function(p,i){ p.num=i+1; p.sec=sec; p.color=['#2563eb','#dc2626','#16a34a','#f59e0b','#7c3aed','#0891b2'][i%6]; html+=CQ._pagina(p); });
  html+='<section class="pag diploma"><div class="marco"><div class="dip">'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<h1>¡Soy un crack de las mates!</h1><div class="estrellas">★ ★ ★ ★ ★</div><p>Este diploma es para</p><i class="lin" style="width:70%;display:block;margin:30px auto"></i><p>por terminar Matemáticas paso a paso '+niv.n+'<br>con mucho esfuerzo.</p><div class="firmas"><span>Fecha: <i class="lin"></i></span><span>Firma: <i class="lin"></i></span></div></div></div></section>';
  return {html:html,total:pags.length,nivel:niv};
};
MZ.enLetras = enLetras; MZ.romano = romano; MZ.F = F;

CQ.CSS += '.mz-mod{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;font-size:24px}.mz-mod b{font-size:26px;color:#475569}'+
'.mz-num{display:inline-block;font-family:Andika,Arial;font-size:30px;font-weight:700;min-width:48px;text-align:center;color:#1d4ed8}'+
'.mz-ds{display:inline-flex;flex-wrap:wrap;gap:3px;justify-content:center;max-width:100%}.mz-d{position:relative;display:inline-block}.mz-d.tx:after{content:"";position:absolute;inset:-2px;background:linear-gradient(45deg,transparent 45%,#dc2626 45%,#dc2626 55%,transparent 55%),linear-gradient(-45deg,transparent 45%,#dc2626 45%,#dc2626 55%,transparent 55%)}'+
'.mz-caja-d{min-height:110px;display:flex;align-items:center;justify-content:center}'+
'.mz-barra{display:inline-flex;flex-wrap:wrap;width:max-content;max-width:290px;border:2.5px solid #2b2d42;border-radius:4px}.mz-barra span{width:26px;height:26px;border:1px solid #2b2d42;background:#fff}'+
'.mz-ser{display:flex;align-items:center;gap:4px;margin:12px 0;flex-wrap:nowrap}.mz-sb{display:inline-flex;align-items:center;justify-content:center;min-width:50px;height:42px;border:2.5px solid #64748b;border-radius:10px;font-family:Andika,Arial;font-size:22px;font-weight:700;padding:0 4px}.mz-sb.hueco{border-style:dashed;background:#f8fafc}.mz-fl{color:#94a3b8;font-size:20px;font-weight:700}.mz-tag{background:var(--c);color:#fff;border-radius:999px;padding:2px 10px;font-weight:700;margin-right:6px;font-size:16px}'+
'.mz-ap td{width:150px}.mz-obj{width:max-content;margin:0 auto 14px;background:var(--c);color:#fff;font-size:34px;font-weight:700;border-radius:50%;width:80px;height:80px;display:flex;align-items:center;justify-content:center}'+
'.mz-tile{border:2.5px solid #64748b;border-radius:14px;padding:12px 6px;font-family:Andika,Arial;font-size:24px;width:100%;text-align:center}'+
'.mz-op{border-collapse:collapse;font-family:Andika,Arial;font-size:28px;margin:0 auto}.mz-op td,.mz-op th{width:36px;height:40px;text-align:center;border:1px solid #bfdbfe}.mz-op th{font-size:15px;font-weight:800;border:0;height:22px}.mz-op .sg{border:0;width:24px;color:#475569}.mz-op .ll td{height:20px;font-size:14px;border-color:#e2e8f0}.mz-op .ll .sg{border:0}.mz-op .res td{border-top:3px solid #1e293b}.mz-op .res .sg{border-top:0}'+
'.mz-div{display:inline-grid;grid-template-columns:auto auto;font-family:Andika,Arial;font-size:28px}.mz-div .dd{padding:2px 10px 2px 4px;letter-spacing:2px}.mz-div .ds{border-left:3px solid #1e293b;border-bottom:3px solid #1e293b;padding:2px 14px;min-width:60px}.mz-div .rr{height:70px}.mz-div .cc{height:44px}'+
'.mz-prueba{font-size:14px;margin-top:4px;color:#475569;white-space:nowrap}'+
'.mz-sol{margin-top:8px;font-size:17px}.mz-sol i{display:inline-block;width:70px;border-bottom:2px dotted #64748b}.mz-preg{font-size:22px;margin-top:8px}.mz-preg i{display:inline-block;width:88%;border-bottom:2px dotted #64748b}'+
'.mz-cuad{background-image:linear-gradient(#dbeafe 1px,transparent 1px),linear-gradient(90deg,#dbeafe 1px,transparent 1px);background-size:18px 18px}'+
'.mz-100{border-collapse:collapse;margin:0 auto;font-family:Andika,Arial}.mz-100 td{width:54px;height:50px;border:2px solid #94a3b8;text-align:center;font-size:21px}'+
'.mz-desc{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0;font-size:20px}.mz-desc b{font-size:24px;color:#475569}'+
'.mz-grupo{border:2px dashed #94a3b8;border-radius:12px;padding:4px}.mz-plato{width:110px;height:110px;border-radius:50%;border:3px solid #94a3b8;background:#f8fafc;box-shadow:inset 0 0 0 10px #fff}'+
'.mz-rom{display:flex;justify-content:center;gap:10px;margin-bottom:14px}.mz-rom span{display:flex;flex-direction:column;align-items:center;border:2px solid var(--c);border-radius:12px;padding:4px 12px;font-size:15px}.mz-rom b{font-size:26px;color:var(--c)}'+
'.mz-dec{display:inline-flex;flex-direction:column;border:2px solid #2b2d42}.mz-dec i{width:14px;height:11px;background:#fca5a5;border-bottom:1px solid #2b2d42}.mz-dec i:last-child{border-bottom:0}.mz-uni{display:inline-block;width:14px;height:14px;background:#93c5fd;border:2px solid #2b2d42}'+
'.mz-port{display:flex;gap:10px}.mz-port span{width:70px;height:70px;border-radius:16px;color:#fff;font-size:44px;font-weight:700;display:flex;align-items:center;justify-content:center}';
})();

/* ==========================================================================
   MATEMÁTICAS AL ESTILO OAOA (fichas propias inspiradas en el método:
   descomposición, cálculo mental, parte-parte-todo, retos y manipulación)
   ========================================================================== */
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A, F = CQ.MZ.F;
var OA = CQ.OA = {};
var bx = function(w,h){ return '<span class="cuadro" style="width:'+(w||48)+'px;height:'+(h||40)+'px;vertical-align:middle"></span>'; };
var NOM = ['Ana','Leo','Sara','Hugo','Lucía','Omar','Nora','Iker','Aya','Pablo','Marta','Adam','Rocío','Dani'];
var PIC = {ver:['👀','Observa'],oir:['👂','Escucha'],mano:['✋','Manipula'],pareja:['👫','En pareja'],equipo:['👥','En equipo'],dialogo:['💬','Dialogamos'],reloj:['⏱️','Contrarreloj']};
function pics(ks){ return ' <span class="oa-pics">'+ks.map(function(k){ return '<span title="'+PIC[k][1]+'">'+PIC[k][0]+'</span>'; }).join('')+'</span>'; }
function T(t,ks){ return t+(ks&&ks.length?pics(ks):''); }
function rango(L){ return [20,100,1000,10000,100000,1000000][L-1]||100; }
var dec=function(x,d){ return x.toFixed(d).replace('.',','); };


/* 1. Los vestidos del número */
function vestidos(r,L){ var it=[]; for(var i=0;i<2;i++){ var n=L===1?6+r.int(15):L===2?20+r.int(80):L===3?100+r.int(900):L===4?1000+r.int(9000):L===5?10000+r.int(90000):dec((100+r.int(900))/100,2);
    var s='<svg viewBox="0 0 520 250" width="100%" height="240"><path d="M235 40 h50 l12 30 l-8 6 l28 120 h-114 l28 -120 l-8 -6 z" fill="#d1fae5" stroke="#2b2d42" stroke-width="3"/><text x="260" y="150" text-anchor="middle" font-size="'+(String(n).length>4?28:String(n).length>3?30:38)+'" font-weight="700" font-family="Andika,Arial" fill="#065f46">'+n+'</text>';
    [[20,30],[20,110],[20,190],[390,30],[390,110],[390,190]].forEach(function(p){ var x2=p[0]<200?210:310; s+='<line x1="'+(p[0]<200?p[0]+110:p[0])+'" y1="'+(p[1]+20)+'" x2="'+x2+'" y2="'+(p[1]<100?95:p[1]<180?135:175)+'" stroke="#94a3b8" stroke-width="2"/><rect x="'+p[0]+'" y="'+p[1]+'" width="110" height="40" rx="10" fill="#fff" stroke="#64748b" stroke-width="2.5"/>'; });
    it.push(s+'</svg>'); }
  return {tit:T('Los vestidos del número',['ver','dialogo']), acc:'escribe', body:it.join('<div style="height:14px"></div>'),
    nota:'Cada vestido es una forma distinta de hacer el número: '+(L===1?'6 = 4 + 2, 6 = 3 + 3, 6 = 10 − 4…':L===2?'45 = 40 + 5, 45 = 20 + 25, 45 = 50 − 5…':L===3?'350 = 300 + 50, 350 = 175 + 175, 350 = 400 − 50…':L===6?'4,56 = 4 + 0,56, 4,56 = 5 − 0,44, 4,56 = 2,28 × 2…':'2.400 = 2.000 + 400, 2.400 = 1.200 × 2, 2.400 = 3.000 − 600…')+' Valen sumas, restas'+(L>=3?', multiplicaciones':'')+'. No hay una única respuesta.'}; }
/* 2. Sumas en árbol (descomponiendo) */
function arbol(r,L){ var it=[]; for(var i=0;i<6;i++){ var a,b; if(L===1){ a=1+r.int(9); b=1+r.int(10-a); } else if(L===2){ a=11+r.int(60); b=11+r.int(30); } else if(L===3){ a=110+r.int(500); b=110+r.int(380); } else if(L===4){ a=1100+r.int(5000); b=1100+r.int(3800); } else if(L===5){ a=11000+r.int(50000); b=11000+r.int(38000); } else { a=dec((11+r.int(80))/10,1); b=dec((11+r.int(60))/10,1); }
    var sub=L===1?'':'<div class="oa-ramas"><span></span><span></span></div><div class="fila" style="gap:8px;justify-content:center">'+bx(L>=3?92:70,34)+bx(L>=3?92:70,34)+'</div>';
    it.push(H.cel('<div class="oa-op">'+a+' + '+b+'</div><div class="oa-v">⌄</div>'+sub+'<div style="margin-top:6px">= '+bx(L>=3?96:70,38)+'</div>','border:2.5px solid #bbf7d0;border-radius:14px;padding:8px')); }
  return {tit:T(L===1?'Suma en árbol':'Suma en árbol: descompongo y sumo',['ver']), acc:'cuenta', body:H.grid(it,L===1?3:2,14),
    nota:L===1?'Calcula de cabeza o con los dedos y escribe el resultado en la casilla de abajo.':'Primero junto las '+(L===2?'decenas con las decenas y las unidades con las unidades':L===3?'centenas y luego decenas y unidades':L===6?'unidades con unidades y décimas con décimas':'cifras más grandes, luego el resto')+'. Ejemplo: '+(L===6?'3,4 + 2,5 → 3 + 2 = 5 y 0,4 + 0,5 = 0,9 → 5,9':'34 + 25 → 30 + 20 = 50 y 4 + 5 = 9 → 59')+'.'}; }
/* 3. Diagrama parte-parte-todo */
function parteTodo(r,L){ var ps=[], c=['ovejas','manzanas','lápices','cromos','canicas','globos','pegatinas'];
  for(var i=0;i<2;i++){ var n=r.pick(NOM), cosa=r.pick(c), M=rango(L), p1=Math.max(1,Math.floor(M*0.1))+r.int(Math.floor(M*0.4)), p2=Math.max(1,Math.floor(M*0.1))+r.int(Math.floor(M*0.4)), tot=p1+p2, tipo=r.int(2), txt;
    txt = tipo===0 ? n+' tiene '+p1+' '+cosa+' y le regalan '+p2+'. ¿Cuántos '+cosa+' tiene en total?' : 'Hay '+tot+' '+cosa+' en una caja. '+p1+' son rojos y el resto azules. ¿Cuántos son azules?';
    var dia='<div class="oa-ppt"><div class="todo">'+(tipo===0?'<b>?</b>':tot)+'<small>Todo</small></div><div class="partes"><div>'+p1+'<small>Parte</small></div><div>'+(tipo===0?p2:'<b>?</b>')+'<small>Parte</small></div></div></div>';
    ps.push(H.caja('<div class="texto" style="margin:0 0 8px">'+(i+1)+'. '+txt+'</div><div class="fila" style="gap:16px;align-items:flex-start">'+dia+'<div style="flex:1"><div class="sub">Elijo la operación</div><div class="oa-elige"><span>☐ Suma</span><span>☐ Resta</span></div><div class="sub" style="margin-top:6px">Operación</div><div class="mz-cuad" style="height:70px;border:2px solid #cbd5e1;border-radius:10px"></div><div class="mz-sol" style="margin-top:6px"><b>Respuesta:</b> <i style="width:200px"></i></div></div></div>','margin-bottom:14px')); }
  return {tit:T('Reto: parte, parte, todo',['mano','pareja']), acc:'piensa', body:ps.join(''), nota:'Representamos primero el problema con material (fichas, regletas…). Si conozco las dos partes y busco el todo, sumo. Si conozco el todo y una parte, resto.'}; }
/* 4. Panel del 100 / 1000 */
function panel(r,L){ var paso=L<=2?1:Math.pow(10,L-2), base=L===1?r.pick([0,20,40]):0, filas=L===1?6:10, ops=[], h='<table class="mz-100 oa-panel">';
  for(var f=0;f<filas;f++){ h+='<tr>'; for(var c=0;c<10;c++){ var v=(base+f*10+c+1)*paso; h+='<td'+(L>=4?' style="font-size:'+(L>=6?11:L===5?13:15)+'px;width:auto;padding:0 2px"':'')+'>'+v.toLocaleString('es-ES')+'</td>'; } h+='</tr>'; }
  for(var i=0;i<6;i++){ var t=(base+21+r.int(filas*10-21))*paso, d=Math.floor(t/(10*paso))*10*paso, u=t-d, d1=Math.floor(d/2/(10*paso))*10*paso, parts=[d1,u,d-d1].filter(function(x){return x>0;}); ops.push('<div class="cmp" style="white-space:nowrap;justify-content:flex-start"><span class="oa-col" style="background:'+['#ef4444','#3b82f6','#22c55e','#f59e0b','#a855f7','#ec4899'][i]+'"></span>'+r.shuf(parts).join(' + ')+' = '+bx(70,36)+'</div>'); }
  return {tit:T('Panel del '+(paso*100).toLocaleString('es-ES')+': busca el número y píntalo',['ver']), acc:'colorea', body:H.grid(ops,2,10)+'<div style="height:12px"></div>'+h+'</table>',
    nota:'Calcula la suma, busca el resultado en el panel y píntalo del color de su raya. Fijaos en que en cada fila cambian las unidades y en cada columna las decenas.'}; }
/* 5. Relación suma y resta (familia) */
function familia(r,L){ var it=[]; for(var i=0;i<4;i++){ var M=rango(L), a=1+r.int(Math.floor(M/2)), b=1+r.int(Math.floor(M/2)), c=a+b;
    it.push(H.cel('<svg viewBox="0 0 160 120" width="150" height="112"><polygon points="80,8 150,110 10,110" fill="#fef9c3" stroke="#2b2d42" stroke-width="3"/><text x="80" y="42" text-anchor="middle" font-size="22" font-weight="700" font-family="Andika,Arial" fill="#b91c1c">'+c+'</text><text x="45" y="100" text-anchor="middle" font-size="20" font-family="Andika,Arial">'+a+'</text><text x="115" y="100" text-anchor="middle" font-size="20" font-family="Andika,Arial">'+b+'</text></svg>'+
      '<div class="oa-fam">'+bx(52,30)+' + '+bx(52,30)+' = '+bx(60,30)+'<br>'+bx(52,30)+' + '+bx(52,30)+' = '+bx(60,30)+'<br>'+bx(60,30)+' − '+bx(52,30)+' = '+bx(52,30)+'<br>'+bx(60,30)+' − '+bx(52,30)+' = '+bx(52,30)+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:T('Relación suma y resta: la familia de números',['ver','dialogo']), acc:'escribe', body:H.grid(it,2,14), nota:'Con tres números de la misma familia salen dos sumas y dos restas. Por cada suma que te sabes, te aprendes dos restas.'}; }
/* 6. Completa al 10 / 100 / 1000 */
function completa(r,L){ var M=L===1?10:Math.pow(10,L), it=[], it2=[];
  for(var i=0;i<6;i++){ var a=L===1?1+r.int(9):(M/10)*(1+r.int(9)); it.push('<div class="cmp" style="white-space:nowrap">'+M+' = '+a+' + '+bx(70,38)+'</div>'); }
  for(var j=0;j<4;j++){ var x=(M/10)*(5+r.int(5)), y=(M/10)*(2+r.int(8)); if(L===1){ x=5+r.int(5); y=3+r.int(7); } it2.push('<div class="cmp" style="white-space:nowrap">'+x+' + '+y+' = '+M+' + '+bx(60,36)+' = '+bx(70,36)+'</div>'); }
  return {tit:T('Completa al '+M.toLocaleString('es-ES'),['reloj']), acc:'cuenta', body:'<div class="sub">¿Cuánto falta para llegar al '+M.toLocaleString('es-ES')+'?</div>'+H.grid(it,2,12)+'<div class="sub" style="margin-top:16px">Paso por el '+M.toLocaleString('es-ES')+'</div>'+H.grid(it2,1,12),
    nota:'Truco: completo primero hasta '+M+' y luego añado lo que sobra. Ejemplo: '+(L===1?'8 + 5 = 10 + 3 = 13':L===2?'80 + 60 = 100 + 40 = 140':L===3?'800 + 600 = 1.000 + 400':(8*M/10).toLocaleString('es-ES')+' + '+(6*M/10).toLocaleString('es-ES')+' = '+M.toLocaleString('es-ES')+' + '+(4*M/10).toLocaleString('es-ES'))+'.'}; }
/* 7. Caza parejas que suman 10/100/1000 */
function caza(r,L){ var M=L===1?10:Math.pow(10,Math.min(L,5)), k=M/10, ns=[];
  for(var i=0;i<6;i++){ var a=k*(1+r.int(9)); if(L>=2&&r()<0.5) a=a/2*(r.int(2)?1:3)||a; a=Math.min(M-k/2,Math.max(k/2,a)); ns.push(a,M-a); }
  while(ns.length<30){ ns.push(L===1?1+r.int(9):k*(1+r.int(9))+(L>=2&&r()<0.3?k/2:0)); }
  ns=r.shuf(ns); return {tit:T('Caza las parejas que suman '+M.toLocaleString('es-ES'),['ver','pareja']), acc:'rodea', body:'<div class="oa-caza">'+ns.map(function(n){return '<span>'+n.toLocaleString('es-ES')+'</span>';}).join('')+'</div>'+
    '<div class="sub" style="margin-top:14px">Escribe las parejas que has encontrado</div>'+H.grid(Array.from({length:6},function(){return '<div class="cmp">'+bx(70,34)+' + '+bx(70,34)+' = '+M.toLocaleString('es-ES')+'</div>';}),2,10),
    nota:'Rodea con el mismo color los dos números que juntos hacen '+M+'. Se puede hacer en pareja: gana quien encuentre más.'}; }
/* 8. Cadenas: ¿te atreves? */
function cadenas(r,L){ var it=[]; for(var i=0;i<4;i++){ var st=L===1?r.int(10):L===2?10+r.int(60):L===3?100+r.int(600):L===4?1000+r.int(6000):L===5?10000+r.int(60000):100000+r.int(600000), op=[], k=L===1?[1,2,3]:L===2?[5,10,20,30]:L===3?[50,100,200]:L===4?[500,1000,250]:L===5?[5000,10000,2500,999]:[50000,100000,25000,9999];
    var s='<div class="oa-cad"><span class="oa-circ"'+(st>9999?' style="width:96px;font-size:18px"':'')+'>'+st.toLocaleString('es-ES')+'</span>'; for(var j=0;j<3;j++){ var v=r.pick(k), sg=(j===1||r()<0.3)&&st>v*2?'−':'+'; s+='<span class="oa-fl">'+sg+' '+v.toLocaleString('es-ES')+' ↓</span><span class="oa-circ vacio"'+(st>9999?' style="width:96px"':'')+'></span>'; } it.push(s+'</div>'); }
  return {tit:T('Suma y resta: ¿te atreves?',['reloj']), acc:'cuenta', body:'<div class="fila" style="gap:20px;justify-content:center">'+it.join('')+'</div>', nota:'Vamos bajando: cada flecha dice lo que hay que sumar o restar al número de arriba. Intenta hacerlo de cabeza.'}; }
/* 9. Acertijo: ¿cuánto vale cada fruta? */
function acertijo(r,L){ var fr=r.take(['manzana','fresa','platano','pera','naranja','uvas'],3), v=fr.map(function(){ return L===1?1+r.int(4):L===2?2+r.int(9):L===3?5+r.int(20):10+r.int(50); });
  var D=function(id){ return dib(id,{size:46}); }, filas=[[0,0,0],[1,1,0],[1,2,2]];
  var mul=L>=3; var h=filas.map(function(f){ var s=f.reduce(function(t,x){return t+v[x];},0); return '<div class="oa-ac">'+f.map(function(x){return D(fr[x]);}).join('<b>+</b>')+'<b>=</b><span class="mz-num">'+s+'</span></div>'; }).join('');
  if(mul){ var q=2+r.int(3); h+='<div class="oa-ac">'+D(fr[2])+'<b>×</b><span class="mz-num">'+q+'</span><b>+</b>'+D(fr[0])+'<b>=</b>'+bx(70,40)+'</div>'; }
  h+='<div class="fila" style="gap:24px;justify-content:center;margin-top:14px">'+fr.map(function(f){return D(f)+'<b> = </b>'+bx(60,40);}).join('')+'</div>';
  return {tit:T('Acertijo: ¿cuánto vale cada fruta?',['ver','pareja']), acc:'piensa', body:h, nota:'Empezad por la fila en la que solo hay una fruta repetida. Cuando sepáis lo que vale, usadlo en las filas de abajo.'}; }
/* 10. Cálculo mental en 1 minuto */
function minuto(r,L){ var it=[]; for(var i=0;i<12;i++){ var a,b,s=r.pick(['+','−']);
    if(L===1){ a=r.int(11); b=r.int(10); } else if(L===2){ a=10*(1+r.int(9)); b=r()<0.5?10*r.int(5):r.int(10); } else if(L===3){ s=r.pick(['+','−','×']); a=s==='×'?2+r.int(9):100*(1+r.int(9)); b=s==='×'?2+r.int(9):r()<0.5?100*r.int(5):10*r.int(10); } else if(L===4){ s=r.pick(['+','−','×','×']); a=s==='×'?(r()<0.5?2+r.int(9):10*(1+r.int(9))):1000*(1+r.int(9)); b=s==='×'?2+r.int(9):r()<0.5?1000*r.int(5):100*r.int(10); } else { s=r.pick(['×','×',':','+','−']); if(s===':'){ b=r.pick([2,4,5,10,100]); a=b*(2+r.int(9))*(L===6?10:1); } else if(s==='×'){ a=L===6?dec((1+r.int(9))/10+r.int(5),1):10*(2+r.int(9)); b=r.pick([10,100,1000,2,5]); } else { a=L===6?dec(1+r.int(9)+r.int(10)/10,1):1000*(2+r.int(9)); b=L===6?dec(r.int(10)/10,1):100*(1+r.int(9)); } if(s==='−'&&parseFloat(String(b).replace(',','.'))>parseFloat(String(a).replace(',','.'))){ var tt=a; a=b; b=tt; } }
    if(s==='−'&&L<=4&&b>a){ var t=a; a=b; b=t; } it.push('<div class="cmp" style="white-space:nowrap;font-size:22px">'+String.fromCharCode(97+i)+') '+a+' '+s+' '+b+' = '+bx(70,38)+'</div>'); }
  return {tit:T('Cálculo mental en 1 minuto',['reloj']), acc:'cuenta', body:H.grid(it,2,14)+'<div class="sub" style="text-align:center;margin-top:12px">He acertado '+bx(50,34)+' de 12</div>', nota:'Ponemos un cronómetro de 1 minuto. Lo que no dé tiempo se termina después con otro color. Repetir otro día para ver si mejora.'}; }
/* 11. Buscar información (precios y verdadero o falso) */
function buscarInfo(r,L){ var obj=r.take([['camiseta','La camiseta'],['pantalon','El pantalón'],['gorro','El gorro'],['mochila','La mochila'],['zapato','Los zapatos'],['pelota','La pelota'],['libro','El libro']],5), p=obj.map(function(){ return L===1?2+r.int(9):L===2?5+r.int(40):L===3?20+r.int(180):100+r.int(900); });
  var dinero=L===1?10:L===2?50:L===3?200:1000; dinero=Math.round((Math.max.apply(null,p)*0.8)/5)*5||dinero;
  var fr=obj.map(function(o,i){ return '<div class="oa-tienda">'+dib(o[0],{size:58})+'<span>'+p[i]+' €</span></div>'; }).join('');
  var af=obj.map(function(o,i){ return '<div class="preg">'+String.fromCharCode(97+i)+') Puede comprar '+o[1].toLowerCase()+'. <span class="oa-vf">V &nbsp; F</span></div>'; }).join('');
  if(L>=2){ var i1=0,i2=1; af+='<div class="preg">f) Puede comprar '+obj[i1][1].toLowerCase()+' y '+obj[i2][1].toLowerCase()+' juntos. <span class="oa-vf">V &nbsp; F</span></div>'; }
  return {tit:T('Buscar información: ¿verdadero o falso?',['ver','dialogo']), acc:'lee', body:'<div class="texto">'+r.pick(NOM)+' tiene '+dinero+' € para gastar.</div><div class="fila" style="gap:10px;justify-content:center;flex-wrap:wrap">'+fr+'</div>'+af,
    nota:'Compara cada precio con el dinero que tiene. Rodea V si le llega el dinero y F si no le llega. Explicad en voz alta cómo lo habéis pensado.'}; }
/* 12. Dobles y mitades con regletas */
var RC=['#ffffff','#ef4444','#a3e635','#ec4899','#facc15','#15803d','#1e293b','#92400e','#2563eb','#f97316'];
function dobles(r,L){ var h='', max=L===1?10:L===2?20:L===3?100:1000;
  if(L<=2){ for(var n=1;n<=10;n++){ var c=RC[(n-1)%10]; h+='<div class="oa-reg"><span style="width:'+(n*16)+'px;background:'+c+'"></span><span style="width:'+(n*16)+'px;background:'+c+'"></span><em>2 veces '+n+' = </em>'+bx(50,28)+'</div>'; } }
  else { var it=[]; for(var i=0;i<8;i++){ var v=(L===3?10:100)*(1+r.int(9))+(L===3?5*r.int(2):50*r.int(2)); it.push('<div class="cmp" style="white-space:nowrap">Doble de '+v+' = '+bx(80,36)+'</div>'); } h=H.grid(it,2,12); }
  var mit=[]; for(var j=0;j<4;j++){ var m=(max/10)*(2*(1+r.int(5))); if(L===1) m=2*(1+r.int(5)); mit.push('<div class="oa-mit"><span class="oa-circ" style="background:#fed7aa">'+m+'</span><div class="fila" style="gap:8px;justify-content:center"><span class="oa-circ vacio pq"></span><span class="oa-circ vacio pq"></span></div></div>'); }
  return {tit:T('Dobles y mitades',['mano']), acc:'cuenta', body:h+'<div class="sub" style="margin-top:14px">Mitad: divido en 2 partes iguales</div><div class="fila" style="gap:22px;justify-content:center">'+mit.join('')+'</div>',
    nota:'Construid los dobles con regletas: dos regletas iguales juntas. La mitad es lo contrario: repartir en dos partes iguales.'}; }
/* 13. Inventa un problema */
function inventa(r,L){ var it=[]; for(var i=0;i<2;i++){ var a,b,s; if(L===1){ a=5+r.int(5); b=1+r.int(4); s=r.pick(['+','−']); } else if(L===2){ a=20+r.int(60); b=5+r.int(20); s=r.pick(['+','−']); } else { s=r.pick(['+','−','×']); a=s==='×'?3+r.int(7):100+r.int(500); b=s==='×'?2+r.int(8):10+r.int(80); }
    var ds=r.take(['pelota','manzana','gorro','lapiz','moneda','globo','helado','libro'],4);
    it.push(H.caja('<div class="fila" style="gap:16px;align-items:center"><span class="oa-op" style="font-size:30px">'+a+' '+s+' '+b+'</span><span style="flex:1"></span>'+ds.map(function(d){return dib(d,{size:44});}).join('')+'</div>'+H.pauta(3)+'<div class="mz-sol"><b>Solución:</b> <i style="width:200px"></i></div>','margin-bottom:16px')); }
  return {tit:T('Inventa un problema',['dialogo','pareja']), acc:'escribe', body:it.join(''), nota:'Crea una historia que se resuelva con esa operación. Puedes usar alguno de los dibujos. Después, cambia el cuaderno con tu pareja y resolved el problema del otro.'}; }
/* 14. Combinatoria */
function combina(r,L){ var cols=[['#3b82f6','azul'],['#ef4444','rojo'],['#facc15','amarillo']], h='';
  if(L<=2){ for(var i=0;i<6;i++) h+='<div class="oa-band">'+(i===0?cols.map(function(c){return '<span style="background:'+c[0]+'"></span>';}).join(''):'<span></span><span></span><span></span>')+'</div>';
    return {tit:T('Reto: la bandera',['equipo','mano']), acc:'colorea', body:'<div class="texto">Pinta la bandera con 3 colores distintos: azul, rojo y amarillo. ¿De cuántas maneras diferentes puedes pintarla? Combínalos.</div><div class="fila" style="gap:16px;justify-content:center;flex-wrap:wrap">'+h+'</div><div class="mz-sol" style="margin-top:14px"><b>Hay</b> <i></i> <b>maneras diferentes.</b></div>',
      nota:'Probad de forma ordenada: primero todas las que empiezan por azul, luego por rojo… Usad tiras de papel de colores para manipular.'}; }
  var cam=2+r.int(2), pan=2+r.int(2);
  h='<div class="texto">'+r.pick(NOM)+' tiene '+cam+' camisetas y '+pan+' pantalones. ¿Cuántos conjuntos diferentes puede ponerse?</div><div class="fila" style="gap:30px;justify-content:center">'+Array.from({length:cam},function(_,i){return '<span style="filter:hue-rotate('+(i*110)+'deg)">'+dib('camiseta',{size:60})+'</span>';}).join('')+'</div><div class="fila" style="gap:30px;justify-content:center;margin-top:6px">'+Array.from({length:pan},function(_,i){return '<span style="filter:hue-rotate('+(i*140)+'deg)">'+dib('pantalon',{size:60})+'</span>';}).join('')+'</div>'+
    '<div class="sub" style="margin-top:12px">Diagrama de árbol</div><div class="mz-cuad" style="height:200px;border:2px solid #cbd5e1;border-radius:10px"></div><div class="mz-sol" style="margin-top:8px"><b>Operación:</b> <i style="width:140px"></i> <b>Puede hacer</b> <i></i> <b>conjuntos.</b></div>';
  return {tit:T('Reto: ¿cuántos conjuntos?',['equipo','dialogo']), acc:'piensa', body:h, nota:'Dibujad un diagrama de árbol: de cada camiseta salen tantas ramas como pantalones. Al final se ve que es una multiplicación.'}; }
/* 15. Medida: estimo y mido */
function medida(r,L){ if(L===1){ var t='<table class="geo"><tr><th>Unidad</th><th>¿Qué medimos?</th><th>Medida</th></tr>'+[['Paso','Largo de la clase','pasos'],['Palmo','Largo de la pizarra','palmos'],['Pie','Ancho de la puerta','pies'],['Palmo','Alto de tu silla','palmos'],['Paso','Largo del pasillo','pasos']].map(function(x){return '<tr><td><b>'+x[0]+'</b></td><td>'+x[1]+'</td><td>'+bx(50,30)+' '+x[2]+'</td></tr>';}).join('')+'</table>';
    return {tit:T('Medimos con el cuerpo',['mano','equipo']), acc:'cuenta', body:'<div class="fila" style="gap:30px;justify-content:center;margin-bottom:14px">'+dib('mano',{size:70})+dib('pie',{size:70})+'</div>'+t, nota:'Medid en equipo y comparad: ¿os sale a todos lo mismo? ¿Por qué no? Así entendemos por qué hacen falta unidades iguales para todos.'}; }
  var objs=L===2?['tu estuche','tu lápiz','tu pie','la mesa','un libro','la goma']:['la puerta','la pizarra','tu mesa','el pasillo','tu mochila','la ventana'], u=L===2?'cm':r.pick(['cm','m']);
  var t2='<table class="geo"><tr><th>Objeto</th><th>Estimo</th><th>Mido</th><th>Diferencia</th></tr>'+objs.map(function(o){return '<tr><td>'+o+'</td><td>'+bx(60,30)+' '+(L===2?'cm':'cm')+'</td><td>'+bx(60,30)+' cm</td><td>'+bx(50,30)+'</td></tr>';}).join('')+'</table>';
  return {tit:T('Estimo y mido',['mano','pareja']), acc:'cuenta', body:'<div class="texto">Primero piensa cuánto crees que mide (estimar) y después mídelo con la regla o el metro.</div>'+t2+(L>=3?'<div class="sub" style="margin-top:12px">Recuerda: 1 m = 100 cm · 1 km = 1.000 m</div>':''), nota:'Lo importante no es acertar al estimar, sino acercarse cada vez más. Comparad las estimaciones de la pareja.'}; }
/* 16. Clasificar objetos */
function clasifica(r){ var ds=r.take(['lapiz','tijeras','libro','goma','manzana','pelota','coche','fresa','pera','globo','taza','vaso'].filter(function(d){return CQ.I[d];}),10);
  return {tit:T('Clasificar objetos: ¿cómo los agruparías?',['ver','mano','equipo']), acc:'piensa', body:'<div class="oa-clas">'+ds.map(function(d,i){return '<span><b>'+(i+1)+'</b>'+dib(d,{size:62})+'</span>';}).join('')+'</div><ul class="oa-lista"><li>Puedes hacer el número de grupos que quieras.</li><li>Puedes clasificarlos como quieras (color, tamaño, para qué sirven…).</li><li>Dibújalos o escribe sus números en cada grupo.</li><li>Explica a los demás cómo los has agrupado y por qué.</li></ul><div class="mz-cuad" style="height:250px;border:2px solid #cbd5e1;border-radius:10px"></div>',
    nota:'No hay una única respuesta. Valoramos que el criterio sea claro y que sepa explicarlo.'}; }
/* 17. Multiplicación por descomposición */
function multDesc(r,L){ var it=[]; for(var i=0;i<4;i++){ var a=L<=3?12+r.int(L===2?20:80):L===4?120+r.int(500):1200+r.int(8000), b=L<=3?2+r.int(L===2?4:8):L===4?12+r.int(30):12+r.int(80), d=L<=3?Math.floor(a/10)*10:Math.floor(b/10)*10, u=L<=3?a%10:b%10;
    var t=L<=3?(d+' × '+b+' = '+bx(66,32)+'<br>'+u+' × '+b+' = '+bx(66,32)):(a+' × '+d+' = '+bx(86,32)+'<br>'+a+' × '+u+' = '+bx(86,32));
    it.push(H.cel('<div class="oa-op">'+a+' × '+b+'</div><div class="oa-ramas"><span></span><span></span></div><div class="oa-fam" style="font-size:18px">'+t+'</div><div style="margin-top:6px">Total: '+bx(90,36)+'</div>','border:2.5px solid #ddd6fe;border-radius:14px;padding:8px')); }
  return {tit:T('Multiplico descomponiendo',['ver']), acc:'cuenta', body:H.grid(it,2,16), nota:L<=3?'Separo el número grande en decenas y unidades, multiplico cada parte y sumo. Ejemplo: 23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = 92.':'Separo el segundo número: 34 × 12 = 34 × 10 + 34 × 2 = 340 + 68 = 408.'}; }
/* 18. División con tabla de reparto */
function repartoTabla(r,L){ var it=[]; for(var i=0;i<2;i++){ var d=L===3?2+r.int(7):L===4?11+r.int(20):21+r.int(60), q=L===3?11+r.int(40):L===4?10+r.int(40):100+r.int(400), D=d*q+r.int(d);
    var filas=''; for(var k=0;k<4;k++) filas+='<tr><td></td><td></td><td></td></tr>';
    it.push(H.caja('<div class="texto" style="margin:0 0 8px">Reparte '+D+' entre '+d+'.</div><table class="geo oa-rep"><tr><th>Me queda por repartir</th><th>Reparto</th><th>A cada uno</th></tr><tr><td><b>'+D+'</b></td><td></td><td></td></tr>'+filas+'<tr><td><b>Resto:</b></td><td></td><td><b>Total:</b></td></tr></table>','margin-bottom:14px')); }
  return {tit:T('Divido repartiendo',['mano','dialogo']), acc:'cuenta', body:it.join(''), nota:'Repartimos poco a poco: primero una cantidad fácil (por ejemplo, 10 a cada uno), la restamos de lo que queda y seguimos. Al final sumamos lo que ha tocado a cada uno. No hace falta acertar a la primera.'}; }
/* 19. Ficha de estudio */
function estudio(r,L){ var h;
  if(L===1){ h='<div class="oa-est">'+[2,3,4,5,6,7,8,9,10].map(function(n){ var s=[]; for(var a=n-1;a>=Math.ceil(n/2);a--) s.push(a+' + '+(n-a)); return '<div><b style="background:'+RC[(n-1)%10]+';color:'+([1,6].indexOf(n-1)>=0?'#fff':'#1e293b')+'">'+n+'</b>'+s.map(function(x){return '<span>'+x+'</span>';}).join('')+'</div>'; }).join('')+'</div>'; return {tit:T('Ficha de estudio: descomposición hasta el 10',['ver']), acc:'lee', body:h+'<div class="sub" style="text-align:center;margin-top:10px;color:#b91c1c">¡Memorízalas! Todos los días 10 minutos</div>', nota:'Ficha para tener a mano. Repasadla en voz alta y jugad a «yo digo 7 = 4 + …, tú me dices el número que falta».'}; }
  var t=L===2?[2,3,4,5]:L===3?[6,7,8,9]:[7,8,9,11]; h='<div class="oa-est oa-tab">'+t.map(function(n){ return '<div><b style="background:'+RC[n%10]+';color:#fff">× '+n+'</b>'+Array.from({length:10},function(_,i){return '<span>'+n+' × '+(i+1)+' = '+(n*(i+1))+'</span>';}).join('')+'</div>'; }).join('')+'</div>';
  return {tit:T('Ficha de estudio: tablas de multiplicar',['ver','oir']), acc:'lee', body:h+'<div class="sub" style="text-align:center;margin-top:10px;color:#b91c1c">¡Memorízalas! Todos los días 10 minutos</div>', nota:'Leedlas en voz alta, de arriba abajo y salteadas. Fijaos en los trucos: la del 9 sube las decenas y baja las unidades.'}; }
/* 20. Reto de las fichas (lógica) */
function retoFichas(r,L){ var nn=r.take(['David','Luis','Hugo','Omar','Pablo'],2), n=[nn[0],r.pick(['Ana','Sara','Lucía','Nora']),nn[1]], a=1+r.int(L===1?3:8), b=a+1+r.int(2), c=b+1+r.int(L===1?2:4), tot=a+b+c;
  var frases=['«Tengo '+(b-a)+' ficha'+(b-a>1?'s':'')+' más que '+n[0]+'.»','«Tengo '+(c-b)+' ficha'+(c-b>1?'s':'')+' más que '+n[1]+'.»'];
  return {tit:T('Reto: ¿cuántas fichas tiene cada uno?',['mano','pareja']), acc:'piensa', body:'<div class="texto">Entre los tres tienen '+tot+' fichas. '+n[0]+' es quien menos tiene.</div><div class="oa-fichas">'+Array.from({length:tot},function(){return '<i></i>';}).join('')+'</div>'+
    '<div class="fila" style="gap:16px;justify-content:space-around;margin-top:16px"><div class="c">'+dib('nino',{size:70})+'<b>'+n[0]+'</b><div class="oa-bocad">«Soy quien menos tiene.»</div></div><div class="c">'+dib('nina',{size:70})+'<b>'+n[1]+'</b><div class="oa-bocad">'+frases[0]+'</div></div><div class="c">'+dib('nino',{size:70})+'<b>'+n[2]+'</b><div class="oa-bocad">'+frases[1]+'</div></div></div>'+
    '<div class="fila" style="gap:30px;justify-content:center;margin-top:14px">'+n.map(function(){return '<span class="oa-circ vacio" style="width:90px;height:90px"></span>';}).join('')+'</div>', nota:'Usad fichas de verdad para probar (ensayo-error). Repartid y comprobad si se cumplen todas las pistas.'}; }
/* 21. Recta, decenas, cálculo rápido y otras del cuadernillo de matemáticas */
var MZF = function(fn){ return fn; };

/* ---------- Niveles ---------- */
/* 5.º y 6.º: fracción de una cantidad, porcentajes, equivalencias y potencias */
function fracCant(r,L){ var it=[]; for(var i=0;i<6;i++){ var den=r.pick([2,3,4,5,10]), num=1+r.int(den-1), q=den*(2+r.int(L===5?10:25));
    it.push(H.cel('<div class="oa-op"><span class="frac" style="font-size:20px;margin:0 4px"><span>'+num+'</span><span>'+den+'</span></span> de '+q+'</div><div class="oa-ramas"><span></span><span></span></div><div class="oa-fam" style="font-size:17px">'+q+' : '+den+' = '+bx(60,30)+'<br>'+bx(60,30)+' × '+num+' = '+bx(60,30)+'</div>','border:2.5px solid #fde68a;border-radius:14px;padding:8px')); }
  return {tit:T('Fracción de una cantidad',['ver','mano']), acc:'cuenta', body:H.grid(it,3,14), nota:'Primero reparto la cantidad en tantas partes como dice el número de abajo (divido) y después cojo las partes que dice el de arriba (multiplico). Ejemplo: 3/4 de 80 → 80 : 4 = 20 → 20 × 3 = 60.'}; }
function porcentajes(r,L){ var it=[]; for(var i=0;i<10;i++){ var p=r.pick(L===5?[50,25,10,100]:[50,25,10,20,75,5]), q=r.pick([20,40,60,80,100,120,200,300,400,500]); it.push('<div class="cmp" style="white-space:nowrap">El '+p+' % de '+q+' = '+bx(70,36)+'</div>'); }
  var pista='<div class="oa-est" style="grid-template-columns:repeat(4,1fr);margin-bottom:14px"><div><b style="background:#fde68a">50 %</b><span>la mitad</span><span>: 2</span></div><div><b style="background:#bbf7d0">25 %</b><span>la cuarta parte</span><span>: 4</span></div><div><b style="background:#bfdbfe">10 %</b><span>la décima parte</span><span>: 10</span></div><div><b style="background:#fecaca">100 %</b><span>todo</span><span>× 1</span></div></div>';
  return {tit:T('Porcentajes fáciles',['ver','dialogo']), acc:'cuenta', body:pista+H.grid(it,2,14)+H.caja('<div class="texto" style="margin:0">Unas zapatillas cuestan '+(40+10*r.int(8))+' € y tienen un 25 % de descuento. ¿Cuánto cuestan ahora?</div><div class="mz-cuad" style="height:90px;border:2px solid #cbd5e1;border-radius:10px;margin-top:6px"></div>','margin-top:14px'),
    nota:'Los porcentajes fáciles se calculan con la mitad, la cuarta parte o la décima parte. El 75 % es el 50 % más el 25 %.'}; }
function equivalencias(r,L){ var filas=[['1/2','0,5','50 %'],['1/4','0,25','25 %'],['3/4','0,75','75 %'],['1/10','0,1','10 %'],['1/5','0,2','20 %'],['2/5','0,4','40 %']], h='<table class="geo"><tr><th>Fracción</th><th>Decimal</th><th>Porcentaje</th></tr>';
  r.shuf(filas).forEach(function(f){ var o=r.int(3); h+='<tr>'+f.map(function(x,i){ return '<td style="font-size:20px">'+(i===o?'<b>'+x+'</b>':bx(80,34))+'</td>'; }).join('')+'</tr>'; });
  return {tit:T('Fracción, decimal y porcentaje',['ver','pareja']), acc:'escribe', body:'<div class="texto">Tres formas de decir lo mismo: 1/2 = 0,5 = 50 %. Completa la tabla.</div>'+h+'</table>'+H.caja('<div class="sub">Ordena de menor a mayor: 0,3 · 1/2 · 25 % · 0,8 · 3/4</div>'+H.pauta(1),'margin-top:14px'),
    nota:'Para pasar de fracción a decimal se divide el número de arriba entre el de abajo. Para pasar a porcentaje, se multiplica el decimal por 100.'}; }
function potencias(r,L){ var it=[]; for(var i=0;i<8;i++){ var b=2+r.int(L===5?8:9), e=2+r.int(L===5?1:2); it.push('<div class="cmp" style="white-space:nowrap">'+b+'<sup>'+e+'</sup> = '+Array.from({length:e},function(){return b;}).join(' × ')+' = '+bx(70,36)+'</div>'); }
  var cu=[]; for(var j=0;j<6;j++){ var n=2+r.int(11); cu.push('<div class="cmp" style="white-space:nowrap">√'+(n*n)+' = '+bx(60,36)+'</div>'); }
  return {tit:T('Potencias y raíces cuadradas',['ver']), acc:'cuenta', body:H.grid(it,2,12)+'<div class="sub" style="margin-top:14px">Raíz cuadrada: ¿qué número multiplicado por sí mismo da…?</div>'+H.grid(cu,3,12), nota:'Una potencia es una multiplicación del mismo número varias veces: 5³ = 5 × 5 × 5. La raíz cuadrada es lo contrario del cuadrado: √49 = 7 porque 7 × 7 = 49.'}; }
var J = function(fn,L){ var Lx=(fn===panel||fn===familia)?Math.min(L,4):L; return function(r){ return fn(r,Lx); }; };
var AX = function(n,L){ return function(r){ return A[n]({L:L,r:r,ind:'',obj:'',area:'cognitivo'}); }; };
var base = [vestidos,arbol,parteTodo,panel,familia,completa,caza,cadenas,acertijo,minuto,buscarInfo,dobles,inventa,combina,medida,clasifica,estudio,retoFichas];
OA.NIVELES = [
 {n:1,nom:'1.º de Primaria',curso:'1.º de Primaria',tipos:base.map(function(f){return J(f,1);}).concat([function(r){return F.decenas(r,99);},function(r){return F.recta(r,20,1);},AX('reloj',3),function(r){return F.monedas(r,3);}])},
 {n:2,nom:'2.º de Primaria',curso:'2.º de Primaria',tipos:base.map(function(f){return J(f,2);}).concat([J(multDesc,2),function(r){return F.repite(r);},function(r){return F.recta(r,100,10);},AX('reloj',4),function(r){return F.geometria(r);},function(r){return F.monedas(r,4);}])},
 {n:3,nom:'3.º de Primaria',curso:'3.º de Primaria',tipos:base.map(function(f){return J(f,3);}).concat([J(multDesc,3),J(repartoTabla,3),function(r){return F.fracciones(r);},function(r){return F.recta(r,1000,100);},AX('reloj',6),function(r){return F.grafico(r,5);}])},
 {n:4,nom:'4.º de Primaria',curso:'4.º de Primaria',tipos:base.map(function(f){return J(f,4);}).concat([J(multDesc,4),J(repartoTabla,4),function(r){return F.fracciones(r);},function(r){return F.decimales(r);},AX('perimetroArea',6),AX('medidas',6),function(r){return F.grafico(r,6);}])},
 {n:5,nom:'5.º de Primaria',curso:'5.º de Primaria',tipos:base.map(function(f){return J(f,5);}).concat([J(multDesc,5),J(repartoTabla,5),J(fracCant,5),J(porcentajes,5),function(r){return F.decimales(r);},function(r){return F.romanos(r);},AX('perimetroArea',8),AX('medidas',8),function(r){return F.grafico(r,6);}])},
 {n:6,nom:'6.º de Primaria',curso:'6.º de Primaria',tipos:base.map(function(f){return J(f,6);}).concat([J(multDesc,6),J(repartoTabla,6),J(fracCant,6),J(porcentajes,6),J(equivalencias,6),J(potencias,6),function(r){return F.decimales(r);},AX('perimetroArea',8),AX('medidas',8),AX('logica',8),function(r){return F.grafico(r,6);}])}
];
OA.html = function(op){ var niv=OA.NIVELES.filter(function(x){return x.n===op.nivel;})[0]||OA.NIVELES[0], r=CQ.rng((op.semilla||'')+'|oa|'+niv.n), pags=CQ.MZ.fichas(niv,r,op.total||30), logo=op.logo||'', html='';
  var sec='OAOA · '+niv.nom;
  html+='<section class="pag portada"><div class="marco"><div class="port-in">'+(logo?'<img class="logo" src="'+logo+'" alt="CEIP Capitulaciones">':'')+
    '<h1>Matemáticas<br><span>OAOA</span></h1><div class="port-area">'+H.esc(niv.nom)+'</div><div class="port-trim">'+(niv.infantil?'Toco · hablo · dibujo · cuento':'Descompongo · calculo · razono · manipulo')+'</div>'+
    '<div class="oa-leyenda">'+Object.keys(PIC).map(function(k){return '<span>'+PIC[k][0]+' '+PIC[k][1]+'</span>';}).join('')+'</div>'+
    '<div class="port-deco">'+['manzana','estrella','reloj','moneda','pelota','lapiz'].map(function(d){return dib(d,{size:60});}).join('')+'</div>'+
    '<div class="port-nom">Me llamo: <i></i></div><div class="port-pie">Aula de Pedagogía Terapéutica · CEIP Capitulaciones'+(op.curso?' · Curso '+H.esc(op.curso):'')+'</div></div></div></section>';
  pags.forEach(function(p,i){ p.num=i+1; p.sec=sec; p.color=['#16a34a','#2563eb','#dc2626','#f59e0b','#7c3aed','#0891b2'][i%6]; html+=CQ._pagina(p); });
  html+='<section class="pag diploma"><div class="marco"><div class="dip">'+(logo?'<img class="logo" src="'+logo+'" alt="">':'')+'<h1>¡Pienso como un matemático!</h1><div class="estrellas">★ ★ ★ ★ ★</div><p>Este diploma es para</p><i class="lin" style="width:70%;display:block;margin:30px auto"></i><p>por terminar el cuadernillo de Matemáticas OAOA de '+H.esc(niv.nom)+'<br>con mucho esfuerzo.</p><div class="firmas"><span>Fecha: <i class="lin"></i></span><span>Firma: <i class="lin"></i></span></div></div></div></section>';
  return {html:html,total:pags.length,nivel:niv};
};

CQ.CSS += '.oa-pics{display:inline-flex;gap:4px;margin-left:8px;font-size:20px;vertical-align:middle}'+
'.oa-op{font-family:Andika,Arial;font-size:24px;font-weight:700;border:2.5px solid #64748b;border-radius:10px;padding:4px 12px;display:inline-block;background:#fff}.oa-v{font-size:26px;color:#64748b;line-height:1}'+
'.oa-ramas{display:flex;justify-content:center;gap:40px;height:22px}.oa-ramas span{width:3px;background:#94a3b8;transform:rotate(30deg)}.oa-ramas span:last-child{transform:rotate(-30deg)}'+
'.oa-ppt{width:240px;flex:none;font-family:Andika,Arial;text-align:center}.oa-ppt .todo{border:3px solid #16a34a;border-radius:10px;height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:28px;font-weight:700}.oa-ppt .partes{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.oa-ppt .partes div{border:3px solid #3b82f6;border-radius:10px;height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;font-weight:700}.oa-ppt small{font-size:12px;font-weight:600;color:#64748b}.oa-ppt b{color:#dc2626}'+
'.oa-elige{display:flex;gap:20px;font-size:20px;font-weight:700}.oa-elige span:first-child{color:#2563eb}.oa-elige span:last-child{color:#dc2626}'+
'.oa-panel td{width:58px;height:44px;font-size:18px}.oa-col{display:inline-block;width:26px;height:10px;border-radius:5px;margin-right:8px}'+
'.oa-fam{font-family:Andika,Arial;font-size:17px;line-height:2.1}'+
'.oa-caza{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;font-family:Andika,Arial;font-size:26px;text-align:center}.oa-caza span{border:2px dashed #cbd5e1;border-radius:50%;padding:10px 0}'+
'.oa-cad{display:flex;flex-direction:column;align-items:center;gap:4px}.oa-circ{display:inline-flex;align-items:center;justify-content:center;width:70px;height:70px;border-radius:50%;border:3px solid #2b2d42;font-family:Andika,Arial;font-size:22px;font-weight:700;background:#fff}.oa-circ.vacio{border-color:#dc2626}.oa-circ.pq{width:56px;height:56px}.oa-fl{font-family:Andika,Arial;font-weight:700;color:#16a34a;font-size:18px}'+
'.oa-ac{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0;border:2px solid #e2e8f0;border-radius:14px;padding:6px}.oa-ac b{font-size:26px;color:#475569}'+
'.oa-tienda{display:flex;flex-direction:column;align-items:center;border:2px solid #e2e8f0;border-radius:12px;padding:6px 8px}.oa-tienda span{font-weight:700;font-size:18px;border:2px solid #94a3b8;border-radius:8px;padding:0 8px;margin-top:4px}.oa-vf{float:right;font-weight:700;letter-spacing:2px}'+
'.oa-reg{display:flex;align-items:center;gap:0;margin:5px 0;font-family:Andika,Arial;font-size:18px}.oa-reg span{height:20px;border:1.5px solid #2b2d42}.oa-reg em{font-style:normal;margin:0 8px 0 16px}'+
'.oa-mit{display:flex;flex-direction:column;align-items:center;gap:6px}'+
'.oa-band{display:inline-flex;border:2.5px solid #2b2d42}.oa-band span{width:34px;height:70px;border-right:1.5px solid #2b2d42;background:#fff}.oa-band span:last-child{border-right:0}'+
'.oa-clas{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.oa-clas span{display:flex;flex-direction:column;align-items:center;font-size:14px}.oa-lista{font-size:15px;margin:10px 0}'+
'.oa-rep td,.oa-rep th{height:38px}.oa-est{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-family:Andika,Arial}.oa-est div{display:flex;flex-direction:column;border:2px solid #2b2d42}.oa-est b{text-align:center;font-size:22px;padding:2px;border-bottom:2px solid #2b2d42}.oa-est span{text-align:center;font-size:18px;padding:2px;border-bottom:1px solid #cbd5e1}.oa-tab{grid-template-columns:repeat(4,1fr)}.oa-tab span{font-size:16px}'+
'.oa-fichas{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px auto;max-width:520px}.oa-fichas i{width:22px;height:22px;border-radius:50%;background:#ef4444}.oa-bocad{border:2px solid #94a3b8;border-radius:14px;padding:4px 8px;font-size:14px;max-width:170px;margin-top:4px}'+
'.oa-leyenda{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:80%;font-size:16px}.oa-leyenda span{background:#fff;border:2px solid #bfdbfe;border-radius:999px;padding:2px 10px}';
})();
/* ===== OAOA Infantil (3, 4 y 5 años): manipular, verbalizar, dibujar y, al final, el número ===== */
(function(){
'use strict';
var CQ = window.CQ, dib = CQ.dib, H = CQ.H, A = CQ.A, F = CQ.MZ.F, OA = CQ.OA;
var bx = function(w,h){ return '<span class="cuadro" style="width:'+(w||48)+'px;height:'+(h||40)+'px;vertical-align:middle"></span>'; };
var PIC = {ver:['👀','Observa'],mano:['✋','Manipula'],pareja:['👫','En pareja'],equipo:['👥','En equipo'],dialogo:['💬','Dialogamos']};
function T(t,ks){ return t+' <span class="oa-pics">'+ks.map(function(k){ return '<span title="'+PIC[k][1]+'">'+PIC[k][0]+'</span>'; }).join('')+'</span>'; }
var COSAS=['manzana','pelota','estrella','flor','pez','globo','coche','fresa','mariposa','pollito','helado','pera'];
var RC=['#ffffff','#ef4444','#a3e635','#ec4899','#facc15','#15803d','#1e293b','#92400e','#2563eb','#f97316'];
function mx(L){ return [3,5,10][L]; }
function dibs(id,n,sz){ var h=''; for(var i=0;i<n;i++) h+=dib(id,{size:sz}); return '<span class="mz-ds">'+h+'</span>'; }
/* Plato lleno y plato vacío: dibuja tantos como */
function tantos(r,L){ var it=[]; for(var i=0;i<(L===0?2:3);i++){ var c=r.pick(COSAS), n=1+r.int(mx(L));
    it.push('<div class="fila" style="gap:24px;justify-content:center;margin:10px 0"><div class="oai-plato">'+dibs(c,n,n>5?30:40)+'</div><b style="font-size:30px">→</b><div class="oai-plato vacio"></div></div>'); }
  return {tit:T('Dibuja tantos como',['mano','ver']), acc:'dibuja', body:it.join(''), nota:'Primero con objetos de verdad: ponemos en un plato tantos como hay en el otro, emparejando uno a uno. Después lo dibuja. No hace falta saber el número.'}; }
/* Collar de bolas */
function collar(r,L){ var h=''; for(var i=0;i<(L===0?3:4);i++){ var n=1+r.int(mx(L)), tot=L===2?10:mx(L)+1; var s='<svg viewBox="0 0 '+(tot*46+30)+' 60" width="'+Math.min(620,tot*46+30)+'" height="60"><line x1="10" y1="30" x2="'+(tot*46+20)+'" y2="30" stroke="#92400e" stroke-width="3"/>';
    for(var k=0;k<tot;k++) s+='<circle cx="'+(32+k*46)+'" cy="30" r="19" fill="#fff" stroke="#2b2d42" stroke-width="2.5"/>'; s+='</svg>';
    h+='<div class="fila" style="gap:14px;margin:14px 0">'+(L===0?'<span class="mz-ds">'+Array.from({length:n},function(){return '<i class="oai-pto"></i>';}).join('')+'</span>':'<span class="mz-num">'+n+'</span>')+s+'</div>'; }
  return {tit:T('El collar: colorea tantas bolas como '+(L===0?'puntos':'dice el número'),['mano']), acc:'colorea', body:h, nota:'Antes, ensartad bolas o macarrones en un cordón contando en voz alta. Colorea de izquierda a derecha, sin saltarse ninguna.'}; }
/* Subitizar: cartas de puntos */
var DADO=[[],[[50,50]],[[28,28],[72,72]],[[25,25],[50,50],[75,75]],[[28,28],[72,28],[28,72],[72,72]],[[25,25],[75,25],[50,50],[25,75],[75,75]],[[28,22],[72,22],[28,50],[72,50],[28,78],[72,78]]];
function carta(n){ var s='<svg viewBox="0 0 100 100" width="86" height="86"><rect x="3" y="3" width="94" height="94" rx="14" fill="#fff" stroke="#2b2d42" stroke-width="3"/>';
  var pts=n<=6?DADO[n]:DADO[5].concat(DADO[n-5].map(function(p){return [p[0],p[1]];})); if(n>6){ pts=[]; for(var i=0;i<n;i++) pts.push([20+(i%4)*20,25+Math.floor(i/4)*25]); }
  pts.forEach(function(p){ s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#ef4444"/>'; }); return s+'</svg>'; }
function subitiza(r,L){ var it=[]; for(var i=0;i<6;i++){ var n=1+r.int(Math.min(6,mx(L))), ops=r.shuf([n,Math.max(1,n-1)===n?n+1:n-1,n+1>6?n-2:n+1]).filter(function(v,j,a){return v>0&&a.indexOf(v)===j;});
    it.push(H.cel(carta(n)+'<div class="fila" style="gap:8px;justify-content:center;margin-top:6px">'+(L===0?'':ops.map(function(o){return '<span class="oai-n">'+o+'</span>';}).join(''))+'</div>','border:2px solid #e2e8f0;border-radius:14px;padding:6px')); }
  return {tit:T(L===0?'¿Cuántos puntos? Dilo sin contar':'Mira rápido y rodea el número',['ver']), acc:'rodea', body:H.grid(it,3,14), nota:'Enseñad la carta solo un momento y que diga cuántos hay sin contar uno a uno (subitizar). Jugad también con dados y dominós.'}; }
/* Escalera de regletas */
function escalera(r,L){ var n=L===0?5:L===1?7:10, h='<div class="oai-esc">'; for(var i=1;i<=n;i++){ h+='<div><span class="oai-num">'+(L===0?'':i)+'</span>'+Array.from({length:i},function(){return '<i></i>';}).join('')+'</div>'; } h+='</div>';
  return {tit:T('La escalera de regletas',['mano','ver']), acc:'colorea', body:'<div class="texto">Colorea cada escalón de un color, como las regletas'+(L===0?'.':', y fíjate: cada escalón tiene uno más que el anterior.')+'</div>'+h+'<div class="fila" style="gap:6px;justify-content:center;margin-top:10px">'+RC.slice(1,n+1).map(function(c){return '<span style="width:24px;height:24px;border-radius:6px;border:1.5px solid #2b2d42;background:'+c+'"></span>';}).join('')+'</div>',
    nota:'Construid la escalera con regletas de verdad antes de colorear. Preguntad: ¿cuál es la más larga? ¿Y la más corta? ¿Cuál va después de la roja?'}; }
/* El garaje */
function garaje(r,L){ var it=[]; for(var i=0;i<2;i++){ var p=L===2?r.pick([5,6,8,10]):r.pick([3,4,5]), o=1+r.int(p-1), s='<div class="oai-gar" style="grid-template-columns:repeat('+Math.min(p,5)+',74px)">';
    for(var k=0;k<p;k++) s+='<span>'+(k<o?dib('coche',{size:46}):'')+'</span>'; it.push(s+'</div><div class="mz-mod" style="font-size:20px">Hay '+bx(46,38)+' coches. Caben '+bx(46,38)+' más.</div>'); }
  return {tit:T('El juego del garaje',['mano','dialogo']), acc:'cuenta', body:it.join('<div style="height:20px"></div>'), nota:'Jugad con coches de juguete y una caja con plazas. ¿Cuántos coches hay aparcados? ¿Cuántos más caben? Así descubre las parejas que hacen '+(L===2?'5 y 10':'el total')+'.'}; }
/* La máquina */
function maquina(r,L){ var it=[]; for(var i=0;i<3;i++){ var c=r.pick(COSAS), n=1+r.int(mx(L)-1), op=L===2&&r()<0.4?'−1':'+1'; if(op==='−1') n=Math.max(2,n);
    it.push('<div class="fila" style="gap:12px;justify-content:center;margin:10px 0"><div class="oai-plato peq">'+dibs(c,n,30)+'</div><div class="oai-maq"><b>'+op+'</b><small>máquina</small></div><div class="oai-plato peq vacio"></div>'+(L===2?'<span class="oai-n">'+bx(46,38)+'</span>':'')+'</div>'); }
  return {tit:T('La máquina que transforma',['mano','dialogo']), acc:'dibuja', body:it.join(''), nota:'Haced una «máquina» con una caja: entran objetos y salen con uno más (o uno menos). Que diga qué ha pasado y dibuje lo que sale.'}; }
/* Inicial, cambio y final */
function viñetas(r,L){ var it=[]; for(var i=0;i<2;i++){ var c=r.pick(COSAS), a=1+r.int(mx(L)-1), b=1, quita=L===2&&r()<0.5;
    it.push(H.caja('<div class="oai-vin"><div><small>Al principio</small>'+dibs(c,a,34)+'</div><div><small>Pasa algo</small>'+(quita?'<span style="font-size:26px">se va 1</span> '+dib(c,{size:34}):'<span style="font-size:26px">llega 1</span> '+dib(c,{size:34}))+'</div><div><small>Al final</small></div></div>'+(L===2?'<div class="mz-mod" style="font-size:20px">'+a+' '+(quita?'−':'+')+' 1 = '+bx(46,38)+'</div>':''),'margin-bottom:14px')); }
  return {tit:T('Cuento de 3 viñetas: ¿qué pasa al final?',['dialogo','mano']), acc:'dibuja', body:it.join(''), nota:'Contad la historia con objetos: «había…, llega uno…, ¿cuántos hay ahora?». Que dibuje el final y lo explique con sus palabras.'}; }
/* Grafía del número */
function numero(r,L){ var n=L===0?1+r.int(3):L===1?1+r.int(6):1+r.int(9), c=r.pick(COSAS);
  return {tit:T('El número '+n,['ver','mano']), acc:'repasa', body:'<div class="fila" style="gap:20px;justify-content:center">'+H.trazo(String(n),180)+'<div class="mz-ds" style="max-width:280px">'+dibs(c,n,44)+'</div></div><div class="sub" style="margin-top:10px">Repasa y escribe</div><div class="fila" style="gap:12px;justify-content:center">'+Array.from({length:L===0?3:5},function(){return H.trazo(String(n),90,'Andika,Arial');}).join('')+'</div><div class="sub" style="margin-top:10px">Colorea '+n+'</div><div class="mz-ds">'+dibs(r.pick(COSAS),mx(L)+(L===0?2:0),40)+'</div>',
    nota:'Antes de escribir: hacer el número con el dedo en el aire, en arena o con plastilina. Después repasar empezando por el punto de arriba.'}; }
/* Círculos de clasificación */
function circulos(r,L){ var g=r.pick([['animales',['pez','pollito','mariposa','gato','perro','rana']],['frutas',['manzana','fresa','pera','platano','uvas','naranja']]]), otros=r.take(['coche','pelota','globo','lapiz','zapato','gorro'],4), it=r.shuf(r.take(g[1].filter(function(x){return CQ.I[x];}),4).concat(otros));
  return {tit:T('El círculo de cuerda: ¿dentro o fuera?',['equipo','mano']), acc:'une', body:'<div class="fila" style="gap:10px;justify-content:center;flex-wrap:wrap">'+it.map(function(d){return dib(d,{size:66});}).join('')+'</div><div class="oai-cuerda"><span>'+g[0]+'</span></div>',
    nota:'En el suelo, haced un círculo con una cuerda. Dentro van los '+g[0]+' y fuera lo demás. En la ficha, que una con flechas cada dibujo al círculo o fuera de él.'}; }
var J=function(fn,L){ return function(r){ return fn(r,L); }; }, AX=function(n,L){ return function(r){ return A[n]({L:L,r:r,ind:'',obj:'',area:'cognitivo'}); }; };
var basei=[tantos,collar,subitiza,escalera,garaje,maquina,viñetas,numero,circulos];
var ex=['parejas','grandePequeno','muchosPocos','clasificar','ordenaTamano','cuentaRodea','series','formasRodea','posiciones','simetria','intruso','coloresClave'];
[0,1,2].forEach(function(L){ var t=basei.map(function(f){return J(f,L);}).concat(ex.map(function(n){return AX(n,L);}));
  if(L>=1) t=t.concat([function(r){return F.cuenta(r,L===1?5:10);},function(r){return F.colorea(r,L===1?5:8);}]);
  if(L===2) t=t.concat([function(r){return F.sumaDib(r,5);},function(r){return F.falta(r,5);},function(r){return F.recta(r,10,1);}]);
  OA.NIVELES.unshift({n:10+L,nom:'Infantil '+(3+L)+' años',curso:'Infantil '+(3+L)+' años',infantil:true,tipos:t}); });
OA.NIVELES.sort(function(a,b){ var ka=a.n>=10?a.n-20:a.n, kb=b.n>=10?b.n-20:b.n; return ka-kb; });
CQ.CSS += '.oai-plato{width:230px;min-height:150px;border-radius:50%;border:4px solid #94a3b8;background:#f8fafc;box-shadow:inset 0 0 0 12px #fff;display:flex;align-items:center;justify-content:center;padding:26px}.oai-plato.peq{width:170px;min-height:120px;padding:20px}.oai-pto{display:inline-block;width:18px;height:18px;border-radius:50%;background:#ef4444;margin:2px}'+
'.oai-n{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;border:2.5px solid #64748b;border-radius:50%;font-family:Andika,Arial;font-size:22px;font-weight:700}'+
'.oai-esc{display:flex;align-items:flex-end;justify-content:center;gap:6px}.oai-esc div{display:flex;flex-direction:column-reverse;align-items:center}.oai-esc i{display:block;width:34px;height:26px;border:2px solid #2b2d42;margin-top:-2px;background:#fff}.oai-num{font-family:Andika,Arial;font-weight:700;font-size:20px;margin-top:4px}'+
'.oai-gar{display:grid;justify-content:center;border:4px solid #475569;border-top:0;width:max-content;margin:0 auto}.oai-gar span{height:78px;border-right:3px dashed #94a3b8;border-bottom:3px dashed #94a3b8;display:flex;align-items:center;justify-content:center}'+
'.oai-maq{width:96px;height:96px;border-radius:16px;background:#fde68a;border:3px solid #92400e;display:flex;flex-direction:column;align-items:center;justify-content:center}.oai-maq b{font-size:34px}.oai-maq small{font-size:12px}'+
'.oai-vin{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.oai-vin>div{border:2.5px solid #64748b;border-radius:12px;min-height:150px;padding:6px;text-align:center}.oai-vin small{display:block;font-weight:700;color:#475569;margin-bottom:4px}'+
'.oai-cuerda{width:420px;height:230px;margin:18px auto 0;border:6px dashed #b45309;border-radius:50%;display:flex;align-items:flex-start;justify-content:center;padding-top:14px;font-weight:700;font-size:20px;color:#b45309}';
})();
