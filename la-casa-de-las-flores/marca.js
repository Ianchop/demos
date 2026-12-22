/* LO PROPIO DE LA CASA DE LAS FLORES: contacto, letras, luz, taza pintada, florero y las flores que crecen. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '5492914643003', instagram: 'lacasadelasfloresbb' },          // el de Belgrano; el de Alem está en carta.js (OPCIONES) y en index.html
  botonPedir: 'Reservar por WhatsApp',

  letras: { fuente: '400 $ Caprasimo, "Cooper Black", Georgia, serif', junta: 0.012, factor: 1, tope: 0.20, topeCompu: 0.40 },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#f8dbe1', crece: 3.6,
  carga: [5.5, 7], reloj: [[0, 420], [0.9, 440], [2.9, 455], [4.6, 465], [6.75, 480], [8.4, 485]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Dos casas'],
  luz: [1, 0.88, 0.74], ambiente: 0.76, pelicula: { lado: -1, px: -0.02 },

  dia: {
    calor: 0.65, cierra: 'Colorín, colorado', noche: 19,
    cielos: [[8, '#fff0ee', '#f7c9d0', '#e294a8', '#fff6dc'], [10, '#fff9f5', '#fbe3e4', '#eebac5', '#fffbe8'], [13, '#fffef6', '#fdf3cf', '#f0cf7c', '#fffdf0'], [16, '#fffaf4', '#e9ddf5', '#c9bae0', '#fff6da'], [18.5, '#ffe0c9', '#eda2a5', '#b05a80', '#fff0c8'], [19.3, '#eba39d', '#8f4c78', '#2f4a5c', '#ffe3a8'], [20, '#a05c82', '#3a4a63', '#152e35', '#ffe3a8'], [21, '#3d6470', '#1b3b42', '#0a1a1e', '#ffe3a8']],
    palabra: [[0, '#9c2f55'], [19.1, '#ffe9ec']], texto: [[0, '#1d3a40'], [19.1, '#ffe9ec']],
  },

  d3: {
    fuentes: ['400 100px Caprasimo'], calor: 0.6, tinte: '#fffafa', sombra: '#3c3340', borroso: '#6b321c', mango: ['#1d3a40', '#3f7079'],
    // blanca, con el borde y las rayas azules y las flores del mural pintadas alrededor
    taza: { forma: 'tulipa', asa: 'fina', A: '#fdfaf4', R: '#3f7584', B: '#fffcf5', M: '#fdfaf4', mota: 0, aspero: 0.24, colorAsa: '#fdfaf4' },
    plato: { A: '#fdfaf4', R: '#3f7584', B: '#fdfaf4', M: '#fdfaf4', mota: 0, aspero: 0.24 },
    pielTaza(x, K) { x.fillStyle = '#3f7584'; for (const [y, a] of [[1.06, 0.022], [0.235, 0.024], [0.19, 0.010]]) x.fillRect(0, K.Y(y + a / 2), K.w, a / 1.25 * K.h);
      const F = [[-150, 0.66, 0.27, 'c'], [-108, 0.52, 0.17, 'n'], [-70, 0.74, 0.20, 'n'], [-28, 0.60, 0.29, 'c'], [12, 0.78, 0.17, 'n'], [42, 0.56, 0.31, 'c'], [86, 0.72, 0.19, 'n'], [122, 0.52, 0.22, 'c'], [160, 0.80, 0.16, 'n']];
      F.forEach(([g, y, t], i) => { for (const [d, e] of [[-0.9, 1], [1.1, 0.9], [2.6, 0.8]]) K.en(g, y, t, (c) => { c.rotate(d + i); hojita(c, 1.62 * e); }); }); F.forEach(([g, y, t, k], i) => K.en(g, y, t, (c) => { c.rotate(i * 1.3); (k === 'c' ? camelia : narciso)(c); }));
      for (let i = 0; i < 26; i++) K.en(-180 + i * 13.85, 0.34 + 0.10 * ((i * 7) % 5) / 5, 0.022, (c) => { c.fillStyle = i % 2 ? '#e58fa4' : '#f0c551'; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); }); },
    pielPlato(x) { x.lineWidth = 0.018; x.strokeStyle = '#3f7584'; for (const r of [0.93, 0.52]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); } for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.2; x.save(); x.rotate(a); x.translate(0, 0.735); const t = i % 2 ? 0.115 : 0.155; x.scale(t, t); for (const d of [1.35, -1.35]) { x.save(); x.rotate(d); hojita(x, 1.75); x.restore(); } (i % 2 ? narciso : camelia)(x); x.restore(); } },
    producto: { tipo: 'florero', escala: 0.98, variantes: [{ flor: 'camelia', colores: ['#c4486c', '#f3a9ba', '#f0c551', '#f0c551'] }, { flor: 'narciso', colores: ['#f3cf57', '#fff3c4', '#e08a2a', '#f2b53c'] }] },
    suelto: { tipo: 'petalo', colores: ['#f0a3b5', '#e58fa4', '#f7d56b', '#fbe0e5'], escala: 0.95, plano: 1 }, ola: { color: '#274f56', tonos: ['#f0a36b', '#b8553f', '#5b3b45'] },
  },

  /* las flores salen de la borra del café a medida que se baja */
  especial({ gsap, $$, esconder }) {
    const t = gsap.timeline({ scrollTrigger: { trigger: '.jardin', start: 'top 82%', end: 'top 14%', scrub: 0.5 } });
    $$('.jardin .planta').forEach((p, i) => { const tallo = p.querySelector('.tallo'); esconder(tallo); t.to(tallo, { strokeDashoffset: 0, duration: 1, ease: 'none' }, i * 0.22).from(p.querySelectorAll('.hoja'), { scale: 0, transformOrigin: '0% 100%', duration: 0.4, stagger: 0.1 }, i * 0.22 + 0.45).from(p.querySelector('.flor'), { scale: 0, rotation: -120, transformOrigin: '50% 50%', duration: 0.7, ease: 'back.out(1.6)' }, i * 0.22 + 0.85); });
  },
};
/* pinceladas: 1 es el radio de la flor */
function hojita(x, l) { x.fillStyle = '#5b8a63'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * 0.30, -l * 0.55, 0, -l); x.quadraticCurveTo(-l * 0.30, -l * 0.55, 0, 0); x.fill(); x.strokeStyle = '#3f6b4b'; x.lineWidth = 0.05; x.beginPath(); x.moveTo(0, -0.2); x.lineTo(0, -l * 0.88); x.stroke(); }
function camelia(x) { [[8, 0.66, 0.36, '#e58fa4'], [7, 0.44, 0.31, '#efaab9'], [6, 0.24, 0.24, '#dd7f98']].forEach(([n, R, r, c], k) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + k * 0.4; x.fillStyle = c; x.strokeStyle = '#c4607f'; x.lineWidth = 0.045; x.beginPath(); x.ellipse(Math.cos(a) * R, Math.sin(a) * R, r, r * 0.92, a, 0, 7); x.fill(); x.stroke(); } }); x.fillStyle = '#f0c551'; x.beginPath(); x.arc(0, 0, 0.16, 0, 7); x.fill(); }
function narciso(x) { x.lineWidth = 0.05; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; x.fillStyle = i % 2 ? '#fbdf83' : '#f7d15f'; x.strokeStyle = '#d9a02f'; x.beginPath(); x.ellipse(Math.cos(a) * 0.60, Math.sin(a) * 0.60, 0.42, 0.25, a, 0, 7); x.fill(); x.stroke(); } x.fillStyle = '#e8952f'; x.strokeStyle = '#c06f1c'; x.beginPath(); x.arc(0, 0, 0.30, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#b8620f'; x.beginPath(); x.arc(0, 0, 0.13, 0, 7); x.fill(); }
