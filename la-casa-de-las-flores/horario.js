/* HORARIO. Se cambia acá y queda igual en toda la página.
   0 es domingo, 1 lunes... 6 sábado. Cada día lleva sus turnos: [[8, 13], [16, 20]] es de 8 a 13 y de 16 a 20; 7.5 son las 7:30; [] es cerrado. */
window.CASAS = [
  { nombre: 'La casa de Belgrano', horario: { 0: [], 1: [[8,21]], 2: [[8,21]], 3: [[8,21]], 4: [[8,21]], 5: [[8,21]], 6: [[8,21.5]] } },
  { nombre: 'La casa de Alem', horario: { 0: [[15,21]], 1: [[15,21]], 2: [[7.5,21]], 3: [[7.5,21]], 4: [[7.5,21]], 5: [[7.5,21]], 6: [[7.5,21]] } },
];

/* Con los horarios de CASAS (arriba) arma "abierto hasta las…" y "abre a las…". Los horarios se cambian arriba, no acá. */
// feriados (año-mes-día): no sabemos si abren, así que la página dice que consulten
window.FERIADOS = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01', '2027-02-08', '2027-02-09', '2027-03-24', '2027-03-26', '2027-04-02', '2027-05-01', '2027-05-25', '2027-06-21', '2027-07-09', '2027-08-16', '2027-10-11', '2027-12-08', '2027-12-24', '2027-12-25', '2027-12-31'];
window.horaTexto = (h) => { if (h === 24) return '24'; const m = Math.round(h * 60) % 1440; return Math.floor(m / 60) + (m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''); };
window.turnosTexto = (t) => (t && t.length ? t.map(([a, b]) => `${horaTexto(a)} a ${horaTexto(b)}`).join(' y ') : 'cerrado');
window.ahora = function (f) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(f || new Date()).map((x) => [x.type, x.value]));
  const fecha = `${p.year}-${p.month}-${p.day}`; return { fecha, dia: new Date(fecha + 'T12:00:00Z').getUTCDay(), hora: +p.hour + +p.minute / 60 };
};
window.estadoDe = function (casa, f) {
  const { fecha, dia, hora } = window.ahora(f), H = (casa || window.CASAS[0]).horario, N = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], r = { abierto: false, dia, hora }, alas = (h) => (Math.floor(h) === 1 ? 'a la ' : 'a las ') + horaTexto(h);
  if (window.FERIADOS.includes(fecha)) return { ...r, texto: 'Hoy el horario puede cambiar: preguntá antes de ir' };
  for (const [a, b] of H[dia] || []) { if (hora >= a && hora < b) return { ...r, abierto: true, texto: `Abierto hasta las ${horaTexto(b)}` }; if (hora < a) return { ...r, texto: hora < (H[dia][0][0]) ? `Hoy abre ${alas(a)}` : `Cerrado ahora. Vuelve ${alas(a)}` }; }
  for (let i = 1; i < 9; i++) { const x = new Date(new Date(fecha + 'T12:00:00Z').getTime() + i * 864e5), t = H[x.getUTCDay()]; if (t && t.length && !window.FERIADOS.includes(x.toISOString().slice(0, 10))) return { ...r, texto: `Abre ${i === 1 ? 'mañana' : 'el ' + N[x.getUTCDay()]} ${alas(t[0][0])}` }; }
  return { ...r, texto: 'Consultá el horario' };
};
