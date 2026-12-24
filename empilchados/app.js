// EMPILCHADOS — une el perchero en 3D con la página. Los datos fijos (prendas, precios, talles) están en prendas.js; lo que el local maneja desde el celular se suma en catalogo.js
import { juntar, dir, fotoDe, hay, sinStock, rango } from './catalogo.js';
const H = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), sv = (t) => { t = cl(t); return t * t * (3 - 2 * t); }, espera = (ms) => new Promise((r) => setTimeout(r, ms));
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-AR'), menos = (n) => n * (100 - DESCUENTO) / 100, wa = (t) => `https://wa.me/${TEL}?text=${encodeURIComponent(t)}`;
const fino = matchMedia('(hover: hover) and (pointer: fine)'), crea = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const minus = (t) => t.charAt(0).toLowerCase() + t.slice(1);
let MOV = H.classList.contains('mov'), E = null, lenis = null, enHero = true, actual = -1;

// ---------- la ropa que maneja el local: si no llega a tiempo, la página sigue con lo último que vio o con la ropa fija ----------
const RAIZ = H.dataset.ropa || '', VISTO = 'empilchados-ropa';
async function leerCatalogo() {
  if (!RAIZ) return null; const c = await Promise.race([window.CATALOGO, espera(2500)]);
  if (c) { try { localStorage.setItem(VISTO, JSON.stringify(c)); } catch {} return c; }
  try { return JSON.parse(localStorage.getItem(VISTO)); } catch { return null; }
}
const R = juntar({ perchero: PERCHERO, tienda: TIENDA, zapas: ZAPAS, look: LOOK, mallas: window.MALLAS }, await leerCatalogo(), RAIZ);

// ---------- todas las prendas en una sola lista ----------
const COSAS = {};
for (const [tipo, l] of [['perchero', R.perchero], ['tienda', R.tienda], ['zapas', R.zapas]]) l.forEach((p, i) => { COSAS[p.clave] = { ...p, tipo, ...(tipo === 'perchero' ? { i } : {}) }; });
const LISTAS = { perchero: R.perchero.map((p) => p.clave), tienda: R.tienda.map((p) => p.clave), zapas: R.zapas.map((p) => p.clave) };
const EN_RIEL = 14, N = Math.min(EN_RIEL, R.perchero.length);                                                                // las demás se ven en la tienda y se abren igual en 3D
const chica = (c, color = 0, atras = '') => dir(c, `img/prendas/${c.colores[color].tex}${atras}.webp`), mini = (c, color = 0) => (c.tipo === 'perchero' ? chica(c, color) : fotoDe(c));

// ---------- el botón "atrás" del celular cierra lo que está abierto, no sale de la página ----------
const pila = []; let deNosotros = 0;
const alAtras = (f) => { pila.push(f); history.pushState({ capa: pila.length }, ''); }, yaCerre = (f) => { const i = pila.lastIndexOf(f); if (i < 0) return; pila.splice(i, 1); deNosotros++; history.back(); };
addEventListener('popstate', () => { if (deNosotros) { deNosotros--; return; } const f = pila.pop(); f && f(true); });

// ---------- la bolsa ----------
const LLAVE = 'empilchados-bolsa';
let bolsa = []; try { bolsa = (JSON.parse(localStorage.getItem(LLAVE)) || []).filter((x) => COSAS[x.c]); } catch {}
const enBolsa = (c) => bolsa.find((x) => x.c === c);
function anotar() { try { localStorage.setItem(LLAVE, JSON.stringify(bolsa)); } catch {} pintarBolsa(); }
function pintarBolsa() {
  const n = bolsa.length, cu = $('.cuenta'); cu.textContent = n; cu.classList.toggle('con', n > 0); cu.setAttribute('aria-label', n === 1 ? '1 prenda' : n + ' prendas');
  const l = $('.c-lista'); l.innerHTML = n ? '' : '<li class="vacia">Todavía no guardaste nada. Elegí una prenda del perchero y sumala.</li>';
  let total = 0, sin = 0; const lineas = [];                                                                                // lo que se quedó sin stock no suma ni va en el pedido
  for (const x of bolsa) {
    const c = COSAS[x.c], col = c.colores ? c.colores[x.k || 0].nombre : '', li = crea('li'), im = crea('img', c.tipo === 'perchero' ? '' : 'es-foto'); im.src = mini(c, x.k || 0); im.alt = ''; im.width = 78; im.height = 98;
    const no = sinStock(c, x.k || 0) ? 'Se quedó sin stock' : x.t && !hay(c).includes(x.t) ? `El talle ${x.t} se quedó sin stock` : ''; if (no) li.className = 'sin'; else if (c.precio) total += c.precio; else sin++;
    const d = [col, x.t ? 'talle ' + x.t : c.talles.length ? 'sin talle elegido' : ''].filter(Boolean).join(', '), t = crea('div', '', `<strong>${c.nombre}</strong><span>${d ? d.charAt(0).toUpperCase() + d.slice(1) + '<br>' : ''}${no || (c.precio ? pesos(c.precio) : 'Precio por WhatsApp')}</span>`), b = crea('button', '', c.tipo === 'perchero' ? 'Colgar de nuevo' : 'Sacar');
    b.type = 'button'; b.setAttribute('aria-label', `${b.textContent}: ${c.nombre}`); b.onclick = () => sacar(x.c); t.append(b); li.append(im, t); l.append(li);
    if (!no) lineas.push(`- ${c.nombre}${col ? ', ' + minus(col) : ''}${x.t ? ', talle ' + x.t : ''}${c.precio ? ' (' + pesos(c.precio) + ')' : ''}`);
  }
  const v = lineas.length; $('.c-pie').hidden = !v; $('.c-total').innerHTML = (total ? `<b>${pesos(total)}</b>De lista. En efectivo o por transferencia, ${pesos(menos(total))}.` : '') + (sin ? `${total ? '<br>Falta sumar' : 'Te pasamos el precio de'} ${sin === 1 ? 'una prenda' : sin + ' prendas'}${total ? ' con precio a consultar.' : ' por WhatsApp.'}` : '');
  $('.c-pedir').href = wa(`Hola, quiero consultar por ${v === 1 ? 'esta prenda' : 'estas prendas'}:\n${lineas.join('\n')}\n¿Me confirman talles y precio?`);
}
function poner(clave, k, t) { const x = enBolsa(clave); if (x) Object.assign(x, { k, t }); else bolsa.push({ c: clave, k, t }); anotar(); $('.cuenta').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'ease-out' }); }
function sacar(clave) { bolsa = bolsa.filter((x) => x.c !== clave); anotar(); const c = COSAS[clave]; if (E && c.tipo === 'perchero') E.guardada(c.i, false); if (det && det.clave === clave) botones(); if (c.tipo === 'perchero' && c.i === actual) ficha(actual, true); }

let volverA = null;
function abrirBolsa() { if (H.classList.contains('en-bolsa')) return; alAtras(cerrarBolsa); volverA = document.activeElement; $('.velo').hidden = $('.cajon').hidden = false; lenis && lenis.stop(); H.classList.add('en-bolsa'); requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('bolsa-abierta'))); $('#c-titulo').focus({ preventScroll: true }); $('main').inert = true; }
function cerrarBolsa() { if (!H.classList.contains('en-bolsa')) return; yaCerre(cerrarBolsa); document.body.classList.remove('bolsa-abierta'); H.classList.remove('en-bolsa'); $('main').inert = !!det; if (!det && lenis) lenis.start(); setTimeout(() => { if (!H.classList.contains('en-bolsa')) $('.velo').hidden = $('.cajon').hidden = true; }, 460); volverA && volverA.focus({ preventScroll: true }); }
$('.abre-bolsa').onclick = abrirBolsa; $('.velo').onclick = cerrarBolsa; $('.c-cerrar').onclick = cerrarBolsa;

