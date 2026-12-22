/* LO PROPIO DE EL NIETO DE ARIAS: contacto, letras, luz, taza, jarros y el club. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '5492916441702', instagram: 'elnietodearias' },
  botonPedir: 'Pedirlo por WhatsApp',

  letras: { fuente: '400 $ Rye, "Rockwell", Georgia, serif', junta: 0.010, factor: 1, tope: 0.20, topeCompu: 0.38, cola: '[gjpqyQ,]' },
  tonos: [1, 0, 1, 0, 0, 0], entrada: '#5d747b',
  carga: [4.5, 6], reloj: [[0, 360], [0.9, 380], [2.9, 395], [4.6, 405], [6.75, 420], [8.4, 425]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Para llevar'],
  luz: [1, 0.83, 0.60], ambiente: 0.66, pelicula: { px: 0.02 },

  dia: {
    calor: 0.85, cierra: 'Hasta mañana', noche: 18.7,
    cielos: [[7, '#ffe6c2', '#c9b9a0', '#7f949a', '#fff0cf'], [9.5, '#fbf4e6', '#d9d8cd', '#a3b4b6', '#fff6e0'], [13, '#fdfaf2', '#e6e4db', '#b9c4c3', '#fffaea'], [16, '#fdf0d6', '#ddcfae', '#a3a798', '#fff2d2'], [18.2, '#f9cf92', '#b48b57', '#5b6b6c', '#ffe3aa'], [19, '#d99a57', '#6f5844', '#2f3b45', '#ffd38a'], [20, '#8a6844', '#394650', '#191f25', '#ffd38a'], [21, '#4f6b73', '#27323b', '#0f1317', '#ffd38a']],
    palabra: [[0, '#2f4048'], [18.6, '#f3e3c4']], texto: [[0, '#1f2a31'], [18.6, '#f6ead3']],
  },

  d3: {
    fuentes: ['400 100px Rye', '600 40px Barlow'], calor: 0.85, tinte: '#fff9ef', sombra: '#2a2019', borroso: '#59311c', mango: ['#3a2013', '#75482b'],
    // azul petróleo con el auto del logo en dorado; el plato, gris piedra
    taza: { forma: 'recta', asa: 'cuadrada', A: '#4a6771', R: '#b4924f', B: '#f1e9d8', M: '#1f2f36', mota: 0.24, aspero: 0.34, colorAsa: '#4a6771' },
    plato: { A: '#b9b6ae', R: '#8f8b82', B: '#b9b6ae', M: '#5d5a54', mota: 0.45, aspero: 0.52, brillo: 0.55 },
    pielTaza(x, K) { for (const g of [18, -162]) K.en(g, 0.60, 0.0052, (c) => { c.translate(-154, -876); c.fillStyle = '#dcb765'; c.fill(new Path2D(LOGO.partes.auto)); c.fill(new Path2D(LOGO.partes.ruedas)); }); x.fillStyle = '#dcb765'; for (const [y, a] of [[0.385, 0.014], [0.355, 0.006]]) x.fillRect(0, K.Y(y), K.w, a / 1.25 * K.h); },
    producto: {
      tipo: 'jarros', escala: 1.02, variantes: [{ objeto: 'jarro' }, { objeto: 'aluminio' }, { objeto: 'viaje' }],
      pintar(x, w, h, que) { const [fondo, letra, auto] = { jarro: ['#f3efe4', '#2f4f59', '#a47f38'], aluminio: ['#c3d3dd', '#414d55', '#414d55'], viaje: ['#3f5a63', '#f0e4c8', '#d9b566'] }[que], ancho = { jarro: 1.55, aluminio: 1.85, viaje: 1.72 }[que]; x.fillStyle = fondo; x.fillRect(0, 0, w, h);
        if (que === 'jarro') { let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); x.fillStyle = '#7f959c'; for (let i = 0; i < 260; i++) { x.globalAlpha = 0.25 + r() * 0.4; x.beginPath(); x.arc(r() * w, r() * h, 0.6 + r() * 1.6, 0, 7); x.fill(); } x.globalAlpha = 1; }
        // la tela da toda la vuelta: se achica el ancho para que el dibujo no se estire
        for (const cx of [0.5, 0]) for (const d of cx ? [0] : [0, 1]) { x.save(); x.translate((cx + d) * w + (cx ? -20 : 0), h * 0.5); x.scale(1 / ancho * (que === 'jarro' ? 1 : 0.86), que === 'jarro' ? 1 : 0.78); x.textAlign = 'center'; x.fillStyle = letra; x.font = '400 76px Rye'; x.fillText('El Nieto', 0, 10); x.font = '400 50px Rye'; x.fillText('de Arias', 0, 72); x.fillStyle = auto; x.translate(-154 * 1.0, -100 - 876); x.fill(new Path2D(LOGO.partes.auto)); x.fill(new Path2D(LOGO.partes.ruedas)); x.restore(); } },
    },
    suelto: { tipo: 'grano' }, ola: { color: '#2b363f', tonos: ['#e9a350', '#a3622c', '#4b3a30'] },
  },

  /* un café por día: las tacitas se llenan mientras el auto avanza por la ruta */
  especial({ gsap, $, $$ }) { const t = gsap.timeline({ scrollTrigger: { trigger: '.mes', start: 'top 78%', end: 'bottom 58%', scrub: 0.4 } }), C = $$('.mes .lleno'); t.from(C, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.25, stagger: 0.1, ease: 'none' }, 0); gsap.fromTo('.ruta svg', { x: () => -$('.ruta svg').getBoundingClientRect().width * 1.1 }, { x: () => $('.ruta').clientWidth * 1.02, ease: 'none', scrollTrigger: { trigger: '.ruta', start: 'top 100%', end: 'bottom 0%', scrub: 0.5, invalidateOnRefresh: true } }); gsap.to('.ruta .rueda', { rotation: 1080, svgOrigin: (i) => [95, 209][i] + ' 890', ease: 'none', scrollTrigger: { trigger: '.ruta', start: 'top 100%', end: 'bottom 0%', scrub: 0.5 } }); },
};
