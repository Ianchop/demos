/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Salen de su carta en Bistrosoft, ordenada y corregida. */
window.CARTA_FECHA = '22 de diciembre de 2026';
window.CARTA = [
  { id: 'combos', nombre: 'Combos', items: [
    ['Pocillo y medialuna', '', 5000],
    ['Jarrito, medialuna y medio exprimido', '', 7500],
    ['Café con leche y dos medialunas', '', 9500],
    ['Submarino con churro', '', 10500],
    ['Tazón y budín', '', 11500],
    ['Tazón con tostadas', 'mermelada y queso crema', 13800],
    ['Tazón y tostado de jamón y queso', '', 15500],
    ['Brunch', 'los sábados, de 8 a 16', 42000] ] },
  { id: 'cafe', nombre: 'Café', items: [
    ['Pocillo', '', [['filtrado', 2500], ['Nespresso', 3800]]],
    ['Jarrito', '', [['filtrado', 3000], ['Nespresso', 4300]]],
    ['Doble', '', [['filtrado', 4000], ['Nespresso', 5500]]],
    ['Café con leche', '', [['filtrado', 5000], ['Nespresso', 6900]]],
    ['Bombón, moka o vienés', '', [['jarrito', 5000], ['doble', 5500]]],
    ['Lattes', 'pistacho, Ferrero, Kinder, Marroc, dulce de leche, coco y más', 12000],
    ['Submarino', '', 8500],
    ['Té en hebras', '', 5000] ] },
  { id: 'dulce', nombre: 'Dulce', items: [
    ['Medialuna', '', 2600],
    ['Churro con dulce de leche', '', 3500],
    ['Pastelito de membrillo', '', 4000],
    ['Alfajor de maicena', '', 4200],
    ['Macarons', '', 5500],
    ['Budín', '', 7200],
    ['Brownie', '', 8500],
    ['Cookie', '', 9000],
    ['Roll de canela', '', 9000],
    ['Sfogliatella', '', 9500],
    ['Tortas', 'rogel, lemon pie, chocotorta, tiramisú, selva negra, balcarce o matilda', 14000],
    ['Rogel de pistacho', '', 16000],
    ['Cheesecake o pavlova', '', 12500] ] },
  { id: 'salado', nombre: 'Salado', items: [
    ['Medialuna con jamón y queso', '', 5500],
    ['Scon de queso', '', 5500],
    ['Huevos revueltos', '', 11000],
    ['Tostón de palta', '', 11500],
    ['Tostado de jamón y queso', '', 12800],
    ['Sándwiches', '', [['de jamón y queso', 19000], ['de pollo, de ternera o de cerdo desmechado', 22000], ['de roquefort, peras asadas y nueces', 22000], ['de crudo, rúcula y bocconcino', 23000], ['de salmón', 28000]]] ] },
  { id: 'cocina', nombre: 'Cocina', items: [
    ['Menú Arias', '', 15000],
    ['Tortilla de papas', '', 18000],
    ['Tartas', '', 18000],
    ['Lentejas', '', 18000],
    ['Pastel de papas', '', 20000],
    ['Ensaladas', '', [['desde', 16000]]],
    ['Milanesas', '', [['desde', 27000]]],
    ['Ojo de bife', '', 38000],
    ['Panqueques con dulce de leche', '', 9000],
    ['Affogato', '', 10000],
    ['Brownie con helado', '', 13500] ] },
  { id: 'frio', nombre: 'Frío', items: [
    ['Exprimido', '', 6200],
    ['Limonada', '', [['clásica', 8500], ['de jengibre o de frutos rojos', 11500]]],
    ['Licuados', '', 9800],
    ['Smoothies', '', 11200],
    ['Milkshake', '', 11500] ] },
  { id: 'club', nombre: 'Club y regalos', items: [
    ['Club El Nieto', 'un café por día y 10 % en el menú', 50000],
    ['Jarro enlozado', '', 25000],
    ['Vaso de aluminio', '', 42000],
    ['Vaso de viaje', '', 15000] ] },
  { id: 'sintacc', nombre: 'Sin TACC', nota: 'Si sos celíaco, contales al pedir y preguntá cómo lo preparan.', items: [
    ['Medialuna sin TACC', '', 4500],
    ['Chocotorta sin TACC', '', 12500],
    ['Tostado sin TACC', '', 16500],
    ['Brunch sin TACC', '', 28000] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 7, palabra: 'Arranque', frase: 'Motor frío', ideas: [['Café con leche y dos medialunas', 'Café con leche y dos medialunas'], ['Pocillo y medialuna', 'Pocillo y medialuna'], ['Exprimido', 'Exprimido']] },
  { desde: 12, palabra: 'Boxes', frase: 'Parada técnica', ideas: [['Menú Arias', 'Menú Arias'], ['Tortilla de papas', 'Tortilla de papas'], ['Limonada', 'Limonada']] },
  { desde: 16, palabra: 'Paseo', frase: 'La vuelta larga', ideas: [['Rogel', 'Tortas'], ['Latte de pistacho', 'Lattes'], ['Churro con dulce de leche', 'Churro con dulce de leche']] },
  { desde: 19.4, palabra: 'Garage', frase: 'La última y guardamos', ideas: [['Tostado de jamón y queso', 'Tostado de jamón y queso'], ['Affogato', 'Affogato'], ['Té en hebras', 'Té en hebras']] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO. Son los precios de su carta. El dibujo de los jarros es ilustrativo. */
window.OPCIONES = [
  { nombre: 'Jarro', titulo: 'Jarro enlozado', arriba: 'Enlozado, como los del abuelo.', abajo: 'Para regalar, o para vos.', precio: 25000, mensaje: 'Hola, El Nieto. Quería un jarro enlozado.' },
  { nombre: 'Aluminio', titulo: 'Vaso de aluminio', arriba: 'De aluminio. Aguanta taller y oficina.', abajo: 'Para regalar, o para vos.', precio: 42000, mensaje: 'Hola, El Nieto. Quería un vaso de aluminio.' },
  { nombre: 'Viaje', titulo: 'Vaso de viaje', arriba: 'Con tapa, para el camino.', abajo: 'Para regalar, o para vos.', precio: 15000, mensaje: 'Hola, El Nieto. Quería un vaso de viaje.' }
];
