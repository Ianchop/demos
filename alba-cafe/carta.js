/* LA CARTA. Se edita acá y la página se arma sola.
   Cada cosa va así:  ['Nombre', 'cómo viene', precio]
   Si tiene tamaños:  ['Nombre', 'cómo viene', [['small', 5100], ['large', 5700]]]
   Precios en pesos, sin puntos. Tomados de su carta en Fudo el 22 de diciembre de 2026. */
window.CARTA_FECHA = 'diciembre de 2026';
window.CARTA = [
  { id: 'cafe', nombre: 'Café', items: [
    ['Espresso', '', 3500], ['Doppio', '', 3900], ['Cortado', '', 3900], ['Macchiato', '', 4800],
    ['Americano', 'espresso más agua', 3500], ['Americano doble', '', 4800],
    ['Flat white', '', [['small', 5100], ['large', 5700]]], ['Latte', '', [['small', 4900], ['large', 5300]]],
    ['Latte saborizado', 'avellana, caramelo o vainilla', [['small', 5100], ['large', 5700]]],
    ['Cappuccino', 'con canela o cacao', 5600], ['Filtrado', 'las variedades están en el mostrador', [['una taza', 6000], ['dos tazas', 12000]]] ] },
  { id: 'frios', nombre: 'Fríos', items: [
    ['Iced latte', '', 5500], ['Iced matcha latte', '', 5500], ['Espresso spritz', 'dos shots, tónica, hielo y pomelo o naranja', 6700],
    ['Aurora con naranja', 'té negro con hibiscus, canela y frutas, más jugo exprimido', 4200], ['English breakfast con hibiscus', '', 4200], ['Hibiscus soda', '', 4200] ] },
  { id: 'infusiones', nombre: 'Infusiones', items: [
    ['Matcha latte', '', 4900], ['Chai latte', '', 4900], ['Chai', '', 4200], ['Earl grey', '', 4200], ['English breakfast', '', 4200],
    ['Sofía', 'té verde, lavanda, tilo, melisa, naranja y vainilla', 4200] ] },
  { id: 'dulce', nombre: 'Dulce', items: [
    ['Medialuna dulce', 'también sin TACC', 2300], ['Croissant', '', 5800], ['Cheesecake con frutos rojos', '', 9800], ['Key lime pie', '', 9800], ['Rogel', '', 9800], ['Carrot cake', '', 7000],
    ['Budín de limón con amapola', '', 7000], ['Budín de chocolate y nuez', '', 7000], ['Brownie de choco y nuez', '', 8500], ['Muffin de banana y nuez', '', 6800],
    ['Cookies', 'full choco, salted caramel, o pistacho y choco blanco', 6600], ['Alfajor de almendras', '', 6800], ['Alfajor de choco con frutos rojos', '', 6800],
    ['Cuadrado de coco y dulce de leche', '', 6900], ['Cuadrado de frola', '', 6900], ['Yogurt con frutas y granola', '', 10300], ['Bowl de frutas de estación', '', 9100], ['Fruta', '', 950] ] },
  { id: 'salado', nombre: 'Salado', items: [
    ['Chipá gruyere', '', 3800], ['Sanguchito de chipá', 'jamón y queso, o capresse', 8800], ['Scon de queso', 'dos, con queso blanco y ciboulette', 8400],
    ['Avocado toast', 'pan de campo, queso blanco, palta, cherry confitado y huevo soft', 9500], ['Bruschetta de trucha', 'queso Finlandia, trucha ahumada, alcaparras, verdes y limón', 11800], ['Bruschetta de crudo', 'brie o bocconcino, cherries, rúcula y aceto', 10400],
    ['Desayuno saludable', 'pan integral, queso crema, huevo revuelto y palta', 9600], ['Tostadas', 'dos, con mermelada, queso crema, dulce de leche o manteca', 7900], ['Tostado de campo', '', 8500], ['Tostado de miga', '', 8500],
    ['Medialuna con jamón y queso', '', 3800], ['Croissant con jamón y queso', '', 8700] ] },
  { id: 'almuerzo', nombre: 'Almuerzo', nota: 'De 12 a 15.', items: [
    ['Trucha bowl', 'trucha ahumada, alcaparras, cherries, palta, cebolla morada, portobellos con soja y huevo soft', 15500],
    ['Veggie bowl', 'boniato asado, quinoa, huevo soft, garbanzos, palta, semillas y honey mustard', 11200],
    ['Vegan bowl', 'hojas verdes, tofu o queso azul, peras, cherries, almendras, oliva y limón', 11200],
    ['Tarta', 'capresse, jamón y queso, o de hongos', 15500] ] },
  { id: 'singluten', nombre: 'Sin gluten', nota: 'Así figuran en la carta de Alba. Si sos celíaco, avisá al pedir.', items: [
    ['Avocado toast', '', 9500], ['Bruschetta de crudo', '', 10400], ['Bruschetta de trucha', '', 11800], ['Veggie bowl', '', 11200], ['Vegan bowl', '', 11200], ['Trucha bowl', '', 15500] ] },
  { id: 'sintacc', nombre: 'Sin TACC', nota: 'Así figuran en la carta de Alba. Si sos celíaco, avisá al pedir.', items: [
    ['Medialuna dulce', '', 2300], ['Medialuna con jamón y queso', '', 3800], ['Alfajor', 'de almendras, choco o maicena', 6800], ['Brownie de choco y nuez', '', 8500], ['Tostadas', '', 7900], ['Tostado de jamón y queso', '', 8500],
    ['Yogurt con frutas y granola', '', 10300], ['Tarta de jamón y queso', '', 15500], ['Tarta de verduras', '', 15500] ] },
  { id: 'bebidas', nombre: 'Bebidas', items: [
    ['Exprimido', '', 4800], ['Licuado', 'banana y leche, frutilla y leche, o frutilla y naranja', 6900], ['Limonada', 'menta y jengibre, o frutos rojos', [['vaso', 3300], ['jarra', 7200]]], ['Limonada matcha', '', [['vaso', 3300], ['jarra', 7200]]],
    ['Submarino', '', 6300], ['Chocolatada Cindor', '', 4600], ['Agua con o sin gas', '', 3800], ['Gaseosa en lata', 'Coca, Fanta, Sprite, pomelo zero o tónica', 3800], ['Jugo Cepita 125 ml', '', 2900] ] },
  { id: 'alcohol', nombre: 'Con alcohol', items: [
    ['Aperol spritz', '', 9800], ['Tinti', 'tinto de verano en lata', 5900], ['Corona 330', '', 7100], ['Corona sin alcohol 330', '', 7100],
    ['Chardonnay Salentein Numina', '', [['copa', 5900], ['botella', 17800]]], ['Pinot noir Salentein Numina', '', [['copa', 5900], ['botella', 19500]]],
    ['Pinot rosé Cuchillo de Palo', '', [['copa', 7900], ['botella', 30600]]], ['Torrontés dulce natural Crios, Susana Balbo', '', [['copa', 5100], ['botella', 14900]]],
    ['Espumante sin alcohol Domaine Edem Brunette', 'Catena Zapata', 19500] ] },
  { id: 'promos', nombre: 'Promos', nota: 'De lunes a jueves.', dias: [1, 2, 3, 4], items: [
    ['Cortado y una medialuna', '', 5500], ['Flat white o latte con dos medialunas', '', 8900], ['Flat white o latte con tostadas', '', 11600], ['Dos flat white o lattes con un tostado', '', 16400] ] },
  { id: 'brunch', nombre: 'Brunch', nota: 'Viernes, sábados y feriados, hasta las 15:30. Para dos: vienen dos lattes o flat white y dos exprimidos.', dias: [5, 6], items: [
    ['Brunch 1', 'yogurt con frutas y granola, avocado toast, chipá gruyere y un budín a elección', 45700],
    ['Brunch 2', 'bowl de frutas, chipá gruyere, tostadas y muffin', 41700],
    ['Brunch 3', 'tostado de jamón y queso, bowl de frutas, chipá gruyere y croissant de almendras', 44200] ] },
];

