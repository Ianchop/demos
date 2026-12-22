/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Salen de su carta en Club Reservas. Son 234 productos: acá está lo principal, ordenado y corregido. */
window.CARTA_FECHA = '22 de diciembre de 2026';
window.CARTA = [
  { id: 'cafe', nombre: 'Café', items: [
    ['Cortado', '', 4000],
    ['Café con leche', '', 5300],
    ['Latte', '', 5200],
    ['Latte saborizado', 'vainilla, caramelo o avellanas', 5900],
    ['Capuccino', '', 6600],
    ['Capuccino de pistacho', '', 8500],
    ['Mocca', '', 6500],
    ['Café Las Flores', 'doble shot, leche condensada, pasta de avellanas, crema y chocolate rallado', 8300],
    ['Affogato', '', 7200],
    ['Submarino', '', 6700],
    ['Té', 'Pampa Chai o Pacha', 4500] ] },
  { id: 'dulce', nombre: 'Dulce', items: [
    ['Medialuna', '', 2300],
    ['Croissant', '', 5000],
    ['Torta con café', 'Balcarce, Matilda, carrot cake, chocotorta, lemon pie, red velvet y más', 15000],
    ['Cookies', 'tiramisú, chocotorta, limón, pistacho, red velvet y más', 8300],
    ['Alfajores', '', [['de pistacho o de coco', 6000], ['de avena o de chocolate', 6500], ['de maicena', 7500]]],
    ['Budines', 'banana, pistacho, frutos rojos, o limón y amapola', 6500],
    ['Roll de canela', '', 7500],
    ['Rolls de Nueva York', 'chocolate, frutos rojos o limón', 7000],
    ['Brownie', '', 8600] ] },
  { id: 'waffles', nombre: 'Waffles', items: [
    ['Frutos rojos', '', 9000],
    ['Frutillas con crema', '', 9000],
    ['Oreo', '', 9000],
    ['Dubai', '', 14000],
    ['Caprese', '', 11500],
    ['Jamón y queso', '', 11500],
    ['Quesos y pesto', '', 11000],
    ['Pollo', '', 11900] ] },
  { id: 'salado', nombre: 'Salado', items: [
    ['Tostón de palta', '', 14500],
    ['Tostón Las Flores', 'guacamole, jamón crudo crocante, tomates secos y semillas', 15000],
    ['Tostón de panceta y huevo', '', 15000],
    ['Tostón mediterráneo', '', 13000],
    ['Tostado de jamón y queso', '', 13000],
    ['Croissant Las Flores', 'jamón crudo, pategrás, rúcula y pesto', 15000],
    ['Chipá', '', 3700],
    ['Brunch Las Flores', 'panes, croissants, jamones, quesos, huevo revuelto, frutas y dos bebidas', 50000],
    ['Brunch para cuatro', '', 75000] ] },
  { id: 'almuerzo', nombre: 'Almuerzo', items: [
    ['Ensalada Las Flores', '', 13900],
    ['Ensalada Caesar', '', 13500],
    ['Ensalada de peras', '', 16600],
    ['Tartas', 'según el gusto, hasta $9.700', 9000],
    ['Bifecitos de lomo', '', 21000],
    ['Pechuga al verdeo', '', 19500],
    ['Pasta rellena', '', 16000],
    ['Fetuccinis', '', 13000],
    ['Omelette de champiñones', '', 12900],
    ['Wraps', '', 14000] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Limonada', 'clásica', 5200],
    ['Limonada de frutos rojos', '', 6500],
    ['Pomelada', '', 5800],
    ['Exprimido', '', 6400],
    ['Licuado Las Flores', 'frutilla, durazno, naranja, menta y jengibre', 8200],
    ['Frappé', '', 7400],
    ['Cold brew', '', 5000],
    ['Ice latte', '', 7000] ] },
  { id: 'sintacc', nombre: 'Sin TACC', nota: 'Si sos celíaco, contales al pedir y preguntá cómo lo preparan.', items: [
    ['Medialunas', '', 3200],
    ['Tortas', 'Balcarce, cheesecake, chocotorta o lemon pie', 19500],
    ['Brownie sin TACC', '', 8550],
    ['Alfajor de maicena', '', 7500],
    ['Tostón de palta sin TACC', '', 17100],
    ['Chipá relleno', '', 8000],
    ['Tostadas', '', 10000],
    ['Pasta', '', 22000] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8, palabra: 'Primero', frase: 'El desayuno', ideas: [['Café con leche', 'Café con leche'], ['Medialuna', 'Medialuna'], ['Tostón mediterráneo', 'Tostón mediterráneo']] },
  { desde: 12, palabra: 'Después', frase: 'El almuerzo en el patio', ideas: [['Ensalada Las Flores', 'Ensalada Las Flores'], ['Bifecitos de lomo', 'Bifecitos de lomo'], ['Pomelada', 'Pomelada']] },
  { desde: 16, palabra: 'De pronto', frase: 'Un waffle', ideas: [['Waffle de frutos rojos', 'Frutos rojos'], ['Torta con café', 'Torta con café'], ['Café Las Flores', 'Café Las Flores']] },
  { desde: 19.4, palabra: 'Y fin', frase: 'Colorín, colorado', ideas: [['Croissant Las Flores', 'Croissant Las Flores'], ['Affogato', 'Affogato'], ['Limonada de frutos rojos', 'Limonada de frutos rojos']] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO.  */
window.OPCIONES = [
  { nombre: 'Belgrano', titulo: 'La casa de Belgrano 136', arriba: 'Belgrano 136, en el centro.', abajo: 'Lunes a sábado, desde las 8.', mensaje: 'Hola, Casa de las Flores. Quería reservar en Belgrano.' },
  { nombre: 'Alem', titulo: 'La casa de Av. Alem 554', arriba: 'Av. Alem 554.', abajo: 'Todos los días. Domingo y lunes, desde las 15.', whatsapp: '5492915085927', mensaje: 'Hola, Casa de las Flores. Quería reservar en Alem.' }
];
