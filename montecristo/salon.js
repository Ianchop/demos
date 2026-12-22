// ===== EL SALÓN: lo que pasa en cada mesa, para los mozos =====
// Lo usan carta.html (el cliente, desde el QR de su mesa) y mozos.html (el panel de los mozos).
//
// DEMO: los pedidos viajan dentro del mismo navegador. Sirve para mostrarlo en un celular o en una compu:
// se pide en una pestaña (carta.html?mesa=7) y aparece en la otra (mozos.html), al instante.
// Para usarlo de verdad, del celular de cada cliente al de cada mozo, hay que conectar leer() y guardar()
// a un servidor (por ejemplo Firebase o Supabase). El resto de las páginas no cambia.
(function(){
  var MESAS = 12;   // cuántas mesas tiene el salón (cada QR lleva su número: carta.html?mesa=5)
  var CLAVE = 'mc-salon', canal = null, oyentes = [];
  try { canal = new BroadcastChannel('mc-salon'); } catch(e){}
  function vacio(){ return { mesas:{} }; }
  function leer(){ try { return JSON.parse(localStorage.getItem(CLAVE)) || vacio(); } catch(e){ return vacio(); } }
  function avisar(){ var d = leer(); oyentes.forEach(function(f){ try { f(d); } catch(e){ setTimeout(function(){ throw e; }); } }); }
  function guardar(d){ try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch(e){} if (canal) canal.postMessage(1); avisar(); }
  if (canal) canal.onmessage = avisar;
  addEventListener('storage', function(e){ if (e.key === CLAVE) avisar(); });
  var ahora = function(){ return Date.now(); };
  var nuevoId = function(){ return ahora().toString(36) + Math.random().toString(36).slice(2, 6); };
  function mesa(d, n){ n = String(+n); return d.mesas[n] || (d.mesas[n] = { n:+n, abierta:0, viendo:0, anotado:[], pedidos:[], llamados:[], aMano:0 }); }
  function cambiar(n, f){ var d = leer(), m = mesa(d, n); f(m); guardar(d); return m; }
  var abrir = function(m){ if (!m.abierta) m.abierta = ahora(); };
  // si el mozo ya le tomó el pedido, el "vení a tomarme el pedido" queda atendido
  function atenderPedir(m, mozo){ m.llamados.forEach(function(l){ if (l.que === 'pedir' && !l.atendido){ l.atendido = ahora(); l.mozo = mozo; } }); }
  // lo anotado en el celu del cliente se borra (ya lo pidió con el mozo)
  function vaciarAnotado(m){ if (m.anotado.length){ m.anotado = []; m.anotadoHora = 0; m.vaciar = ahora(); } }
  window.SALON = {
    MESAS: MESAS, leer: leer, mesa: function(n){ return mesa(leer(), n); }, escuchar: function(f){ oyentes.push(f); },
    entrar: function(n){ cambiar(n, function(m){ abrir(m); m.viendo = ahora(); }); },
    anotar: function(n, items){ cambiar(n, function(m){ abrir(m); if (JSON.stringify(m.anotado) !== JSON.stringify(items)) m.anotadoHora = items.length ? ahora() : 0; m.anotado = items; m.viendo = ahora(); }); },
    pedir: function(n, items){ var p = { id:nuevoId(), hora:ahora(), items:items, por:'web', estado:'nuevo' }; cambiar(n, function(m){ abrir(m); m.pedidos.push(p); m.anotado = []; m.anotadoHora = 0; m.viendo = ahora(); }); return p; },
    llamar: function(n, que){ var l = { id:nuevoId(), hora:ahora(), que:que }; cambiar(n, function(m){ abrir(m); m.llamados.push(l); }); return l; },
    sentar: function(n){ cambiar(n, abrir); },
    // estado de un pedido: 'nuevo' → 'visto' (el mozo lo vio y va a la cocina) → 'entregado'
    avanzar: function(n, id, estado, mozo){ cambiar(n, function(m){ m.pedidos.forEach(function(p){ if (p.id === id){ p.estado = estado; p[estado] = ahora(); p.mozo = mozo; } }); }); },
    atender: function(n, id, mozo){ cambiar(n, function(m){ m.llamados.forEach(function(l){ if (l.id === id && !l.atendido){ l.atendido = ahora(); l.mozo = mozo; } }); }); },
    aMano: function(n, mozo){ cambiar(n, function(m){ abrir(m); m.aMano = ahora(); m.aManoMozo = mozo; atenderPedir(m, mozo); vaciarAnotado(m); }); },
    confirmarAnotado: function(n, mozo){ cambiar(n, function(m){ if (!m.anotado.length) return; m.pedidos.push({ id:nuevoId(), hora:ahora(), items:m.anotado, por:'mozo', estado:'visto', visto:ahora(), mozo:mozo }); atenderPedir(m, mozo); vaciarAnotado(m); }); },
    // la mesa se fue: queda anotado cuándo, para que un celular que quedó abierto no la vuelva a ocupar solo
    cerrar: function(n){ var d = leer(), k = String(+n); delete d.mesas[k]; (d.cierres = d.cierres || {})[k] = ahora(); guardar(d); },
    cerrada: function(n, desde){ var d = leer(); return Math.max((d.cierres || {})[String(+n)] || 0, d.vaciado || 0) > desde; },
    poner: function(d){ guardar(d); }, vaciarTodo: function(){ guardar({ mesas:{}, vaciado:ahora() }); }
  };
})();