// ---------- la prenda de cerca ----------
const dt = $('.detalle'), zona = $('.d-zona'), panel = $('.d-panel'), dFoto = $('.d-foto'), lados = $$('.d-lados button');
let det = null; dt.hidden = false; dt.inert = true;
function precioHTML(c) {
  if (sinStock(c, det.color)) return `<b class="texto">Sin stock por ahora</b>${c.precio ? `<p>Precio de lista: ${pesos(c.precio)}</p>` : ''}`;
  if (!c.precio) return '<b class="texto">Precio y talles por WhatsApp</b>';
  return `<b>${pesos(c.precio)}</b><p>${CUOTAS} cuotas sin interés de ${pesos(c.precio / CUOTAS)}</p><p>${pesos(menos(c.precio))} en efectivo o por transferencia</p>`;
}
function llenar() {
  const c = COSAS[det.clave], x = enBolsa(det.clave), et = $('.etiquetas'), ta = $('.d-talles'); det.color = x ? x.k || 0 : c.i !== undefined && E ? E.P[c.i].color : 0; det.talle = x && hay(c).includes(x.t) ? x.t : hay(c).length === 1 ? hay(c)[0] : null;
  $('#d-nombre').textContent = c.nombre; $('.d-detalle').textContent = c.detalle || ''; $('.d-detalle').hidden = !c.detalle; $('.d-precio').innerHTML = precioHTML(c);
  et.innerHTML = ''; et.hidden = !c.colores; et.classList.toggle('sola', !!c.colores && c.colores.length === 1);
  (c.colores || []).forEach((k, i) => {
    const b = crea('button', 'etiqueta', `<span class="colgante"><svg viewBox="0 0 26 50" aria-hidden="true"><path d="M13 0C11 16 9 28 12 48M13 0C15 14 18 30 14 48"/></svg><span class="carton" style="--c1:${k.muestra[0]};--c2:${k.muestra[1]}"><b aria-hidden="true">EM<br>PIL<br>CHA<br>DOS</b><i></i></span></span><span class="e-nombre">${k.nombre}</span>${!c.sin && sinStock(c, i) ? '<span class="e-sin">Sin stock</span>' : ''}`); b.type = 'button'; b.setAttribute('aria-pressed', i === det.color); b.onclick = () => elegirColor(i); b.onpointerenter = () => mecer(b); et.append(b);
  });
  ta.hidden = !c.talles.length; ta.innerHTML = c.talles.length ? '<p>Talle</p><div></div>' : ''; for (const t of c.talles) { const b = crea('button', '', t); b.type = 'button'; if (c.sin || !hay(c).includes(t)) { b.disabled = true; b.setAttribute('aria-label', `${t}, sin stock`); } b.setAttribute('aria-pressed', t === det.talle); b.onclick = () => { det.talle = det.talle === t && c.talles.length > 1 ? null : t; $$('button', ta).forEach((q) => q.setAttribute('aria-pressed', q.textContent === det.talle)); const y = enBolsa(det.clave); if (y) { y.t = det.talle; anotar(); } preguntar(); }; $('div', ta).append(b); }
  const q = $$('.d-lados button'), z3 = gira3(c); q[2].hidden = c.tipo !== 'perchero'; $('.d-lados').hidden = c.tipo !== 'perchero' && c.foto.length < 2 && !z3; q[0].textContent = c.tipo === 'perchero' ? 'Frente' : z3 ? 'En 3D' : 'Foto 1'; q[1].textContent = c.tipo === 'perchero' ? 'Espalda' : z3 ? 'Foto' : 'Foto 2'; if (zap && zap.clave !== det.clave) soltarZapa();
  marcarLado(0); if (!det.d3) ponerFoto(0); botones(); preguntar();
}
function preguntar() { const c = COSAS[det.clave]; $('.d-avisar').href = wa(`Hola, vi que ${c.nombre}${c.colores ? ' (' + minus(c.colores[det.color].nombre) + ')' : ''} está sin stock. ¿Vuelve a entrar?`); $('.d-wsp').href = wa(`Hola, quiero consultar por ${c.nombre}${c.colores ? ' (' + minus(c.colores[det.color].nombre) + ')' : ''}${det.talle ? ', talle ' + det.talle : ''}. ¿Qué talles y colores quedan${c.precio ? '' : ' y cuánto sale'}?`); }
function botones() { const g = $('.d-guardar'), en = !!enBolsa(det.clave), per = COSAS[det.clave].tipo === 'perchero', no = !en && sinStock(COSAS[det.clave], det.color); g.hidden = no; $('.d-avisar').hidden = !no; g.textContent = en ? (per ? 'Colgar de nuevo' : 'Sacar de la bolsa') : 'Guardar en la bolsa'; g.classList.toggle('claro', en); $('.d-verbolsa').hidden = !en; $('.d-consulta').classList.toggle('no', en || no); dt.classList.toggle('guardada', en && per); }
const mecer = (b) => { const c = $('.colgante', b); if (c.classList.contains('hamaca')) return; c.classList.add('hamaca'); c.onanimationend = () => c.classList.remove('hamaca'); };
function marcarLado(n) { if (det) det.lado = n; $$('.d-lados button').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); }
function ponerFoto(n) {                                                                                                     // versión con fotos fijas (zapas, remeras de la tienda y equipos sin 3D)
  const c = COSAS[det.clave], per = c.tipo === 'perchero', z3 = gira3(c) && !(zap && zap.falla); dt.classList.toggle('en-zapa', z3 && n === 0); if (z3 && n === 0) { dFoto.alt = ''; verZapa(c); return; } if (z3) n = 0;
  dFoto.src = per ? (n === 2 ? fotoReal(c) : chica(c, det.color, n === 1 ? '-atras' : '')) : fotoDe(c, n); dFoto.alt = c.nombre; dFoto.classList.toggle('es-foto', !per || n === 2);
}
// zapatilla en 3D: un visor aparte que se abre y se cierra con la ventana
let zap = null; const gira3 = (c) => c.tipo === 'zapas' && !!c.d3 && !!E;
async function verZapa(c) {
  if (zap && zap.clave === c.clave) return; soltarZapa(); const lz = crea('canvas', 'd-zapa'), yo = zap = { clave: c.clave, lz }; lz.setAttribute('role', 'img'); lz.setAttribute('aria-label', `${c.nombre} en 3D`); $('.d-marco').after(lz);
  try { const { suelto } = await import('./3d/perchero.min.js'), v = await suelto({ canvas: lz, base: dir({ base: c.base }, '3d/'), id: c.id, info: c.d3, cola: c.cola }); if (zap !== yo) return v.cerrar(); yo.v = v; v.medir(lz.clientWidth, lz.clientHeight); }
  catch (e) { console.error(e); if (zap === yo && det) { yo.falla = true; $('.d-lados').hidden = true; ponerFoto(0); } }
}
function soltarZapa() { if (!zap) return; zap.v && zap.v.cerrar(); zap.lz.remove(); zap = null; dt.classList.remove('en-zapa'); }
const fotoReal = (c) => dir(c, `img/fotos/${c.id === 'sastrero' ? 'sastrero' : c.colores[det.color].tex}.webp`);
function verReal(si) { const f = $('.d-real'); if (si) { const c = COSAS[det.clave]; $('img', f).src = fotoReal(c); $('img', f).alt = `Foto real: ${c.nombre}`; $('p', f).textContent = c.id === 'sastrero' ? 'La foto del local, con el negro y el beige.' : 'La foto del local.'; } f.classList.toggle('si', si); dt.classList.toggle('viendo-foto', si); if (det && det.d3) E.correr(si); }
function elegirLado(n) { if (det.ocupado) return; if (det.lado === n && n !== 2) { if (det.d3) E.ladear(n === 1); return; } const antes = det.lado; marcarLado(n); if (!det.d3) return ponerFoto(n); if (n === 2 || antes === 2) verReal(n === 2); if (n < 2) E.ladear(n === 1); }
async function elegirColor(i) { const c = COSAS[det.clave], b = $$('.etiqueta')[i]; mecer(b); if (i === det.color) return; if (det.d3 && E.P[c.i].cambiando) return; det.color = i; $$('.etiqueta').forEach((q, n) => q.setAttribute('aria-pressed', n === i)); const y = enBolsa(det.clave); if (y) { y.k = i; anotar(); } preguntar(); $('.d-precio').innerHTML = precioHTML(c); botones(); if (det.lado === 2) { if (det.d3) verReal(true); } if (det.d3) await E.color(c.i, i); else ponerFoto(det.lado); if (c.i === actual) ficha(actual, true); }

