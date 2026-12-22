// ===== HORARIO DE MONTECRISTO =====
// La usan las dos páginas (index.html y carta.html): se cambia acá y queda igual en todos lados.
(function(){
  var M = function(h){ return Math.round(h * 60); }, T = function(a, b){ return [M(a), M(b)]; };
  // 0 = domingo … 6 = sábado. Lunes cerrado. 11.5 = 11:30
  var HOR = [0,1,2,3,4,5,6].map(function(d){ return d === 1 ? [] : [T(11.5,15), T(20,24)]; });
  // Días en que puede cambiar el horario (mes-día): la página avisa que consulten en vez de decir "abierto"
  var FIESTAS = ['12-24','12-25','12-31','1-1'];
  // ==================================

  var DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  var p = {};
  new Intl.DateTimeFormat('en-US', { year:'numeric', month:'numeric', day:'numeric', hour:'numeric', minute:'numeric', hourCycle:'h23', timeZone:'America/Argentina/Buenos_Aires' })
    .formatToParts(new Date()).forEach(function(x){ p[x.type] = +x.value; });
  var ahora = p.hour * 60 + p.minute;
  // el día que cae dentro de n días
  function dia(n){
    var f = new Date(Date.UTC(p.year, p.month - 1, p.day + n)), d = f.getUTCDay();
    return { n:n, dow:d, nombre:DIAS[d], num:f.getUTCDate(), mes:f.getUTCMonth() + 1, tramos:HOR[d], fiesta:FIESTAS.indexOf((f.getUTCMonth() + 1) + '-' + f.getUTCDate()) > -1 };
  }
  function hora(m){ if (m >= 1440) return '00'; var h = Math.floor(m / 60), mm = m % 60; return h + (mm ? ':' + (mm < 10 ? '0' : '') + mm : ''); }
  // cómo está el local en este momento
  function estado(){
    var hoy = dia(0);
    if (hoy.fiesta && hoy.tramos.length) return { abierto:false, fiesta:true, corto:'Hoy, consultá el horario', largo:'Hoy es fiesta: consultá el horario' };
    var t = hoy.tramos.filter(function(x){ return ahora >= x[0] && ahora < x[1]; })[0];
    if (t) return { abierto:true, corto:'Abierto hasta las ' + hora(t[1]), largo:'Abierto hasta las ' + hora(t[1]) };
    var luego = hoy.tramos.filter(function(x){ return x[0] > ahora; })[0];
    if (luego) return { abierto:false, corto:'Abre hoy a las ' + hora(luego[0]), largo:'Hoy abrimos a las ' + hora(luego[0]) };
    for (var n = 1; n < 8; n++){
      var d = dia(n); if (!d.tramos.length) continue;
      var cuando = n === 1 ? 'mañana' : 'el ' + d.nombre, h = d.fiesta ? '' : ' a las ' + hora(d.tramos[0][0]);
      return { abierto:false, corto:'Abre ' + cuando + h, largo:(hoy.tramos.length ? 'Volvemos ' : 'Hoy descansamos. Volvemos ') + cuando + h };
    }
  }
  window.HORARIO = { HOR:HOR, DIAS:DIAS, ahora:ahora, dia:dia, hora:hora, estado:estado };
})();
