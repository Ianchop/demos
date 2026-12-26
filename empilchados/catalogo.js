// Junta la ropa fija de la página (prendas.js y nuevas.js) con lo que el local maneja desde el celular (catalogo.json):
// prendas nuevas, precios, talles, lo que está sin stock y lo eliminado. Lo usan la página y la pantalla del dueño, así ven lo mismo.
//   catalogo = { version, nuevas: [{ id, clase, v, ficha, malla, parte }], estado: { <clave>: { stock, oculta, precio, talles, nombre, detalle, agotados: { talles, colores } } } }
// Claves: las prendas en 3D usan su id; las de la tienda llevan una t adelante, las zapas una z y los recortes sueltos de "Armá tu look" una l.

export const limpio = (t, n = 80) => String(t ?? '').replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/"/g, "'").replace(/\s+/g, ' ').trim().slice(0, n);
export const precioDe = (v) => (Number.isFinite(+v) && +v > 0 ? Math.round(Math.min(+v, 99999999)) : null);
export const tallesDe = (l) => (Array.isArray(l) ? [...new Set(l.map((t) => limpio(t, 6)).filter(Boolean))].slice(0, 30) : []);
const IDE = /^[a-z0-9-]{1,30}$/, COLOR = /^#[0-9a-f]{6}$/i, FOTO = /^[\w-]{1,40}(\.(webp|jpg))?$/;

// dirección de un archivo de la prenda: las fijas están en la carpeta de la página, las del dueño en la suya
export const dir = (c, r) => (c.base || '') + r + (c.cola || '');
export const fotoDe = (c, n = 0) => { const f = c.foto[n] || c.foto[0]; return dir(c, 'img/tienda/' + f + (/\.\w+$/.test(f) ? '' : '.webp')); };
export const hay = (c) => c.talles.filter((t) => !c.agotados.includes(t));
export const sinStock = (c, k = 0) => !!c.sin || !!(c.colores && c.colores[k] && c.sinColores.includes(c.colores[k].tex));

// "37, 39 al 44": junta los números seguidos
export function rango(l) {
  if (l.length < 4 || !l.every((x) => /^\d+$/.test(x))) return l.join(', ');
  const v = l.map(Number).sort((a, b) => a - b), paso = Math.min(...v.slice(1).map((x, i) => x - v[i])) || 1, tramos = [[v[0]]];
  for (const x of v.slice(1)) { const t = tramos[tramos.length - 1]; if (x - t[t.length - 1] === paso) t.push(x); else tramos.push([x]); }
  return tramos.map((t) => (t.length > 2 ? `${t[0]} al ${t[t.length - 1]}` : t.join(', '))).join(', ');
}

function conEstado(c, e = {}) {
  const r = { ...c, talles: c.talles || [] };
  if (e.nombre) r.nombre = limpio(e.nombre, 60) || c.nombre;
  if ('precio' in e) r.precio = precioDe(e.precio);
  if (Array.isArray(e.talles)) r.talles = tallesDe(e.talles);
  if ('detalle' in e) r.detalle = limpio(e.detalle, 120);
  const a = e.agotados || {}; r.agotados = r.talles.filter((t) => (a.talles || []).includes(t)); r.sinColores = (r.colores || []).map((k) => k.tex).filter((t) => (a.colores || []).includes(t));
  r.sin = e.stock === false || (r.talles.length > 0 && r.agotados.length === r.talles.length) || (!!r.colores && r.sinColores.length === r.colores.length);
  r.oculta = !!e.oculta; return r;
}