const sinMalla = () => { E.soltar(); if (!det) return; det.d3 = false; dt.classList.add('con-foto'); ponerFoto(0); };                       // no llegó el 3D de esta prenda (se cortó internet): va con las fotos
const trayendo = (p) => { const t = setTimeout(() => dt.classList.add('trayendo'), 900); return p.catch(sinMalla).finally(() => { clearTimeout(t); dt.classList.remove('trayendo'); }); };
async function abrir(clave, desde = 'perchero') {
  if (det || (MOV && !E && COSAS[clave].tipo === 'perchero')) return; const c = COSAS[clave]; det = { clave, desde, origen: document.activeElement, d3: !!E && c.tipo === 'perchero', ocupado: true, lado: 0 };
  alAtras(cerrar); rotulo(null); lenis && lenis.stop(); S && S.activo(false); dt.classList.toggle('con-foto', !det.d3); dt.classList.remove('sin-ayuda'); H.classList.toggle('desde-tienda', det.d3 && desde !== 'perchero'); llenar(); H.classList.add('en-detalle'); dt.inert = false; $('main').inert = true; panel.scrollTop = 0; cerrarMenu();
  if (det.d3) { const y = yDe(c.i); if (desde === 'perchero' && Math.abs(scrollY - y) > 2) irYa(y); E.activo(true); medir(); if (desde !== 'perchero' && c.i < N) E.saltar(c.i); }
  await espera(20); H.classList.add('a-la-vista'); $('#d-nombre').focus({ preventScroll: true }); $$('.etiqueta').forEach((b, i) => setTimeout(() => mecer(b), 420 + i * 90));
  if (det.d3) await trayendo(E.abrir(c.i)); det.ocupado = false;
}
async function cerrar() {
  if (!det) return; while (det && det.ocupado) await espera(60); if (!det) return; det.ocupado = true; yaCerre(cerrar); const d = det, c = COSAS[d.clave]; if (det.lado === 2) verReal(false); H.classList.remove('a-la-vista'); dt.inert = true; $('main').inert = false;
  if (d.d3) {
    if (d.desde === 'perchero') { const i = Math.min(c.i, N - 1); irYa(yDe(i)); E.saltar(i); ficha(i, true); } H.classList.add('saliendo'); H.classList.remove('en-detalle'); await E.cerrar(); H.classList.remove('saliendo', 'desde-tienda'); det = null; medir(); if (d.desde !== 'perchero') { E.saltar(focoDe(scrollY)); E.activo(enHero); }
  } else {
    const i = d.desde === 'zapas' && S ? Z3.findIndex((z) => z.clave === d.clave) : -1; if (i >= 0 && i !== Math.round(tramoZ())) { irYa(yZ(i)); S.saltar(i); fichaZ(i, true); }                                      // vuelve a la que se estaba mirando
    await espera(280); H.classList.remove('en-detalle', 'desde-tienda'); det = null; dt.classList.remove('con-foto'); soltarZapa(); if (E) E.activo(enHero);
  }
  S && S.activo(enEst); lenis && lenis.start(); const o = d.origen && d.origen.isConnected && d.origen !== document.body ? d.origen : null; o && o.focus({ preventScroll: true });
}
async function pasar(dir) {
  if (!det || det.ocupado) return; const l = LISTAS[COSAS[det.clave].tipo], n = l[(l.indexOf(det.clave) + dir + l.length) % l.length]; det.ocupado = true; verReal(false); panel.classList.add('cambia'); if (!det.d3) dFoto.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 50}px)` }], { duration: 140, fill: 'forwards' });
  const mv = det.d3 ? trayendo(E.pasar(COSAS[n].i, dir)) : null; await espera(150); det.clave = n; llenar(); panel.scrollTop = 0; panel.classList.remove('cambia');
  if (det.d3) await mv; else { try { await dFoto.decode(); } catch {} dFoto.getAnimations().forEach((a) => a.cancel()); dFoto.animate([{ opacity: 0, transform: `translateX(${dir * 50}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
  if (det) det.ocupado = false; $$('.etiqueta').forEach(mecer);
}
async function guardar() {
  if (!det || det.ocupado) return; const c = COSAS[det.clave]; if (enBolsa(det.clave)) return sacar(det.clave); if (sinStock(c, det.color)) return;
  const r = $('.cuenta').getBoundingClientRect(), fin = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; det.ocupado = true; if (det.lado === 2) { verReal(false); marcarLado(0); await espera(420); }
  if (det.d3) { dt.classList.add('embolsando'); $('.d-guardar').disabled = true; await E.embolsar(fin); $('.d-guardar').disabled = false; dt.classList.remove('embolsando'); }
  else { const z3 = dt.classList.contains('en-zapa') && zap && zap.v ? zap : null, a = (z3 ? z3.lz : dFoto).getBoundingClientRect(), v = z3 ? crea('img') : dFoto.cloneNode(), nw = z3 ? a.width : dFoto.naturalWidth || 3, nh = z3 ? a.height : dFoto.naturalHeight || 4; if (z3) { v.src = z3.v.foto(Math.round(a.width), Math.round(a.height), z3.v.e.y, z3.v.e.x); v.alt = ''; await v.decode().catch(() => {}); } const k = Math.min(a.width / nw, a.height / nh), w = nw * k, h = nh * k; v.className = 'volando'; Object.assign(v.style, { left: a.left + (a.width - w) / 2 + 'px', top: a.top + (a.height - h) / 2 + 'px', width: w + 'px', height: h + 'px' }); document.body.append(v); await v.animate([{ transform: 'none' }, { transform: 'scale(.62)', offset: .4 }, { transform: `translate(${fin.x - a.left - a.width / 2}px,${fin.y - a.top - a.height / 2}px) scale(.03)`, opacity: .6 }], { duration: MOV ? 720 : 1, easing: 'cubic-bezier(.5,0,.3,1)' }).finished; v.remove(); }
  poner(det.clave, det.color, det.talle); det.ocupado = false; botones(); if (c.i === actual) ficha(actual, true);
}
$('.d-guardar').onclick = guardar; $('.d-verbolsa').onclick = abrirBolsa; $('.d-cerrar').onclick = cerrar; $('.d-ant').onclick = () => pasar(-1); $('.d-sig').onclick = () => pasar(1); lados.forEach((b, i) => { b.onclick = () => elegirLado(i); });

