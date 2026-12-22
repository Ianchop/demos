/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Son los de Rappi, con envío. Cambialos por los del mostrador. */
window.CARTA_FECHA = '22 de diciembre de 2026';
window.CARTA = [
  { id: 'cookies', nombre: 'Cookies', items: [
    ['Ferrero', '', 8620],
    ['Red velvet', '', 8620],
    ['Frambuesa y pistacho', '', 8620],
    ['Nutella', '', 8620],
    ['Naranja y chocolate', '', 8620] ] },
  { id: 'vitrina', nombre: 'Vitrina', items: [
    ['Lingote de pistacho y chocolate', '', 17830],
    ['Semiesfera de pistacho', '', 17830],
    ['Selva Negra', '', 17830],
    ['Mousse de chocolate blanco y frambuesas', '', 17830],
    ['Key lime pie', '', 17000],
    ['Cheesecake de frutos rojos', '', 17000],
    ['Crumble de manzana', '', 17000],
    ['Blondie', '', 9080],
    ['Lemonie con frambuesas', '', 9080],
    ['Macarons', '', [['dos', 10600], ['caja de seis', 25500]]],
    ['Alfajorcitos', '', [['dos', 10100], ['caja de seis', 24700]]] ] },
  { id: 'desayuno', nombre: 'Desayuno', items: [
    ['Tostadas con queso y dulce', '', 9400],
    ['Yogur con frutas y granola', '', 11730],
    ['Scons con queso crema y dulce', '', 11270],
    ['French toast', '', 16790],
    ['Tostada con Nutella', '', 16790],
    ['Ensalada de frutas', '', 11500] ] },
  { id: 'salado', nombre: 'Salado', items: [
    ['Croque Madame', '', 23300],
    ['Clásico de jamón y queso', '', 18500],
    ['Grillado de quesos', '', 20800],
    ['Tostada con palta', '', 17950],
    ['Tostada con salmón', '', 18860],
    ['Quiche', 'Lorraine o de espinaca', 25300],
    ['Omelette', 'de quesos, de hongos y queso, o de jamón y queso', 20500],
    ['Baguette Caesar', '', 20800],
    ['Bowl proteico', '', 20100],
    ['Ensaladas', 'Roquette, Caesar o Liana', 24100] ] },
  { id: 'cafe', nombre: 'Café', items: [
    ['Americano', '', 5600],
    ['Espresso doble', '', 7250],
    ['Cortado doble', '', 7250],
    ['Flat white', '', 8400],
    ['Capuccino', '', 8400],
    ['Lágrima', '', 8400],
    ['Latte saborizado', 'caramelo, chocolate blanco, pistacho o avellanas', 9550],
    ['Café bombón', '', 9550],
    ['Espresso tonic', '', 9550],
    ['Submarino', '', 7250],
    ['Té en hebras', 'de Silvana Compagnucci', 7400],
    ['Limonada', '', 7100],
    ['Exprimido', '', 7100] ] },
  { id: 'sintacc', nombre: 'Sin TACC y keto', nota: 'Si sos celíaco, contales al pedir y preguntá cómo lo preparan.', items: [
    ['Cheesecake sin TACC', '', 22500],
    ['Cookies veganas sin TACC', 'pistacho, chocolate o maní', 8620],
    ['Cookies keto', '', 11000],
    ['Muffin keto de chocolate', '', 11000],
    ['Pancakes keto', '', 12800],
    ['Tostada keto con salmón', '', 24400] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8.5, palabra: 'Desayuno', frase: 'La vitrina, recién armada', ideas: [['Tostadas con queso y dulce', 'Tostadas con queso y dulce'], ['Yogur con frutas', 'Yogur con frutas y granola'], ['Flat white', 'Flat white']] },
  { desde: 12, palabra: 'Croque', frase: 'Y su señora, con huevo', ideas: [['Croque Madame', 'Croque Madame'], ['Quiche', 'Quiche'], ['Limonada', 'Limonada']] },
  { desde: 15.5, palabra: 'Merienda', frase: 'La hora de la vitrina', ideas: [['Key lime pie', 'Key lime pie'], ['Dos macarons', 'Macarons'], ['Té en hebras', 'Té en hebras']] },
  { desde: 19, palabra: 'Antojo', frase: 'Algo para llevar', ideas: [['Cookie Ferrero', 'Ferrero'], ['Blondie', 'Blondie'], ['Selva Negra', 'Selva Negra']] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. El precio es el de Rappi del 22/12/2026, con envío. Cambialo por el del local. */
window.OPCIONES = [
  { nombre: 'Ferrero', titulo: 'Cookie Ferrero', arriba: 'La cookie de Nueva York, versión Ferrero.', abajo: 'Es el precio con envío.', precio: 8620, mensaje: 'Hola, Nunnie. Quería encargar cookies: Ferrero.' },
  { nombre: 'Red velvet', titulo: 'Cookie Red velvet', arriba: 'Colorada, con trozos blancos.', abajo: 'Es el precio con envío.', precio: 8620, mensaje: 'Hola, Nunnie. Quería encargar cookies: Red velvet.' },
  { nombre: 'Frambuesa', titulo: 'Cookie de frambuesa y pistacho', arriba: 'De frambuesa y pistacho.', abajo: 'Es el precio con envío.', precio: 8620, mensaje: 'Hola, Nunnie. Quería encargar cookies: frambuesa y pistacho.' },
  { nombre: 'Nutella', titulo: 'Cookie Nutella', arriba: 'La de Nutella. No hace falta explicar.', abajo: 'Es el precio con envío.', precio: 8620, mensaje: 'Hola, Nunnie. Quería encargar cookies: Nutella.' }
];
