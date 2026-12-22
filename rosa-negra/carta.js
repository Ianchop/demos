/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]      Sin precio:  ['Nombre', 'cómo viene']
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['chico', 3800], ['grande', 5000]]]
   Precios en pesos, sin puntos. Salen de los tres PDF que tienen en Google Drive. No dicen de qué fecha son. */
window.CARTA_FECHA = '22 de diciembre de 2026';
window.CARTA = [
  { id: 'tortas', nombre: 'Tortas', items: [
    ['Matilda', '', 14000],
    ['Red velvet', '', 10500],
    ['Cheesecake de pistacho', '', 17000],
    ['Cheesecake de frutos rojos', '', 16500],
    ['Marquise', '', 14500],
    ['Key lime pie', '', 14000],
    ['Adán', '', 12000],
    ['Carrot cake', '', 10500],
    ['Lemon pie', '', 9900],
    ['Chocotorta', '', 9500],
    ['Chocolate y Oreo', '', 9500],
    ['Crumble de manzana', '', 9500],
    ['Cookies', '', [['red velvet o limón', 6000], ['carrot, chocolate, chips o frutos rojos', 6500], ['pistacho', 6800]]] ] },
  { id: 'cafe', nombre: 'Café', items: [
    ['Café', '', [['chico', 3800], ['mediano', 4000], ['grande', 5000], ['extra grande', 6200]]],
    ['Latte saborizado', '', 7000],
    ['Capuccino italiano', '', 6500],
    ['Irlandés', '', 6800],
    ['Carajillo', '', 6800],
    ['Submarino', '', 5900],
    ['Iced latte', '', [['clásico', 6000], ['saborizado', 7500]]],
    ['Milkshake', '', [['chocolate, vainilla o dulce de leche', 8000], ['Oreo', 8500]]] ] },
  { id: 'te', nombre: 'Té', nota: 'En hebras.', items: [
    ['Earl grey', 'assam, darjeeling, azahar y pétalos de rosa', 3500],
    ['Chai especiado', 'assam, naranja, canela, cardamomo, jengibre, anís, clavo y pimienta', 3500],
    ['Frutos rojos', 'assam, rosa mosqueta, arándanos, hibiscus y frutilla', 3500],
    ['English breakfast', 'assam y ceylon', 3500],
    ['Verde fresco', 'té verde, limón, arándanos, hibiscus y frutilla', 3500] ] },
  { id: 'desayuno', nombre: 'Desayuno', items: [
    ['Café con leche, jugo y dos medialunas', '', [['así', 8800], ['con tostadas', 11800], ['con huevos revueltos', 14800]]],
    ['Para dos', 'dos cafés con leche, dos jugos, una cookie y un tostado', 23500],
    ['Medialuna', 'dulce o salada', 1300],
    ['Tostado Rosa Negra', 'jamón cocido, queso, huevo revuelto y palta', 8500],
    ['Tostado', '', [['de queso', 6000], ['de jamón cocido', 7000], ['de jamón crudo', 9500]]],
    ['Brusquetas', 'en pan de campo', [['de roquefort y cebolla caramelizada', 7500], ['de palta con huevo revuelto', 8000], ['de pera, jamón crudo y miel', 8000], ['de jamón crudo y cherrys', 9500]]],
    ['Huevos revueltos', '', [['solos', 8000], ['con palta', 9000]]],
    ['Pancakes', '', 8000],
    ['Yogur con granola', '', 8000] ] },
  { id: 'almuerzo', nombre: 'Almuerzo', items: [
    ['Sándwiches con papas', '', [['veggie', 14000], ['de pollo grillado', 15500], ['de atún o de jamón crudo', 16500]]],
    ['Ensaladas', '', [['clásica', 13000], ['Caesar o tibia', 14000], ['de pera', 15000], ['de atún', 16000]]],
    ['Pechuga', '', 16000],
    ['Pollo al verdeo', '', 18500],
    ['Sorrentinos', 'de jamón y queso, o de calabaza', 16000],
    ['Raviolones', '', 18000],
    ['Pizzas', '', [['especial', 17000], ['napolitana', 18500], ['veggie', 19000], ['cuatro quesos', 20000], ['crudo y rúcula', 20500]]] ] },
  { id: 'frio', nombre: 'Jugos', items: [
    ['Exprimido', '', 7000],
    ['Naranja, durazno y banana', '', 7000],
    ['Naranja y pomelo', '', 7000],
    ['Pomelo y frutos rojos', '', 8500],
    ['Limonada', '', [['clásica', 7000], ['de frutos rojos', 8500]]],
    ['Licuado', 'de frutilla o de banana', 8500] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA. Desde qué hora vale cada palabra, y las ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta']      Sin precio:  ['Texto', null] */
window.MOMENTOS = [
  { desde: 8, palabra: 'Contá', frase: 'Desayuno con novedades', ideas: [['Café, jugo y dos medialunas', 'Café con leche, jugo y dos medialunas'], ['Tostado Rosa Negra', 'Tostado Rosa Negra'], ['Pancakes', 'Pancakes']] },
  { desde: 12.5, palabra: 'Pará', frase: 'Primero comé', ideas: [['Sándwich con papas', 'Sándwiches con papas'], ['Sorrentinos', 'Sorrentinos'], ['Limonada', 'Limonada']] },
  { desde: 16, palabra: 'Seguí', frase: 'La parte jugosa', ideas: [['Matilda', 'Matilda'], ['Lemon pie', 'Lemon pie'], ['Latte saborizado', 'Latte saborizado']] },
  { desde: 19.4, palabra: '¿Y?', frase: 'Dale, contá el final', ideas: [['Chocotorta', 'Chocotorta'], ['Irlandés', 'Irlandés'], ['Té Earl grey', 'Earl grey']] }
];

/* LO QUE SE ELIGE AL FINAL DEL RECORRIDO.  */
window.OPCIONES = [
  { nombre: 'Matilda', titulo: 'Matilda', arriba: 'Chocolate con más chocolate.', abajo: 'La porción. Dicen que son grandes.', precio: 14000 },
  { nombre: 'Red velvet', titulo: 'Red velvet', arriba: 'Colorada, con crema blanca.', abajo: 'La porción. Dicen que son grandes.', precio: 10500 },
  { nombre: 'Pistacho', titulo: 'Cheesecake de pistacho', arriba: 'El cheesecake de pistacho.', abajo: 'La porción. Dicen que son grandes.', precio: 17000 }
];
