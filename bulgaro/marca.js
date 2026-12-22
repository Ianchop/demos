/* LO PROPIO DE BÚLGARO: contacto, letras, luz, taza, paquete y su sección. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '', instagram: 'bulgarocoffee' },          // si confirman el número: whatsapp: '549291…'
  sinPrecios: true, botonPedir: 'Pedirlo por Instagram',

  /* palabras gigantes */
  letras: { fuente: '400 $ "Krona One", Arial, sans-serif', junta: 0.045, factor: 1, cola: '[gjpqy]', topeCompu: 0.34 },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#eef0ea',
  carga: [5, 6.5], reloj: [[0, 390], [0.9, 410], [2.9, 425], [4.6, 435], [6.75, 450], [8.4, 455]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Para llevar'],
  luz: [1, 0.90, 0.76], ambiente: 0.74, pelicula: { grano: 1.0 },

  /* el cielo de cada hora: [hora, claro, medio, oscuro, sol] */
  dia: {
    calor: 0.55, cierra: 'Búlgaro cierra', noche: 18.9,
    cielos: [[7.5, '#fdf6e6', '#d9ddc6', '#a3b8a2', '#fff7dd'], [10, '#ffffff', '#e9efe3', '#bccdb9', '#fffbe8'], [13, '#ffffff', '#f3f4ea', '#d3dccb', '#fffdf0'], [16.5, '#fdf5e2', '#e4e0c4', '#a9bd9f', '#fff4d2'], [18.5, '#f3d9b4', '#b9b48f', '#5f8468', '#ffe6b8'], [19.4, '#a8b08c', '#4a7257', '#1f4634', '#ffd9a0'], [20, '#4d7a5f', '#1f4a36', '#0f261c', '#ffd9a0']],
    palabra: [[0, '#1f4f39'], [18.4, '#173a2a'], [19.2, '#f0ead2']], texto: [[0, '#16251d'], [18.75, '#f4f3ee']],
  },

  d3: {
    fuentes: ['400 100px "Krona One"', '500 30px "Work Sans"'], calor: 0.45, tinte: '#f6fbf4', sombra: '#20382b', migas: '#4d2412', borroso: '#5b2f1c', mango: ['#151617', '#34373a'],
    // gres verde agua, con el borde y el pie de barro sin esmaltar
    taza: { forma: 'recta', asa: 'redonda', A: '#a4bfab', R: '#b98a63', B: '#ece9dd', M: '#5f5440', mate: 1, mota: 0.42, brillo: 0.9, aspero: 0.40, pie: 1 },
    plato: { A: '#a4bfab', R: '#b98a63', B: '#a4bfab', M: '#5f5440', mate: 1, mota: 0.42, brillo: 0.9, aspero: 0.40 },
    producto: {
      tipo: 'paquete', variantes: [{ fondo: '#24573f', letra: 'En grano', valvula: '#10241a' }, { fondo: '#24573f', letra: 'Molido', valvula: '#10241a', molido: 1 }],
      pintar(x, v) {
        const W = 896, crema = '#f4f3ee'; x.fillStyle = '#1b4431'; x.fillRect(0, 0, W, 150);
        dibujarLogo(x, LOGO.nombre, [crema], W / 2, 500, 640); x.fillStyle = crema; x.font = '500 46px "Work Sans"'; x.fillText('Zapiola 15, Bahía Blanca', W / 2, 610);
        // etiqueta de papel: qué hay adentro
        x.fillStyle = crema; x.fillRect(150, 760, W - 300, 330); x.fillStyle = '#1f4f39'; x.font = '400 82px "Krona One"'; x.fillText(v.letra, W / 2, 900); x.font = '500 46px "Work Sans"'; x.fillText('un cuarto de kilo', W / 2, 985);
        for (let i = 0; i < 9; i++) { const cx = 240 + i * 52, cy = 1040; if (v.molido) for (let k = 0; k < 9; k++) { x.beginPath(); x.arc(cx - 18 + (k % 3) * 18, cy - 14 + Math.floor(k / 3) * 14, 3.4, 0, 7); x.fill(); } else { x.beginPath(); x.ellipse(cx, cy, 13, 19, 0.5, 0, 7); x.fill(); } }
      },
    },
    suelto: { tipo: 'grano' }, ola: { color: '#1f4a36', tonos: ['#e0a765', '#9a6231', '#3a3a22'] },
  },

  /* la pila de tazas: se arma sola al bajar */
  especial({ gsap, $$ }) { gsap.fromTo($$('.pila g'), { y: -105, rotation: (i) => [-7, 6, -5][i], opacity: 0, transformOrigin: '50% 100%' }, { y: 0, rotation: 0, opacity: 1, stagger: 0.5, duration: 0.6, ease: 'power2.in', scrollTrigger: { trigger: '.pila', start: 'top 78%', end: 'top 30%', scrub: 0.5 } }); },
};