// girar la prenda arrastrando
let gr = null;
zona.addEventListener('pointerdown', (e) => { if (!det || !det.d3 || e.button || e.target.closest('button') || det.lado === 2 || E.P[COSAS[det.clave].i].guardada) return; gr = { x: e.clientX, t: performance.now(), v: 0, id: e.pointerId }; zona.setPointerCapture(e.pointerId); zona.classList.add('agarrada'); E.agarrar(true); });
zona.addEventListener('pointermove', (e) => { if (!gr || e.pointerId !== gr.id) return; const t = performance.now(), dx = e.clientX - gr.x, dts = Math.max(8, t - gr.t) / 1000, g = dx * .0098; gr.v = gr.v * .6 + g / dts * .4; gr.x = e.clientX; gr.t = t; E.girar(g, gr.v); dt.classList.add('sin-ayuda'); });
const soltar = () => { if (!gr) return; if (performance.now() - gr.t > 90) E.girar(0, 0); gr = null; zona.classList.remove('agarrada'); E.agarrar(false); }; zona.addEventListener('pointerup', soltar); zona.addEventListener('pointercancel', soltar);

// girar la zapatilla: de costado y también desde arriba
let gz = null;
zona.addEventListener('pointerdown', (e) => { if (!zap || !zap.v || !dt.classList.contains('en-zapa') || e.button || e.target.closest('button')) return; gz = { x: e.clientX, y: e.clientY, t: performance.now(), vx: 0, vy: 0, id: e.pointerId }; zona.setPointerCapture(e.pointerId); zona.classList.add('agarrada'); zap.v.agarrar(true); });
zona.addEventListener('pointermove', (e) => { if (!gz || e.pointerId !== gz.id || !zap || !zap.v) return; const t = performance.now(), s = Math.max(8, t - gz.t) / 1000, gx = (e.clientX - gz.x) * .0098, gy = (e.clientY - gz.y) * .006; gz.vx = gz.vx * .6 + gx / s * .4; gz.vy = gz.vy * .6 + gy / s * .4; gz.x = e.clientX; gz.y = e.clientY; gz.t = t; zap.v.girar(gx, gy, gz.vx, gz.vy); dt.classList.add('sin-ayuda'); });
const sueltaZapa = () => { if (!gz) return; if (zap && zap.v) { if (performance.now() - gz.t > 90) zap.v.girar(0, 0); zap.v.agarrar(false); } gz = null; zona.classList.remove('agarrada'); }; zona.addEventListener('pointerup', sueltaZapa); zona.addEventListener('pointercancel', sueltaZapa); addEventListener('resize', () => setTimeout(() => zap && zap.v && zap.v.medir(zap.lz.clientWidth, zap.lz.clientHeight), 140));

// ---------- menú del celular ----------
const menu = $('.menu'), bMenu = $('.abre-menu');
function abrirMenu() { alAtras(cerrarMenu); menu.hidden = false; H.classList.add('en-menu'); bMenu.textContent = 'Cerrar'; bMenu.setAttribute('aria-expanded', 'true'); lenis && lenis.stop(); $$('a', menu).forEach((a, i) => a.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 45, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'backwards' })); }
function cerrarMenu() { if (menu.hidden) return; yaCerre(cerrarMenu); menu.hidden = true; H.classList.remove('en-menu'); bMenu.textContent = 'Menú'; bMenu.setAttribute('aria-expanded', 'false'); if (!det && lenis) lenis.start(); }
bMenu.onclick = () => (menu.hidden ? abrirMenu() : cerrarMenu());

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (H.classList.contains('en-bolsa')) cerrarBolsa(); else if (det) cerrar(); else cerrarMenu(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey || H.classList.contains('en-bolsa')) return; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
  if (det) { e.preventDefault(); pasar(d); } else if (MOV && enHero && E) { e.preventDefault(); ir(cl(actual + d, 0, N - 1)); } else if (S && enEst) { e.preventDefault(); irZ(cl(zE + d, 0, NE - 1)); }
});
// el foco del teclado no se escapa de la ventana abierta
addEventListener('focusin', (e) => { const caja = H.classList.contains('en-bolsa') ? $('.cajon') : null; if (caja && !caja.contains(e.target)) $('#c-titulo').focus({ preventScroll: true }); });

