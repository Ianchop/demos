/* LO PROPIO DE ROSA NEGRA: contacto, letras, luz, taza pintada, tortas y los globitos del chisme. Los textos están en index.html y la carta en carta.js. */
window.MARCA = {
  contacto: { whatsapp: '', instagram: 'rosanegrapasteleria' },          // si pasan un número: whatsapp: '549291…'
  botonPedir: 'Pedirla por Instagram',

  letras: { fuente: '400 $ Anton, "Arial Narrow", Impact, sans-serif', junta: -0.012, factor: 1, tope: 0.225, topeCompu: 0.56, topeDia: 0.62, topeDiaCelu: 0.2, cola: '[gjpqyQ¿]' },
  // las notas de abajo van sobre negro en la primera y en la última; la barra de arriba, sobre rosa
  tonos: [1, 0, 1, 1, 0, 1], tonosBarra: [0, 0, 1, 1, 0, 0], entrada: '#f4a9c9', crece: 3.2,
  carga: [5.5, 7], reloj: [[0, 420], [0.9, 440], [2.9, 455], [4.6, 465], [6.75, 480], [8.4, 485]], etapas: ['Bajá', 'Molienda', 'Espresso', 'Taza', 'Abrimos', 'Tortas'],
  luz: [1, 0.88, 0.82], ambiente: 0.74, pelicula: { grano: 1.02, pry: -30, porta: 0.84 },

  dia: {
    calor: 0.45, cierra: 'Mañana te cuento el final', noche: 18.9,
    cielos: [[8, '#fff1f5', '#f8c3d8', '#e88fb4', '#fff3f0'], [10.5, '#fff7fa', '#fbd6e4', '#f0a5c4', '#fffaf5'], [13, '#fffdfd', '#fce6ee', '#f3b9d0', '#fffdf8'], [16, '#ffeef4', '#f6b1cc', '#dc6f9d', '#fff0ea'], [18.3, '#ffd0d4', '#e16f9b', '#a9315f', '#ffe2cf'], [19.2, '#d9628f', '#7c2149', '#2a0f1c', '#ffc9c4'], [20.2, '#8f2a55', '#35101f', '#0f0a0d', '#ffc9c4'], [21, '#4a1730', '#1b0c13', '#0b080a', '#ffc9c4']],
    palabra: [[0, '#141214'], [18.7, '#fbe3ec']], texto: [[0, '#141214'], [18.7, '#fbe3ec']],
  },

  d3: {
    fuentes: ['400 100px Anton'], calor: 0.4, tinte: '#fff9fb', sombra: '#3a1224', migas: '#4a1f12', borroso: '#4d1f16', relleno: '#ffd3df', mango: ['#141214', '#3d3339'],
    // crema, pintada a mano con rosas; el plato es negro
    taza: { forma: 'redonda', asa: 'redonda', A: '#f6ecd9', R: '#a9315f', B: '#fbf4e6', M: '#cbb48e', mota: 0.10, aspero: 0.26, colorAsa: '#f6ecd9' },
    plato: { A: '#161316', R: '#a9315f', B: '#161316', M: '#2a2429', mota: 0.10, aspero: 0.24 },
    pielTaza(x, K) { const F = [[-158, 0.60, 0.25, 0], [-112, 0.76, 0.17, 1], [-66, 0.56, 0.26, 0], [-22, 0.74, 0.19, 1], [22, 0.58, 0.31, 0], [66, 0.76, 0.19, 1], [116, 0.56, 0.26, 0], [158, 0.78, 0.16, 1]];
      F.forEach(([g, y, t], i) => { for (const [d, l] of [[-1.15, 1.75], [0.7, 1.6], [2.5, 1.55]]) K.en(g, y, t, (c) => { c.rotate(d + i * 0.4); hojaRosa(c, l); }); }); F.forEach(([g, y, t, k], i) => K.en(g, y, t, (c) => { c.rotate(i); rosaPintada(c, k); })); },
    pielPlato(x) { x.strokeStyle = '#d2598b'; x.lineWidth = 0.014; x.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, r = 0.80 + 0.030 * Math.sin(a * 24); x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } x.stroke(); x.beginPath(); x.arc(0, 0, 0.90, 0, 7); x.stroke(); },
    producto: { tipo: 'torta', escala: 0.80, giro: 20, plato: '#19151a', variantes: [
      { capas: [[0.30, '#2a120a', '#55291a', 'bizcocho'], [0.075, '#1c0b06', '#34170d', 'crema'], [0.30, '#2a120a', '#55291a', 'bizcocho'], [0.075, '#1c0b06', '#34170d', 'crema'], [0.26, '#2a120a', '#55291a', 'bizcocho']], cubierta: ['#1d0c07', '#3a1a10'], copete: '#3a1a10' },
      { capas: [[0.26, '#7d1220', '#b8323f', 'bizcocho'], [0.10, '#f7ecd9', '#fffaf0', 'crema'], [0.26, '#7d1220', '#b8323f', 'bizcocho'], [0.10, '#f7ecd9', '#fffaf0', 'crema'], [0.24, '#7d1220', '#b8323f', 'bizcocho']], cubierta: ['#f6ead6', '#fffaf0'], migas: '#9c1c2b', copete: '#fffaf0' },
      { capas: [[0.16, '#7a4a22', '#b07a42', 'bizcocho'], [0.74, '#f0e4bd', '#f9f0d2', 'crema'], [0.10, '#8ea347', '#b3c56a', 'crema']], migas: '#75913c', copete: '#fbf6e4', baya: '#a9315f' } ] },
    suelto: { tipo: 'petalo', colores: ['#e88fb4', '#a9315f', '#f8dce6', '#1a1518'], escala: 0.95, plano: 1 }, ola: { color: '#141214', tonos: ['#ef8a4a', '#b8384f', '#5c1737'] },
  },

  /* el chisme se arma globito por globito */
  especial({ gsap, $$ }) { const t = gsap.timeline({ scrollTrigger: { trigger: '.chisme', start: 'top 76%', end: 'bottom 62%', scrub: 0.4 } }); $$('.chisme p').forEach((p, i) => t.from(p, { scale: 0, rotation: i % 2 ? 9 : -9, transformOrigin: i % 2 ? '96% 100%' : '4% 100%', duration: 0.5, ease: 'back.out(1.7)' }, i * 0.55)); },
};
/* pinceladas: 1 es el radio de la rosa */
function hojaRosa(x, l) { x.fillStyle = '#5e7f56'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * 0.34, -l * 0.5, 0, -l); x.quadraticCurveTo(-l * 0.34, -l * 0.5, 0, 0); x.fill(); x.strokeStyle = '#41603c'; x.lineWidth = 0.05; x.beginPath(); x.moveTo(0, -0.3); x.lineTo(0, -l * 0.86); x.stroke(); }
function rosaPintada(x, clara) { const [a, b, c] = clara ? ['#f3b6cd', '#ea94b7', '#c75486'] : ['#e277a3', '#cf4f84', '#8f2450']; [[5, 0.52, 0.52, a], [5, 0.30, 0.40, b]].forEach(([n, R, r, k], q) => { for (let i = 0; i < n; i++) { const g = i / n * Math.PI * 2 + q * 0.6; x.fillStyle = k; x.strokeStyle = c; x.lineWidth = 0.05; x.beginPath(); x.ellipse(Math.cos(g) * R, Math.sin(g) * R, r, r * 0.86, g, 0, 7); x.fill(); x.stroke(); } }); x.fillStyle = b; x.beginPath(); x.arc(0, 0, 0.36, 0, 7); x.fill(); x.strokeStyle = c; x.lineWidth = 0.08; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60, g = t * Math.PI * 4, r = 0.04 + t * 0.30; x[i ? 'lineTo' : 'moveTo'](Math.cos(g) * r, Math.sin(g) * r); } x.stroke(); }
