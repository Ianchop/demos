/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Salen de las fotos de la carta que el local subió a Google. Tienen más de un año: hay que actualizarlos. */
window.CARTA_FECHA = 'noviembre de 2025';
window.CARTA = [
  { id: 'cafe', nombre: 'Café', nota: 'Con leche de almendras o deslactosada, $500 más.', items: [
    ['Espresso', '', 2800],
    ['Doppio', 'espresso doble', 3500],
    ['Cortado', '', [['chico', 3500], ['doble', 4500]]],
    ['Americano', '', 3500],
    ['Lágrima', '', 3700],
    ['Café con leche', '', 3900],
    ['Capuchino', 'con canela o cacao', 4500],
    ['Submarino', '', 4500],
    ['Filtrado', 'V60 o prensa francesa', 4000] ] },
  { id: 'te', nombre: 'Té', nota: 'En hebras, con mezclas propias. Tres por $9.000.', items: [
    ['Gaia', 'verde, cáscaras de limón, cedrón, menta y jengibre', 3500],
    ['Deméter', 'verde, regaliz, malva y manzanilla', 3500],
    ['Sabores del bosque', 'negro, frutillas, arándanos, hibiscus y rosa mosqueta', 3500],
    ['Dulce flor', 'negro, durazno, azahar, caléndula y rosa', 3500],
    ['Delicia de chocolate', 'negro, chocolate, vainilla y rosas', 3500] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Café frío', '', [['solo', 4000], ['con leche', 4500]]],
    ['Café tonic', 'espresso doble, tónica y naranja', 5000],
    ['Affogato', 'de pistacho o de chocolate, con dos bochas', 6000],
    ['Jugos', 'naranja, pomelo, o limón con menta y jengibre', 4500] ] },
  { id: 'comer', nombre: 'Para comer', nota: 'Si no comés gluten, preguntá qué hay hoy.', items: [
    ['Medialuna', 'dulce o salada', 1100],
    ['Tostado de jamón y queso', '', 8500],
    ['Tostado de roquefort', '', 6000],
    ['Chipá', '', 5000],
    ['Minitortas', '', 7000],
    ['Cookies', '', 4500],
    ['Alfajores', '', 4500],
    ['Cuadraditos', '', 4000] ] },
  { id: 'casa', nombre: 'Para casa', items: [
    ['Café por cuarto', 'Honduras, Bolivia o Colombia'],
    ['Cafeteras Bialetti', ''],
    ['Teteras', ''] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8, palabra: 'Mañana', frase: 'La primera taza', ideas: [['Café con leche', 'Café con leche'], ['Medialuna', 'Medialuna'], ['Tostado de jamón y queso', 'Tostado de jamón y queso']] },
  { desde: 13, palabra: 'Siesta', frase: 'Cerrado hasta las 16', ideas: [
    ['Un filtrado, en casa', null],
    ['Agua recién hervida, y esperar', null]
  ] },
  { desde: 16, palabra: 'Ritual', frase: 'Un té, sin apuro', ideas: [['Dulce flor', 'Dulce flor'], ['Minitorta', 'Minitortas'], ['Filtrado', 'Filtrado']] },
  { desde: 18.8, palabra: 'Calma', frase: 'La última hora', ideas: [
    ['Affogato de pistacho', 'Affogato'],
    ['Cookie', 'Cookies'],
    ['Un cuarto para mañana', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. Cuando haya precio del cuarto, se agrega:  precio: 12000 */
window.OPCIONES = [
  { nombre: 'Honduras', titulo: 'Cantarranas, Honduras', arriba: 'Cantarranas, Honduras.', abajo: 'Por cuarto de kilo, para seguir en casa.' },
  { nombre: 'Bolivia', titulo: 'Finca El Porvenir, Bolivia', arriba: 'Finca El Porvenir, Bolivia.', abajo: 'Por cuarto de kilo, para seguir en casa.' },
  { nombre: 'Colombia', titulo: 'Santander, Colombia', arriba: 'Santander, Colombia.', abajo: 'Por cuarto de kilo, para seguir en casa.' }
];
