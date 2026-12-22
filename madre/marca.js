/* LO PROPIO DE MADRE: contacto, letras talladas, luz, taza, lo que se come a cada hora y la tarjeta de sellos. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '5492914046407', instagram: 'madrebrunchycafe' },
  sinPrecios: true, botonPedir: 'Reservar por WhatsApp',

  /* palabras gigantes: talladas como las del cartel, mitad clara y mitad verde (los colores, en propio.css) */
  letras: { fuente: '800 $ "League Spartan", "Arial Black", sans-serif', junta: -0.012, factor: 1.012, tope: 0.215, topeCompu: 0.42, cola: '[gjpqyQ,¿]' },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#fbf6ea', crece: 3.6,
  carga: [5, 6.5], reloj: [[0, 390], [0.9, 410], [2.9, 425], [4.6, 435], [6.75, 450], [8.4, 455]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'A la mesa'],
  luz: [1, 0.85, 0.63], ambiente: 0.70, pelicula: { lado: -1, grano: 1.05, px: -0.06, pz: 0.12 },

  dia: {
    calor: 0.8, cierra: 'Madre cierra', noche: 18.8,
    cielos: [[7.5, '#fff6e0', '#eed9ac', '#c3ab72', '#fff4d4'], [10, '#fffdf4', '#f6ebcd', '#d9cd9f', '#fff9e2'], [13, '#fffffb', '#f3f0dc', '#cdd3b4', '#fffdf0'], [16.5, '#fff3d6', '#ecd6a0', '#b9a76e', '#fff0c9'], [18.4, '#f6d49a', '#bcab70', '#4d6a53', '#ffe7b0'], [19.3, '#b9a468', '#476049', '#1f2f26', '#ffd996'], [20.5, '#4a6650', '#22342a', '#0e1712', '#ffd996']],
    palabra: [[0, '#2a3b30'], [18.9, '#f6eedc']], texto: [[0, '#1d2a22'], [18.8, '#f6eedc']],
  },

  d3: {
    fuentes: ['800 100px "League Spartan"'], calor: 0.75, tinte: '#fffdf4', sombra: '#26352b', borroso: '#5b3a22', mango: ['#1f2d25', '#3f5a49'],
    // crema arriba, verde botella abajo; el plato es enlozado blanco con el borde negro
    taza: { forma: 'redonda', asa: 'redonda', A: '#eadfc4', R: '#eadfc4', B: '#f8f1de', M: '#8a744c', mota: 0.22, aspero: 0.34, colorAsa: '#2c4134' },
    plato: { A: '#fbfaf5', R: '#171c19', B: '#fbfaf5', M: '#fbfaf5', mota: 0, aspero: 0.22 },
    pielTaza(x, K) { const { w, h } = K; x.fillStyle = '#2c4134'; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 128; i++) { const a = i / 128, f = a * Math.PI * 2; x.lineTo(a * w, K.Y(0.66 + 0.012 * Math.sin(f * 3 + 1) + 0.007 * Math.sin(f * 7 + 2))); } x.lineTo(w, h); x.fill(); },
    pielPlato(x) { x.save(); x.rotate(0.5); dibujarLogo(x, LOGO.nombre, ['#22332a', '#ffffff'], 0, 0.76, 0.50); x.restore(); },
    producto: { tipo: 'varios', variantes: [{ tipo: 'medialunas', escala: 0.77 }, { tipo: 'toston', escala: 0.77 }, { tipo: 'torta', escala: 0.80, plato: '#fbfaf5', capas: [[0.22, '#3b1c0f', '#6a3a20', 'bizcocho'], [0.10, '#c98b4b', '#dba564', 'crema'], [0.22, '#3b1c0f', '#6a3a20', 'bizcocho'], [0.10, '#f5ead2', '#fffaf0', 'crema'], [0.20, '#3b1c0f', '#6a3a20', 'bizcocho']], cubierta: ['#f3e7cd', '#fffaf0'], migas: '#4a2413', copete: '#fbf3e1', giro: 24 }] },
    suelto: { tipo: 'miga', colores: ['#d9a860', '#c08a42', '#ecc98d'], escala: 0.34, alto: 0.4 }, ola: { color: '#22342a', tonos: ['#e8a75c', '#a5632b', '#3d3a1f'] },
  },

  /* la tarjeta se llena de corazones al bajar */
  especial({ gsap, $$ }) { gsap.fromTo($$('.sello'), { scale: 0, rotation: (i) => (i % 2 ? 40 : -40), transformOrigin: '50% 50%' }, { scale: 1, rotation: (i) => (i % 2 ? 7 : -9), stagger: 0.5, duration: 0.6, ease: 'back.out(2.4)', scrollTrigger: { trigger: '.tarjeta', start: 'top 74%', end: 'top 22%', scrub: 0.4 } }); },
  quieta({ $$ }) { $$('.sello').forEach((s, i) => { s.style.transform = `rotate(${i % 2 ? 7 : -9}deg)`; }); },
};
