/* HORARIO. Se cambia acá y queda igual en toda la página.
   0 es domingo, 1 lunes... 6 sábado.  [abre, cierra] en horas, o null si no abre. */
window.HORARIO = { 0: null, 1: [8, 21], 2: [8, 21], 3: [8, 21], 4: [8, 21], 5: [8, 21], 6: [8, 21] };
window.HORARIO_FERIADO = [9, 21];
// feriados que caen de lunes a sábado (año-mes-día)
window.FERIADOS = ['2027-02-08', '2027-02-09', '2027-03-24', '2027-03-26', '2027-04-02', '2027-05-25', '2027-06-21', '2027-07-09', '2027-08-16', '2027-10-11', '2027-12-08'];
// fiestas: la página no dice "abierto", dice que consulten
window.FIESTAS = ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01', '2027-05-01'];

window.ahoraEnAlba = function (f) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(f || new Date()).map((x) => [x.type, x.value]));
  const fecha = `${p.year}-${p.month}-${p.day}`, dia = new Date(fecha + 'T12:00:00Z').getUTCDay(), hora = +p.hour + +p.minute / 60;
  return { fecha, dia, hora };
};
window.estadoDeAlba = function (f) {
  const { fecha, dia, hora } = window.ahoraEnAlba(f), N = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const turno = (fe, d) => (window.FIESTAS.includes(fe) ? 'fiesta' : window.FERIADOS.includes(fe) ? window.HORARIO_FERIADO : window.HORARIO[d]);
  const t = turno(fecha, dia);
  if (t === 'fiesta') return { abierto: false, dia, hora, texto: 'Hoy es fiesta: consultá el horario' };
  if (t && hora >= t[0] && hora < t[1]) return { abierto: true, dia, hora, texto: `Abierto hasta las ${t[1]}` };
  if (t && hora < t[0]) return { abierto: false, dia, hora, texto: `Hoy abre a las ${t[0]}` };
  for (let i = 1; i < 9; i++) {
    const x = new Date(new Date(fecha + 'T12:00:00Z').getTime() + i * 864e5), fe = x.toISOString().slice(0, 10), d = x.getUTCDay(), s = turno(fe, d);
    if (s && s !== 'fiesta') return { abierto: false, dia, hora, texto: `Abre ${i === 1 ? 'mañana' : 'el ' + N[d]} a las ${s[0]}` };
  }
  return { abierto: false, dia, hora, texto: 'Consultá el horario' };
};
