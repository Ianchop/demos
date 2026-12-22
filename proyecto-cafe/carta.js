/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. proyecto no tiene la carta publicada: esto sale de su Instagram. Faltan todos los precios. */
window.CARTA_FECHA = '';
window.CARTA = [
  { id: 'cafe', nombre: 'café', items: [
    ['espresso', ''],
    ['lágrima', ''],
    ['latte', ''],
    ['latte de pistacho', ''],
    ['café filtrado', ''] ] },
  { id: 'frio', nombre: 'frío', items: [
    ['iced rosa', ''],
    ['iced pistacho', ''],
    ['pomelada', ''] ] },
  { id: 'comer', nombre: 'para comer', items: [
    ['marquise', 'dulce de leche, crema y frutillas'],
    ['key lime pie', 'con masa de chocolate'],
    ['carrot cake', ''],
    ['cookies de jengibre', ''],
    ['sándwich en pan de campo', 'jamón, queso, palta y tomate'] ] },
  { id: 'llevar', nombre: 'para casa', items: [
    ['cerámica del atelier', ''],
    ['objetos del almacén', ''] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8, palabra: 'planta', frase: 'arranca la obra', ideas: [
    ['latte', null],
    ['cookie de jengibre', null],
    ['café filtrado', null]
  ] },
  { desde: 13, palabra: 'corte', frase: 'cerrado hasta las 16:30', ideas: [
    ['medí dos veces', null],
    ['cortá una', null]
  ] },
  { desde: 16.5, palabra: 'patio', frase: 'la hora de la enredadera', ideas: [
    ['iced pistacho', null],
    ['key lime pie', null],
    ['pomelada', null]
  ] },
  { desde: 18.8, palabra: 'detalle', frase: 'lo último del día', ideas: [
    ['marquise', null],
    ['una lágrima', null],
    ['una pieza del almacén', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. Cada una lleva a su cuenta de Instagram. Si venden piezas con precio, se agrega:  precio: 25000 */
window.OPCIONES = [
  { nombre: 'cerámica', titulo: 'cerámica, el atelier', arriba: 'piezas y talleres, en el atelier.', abajo: '@somosproyecto.atelier', boton: 'ver el atelier', link: 'https://www.instagram.com/somosproyecto.atelier/' },
  { nombre: 'objetos', titulo: 'objetos, el almacén', arriba: 'cosas lindas para la casa.', abajo: '@somosproyecto.almacen', boton: 'ver el almacén', link: 'https://www.instagram.com/somosproyecto.almacen/' },
  { nombre: 'arquitectura', titulo: 'arquitectura', arriba: 'de la idea al plano.', abajo: '@somosproyecto.cafe', boton: 'preguntar por un proyecto', link: 'https://www.instagram.com/somosproyecto.cafe/' }
];