// los datos del objeto 3D de una zapa (puntos, triángulos y medidas en cm). Si algo no cierra, esa zapa se muestra con su foto
function mallaZapa(m) {
  const entero = (x) => Number.isInteger(x) && x > 0 && x < 65536, tres = (l) => Array.isArray(l) && l.length === 3 && l.every((x) => Number.isFinite(x) && Math.abs(x) < 40);
  if (!m || ![m.v, m.t, m.l].every(entero) || !tres(m.min) || !tres(m.max) || !m.max.every((x, i) => x - m.min[i] > 2)) return null;
  return { v: m.v, t: m.t, l: m.l, min: m.min, max: m.max, punta: m.punta === -1 ? -1 : 1 };
}
// una prenda cargada desde el celular, revisada campo por campo
function delLocal(q, raiz) {
  const f = q && q.ficha; if (!f || !IDE.test(q.id || '')) return null;
  const c = { id: q.id, nombre: limpio(f.nombre, 60) || 'Prenda', precio: precioDe(f.precio), talles: tallesDe(f.talles), detalle: limpio(f.detalle, 120), base: raiz + 'ropa/', cola: '?v=' + encodeURIComponent(q.v || 1), propia: true, creada: +q.creada || 0 };
  if (q.clase !== 'zapas') c.grupo = ['remeras', 'abrigo', 'pantalones'].includes(f.grupo) ? f.grupo : 'remeras';
  if (q.clase === 'perchero') {
    c.colores = (Array.isArray(f.colores) ? f.colores : []).filter((k) => k && IDE.test(k.tex || '')).map((k) => ({ nombre: limpio(k.nombre, 30) || 'Único color', tex: k.tex, muestra: Array.isArray(k.muestra) && k.muestra.length === 2 && k.muestra.every((m) => COLOR.test(m)) ? k.muestra : ['#888888', '#666666'] }));
    const m = q.malla; if (!c.colores.length || !m || !['min', 'max', 'en', 'ep'].every((k) => Array.isArray(m[k])) || !(m.v > 0) || !(m.t > 0)) return null;
    if (f.escala > .3 && f.escala < 1.5) c.escala = +f.escala; c.parte = q.parte === 'abajo' ? 'abajo' : 'arriba';
  } else { c.foto = (Array.isArray(f.foto) ? f.foto : []).filter((x) => FOTO.test(x)); if (!c.foto.length) return null; const d3 = q.clase === 'zapas' && mallaZapa(q.malla); if (d3) c.d3 = d3; }
  return c;
}

/** base = { perchero, tienda, zapas, look, mallas } de la página; raiz = carpeta de la ropa del dueño. Con todo = true vuelve también lo eliminado (para la pantalla del dueño). */
export function juntar(base, catalogo, raiz = '', todo = false) {
  const est = (catalogo && catalogo.estado) || {}, nuevas = ((catalogo && catalogo.nuevas) || []).map((q) => ({ q, c: delLocal(q, raiz) })).filter((x) => x.c), mallas = { ...(base.mallas || {}) };
  const de = (clase) => nuevas.filter((x) => (x.q.clase || 'perchero') === clase).map((x) => x.c);
  for (const { q, c } of nuevas) if (c.colores) mallas[c.id] = q.malla;
  const armar = (l, letra) => { const r = l.map((c) => conEstado({ ...c, clave: letra + c.id }, est[letra + c.id])); return todo ? r : [...r.filter((c) => !c.oculta && !c.sin), ...r.filter((c) => !c.oculta && c.sin)]; };      // lo que no tiene stock pasa al final
  const perchero = armar([...de('perchero'), ...base.perchero].filter((p) => mallas[p.id]), ''), tienda = armar([...de('tienda'), ...base.tienda], 't'), zapas = armar([...de('zapas'), ...base.zapas], 'z');
  // "Armá tu look": solo lo que se puede comprar
  const todas = new Map([...perchero, ...tienda, ...zapas].map((c) => [c.clave, c])), look = {}, sueltos = [];
  for (const f of ['arriba', 'abajo', 'zapas']) {
    const propios = perchero.filter((c) => c.propia && c.parte === f).flatMap((c) => c.colores.map((k) => ({ tex: k.tex, nombre: c.nombre + (c.colores.length > 1 ? ' ' + k.nombre.toLowerCase() : ''), prenda: c.id, base: c.base, cola: c.cola })));
    look[f] = [...propios, ...((base.look || {})[f] || [])].map((x) => { if (x.prenda) return x; const s = conEstado({ ...x, id: x.tex, clave: 'l' + x.tex, fila: f }, est['l' + x.tex]); sueltos.push(s); return s; })
      .filter((x) => { if (!x.prenda) return !x.oculta && !x.sin; const c = todas.get(x.prenda); return c && !c.oculta && !c.sin && !c.sinColores.includes(x.tex); });
  }
  return { perchero, tienda, zapas, look, mallas, sueltos: todo ? sueltos : [] };
}