// ---------- el perchero ----------
const per = $('.perchero'), fijo = $('.fijo'), hueco = $('.hueco'), escena = $('.escena');
let tope = 0, paso = 300, cintaW = 1, agarre = null, quieto = 0;
const yDe = (i) => tope + i * paso, tramo = (y) => cl((y - tope) / paso, 0, N - 1), focoDe = (y) => { const r = tramo(y), a = Math.floor(r); return a + sv((r - a - .18) / .64); };
function irYa(y) { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }
function ir(i, dur) { const y = yDe(i), n = Math.abs(i - tramo(scrollY)); lenis.scrollTo(y, { duration: dur || cl(.55 + n * .14, .6, 1.7), easing: (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }); }
function ficha(i, ya) {
  if (i === actual && !ya) return; actual = i; const c = R.perchero[i], b = enBolsa(c.id), nom = $('.f-nombre'), dato = $('.f-dato'), col = E ? E.P[i].color : 0; nom.textContent = c.nombre;
  dato.textContent = b ? 'Está en tu bolsa.' : `${c.colores[col].nombre}, ${sinStock(c, col) ? 'sin stock' : c.precio ? pesos(c.precio) : 'precio por WhatsApp'}`; nom.style.fontSize = ''; const an = nom.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(nom.parentElement).paddingLeft); if (nom.scrollWidth > an + 1) nom.style.fontSize = Math.floor(parseFloat(getComputedStyle(nom).fontSize) * an / nom.scrollWidth) + 'px';
  if (!ya && MOV) for (const e of [nom, dato]) e.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.16,.84,.3,1)' });
}
function medir() {
  if (!E) return; const w = escena.clientWidth, h = escena.clientHeight, fr = fijo.getBoundingClientRect(), hr = hueco.getBoundingClientRect(), y0 = hr.top - fr.top, alto = hr.height, movil = innerWidth <= 760, LARGO = .965, ppm = Math.min((alto - (movil ? 10 : 22)) / LARGO, w / (movil ? 1.12 : 1.78)), sobra = alto - LARGO * ppm;
  const m = $('.d-marco').getBoundingClientRect(); E.medir({ vw: w, vh: h, ppm, riel: y0 + sobra * (movil ? .42 : .3) + .030 * ppm, sep: movil ? .012 : .06, det: { x: m.left, y: m.top, w: m.width, h: m.height } });
}
function medirScroll() { tope = per.offsetTop; paso = Math.max(1, (per.offsetHeight - fijo.offsetHeight) / Math.max(1, N - 1)); const c = $('.cinta div').children[0]; cintaW = c ? $('.cinta div').scrollWidth / ($('.cinta div').children.length / FRASES.length) : 1; H.style.setProperty('--largo', $('.avance').clientWidth + 'px'); medirZ(); alMover(); }
function alMover() {
  const y = scrollY, r = tramo(y); if (MOV) { $('.cinta div').style.transform = `translate3d(${-((y * .42) % cintaW)}px,0,0)`; $('.avance i').style.setProperty('--av', r / Math.max(1, N - 1)); }
  const pas = y > per.offsetTop + per.offsetHeight - 90; $('.barra').classList.toggle('llena', pas || !MOV); const ez = conEst ? est.getBoundingClientRect() : null; $('.wsp').classList.toggle('si', y > per.offsetTop + per.offsetHeight - innerHeight * .55 && !(ez && ez.top < innerHeight * .45 && ez.bottom > innerHeight * .8)); moverZ();
  if (!E || det) return; E.foco(agarre && agarre.mueve ? r : focoDe(y)); ficha(Math.round(r)); clearTimeout(quieto); quieto = setTimeout(() => { if (!agarre && !det) E.foco(Math.round(tramo(scrollY))); }, 170);
}
const rot = $('.rotulo'); let rx = 0, ry = 0;
function rotulo(t, e) { if (!t) return rot.classList.remove('si'); rot.textContent = t; rx = e.clientX; ry = e.clientY; rot.style.transform = `translate(${Math.min(rx + 16, innerWidth - rot.offsetWidth - 12)}px,${ry + 18}px)`; rot.classList.add('si'); }
function manejarHero() {
  const libre = (e) => !e.target.closest('button,a');
  fijo.addEventListener('pointerdown', (e) => { if (e.button || !E || det || !libre(e)) return; agarre = { x: e.clientX, y: e.clientY, r: tramo(scrollY), id: e.pointerId, mueve: false, tipo: e.pointerType }; });
  addEventListener('pointermove', (e) => {
    if (agarre && e.pointerId === agarre.id) { const dx = e.clientX - agarre.x, dy = e.clientY - agarre.y; if (!agarre.mueve && Math.hypot(dx, dy) > 8) { if (agarre.tipo !== 'mouse' && Math.abs(dy) > Math.abs(dx)) { agarre = null; return; } agarre.mueve = true; rotulo(null); E.sobre(-1); } if (agarre.mueve) irYa(yDe(cl(agarre.r - dx / (innerWidth * (innerWidth < 761 ? .46 : .24)), 0, N - 1))); return; }
    if (!fino.matches || !E || det || !enHero || H.classList.contains('en-bolsa')) return; const r = fijo.getBoundingClientRect(), dentro = e.clientY > r.top && e.clientY < r.bottom && e.target.closest('.fijo') && libre(e), i = dentro ? E.en(e.clientX, e.clientY - r.top) : -1; fijo.style.cursor = i >= 0 ? 'pointer' : dentro ? 'grab' : ''; E.sobre(i); rotulo(i < 0 ? null : i === actual ? 'Ver la prenda' : R.perchero[i].nombre, e);
  });
  addEventListener('pointerup', (e) => {
    if (!agarre || e.pointerId !== agarre.id) return; const a = agarre; agarre = null; const dx = e.clientX - a.x; if (a.mueve) { const n = Math.abs(dx) > 34 ? Math.sign(-dx) * Math.max(1, Math.round(Math.abs(dx) / (innerWidth * (innerWidth < 761 ? .46 : .24)))) : 0; return ir(cl(Math.round(a.r) + n, 0, N - 1), .55); }
    const r = fijo.getBoundingClientRect(), i = E.en(e.clientX, e.clientY - r.top); if (i < 0) return; if (i === actual) abrir(LISTAS.perchero[i]); else ir(i);
  });
  addEventListener('pointercancel', () => { agarre = null; }); document.addEventListener('pointerleave', () => { rotulo(null); E && E.sobre(-1); });
}
const FRASES = [`${CUOTAS} cuotas sin interés`, `${DESCUENTO}\u00a0% menos en efectivo o por transferencia`, 'Envíos a todo el país', 'Colón 542, Tres Arroyos'];
$('.cinta div').innerHTML = Array.from({ length: MOV ? 5 : 1 }, () => FRASES.map((f) => `<span>${f}</span>`).join('')).join('');
$('.f-ver').addEventListener('click', () => { const t = $('.filtros [data-g=todo]'); if (t.getAttribute('aria-pressed') !== 'true') t.click(); });      // va a la tienda con todas las prendas a la vista; la prenda del perchero se abre tocándola
R.perchero.slice(0, N).forEach((p, i) => { const li = crea('li'), b = crea('button', '', `${p.nombre}, ${p.sin ? 'sin stock' : p.precio ? pesos(p.precio) : 'precio por WhatsApp'}`); b.type = 'button'; b.onfocus = () => MOV && lenis && !det && irYa(yDe(i)); b.onclick = () => abrir(p.id); li.append(b); $('.lista').append(li); });

