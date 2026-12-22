/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Búlgaro no tiene la carta publicada: esto sale de su Instagram. Faltan todos los precios. */
window.CARTA_FECHA = '';
window.CARTA = [
  { id: 'cafe', nombre: 'Café', items: [
    ['Espresso', ''],
    ['Americano', ''],
    ['Flat white', ''],
    ['Latte', ''],
    ['Capuccino', ''],
    ['Mocaccino', ''],
    ['Café con leche', ''],
    ['Filtrado', 'suave y largo, para tomar despacio'] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Lemon cold brew', 'café frío con limón'],
    ['Cold brew tonic', ''],
    ['Espresso tonic', ''],
    ['Latte frío', ''],
    ['Flat white frío', ''],
    ['Exprimido', ''] ] },
  { id: 'comer', nombre: 'Para comer', items: [
    ['Croissant', ''],
    ['Scon de queso', ''],
    ['Tostado', 'de jamón y queso, o de lomito y cheddar'],
    ['Tostadas', 'pan integral o de masa madre, con mermelada y queso crema o con huevo revuelto'],
    ['Alfajor', ''] ] },
  { id: 'casa', nombre: 'Para casa', items: [
    ['Café de tolva', 'por cuarto kilo, en grano o molido'] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 7.5, palabra: 'Temprano', frase: 'La barra recién abre', ideas: [
    ['Café con leche y laminado', null],
    ['Tostadas de masa madre', null],
    ['Un cuarto para la oficina', null]
  ] },
  { desde: 11, palabra: 'Filtrado', frase: 'Media mañana', ideas: [
    ['Filtrado, sin apuro', null],
    ['Scon de queso', null],
    ['Alfajor', null]
  ] },
  { desde: 15, palabra: 'Patio', frase: 'La hora del sol', ideas: [
    ['Lemon cold brew', null],
    ['Espresso tonic', null],
    ['Tostado de lomito y cheddar', null]
  ] },
  { desde: 18.5, palabra: 'Último', frase: 'El de antes de irse', ideas: [
    ['Flat white', null],
    ['Croissant', null],
    ['El cuarto para mañana', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. Cuando haya precio, se agrega:  precio: 12000 */
window.OPCIONES = [
  { nombre: 'En grano', titulo: 'Un cuarto en grano', arriba: 'Café de tolva, un cuarto de kilo.', abajo: 'Lo molés en casa, justo antes de tomarlo.' },
  { nombre: 'Molido', titulo: 'Un cuarto molido', arriba: 'Café de tolva, un cuarto de kilo.', abajo: 'Contales qué cafetera tenés.' }
];
