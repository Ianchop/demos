/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Casamonte no tiene la carta con precios publicada: esto sale de su Instagram y de Google. Faltan todos los precios. */
window.CARTA_FECHA = '';
window.CARTA = [
  { id: 'salado', nombre: 'Salado', nota: 'Hay muchas opciones veganas: preguntá.', items: [
    ['Thor', 'un wrap'],
    ['Berenjenesa', ''],
    ['Winnie al Tofu', ''],
    ['Tostada con palta y huevos', ''],
    ['Sándwiches', ''] ] },
  { id: 'dulce', nombre: 'Dulce', items: [
    ['Choco al Palo', ''],
    ['Roll de canela', ''],
    ['Copa tiramisú de pistacho', ''],
    ['Cookie de frambuesa y dulce de leche', ''],
    ['Helado artesanal', ''] ] },
  { id: 'pan', nombre: 'Pan', nota: 'Todo de masa madre, con harinas orgánicas y 24 horas de frío.', items: [
    ['Pan de masa madre', ''],
    ['Panettone', 'para las fiestas'],
    ['Stollen', 'para las fiestas'] ] },
  { id: 'cafe', nombre: 'Café', items: [
    ['Café de Huila', 'Colombia, tostado por Lab'] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8, palabra: 'Canela', frase: 'Los rolls salen del horno', ideas: [
    ['Roll de canela', null],
    ['Tostada con palta y huevos', null],
    ['Café de Huila', null]
  ] },
  { desde: 12, palabra: 'Thor', frase: 'Un wrap con nombre de dios', ideas: [
    ['Thor', null],
    ['Berenjenesa', null],
    ['Winnie al Tofu', null]
  ] },
  { desde: 16, palabra: 'Crayón', frase: 'La hora de los dibujos', ideas: [
    ['Choco al Palo', null],
    ['Copa tiramisú de pistacho', null],
    ['Cookie de frambuesa y dulce de leche', null]
  ] },
  { desde: 20, palabra: 'Abrazo', frase: 'La cocina ya cerró', ideas: [
    ['Un pan para mañana', null],
    ['Helado artesanal para casa', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO.  */
window.OPCIONES = [
  { nombre: 'Centro', titulo: 'Casa del centro, Vespucio 202', arriba: 'Vespucio 202, esquina Belgrano.', abajo: 'Lunes a sábado, de 8 a 21.', boton: 'Cómo llegar', link: 'https://www.google.com/maps/dir/?api=1&destination=Casamonte%2C%20Vespucio%20202%2C%20Bah%C3%ADa%20Blanca' },
  { nombre: 'Parque', titulo: 'Casamonte Parque, Av. 1º de Mayo 22', arriba: 'Av. 1º de Mayo 22, en el Parque de Mayo.', abajo: 'Miércoles a domingo, de 12 a 24.', whatsapp: '5492915662907', mensaje: 'Hola, Casamonte. Quería reservar en el Parque.' }
];