// ---------- armá tu look ----------
const look = { arriba: 0, abajo: 0, zapas: 0 }, LOOKS = R.look, FILAS = Object.keys(LOOKS).filter((f) => LOOKS[f].length), corte = (it) => dir(it, `img/looks/${it.tex}.webp`);
for (const f of Object.keys(LOOKS)) if (!LOOKS[f].length) $$(`[data-fila=${f}]`).forEach((e) => { e.hidden = true; });
const fuera = (id) => { $('#' + id).hidden = true; $$(`a[href="#${id}"]`).forEach((a) => a.remove()); }; if (FILAS.length < 2) fuera('look');
function ponerLook(f, n, dir = 1, quieta) {
  const l = LOOKS[f]; look[f] = (n + l.length) % l.length; const it = l[look[f]], caja = $(`.pieza[data-fila=${f}]`), vieja = caja.lastElementChild, im = crea('img'); im.src = corte(it); im.alt = it.nombre; im.draggable = false; $$('img', caja).slice(0, -1).forEach((i) => i.remove()); caja.append(im);
  if (vieja && !quieta && MOV) { vieja.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-dir * 38}%) rotate(${-dir * 7}deg)` }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).finished.then(() => vieja.remove()); im.animate([{ opacity: 0, transform: `translate(${dir * 5}%,-13%) rotate(${dir * 5}deg) scale(1.16)` }, { opacity: 1, transform: 'translate(0,0) rotate(0) scale(1.035)', offset: .62 }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 90, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }); } else if (vieja) vieja.remove();
  const fila = $(`.fila[data-fila=${f}]`); $('p', fila).textContent = it.nombre; $$('.minis button', fila).forEach((b, i) => { b.setAttribute('aria-pressed', i === look[f]); if (i === look[f] && !quieta) { const m = b.parentElement; m.scrollTo({ left: b.offsetLeft - m.offsetLeft - m.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } });
  $('.look-manda').href = wa(`Hola, me gustó este look:\n${FILAS.map((k) => '- ' + LOOKS[k][look[k]].nombre).join('\n')}\n¿Me pasan talles y precios?`);
}
for (const f of FILAS) {
  const m = $(`.fila[data-fila=${f}] .minis`); LOOKS[f].forEach((it, i) => { const b = crea('button', '', `<img src="${corte(it)}" alt="" loading="lazy" draggable="false">`); b.type = 'button'; b.setAttribute('aria-label', it.nombre); b.onclick = () => i !== look[f] && ponerLook(f, i, i > look[f] ? 1 : -1); m.append(b); });
  const c = $(`.pieza[data-fila=${f}]`); let x0 = null; c.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); c.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; ponerLook(f, look[f] + (dx > 24 ? -1 : 1), dx > 24 ? -1 : 1); }); c.addEventListener('pointercancel', () => { x0 = null; });
}
for (const f of FILAS) ponerLook(f, 0, 1, true);
$('.look-azar').onclick = () => { FILAS.forEach((f, i) => { const n = LOOKS[f].length, d = 1 + Math.floor(Math.random() * (n - 1)); setTimeout(() => ponerLook(f, look[f] + d, i % 2 ? -1 : 1), i * 130); }); };

// ---------- la tienda ----------
const MEZCLA = ['montealto', 'sastrero', 't482', 'rompeviento', 'lastmarron', 'portofino', 't292', 'remolino', 'madness', 't313', 'ochos', 'bermuda', 'ambling', 't468', 'poloblanco', 't484', 'cavalery'], grilla = $('.grilla');
const nuevas = [...LISTAS.perchero, ...LISTAS.tienda].filter((k) => COSAS[k].propia).sort((a, b) => COSAS[b].creada - COSAS[a].creada), juntas = [...new Set([...nuevas, ...LISTAS.perchero.filter((c) => !MEZCLA.includes(c)), ...MEZCLA.filter((c) => COSAS[c]), ...LISTAS.tienda])];
const TODAS = [...juntas.filter((k) => !COSAS[k].sin), ...juntas.filter((k) => COSAS[k].sin)];                              // las nuevas van primero; las que no tienen stock, al final
function carta(k, desde) {
  const c = COSAS[k], p = c.tipo === 'perchero', quedan = hay(c), b = crea('button', c.sin ? 'carta sin' : 'carta', `<span class="c-foto${p ? '' : ' foto'}">${p ? `<img class="cuelga" src="${mini(c)}" width="630" height="840" alt="" loading="lazy" draggable="false">` : `<img class="impresa" src="${mini(c)}" alt="" loading="lazy" draggable="false">`}</span><span class="c-datos"><span class="c-nombre">${c.nombre}</span><span class="c-precio">${c.sin ? 'Sin stock' : c.precio ? pesos(c.precio) : 'Precio por WhatsApp'}</span><span class="c-talles">${c.sin ? '' : c.colores && c.colores.length > 1 ? c.colores.length + ' colores' + (quedan.length ? ', talles ' + rango(quedan) : '') : quedan.length > 1 ? 'Talles ' + rango(quedan) : quedan.length ? 'Talle ' + quedan[0] : ''}</span></span>`);
  b.type = 'button'; b.dataset.g = c.grupo; b.onclick = () => abrir(k, desde);
  if (p) { const im = $('.cuelga', b); const atras = () => { im.src = chica(c, 0, '-atras'); }; b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { const pre = new Image(); pre.src = chica(c, 0, '-atras'); pre.decode().then(() => b.matches(':hover') && atras()).catch(() => {}); } }); b.addEventListener('pointerleave', () => { if (im.src.includes('-atras')) im.src = mini(c); }); }
  return b;
}
for (const k of TODAS) grilla.append(carta(k, 'tienda'));
// la última de la fila lleva el caño hasta el borde de la pantalla
const alBorde = () => { const v = $$('.carta', grilla).filter((c) => !c.hidden); $$('.carta.ultima', grilla).forEach((c) => c.classList.remove('ultima')); v.length && v[v.length - 1].classList.add('ultima'); }; alBorde();
$$('.filtros button').forEach((b) => { b.hidden = b.dataset.g !== 'todo' && !TODAS.some((k) => COSAS[k].grupo === b.dataset.g); b.onclick = () => { $$('.filtros button').forEach((q) => q.setAttribute('aria-pressed', q === b)); let n = 0; $$('.carta', grilla).forEach((c) => { const si = b.dataset.g === 'todo' || c.dataset.g === b.dataset.g; c.hidden = !si; if (si && MOV) { const d = Math.min(n++, 8) * 35, q = $('img', c), t = $('.c-datos', c); [q, t].forEach((x) => x.getAnimations().forEach((a) => a.cancel())); q.animate([{ opacity: 0, transform: 'rotate(7deg)' }, { opacity: 1, offset: .25 }, { transform: 'rotate(-3deg)', offset: .45 }, { transform: 'rotate(1.2deg)', offset: .72 }, { opacity: 1, transform: 'none' }], { duration: 760, delay: d, easing: 'ease-out', fill: 'backwards' }); t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: d, fill: 'backwards' }); } }); alBorde(); medirScroll(); }; });

// ---------- las zapas ----------
// Las que tienen 3D van a la estantería, que se maneja como el perchero. Las que son sólo foto van abajo, en cartas. Sin 3D (versión quieta) se ven todas en la rueda de fotos.
if (!R.zapas.length) fuera('zapas');
const est = $('.estante'), eFijo = $('.e-fijo'), eHueco = $('.e-hueco'), Z3 = R.zapas.filter((z) => z.d3), NE = Z3.length;
let S = null, enEst = false, pasoZ = 200, zE = -1, agZ = null, quietoZ = 0, conEst = MOV && NE > 0;
const tramoZ = () => cl(-est.getBoundingClientRect().top / pasoZ, 0, Math.max(0, NE - 1)), yZ = (i) => scrollY + est.getBoundingClientRect().top + i * pasoZ, focoZ = (r) => { const a = Math.floor(r); return a + sv((r - a - .18) / .64); }, anchoZ = () => (S && S.cx.ppm ? S.cx.ppm * .25 : innerWidth * .4);
const datoZapa = (z) => { const t = hay(z); return z.sin ? 'Sin stock' : [z.precio ? pesos(z.precio) : 'Precio por WhatsApp', t.length > 1 ? `talles ${rango(t)}` : t.length ? `talle ${t[0]}` : ''].filter(Boolean).join(', '); };
const botonZapa = (z) => (!z.sin && hay(z).length > 1 ? 'Ver talles' : 'Ver la zapa');
function irZ(i, dur) { const n = Math.abs(i - tramoZ()); lenis.scrollTo(yZ(i), { duration: dur || cl(.55 + n * .14, .6, 1.7), easing: (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }); }
function fichaZ(i, ya) {
  if (i === zE && !ya) return; zE = i; const z = Z3[i], nom = $('.z-nombre', est), dato = $('.z-precio', est); nom.textContent = z.nombre; dato.textContent = datoZapa(z); $('.z-ver', est).textContent = botonZapa(z);
  if (!ya) for (const e of [nom, dato]) e.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.16,.84,.3,1)' });
}
function medirZ() {
  if (!conEst) return; pasoZ = Math.max(1, (est.offsetHeight - eFijo.offsetHeight) / Math.max(1, NE - 1)); const a = $('.avance', est); a.style.setProperty('--largo', a.clientWidth + 'px');
  if (S) { const f = eFijo.getBoundingClientRect(), h = eHueco.getBoundingClientRect(); S.medir({ vw: f.width, vh: f.height, y0: h.top - f.top, alto: h.height - 14, movil: f.width <= 760 }); }
}
function moverZ() {
  if (!conEst) return; const r = tramoZ(); $('.avance i', est).style.setProperty('--av', r / Math.max(1, NE - 1)); if (det) return; fichaZ(Math.round(r)); if (!S) return; if (enEst) { rotulo(null); S.sobre(-1); }
  S.foco(agZ && agZ.mueve ? r : focoZ(r)); clearTimeout(quietoZ); quietoZ = setTimeout(() => { if (S && !agZ && !det) S.foco(Math.round(tramoZ())); }, 170);
}
function manejarEstante() {
  const libre = (e) => !e.target.closest('button,a'), punto = (e) => { const r = eFijo.getBoundingClientRect(); return S ? S.en(e.clientX - r.left, e.clientY - r.top) : null; };
  eFijo.addEventListener('pointerdown', (e) => { if (e.button || !S || det || !libre(e)) return; agZ = { x: e.clientX, y: e.clientY, r: tramoZ(), id: e.pointerId, mueve: false, tipo: e.pointerType }; });
  addEventListener('pointermove', (e) => {
    if (agZ && e.pointerId === agZ.id) { const dx = e.clientX - agZ.x, dy = e.clientY - agZ.y; if (!agZ.mueve && Math.hypot(dx, dy) > 8) { if (agZ.tipo !== 'mouse' && Math.abs(dy) > Math.abs(dx)) { agZ = null; return; } agZ.mueve = true; rotulo(null); S.sobre(-1); } if (agZ.mueve) irYa(yZ(cl(agZ.r - dx / anchoZ(), 0, NE - 1))); return; }
    if (!fino.matches || !S || det || !enEst || H.classList.contains('en-bolsa')) return; const dentro = e.target.closest('.e-fijo') && libre(e), q = dentro ? punto(e) : null; eFijo.style.cursor = q ? 'pointer' : dentro ? 'grab' : ''; S.sobre(q && !q.fila ? q.i : -1); rotulo(!q ? null : q.i === zE && !q.fila ? botonZapa(Z3[q.i]) : Z3[q.i].nombre, e);
  });
  addEventListener('pointerup', (e) => {
    if (!agZ || e.pointerId !== agZ.id) return; const a = agZ; agZ = null; const dx = e.clientX - a.x; if (a.mueve) { const n = Math.abs(dx) > 30 ? Math.sign(-dx) * Math.max(1, Math.round(Math.abs(dx) / anchoZ())) : 0; return irZ(cl(Math.round(a.r) + n, 0, NE - 1), .55); }
    const q = punto(e); if (!q) return; if (q.i === zE && !q.fila) abrir(Z3[q.i].clave, 'zapas'); else irZ(q.i);
  });
  addEventListener('pointercancel', () => { agZ = null; }); document.addEventListener('pointerleave', () => { S && S.sobre(-1); });
  $$('.flecha', est).forEach((b) => { b.onclick = () => irZ(cl(zE + +b.dataset.d, 0, NE - 1)); }); $('.z-ver', est).onclick = () => abrir(Z3[zE].clave, 'zapas');
  Z3.forEach((z, i) => { const li = crea('li'), b = crea('button', '', `${z.nombre}, ${datoZapa(z)}`); b.type = 'button'; b.onfocus = () => S && lenis && !det && irYa(yZ(i)); b.onclick = () => abrir(z.clave, 'zapas'); li.append(b); $('.e-lista').append(li); });
}
async function armarEstante() {
  if (S || !conEst || !lenis) return; const lz = $('#estante');
  try { const { estante } = await import('./3d/perchero.min.js'); S = await estante({ canvas: lz, base: '3d/', movil: innerWidth <= 760, ligera: !fino.matches, zapas: Z3.map((z) => ({ id: z.id, info: z.d3, base: z.base, cola: z.cola })) }); medirZ(); S.saltar(focoZ(tramoZ())); S.activo(true); await S.listo; lz.classList.add('si'); S.entrada(tramoZ() > .5); S.activo(enEst && !det); }
  catch (e) { console.error(e); sinEstante(); }
}
function sinEstante() { conEst = false; if (S) S.cerrar(); S = null; ponerZapas(); }
function ponerZapas() {                                                                                                     // qué se ve en la sección
  est.hidden = !conEst; caja.classList.toggle('con-estante', conEst); const mas = conEst ? R.zapas.filter((z) => !z.d3) : []; $('.zapas-mas').hidden = !mas.length; const g = $('.zapas-mas .grilla'); g.innerHTML = ''; mas.forEach((z) => g.append(carta(z.clave, 'zapas'))); if (mas.length) g.lastElementChild.classList.add('ultima');
  $('.zapas-rueda').hidden = conEst || !R.zapas.length; if (!conEst) { armarRueda(); pintarZapas(); }
}

// ---------- la rueda de fotos ----------
const caja = $('.zapas'), aro = $('.aro'), rueda = $('.rueda'), zr3 = $('.zapas-rueda'); let GIRAN = [], fotos = [], NZ = 0;
let z0 = MOV ? -3 : 0, zT = 0, zAct = -1, zr = 0, zg = null, corrio = false, zVista = !MOV; const dist = (i) => ((((i - z0) % NZ) + NZ * 1.5) % NZ) - NZ / 2;
function armarRueda() {
  if (NZ || !R.zapas.length) return; GIRAN = Array.from({ length: Math.ceil(7 / R.zapas.length) }, () => R.zapas).flat(); NZ = GIRAN.length;                                                   // con pocas zapas se repiten, para que la rueda no quede coja
  fotos = GIRAN.map((z, i) => { const b = crea('button', z.sin ? 'sin' : '', `<img src="${fotoDe(z)}" alt="${z.nombre}" loading="lazy" draggable="false">`); b.type = 'button'; b.onclick = () => { if (corrio) return; const d = dist(i); if (Math.abs(d) < .5) abrir(z.clave, 'zapas'); else zT = Math.round(z0 + d); moverZapas(); }; aro.append(b); return b; });
}
function pintarZapas() {
  if (!NZ) return;
  const an = fotos[0].offsetWidth, movil = innerWidth <= 760, ang = movil ? 58 : innerWidth < 1100 ? 38 : 24, R = an * (movil ? 1.13 : 1.09) / 2 / Math.tan(ang * Math.PI / 360);
  fotos.forEach((b, i) => { const d = dist(i), a = d * ang, ve = Math.abs(a) < 72; b.style.visibility = ve ? 'visible' : 'hidden'; b.tabIndex = Math.abs(d) < .5 ? 0 : -1; if (ve) { b.style.transform = `translateZ(${-R}px) rotateY(${a}deg) translateZ(${R}px)`; b.style.setProperty('--os', cl((Math.abs(a) - 8) / 95) * .75); b.style.opacity = 1 - sv((Math.abs(a) - 60) / 12); } });
  const n = ((Math.round(z0) % NZ) + NZ) % NZ; if (n !== zAct) { zAct = n; $('.z-nombre', zr3).textContent = GIRAN[n].nombre; $('.z-precio', zr3).textContent = datoZapa(GIRAN[n]); $('.z-ver', zr3).textContent = botonZapa(GIRAN[n]); }
}
function moverZapas() { if (!zr) zr = requestAnimationFrame(function paso2() { const d = zT - z0; z0 += zg ? d * .5 : d * .11; if (Math.abs(d) < .0015) z0 = zT; pintarZapas(); zr = z0 !== zT || zg ? requestAnimationFrame(paso2) : 0; }); }
rueda.addEventListener('pointerdown', (e) => { if (e.button) return; corrio = false; zg = { x: e.clientX, y: e.clientY, z: zT, id: e.pointerId, u: e.clientX, t: performance.now(), v: 0 }; });
addEventListener('pointermove', (e) => { if (!zg || e.pointerId !== zg.id) return; const dx = e.clientX - zg.x; if (!corrio && Math.abs(dx) > 7) corrio = true; if (corrio) { const t = performance.now(), an = fotos[0].offsetWidth; zg.v = zg.v * .6 + (e.clientX - zg.u) / Math.max(8, t - zg.t) * .4; zg.u = e.clientX; zg.t = t; zT = zg.z - dx / (an * .95); moverZapas(); } });
const sueltaZ = () => { if (!zg) return; const an = fotos[0].offsetWidth, v = performance.now() - zg.t < 90 ? zg.v : 0; zT = Math.round(zT - cl(v * 190 / an, -3, 3)); zg = null; moverZapas(); setTimeout(() => { corrio = false; }, 30); }; addEventListener('pointerup', sueltaZ); addEventListener('pointercancel', sueltaZ);
$$('.flecha', zr3).forEach((b) => { b.onclick = () => { zT = Math.round(zT) + +b.dataset.d; moverZapas(); }; }); $('.z-ver', zr3).onclick = () => abrir(GIRAN[zAct].clave, 'zapas');
new IntersectionObserver((v, o) => { if (v[0].isIntersecting && !zVista) { zVista = true; moverZapas(); o.disconnect(); } }, { threshold: .35 }).observe(rueda);
ponerZapas(); if (conEst) { est.style.setProperty('--pasos', NE - 1); fichaZ(0, true); manejarEstante(); }

// ---------- horario ----------
(function () {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()), g = (t) => f.find((x) => x.type === t).value, dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), ya = +g('hour') * 60 + +g('minute'), min = (h) => { const [a, b] = h.split(':'); return +a * 60 + +b; }, lindo = (h) => h.replace(':00', ''), D = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']; let t = 'Horario';
  const ab = (HORARIO[dia] || []).find(([a, b]) => ya >= min(a) && ya < min(b)); if (ab) t = `Abierto ahora, hasta las ${lindo(ab[1])}`; else { const s = (HORARIO[dia] || []).find(([a]) => ya < min(a)); if (s) t = `Cerrado, abre a las ${lindo(s[0])}`; else for (let i = 1; i < 8; i++) { const h = HORARIO[(dia + i) % 7]; if (h && h.length) { t = `Cerrado, abre ${i === 1 ? 'mañana' : 'el ' + D[(dia + i) % 7]} a las ${lindo(h[0][0])}`; break; } } } $('.estado').textContent = t;
})();

// ---------- enlaces internos ----------
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const d = $(a.getAttribute('href')); if (!d) return; e.preventDefault(); if (det) { cerrar().then(() => a.click()); return; } cerrarMenu(); const y = d === per ? 0 : d.getBoundingClientRect().top + scrollY - (d.id === 'look' || d.id === 'zapas' ? 0 : 0); if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo({ top: y }); if (a.closest('.menu') || a.classList.contains('saltar')) { d.tabIndex = -1; d.focus({ preventScroll: true }); } }));

// ---------- arranque ----------
function aQuieta() {                                                                                                        // sin 3D: las mismas prendas en fotos fijas
  MOV = false; H.classList.remove('mov', 'cargando'); H.classList.add('quieta'); const t = crea('div', 'tira'); R.perchero.slice(0, N).forEach((p) => { const b = crea('button', p.sin ? 'sin' : '', `<span class="c-foto"><img class="cuelga" src="${chica(p)}" width="630" height="840" alt="" draggable="false"></span>${p.nombre}`); b.type = 'button'; b.onclick = () => abrir(p.clave); t.append(b); }); fijo.insertBefore(t, $('.cinta')); $('.lista').remove(); $('.cinta div').innerHTML = FRASES.map((f) => `<span>${f}</span>`).join(''); $('.cinta div').style.transform = ''; actual = 0; z0 = zT; zVista = true; sinEstante();
}
// un enlace puede abrir una prenda de entrada: ?prenda=cavalery
const pide = new URLSearchParams(location.search).get('prenda'), pedida = pide ? [pide, 'z' + pide, 't' + pide].find((k) => Object.hasOwn(COSAS, k)) : null;
async function aMover() {
  history.scrollRestoration = 'manual'; per.style.setProperty('--pasos', N - 1); const carga = $('.carga'); H.classList.add('lenis-listo');
  const logo = new Image(); logo.src = 'img/logo-blanco.svg'; const lista = R.perchero.map((p) => ({ id: p.id, ...R.mallas[p.id], pinzas: p.grupo === 'pantalones', escala: p.escala || (p.id === 'sastrero' ? .76 : 1), colores: p.colores, base: p.base, cola: p.cola }));
  const { crear } = await import('./3d/perchero.min.js'); await logo.decode().catch(() => {}); await document.fonts.ready;
  E = await crear({ canvas: $('#lienzo'), base: '3d/', prendas: lista, enRiel: N, logo, primeras: Math.min(N, 7), avance: (v) => carga.style.setProperty('--va', v), alEntrar: () => { if (det && det.d3 && !det.ocupado && det.lado !== 2 && !E.P[COSAS[det.clave].i].guardada) { const n = E.atras ? 1 : 0; if (n !== det.lado) marcarLado(n); } } });
  lenis = new Lenis({ lerp: .115, smoothWheel: true, anchors: false }); const cu = (t) => { lenis.raf(t); requestAnimationFrame(cu); }; requestAnimationFrame(cu); lenis.on('scroll', alMover); addEventListener('scroll', alMover, { passive: true });
  for (const x of bolsa) if (COSAS[x.c].tipo === 'perchero') { const i = COSAS[x.c].i; E.P[i].guardada = true; E.P[i].tela.visible = E.P[i].so.visible = false; }
  medirScroll(); medir(); E.saltar(focoDe(scrollY)); ficha(Math.round(tramo(scrollY)), true); manejarHero(); await espera(260); H.classList.remove('cargando'); E.entrada(!!pedida || scrollY > paso * .5); window.listo = 1; if (pedida) abrir(pedida, COSAS[pedida].i >= N ? 'tienda' : COSAS[pedida].tipo);
  new IntersectionObserver((v) => { enHero = v[0].isIntersecting; if (!det) E.activo(enHero); if (!enHero) rotulo(null); }).observe(fijo);
  if (conEst) { new IntersectionObserver((v) => { enEst = v[0].isIntersecting; if (S && !det && $('#estante').classList.contains('si')) S.activo(enEst); if (!enEst) rotulo(null); }, { rootMargin: '-3px 0px' }).observe(eFijo); new IntersectionObserver((v, o) => { if (v[0].isIntersecting) { o.disconnect(); armarEstante(); } }, { rootMargin: '150% 0px' }).observe(est); new ResizeObserver(() => medirZ()).observe($('.e-escena')); }
  let w = innerWidth, tr = 0, fz = -1; const re = () => { if (!tr) fz = enEst && conEst ? zE : -1; clearTimeout(tr); tr = setTimeout(() => { tr = 0; const f = Math.round(tramo(scrollY)), cambio = innerWidth !== w; w = innerWidth; medirScroll(); medir(); if (cambio && enHero && !det) irYa(yDe(f)); if (cambio && fz >= 0 && !det) irYa(yZ(fz)); pintarZapas(); if (det && det.d3) E.saltar(COSAS[det.clave].i); }, 120); }; addEventListener('resize', re); new ResizeObserver(() => medir()).observe(escena);
  $('#lienzo').addEventListener('webglcontextrestored', () => { E.saltar(E.est.f); });
}
window.E_ = () => E; window.S_ = () => S; window.irYa_ = (s, mas = 0) => irYa($(s).getBoundingClientRect().top + scrollY + mas); pintarBolsa(); pintarZapas(); addEventListener('scroll', () => { if (!MOV) alMover(); }, { passive: true }); addEventListener('resize', () => { if (!MOV) pintarZapas(); });
if (MOV && N) aMover().catch((e) => { console.error(e); aQuieta(); alMover(); }); else { aQuieta(); alMover(); window.listo = 1; if (pedida) abrir(pedida, COSAS[pedida].tipo); }
