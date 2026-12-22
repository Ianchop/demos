/* LO PROPIO DE BONSAI: contacto, letras, luz, taza, paquetes y el bonsái que crece. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '', instagram: 'bonsai.casadecafe' },          // si pasan un número: whatsapp: '549291…'
  botonPedir: 'Preguntar por Instagram',

  letras: { fuente: '400 $ Gloock, "Playfair Display", Georgia, serif', junta: 0.004, factor: 1.004, tope: 0.19, topeCompu: 0.44, cola: '[gjpqyQ]' },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#fff8e6',
  carga: [5.5, 7], reloj: [[0, 420], [0.9, 440], [2.9, 455], [4.6, 465], [6.75, 480], [8.4, 485]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Para casa'],
  luz: [1, 0.88, 0.70], ambiente: 0.70, pelicula: { grano: 1.04, pry: -31, porta: 0.84 },

  dia: {
    calor: 0.6, cierra: 'Hasta mañana', noche: 18.9,
    cielos: [[8, '#fffbe9', '#e5e5c6', '#a9b58d', '#fff6da'], [10, '#fffef4', '#f1f0da', '#c9d1ae', '#fffbe6'], [13, '#f4efdc', '#d3d6bd', '#a3b094', '#fff9e4'], [16, '#fff4d8', '#e6ddb0', '#b0b182', '#fff3cc'], [18.3, '#fbd9a4', '#b7a56f', '#5e6b4d', '#ffe6b0'], [19.2, '#b7a16a', '#4d5b45', '#223029', '#ffd996'], [20, '#4f6a5a', '#213832', '#0c1613', '#ffd996']],
    palabra: [[0, '#333d2b'], [18.9, '#fff3d6']], texto: [[0, '#262d20'], [18.8, '#fff3d6']],
  },

  d3: {
    fuentes: ['400 100px Gloock', '500 30px Figtree'], calor: 0.6, tinte: '#fbfdf4', sombra: '#2c3324', borroso: '#59341d', mango: ['#2b2118', '#5b4630'],
    // marrón por fuera como la del logo; el plato, crema moteado
    taza: { forma: 'cuenco', asa: 'redonda', A: '#6e4d31', R: '#8c6a48', B: '#f6eed9', M: '#2a1a0e', mota: 0.55, aspero: 0.46, brillo: 0.7, mate: 0.4, colorAsa: '#6e4d31' },
    plato: { A: '#f2e9d2', R: '#8c6a48', B: '#f2e9d2', M: '#6b5236', mota: 0.62, aspero: 0.40, brillo: 0.8 },
    producto: {
      tipo: 'paquete', variantes: [{ fondo: '#fbf3de', tinta: '#3a4534', sol: '#d9806b', a: 'Honduras', b: 'Cantarranas', valvula: '#3a4534' }, { fondo: '#fbf3de', tinta: '#3a4534', sol: '#e0a94e', a: 'Bolivia', b: 'Finca El Porvenir', valvula: '#3a4534' }, { fondo: '#fbf3de', tinta: '#3a4534', sol: '#8fa58c', a: 'Colombia', b: 'Santander', valvula: '#3a4534' }],
      pintar(x, v) { const W = 896; x.fillStyle = '#eadfc2'; x.fillRect(0, 0, W, 140); x.fillStyle = v.sol; x.beginPath(); x.arc(W / 2, 575, 218, 0, 7); x.fill();
        dibujarLogo(x, LOGO.marca, [v.tinta, '#66492f'], W / 2, 575, 376); x.fillStyle = v.tinta; x.font = '400 128px Gloock'; x.fillText(v.a, W / 2, 960); x.font = '500 54px Figtree'; x.fillText(v.b, W / 2, 1038); x.fillRect(W / 2 - 60, 1092, 120, 6); x.font = '500 44px Figtree'; x.fillText('Bonsai, casa de café', W / 2, 1166); },
    },
    suelto: { tipo: 'grano' }, ola: { color: '#26372f', tonos: ['#e3a55b', '#96602c', '#3c3b22'] },
  },

  /* el bonsái crece hoja por hoja con el scroll */
  especial(h) { const { gsap, $$, esconder } = h; bonsai(h); const T = $$('.arbol .tronco'), t = gsap.timeline({ scrollTrigger: { trigger: '.arbol', start: 'top 88%', end: 'top 12%', scrub: 0.5 } });
    T.forEach((r, i) => { esconder(r); t.to(r, { strokeDashoffset: 0, duration: i ? 0.6 : 1, ease: 'none' }, i ? 0.7 + i * 0.12 : 0); }); t.from($$('.arbol .h'), { scale: 0, transformOrigin: '50% 100%', duration: 0.3, stagger: { each: 0.012, from: 'start' }, ease: 'back.out(1.7)' }, 1.0); },
  quieta(h) { bonsai(h); },
};
// las hojas: nubes de hojitas alrededor de cada punta. Siempre salen iguales
function bonsai({ $ }) { const g = $('.arbol .copa'); if (!g || g.childNodes.length) return; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), V = ['#a9b98c', '#8fa277', '#c3cda5', '#7d9168', '#d9806b'];
  const N = [[112, 196, 74, 34], [206, 128, 92, 44], [318, 160, 84, 38], [72, 276, 58, 26], [368, 246, 62, 28], [256, 226, 70, 26]]; let o = '';
  N.forEach(([cx, cy, a, b]) => { for (let i = 0; i < 34; i++) { const t = r() * 6.283, q = Math.sqrt(r()), x = cx + Math.cos(t) * q * a, y = cy + Math.sin(t) * q * b * (Math.sin(t) > 0 ? 0.72 : 1.15), c = r() < 0.07 ? V[4] : V[Math.floor(r() * 4)], e = 0.75 + r() * 0.65; o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(r() * 130 - 65).toFixed(0)}) scale(${e.toFixed(2)})"><path class="h" fill="${c}" d="M0 0C-7 -6 -6 -16 0 -22C6 -16 7 -6 0 0Z"/></g>`; } }); g.innerHTML = o; }
