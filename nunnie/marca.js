/* LO PROPIO DE NUNNIE: contacto, letras, luz, taza acanalada, cookies y la rama de cerezo. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '5492915261853', instagram: 'nunniepasteleria' },
  botonPedir: 'Pedir por WhatsApp',

  letras: { fuente: '400 $ "Yeseva One", Georgia, serif', junta: 0.006, factor: 1.004, tope: 0.215, topeCompu: 0.44, cola: '[gjpqy]' },
  tonos: [0, 0, 1, 0, 0, 0], entrada: '#e9f2f5', olaClara: 1,
  carga: [6, 7.5], reloj: [[0, 450], [0.9, 470], [2.9, 485], [4.6, 495], [6.75, 510], [8.4, 515]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'La vitrina'],
  luz: [1, 0.92, 0.84], ambiente: 0.80,

  dia: {
    calor: 0.45, cierra: 'Nunnie cierra', noche: 19,
    cielos: [[8.5, '#fff8f2', '#dcebf1', '#a9cbd6', '#fffaf0'], [10.5, '#ffffff', '#e8f2f6', '#c0dbe4', '#fffdf6'], [13, '#ffffff', '#f7efec', '#ecd2cd', '#fffef8'], [16, '#fffaf6', '#f4dcd7', '#dfb2ac', '#fff6e8'], [18.5, '#ffe9da', '#efc6bd', '#cda0a6', '#fff0d8'], [19.3, '#e8b8ae', '#8f7c93', '#4a6674', '#ffe6bd'], [20.2, '#9c8a9e', '#4d6876', '#22343d', '#ffe6bd'], [21, '#4f6d7a', '#263c46', '#101c21', '#ffe6bd']],
    palabra: [[0, '#2f5361'], [19.1, '#fbeee9']], texto: [[0, '#22393f'], [19.1, '#fbeee9']],
  },

  d3: {
    fuentes: ['400 100px "Yeseva One"'], calor: 0.4, tinte: '#fbfdff', sombra: '#4a4a58', relleno: '#ffe3d6', borroso: '#5e3524', mango: ['#c9a24a', '#ecd08a'],
    // porcelana blanca acanalada, con el filo dorado
    taza: { forma: 'tulipa', asa: 'fina', canaletas: 22, A: '#fbfaf8', R: '#c0913a', B: '#fdfcfa', M: '#fbfaf8', mota: 0, aspero: 0.22, colorAsa: '#c69a44' },
    plato: { canaletas: 34, A: '#fbfaf8', R: '#c0913a', B: '#fbfaf8', M: '#fbfaf8', mota: 0, aspero: 0.22 },
    pielPlato(x) { x.strokeStyle = '#c69a44'; x.lineWidth = 0.012; x.beginPath(); x.arc(0, 0, 0.545, 0, 7); x.stroke(); },
    producto: { tipo: 'cookies', escala: 0.98, variantes: [
      { masa: ['#6b3a1c', '#b0793f'], trozos: ['#2a130a', '#c89455', '#e8c98d'] },          // Ferrero
      { masa: ['#6b0f18', '#b32b38'], trozos: ['#fbf1df', '#f3dfc2', '#7a1420'] },          // Red velvet
      { masa: ['#a5703a', '#e3bb7c'], trozos: ['#b3213d', '#7f9a45', '#f2e3c4'] },          // Frambuesa y pistacho
      { masa: ['#8a4a1c', '#d09654'], trozos: ['#2b130a', '#3d1c0f', '#5a2f1a'] } ] },       // Nutella
    suelto: { tipo: 'chispa', colores: ['#e7a9a4', '#c69a44', '#ffffff', '#9cc3d0'], escala: 0.72, alto: 0.42, plano: 1 }, ola: { color: '#f3dedb', tonos: ['#fff8ee', '#fbeae4', '#f0cfc9'] },
  },

  /* la rama de cerezo se dibuja y florece */
  especial({ gsap, $$, esconder }) {
    const t = gsap.timeline({ scrollTrigger: { trigger: '.cerezo', start: 'top 86%', end: 'top 22%', scrub: 0.5 } }); $$('.cerezo .rama').forEach((r, i) => { esconder(r); t.to(r, { strokeDashoffset: 0, duration: i ? 0.7 : 1.2, ease: 'none' }, i * 0.28); });
    t.from($$('.cerezo .flor'), { scale: 0, rotation: -90, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.12, ease: 'back.out(1.8)' }, 0.55).from($$('.cerezo .boton-flor'), { scale: 0, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.08 }, 0.9);
  },
};
