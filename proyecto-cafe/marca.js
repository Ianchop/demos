/* LO PROPIO DE PROYECTO: contacto, letras, luz, taza, jarrones y los planos. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '', instagram: 'somosproyecto.cafe' },          // si pasan un número: whatsapp: '549291…'
  sinPrecios: true, botonPedir: 'verlo en instagram',

  letras: { fuente: '800 $ Outfit, "Century Gothic", sans-serif', junta: 0.028, factor: 1, tope: 0.20, topeCompu: 0.42 },
  tonos: [0, 1, 1, 0, 0, 0], entrada: '#ffffff', crece: 3.4,
  carga: [5.5, 7], reloj: [[0, 420], [0.9, 440], [2.9, 455], [4.6, 465], [6.75, 480], [8.4, 485]], etapas: ['bajá', 'molienda', 'espresso', 'taza', 'abrimos', 'atelier'],
  luz: [1, 0.95, 0.88], ambiente: 0.84, pelicula: { grano: 1.04 },

  dia: {
    calor: 0.3, cierra: 'proyecto cierra', noche: 18.9,
    cielos: [[8, '#ffffff', '#f7dcd8', '#ebb3ab', '#fff6ee'], [10.5, '#ffffff', '#f1f2fd', '#c9d1f6', '#ffffff'], [13, '#ffffff', '#fbe9e6', '#efc0b9', '#ffffff'], [16.5, '#fffaf7', '#f8d3cd', '#e8978a', '#fff3ea'], [18.3, '#ffe0d6', '#e8705f', '#8a4a94', '#ffeadb'], [19.1, '#d9738a', '#4a4fc0', '#1d2f8f', '#ffd9cd'], [20, '#4a5fd6', '#2438a8', '#101b5c', '#ffd9cd']],
    palabra: [[0, '#2941bc'], [18.7, '#ffffff']], texto: [[0, '#1a2a80'], [18.7, '#ffffff']],
  },

  d3: {
    fuentes: ['800 100px Outfit'], calor: 0.2, tinte: '#ffffff', sombra: '#2a357a', relleno: '#e6ebff', borroso: '#5b3020', mango: ['#1d2f96', '#4a63e0'],
    // rosa chicle con el asa azul cobalto, como sus mesas y sus sillas
    taza: { forma: 'recta', asa: 'aro', A: '#efb2a9', R: '#efb2a9', B: '#ffffff', M: '#c97f74', mota: 0.10, aspero: 0.40, brillo: 0.7, colorAsa: '#2941bc' },
    plato: { A: '#ffffff', R: '#2941bc', B: '#ffffff', M: '#ffffff', mota: 0, aspero: 0.30 },
    producto: { tipo: 'jarrones', variantes: [{ forma: 'botella', colores: ['#e9a49a', '#2941bc'] }, { forma: 'dosAsas', colores: ['#2c46c4', '#efb2a9'] }, { forma: 'aros', colores: ['#e8705f', '#f3c4bd'] }] },
    suelto: { tipo: 'grano' }, ola: { color: '#2941bc', tonos: ['#f2a273', '#d9604f', '#6a3d9a'] },
  },

  /* los planos se dibujan solos, línea por línea */
  especial({ gsap, $$, esconder }) { $$('.plano').forEach((p) => { const L = Array.from(p.querySelectorAll('path,circle,line')), t = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 86%', end: 'top 34%', scrub: 0.4 } }); L.forEach((l, i) => { esconder(l); t.to(l, { strokeDashoffset: 0, duration: 0.5, ease: 'none' }, i * 0.14); }); t.from(p.querySelectorAll('text'), { opacity: 0, duration: 0.3 }, '-=0.3'); }); },
};
