/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Madre no tiene la carta publicada: esto sale de su Instagram y de Google. Falta casi todo. */
window.CARTA_FECHA = 'agosto de 2026';
window.CARTA = [
  { id: 'manana', nombre: 'Desayuno', items: [
    ['Medialunas', 'lo que más se nombra'],
    ['Tostón Madre', 'de palta'],
    ['Avocado toast', ''],
    ['Brunch de campo', ''],
    ['Café con leche', ''],
    ['Matcha latte', ''] ] },
  { id: 'mediodia', nombre: 'Almuerzo', nota: 'De 12 a 15.', dias: [1,2,3,4,5], items: [
    ['Menú del día', 'cambia todos los días', 13500],
    ['Pastas', ''],
    ['Ensaladas', ''],
    ['Tostones', ''] ] },
  { id: 'tarde', nombre: 'Merienda', nota: 'Merienda libre de 16:30 a 19.', items: [
    ['Merienda libre', ''],
    ['Tortas', ''],
    ['Cookies', ''],
    ['Medialunas', ''] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Café frío', 'con salsa de dulce de leche'],
    ['Limonada', ''],
    ['Milkshake', ''],
    ['Jugos', ''] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 7.5, palabra: 'Arriba', frase: 'Dale, que ya está el café', ideas: [
    ['Café con medialunas', null],
    ['Tostón de palta', null],
    ['Jugo', null]
  ] },
  { desde: 12, palabra: '¿Comiste?', frase: 'Menú hasta las 15', ideas: [
    ['Menú del día', 'Menú del día'],
    ['Pastas', null],
    ['Ensaladas', null]
  ] },
  { desde: 16.5, palabra: 'Quedate', frase: 'Merienda libre hasta las 19', ideas: [
    ['Merienda libre', null],
    ['Una porción de torta', null],
    ['Matcha latte', null]
  ] },
  { desde: 19, palabra: 'Abrigate', frase: 'Que refresca', ideas: [
    ['Un café más', null],
    ['Cookies para el camino', null],
    ['Medialunas para mañana', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. El precio del menú del día es de agosto de 2026. */
window.OPCIONES = [
  { nombre: 'Desayuno', titulo: 'Desayuno, desde las 7:30', arriba: 'Desde las 7:30. El sábado, 8:30.', abajo: 'Las medialunas son lo más pedido.', mensaje: 'Hola, Madre. Quería reservar para desayunar.' },
  { nombre: 'Almuerzo', titulo: 'Menú del día, de 12 a 15', arriba: 'Menú del día, de 12 a 15.', abajo: 'También hay tostones, pastas y ensaladas.', precio: 13500, mensaje: 'Hola, Madre. Quería reservar para almorzar.' },
  { nombre: 'Merienda', titulo: 'Merienda libre, de 16:30 a 19', arriba: 'Merienda libre, de 16:30 a 19.', abajo: 'Pagás una vez y te quedás.', mensaje: 'Hola, Madre. Quería reservar para la merienda libre.' }
];
