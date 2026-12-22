/* LO PROPIO DE OVEJA NEGRA: contacto, letras, luz, taza, paquete y el rebaño. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '', instagram: 'ovejanegrabahia' },        // si tienen WhatsApp: whatsapp: '549291…'
  sinPrecios: true, botonPedir: 'Preguntar por Instagram',

  /* palabras gigantes */
  letras: { fuente: '400 $ "Bagel Fat One", "Arial Rounded MT Bold", sans-serif', junta: 0.01, factor: 1, tope: 0.21, topeCompu: 0.44 },
  tonos: [0, 0, 1, 1, 0, 0], entrada: '#fbf3e0', crece: 3.4,
  carga: [4.75, 6.25], reloj: [[0, 375], [0.9, 395], [2.9, 410], [4.6, 420], [6.75, 435], [8.4, 440]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'En grano'],
  luz: [1, 0.86, 0.68], ambiente: 0.70, pelicula: { grano: 0.99, porta: 0.81 },

  /* el cielo de cada hora: [hora, claro, medio, oscuro, sol] */
  dia: {
    calor: 0.75, cierra: 'La oveja se va a dormir', noche: 17.2,
    cielos: [[7.25, '#fff3dc', '#f0cda2', '#d98f6c', '#fff6df'], [10, '#fffaf0', '#f8e4bf', '#e6bd8a', '#fff8e4'], [13, '#fffef8', '#fbf0d8', '#ecd3a6', '#fffcee'], [15, '#fff6e2', '#f6d9ab', '#dda26d', '#fff1cf'], [16.6, '#fbd9ae', '#dd7f61', '#a83c33', '#ffe9bd'], [17.4, '#d9705a', '#8a2a2b', '#3d1114', '#ffd9a8'], [18, '#6e1f22', '#2a0c0f', '#0b0b0c', '#ffd9a8']],
    palabra: [[0, '#0b0b0c'], [16.8, '#fbf3e0']], texto: [[0, '#0b0b0c'], [16.8, '#fbf3e0']],
  },

  d3: {
    fuentes: ['400 100px "Bagel Fat One"', '700 30px Karla'], calor: 0.75, tinte: '#fffaf2', sombra: '#3a1a14', mango: ['#17100d', '#3a241b'],
    // negra y brillante, con la cara de la oveja; el plato es crema con el borde negro
    taza: { forma: 'redonda', asa: 'redonda', A: '#121214', R: '#121214', B: '#f4e8d2', M: '#3c3a40', mota: 0.12, aspero: 0.30, colorAsa: '#121214' },
    plato: { A: '#f1e2c6', R: '#141416', B: '#f1e2c6', M: '#8a6a4a', mota: 0.18, aspero: 0.32 },
    pielTaza(x, K) { const P = LOGO.partes, d = (k) => new Path2D(P[k]);
      for (const g of [20, -160]) K.en(g, 0.60, 0.0026, (c) => { c.translate(-302, -286); c.fillStyle = '#fbf8f1'; c.fill(d('cara')); c.fillStyle = '#121214'; c.fill(d('ojos')); c.fill(d('hueco')); c.strokeStyle = '#121214'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke(d('boca')); }); },
    pielPlato(x) { x.save(); x.rotate(-0.62); dibujarLogo(x, LOGO.marca, ['#121214', '#f1e2c6'], 0, 0.76, 0.24); x.restore(); },
    producto: {
      tipo: 'paquete', variantes: [{ fondo: '#17171a', faja: '#f3e6cd', tinta: '#17171a', a: 'Blend', b: 'house' }, { fondo: '#17171a', faja: '#c54f3f', tinta: '#fbf3e0', a: 'México' }, { fondo: '#17171a', faja: '#e0a548', tinta: '#17171a', a: 'Colombia' }, { fondo: '#17171a', faja: '#8fa878', tinta: '#17171a', a: 'Brasil' }],
      pintar(x, v) { const W = 896; x.fillStyle = '#0b0b0c'; x.fillRect(0, 0, W, 140);
        dibujarLogo(x, { vb: LOGO.marca.vb, capas: LOGO.marca.capas }, ['#fbf8f1', '#17171a'], W / 2, 545, 430);
        x.fillStyle = v.faja; x.fillRect(0, 850, W, 270); x.fillStyle = v.tinta; x.font = `400 ${v.b ? 104 : 128}px "Bagel Fat One"`; x.fillText(v.b ? v.a + ' ' + v.b : v.a, W / 2, 1000); x.font = '700 48px Karla'; x.fillText('café en grano', W / 2, 1075); },
    },
    suelto: { tipo: 'grano' }, ola: { color: '#0b0b0c', tonos: ['#f08f32', '#c4531a', '#5f1c12'] },
  },

  /* el rebaño cruza la pantalla con el scroll: todas blancas menos una */
  especial({ gsap, $, $$ }) {
    gsap.fromTo('.rebano', { x: () => innerWidth * 0.55 }, { x: () => -Math.max(0, $('.rebano').scrollWidth - innerWidth * 0.94), ease: 'none', scrollTrigger: { trigger: '.campo', start: 'top 96%', end: 'bottom 12%', scrub: 0.5, invalidateOnRefresh: true } });
    $$('.rebano svg').forEach((o, i) => gsap.to(o, { y: -9, rotation: i % 2 ? 2.5 : -2.5, transformOrigin: '50% 100%', duration: 0.42 + (i % 3) * 0.07, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.11 }));
  },
};
