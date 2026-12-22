/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Oveja Negra no tiene la carta publicada: esto sale de su Instagram y de Google. Faltan todos los precios. */
window.CARTA_FECHA = '';
window.CARTA = [
  { id: 'cafe', nombre: 'Café', items: [
    ['Espresso', ''],
    ['Latte', ''],
    ['Mokaccino', 'con chocolate, doble shot y leche texturizada'],
    ['Espresso tonic', ''],
    ['Iced latte', ''],
    ['Frappuccino de Nutella', ''] ] },
  { id: 'dulce', nombre: 'Dulce', items: [
    ['Waffles', 'lo más nombrado de la casa'],
    ['Roll de canela', ''],
    ['Budín con chips', ''],
    ['Cookies', ''],
    ['Cheesecake', ''],
    ['Chocotorta con cerezas', ''],
    ['Alfajorcitos de maicena', ''] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Limonada', ''],
    ['Exprimido', ''],
    ['Licuado', ''] ] },
  { id: 'grano', nombre: 'En grano', nota: 'Tostado en la ciudad por Cocambó.', items: [
    ['Blend house', ''],
    ['México', ''],
    ['Colombia', ''],
    ['Brasil', ''] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 7.25, palabra: 'Arriba', frase: 'La oveja ya se despertó', ideas: [
    ['Espresso', null],
    ['Roll de canela', null],
    ['Exprimido', null]
  ] },
  { desde: 10.5, palabra: 'Waffles', frase: 'Media mañana', ideas: [
    ['Waffle', null],
    ['Mokaccino', null],
    ['Budín con chips', null]
  ] },
  { desde: 13.5, palabra: 'Sin siesta', frase: 'Nada de contar ovejas', ideas: [
    ['Espresso tonic', null],
    ['Iced latte', null],
    ['Limonada', null]
  ] },
  { desde: 16.4, palabra: 'Al corral', frase: 'Antes de cerrar', ideas: [
    ['Chocotorta con cerezas', null],
    ['Cookies', null],
    ['Café en grano para casa', null]
  ] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. Cuando haya precio, se agrega:  precio: 12000 */
window.OPCIONES = [
  { nombre: 'Blend', titulo: 'Blend house', arriba: 'El de la casa, mezcla propia.', abajo: 'Lo tuesta Cocambó, acá en la ciudad.' },
  { nombre: 'México', titulo: 'México', arriba: 'Un solo origen, México.', abajo: 'Preguntá si hay esta semana.' },
  { nombre: 'Colombia', titulo: 'Colombia', arriba: 'Un solo origen, Colombia.', abajo: 'Preguntá si hay esta semana.' },
  { nombre: 'Brasil', titulo: 'Brasil', arriba: 'Un solo origen, Brasil.', abajo: 'Preguntá si hay esta semana.' }
];