/* QUÉ PEDIR SEGÚN LA HORA (la parte del sol). Desde qué hora vale cada palabra, y tres ideas.
   Las ideas van con el nombre tal cual está en la carta, y el precio sale solo de ahí.
   Para mostrarla con otro nombre:  ['Como se muestra', 'Nombre en la carta'] */
window.MOMENTOS = [
  { desde: 8, palabra: 'Desayuná', ideas: ['Desayuno saludable', 'Tostadas', 'Flat white'] },
  { desde: 12, palabra: 'Almorzá', ideas: ['Trucha bowl', 'Veggie bowl', ['Tarta de hongos', 'Tarta']] },
  { desde: 15, palabra: 'Merendá', ideas: ['Cheesecake con frutos rojos', 'Carrot cake', ['Latte de avellana', 'Latte saborizado']] },
  { desde: 19, palabra: 'Tardecita', ideas: ['Aperol spritz', 'Espresso spritz', 'Bruschetta de trucha'] },
];

/* LOS CUARTOS DE CAFÉ. `fondo` y `tinta` son los colores del paquete dibujado. */
window.CUARTOS = [
  { nombre: 'Brasil', titulo: 'Brasil natural caramel', precio: 23200, detalle: ['natural caramel', '250 g'], fondo: '#a04a2f', tinta: '#fff3d2',
    origen: 'Cerrado Mineiro, a 1.050 metros. Catuai amarillo, natural.', gusto: 'Chocolate, caramelo y azúcar moreno.' },
  { nombre: 'Colombia', titulo: 'Colombia Playa Rica', precio: 28200, detalle: ['doble fermentación', '250 g'], fondo: '#c9a75e', tinta: '#43190f',
    origen: 'Anserma, Caldas, a 1.450 metros. De Daniel Gamboa, honey de doble fermentación.', gusto: 'Caramelo, avellana, panela y frutos amarillos.' },
  { nombre: 'Perú', titulo: 'Perú Don Luis', precio: 24500, detalle: ['Typica natural', '250 g'], fondo: '#f4e3bd', tinta: '#a04a2f',
    origen: 'San Ignacio, Cajamarca, a 1.900 metros. De Luis Castillo, natural con 90 horas de fermentación.', gusto: 'Fruta madura, pasas y moras.' },
];
