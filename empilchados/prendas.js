// ============================================================================
//  EMPILCHADOS — acá se cambian las prendas, los precios y los talles.
//  precio: null  ->  la página dice "Precio y talles por WhatsApp".
// ============================================================================
const TEL = '542983655248';                       // WhatsApp que recibe los pedidos
const DESCUENTO = 25;                              // % menos en efectivo o por transferencia
const CUOTAS = 3;                                  // cuotas sin interés

// --- El perchero en 3D. El orden de esta lista es el orden en el que cuelgan. ---
// tex = nombre de los archivos en 3d/ y en img/prendas/ · muestra = colores de la etiqueta
const PERCHERO = [
  { id: 'montealto', nombre: 'Camiseta Monte Alto', grupo: 'remeras', precio: null, talles: [], colores: [{ nombre: 'Crema y azul', tex: 'montealto', muestra: ['#ece6cd', '#17202e'] }], detalle: 'Cuello polo y el 9 en el pecho.' },
  { id: 'lastmarron', nombre: 'Suéter The Last Edition', grupo: 'abrigo', precio: null, talles: [], colores: [{ nombre: 'Marrón', tex: 'lastmarron', muestra: ['#6b5137', '#b99c68'] }, { nombre: 'Negro', tex: 'lastnegro', muestra: ['#2b2b2a', '#6d6d69'] }], detalle: 'Tejido con canaletas, de hombro caído.' },
  { id: 'rompeviento', nombre: 'Rompevientos', grupo: 'abrigo', precio: 71500, talles: ['S', 'M', 'L', 'XL'], colores: [{ nombre: 'Beige y negro', tex: 'rompeviento', muestra: ['#e3dcc4', '#131416'] }], detalle: 'También hay en blanco, negro y beige.' },
  { id: 'ochos', nombre: 'Suéter trenzado', grupo: 'abrigo', precio: null, talles: [], colores: [{ nombre: 'Azul lavado', tex: 'ochos', muestra: ['#6f8a94', '#435a64'] }], detalle: 'Punto grueso con trenzas, lavado.' },
  { id: 'madness', nombre: 'Remera Madness', grupo: 'remeras', precio: null, talles: [], colores: [{ nombre: 'Crema y negro', tex: 'madness', muestra: ['#e9e0cd', '#121214'] }, { nombre: 'Negro y beige', tex: 'madnegro', muestra: ['#1c1d1a', '#a79c78'] }], detalle: 'Recortes en hombros y costados.' },
  { id: 'bermuda', nombre: 'Bermuda mom de jean', grupo: 'pantalones', precio: null, talles: [], colores: [{ nombre: 'Azul gastado', tex: 'bermuda', muestra: ['#5a6e86', '#a9b4b8'] }], detalle: 'Lavada, con el ruedo deshilachado.' },
  { id: 'remolino', nombre: 'Campera deportiva', grupo: 'abrigo', precio: null, talles: [], colores: [{ nombre: 'Negra', tex: 'remolino', muestra: ['#141416', '#e9e7da'] }], detalle: 'Cierre entero y franja en las mangas.' },
  { id: 'portofino', nombre: 'Remera Portofino', grupo: 'remeras', precio: 38500, talles: ['S'], colores: [{ nombre: 'Blanca y bordó', tex: 'portofino', muestra: ['#ecebea', '#4b1c2e'] }], detalle: 'Corte regular, con vivos bordó.' },
  { id: 'cavalery', nombre: 'Remera Cavalery', grupo: 'remeras', precio: null, talles: [], colores: [{ nombre: 'Chocolate', tex: 'cavalery', muestra: ['#4a2e1d', '#d8cdb8'] }], detalle: 'Costuras a la vista en color claro.' },
  { id: 'ambling', nombre: 'Chomba Ambling', grupo: 'remeras', precio: null, talles: [], colores: [{ nombre: 'Negra', tex: 'ambling', muestra: ['#121113', '#ece7d8'] }], detalle: 'Cuello crema y franja en las mangas.' },
  { id: 'poloblanco', nombre: 'Buzo medio cierre', grupo: 'abrigo', precio: null, talles: [], colores: [{ nombre: 'Blanco', tex: 'poloblanco', muestra: ['#eeeeec', '#c9ccd0'] }], detalle: 'Lleva la etiqueta Empilchados.' },
  { id: 'sastrero', nombre: 'Baggy sastrero', grupo: 'pantalones', precio: 65000, talles: ['38', '40', '42', '44', '46', '48'], colores: [{ nombre: 'Negro', tex: 'sastrero', muestra: ['#17181b', '#2c2e33'] }, { nombre: 'Beige', tex: 'sasbeige', muestra: ['#cbbf9f', '#b3a684'] }, { nombre: 'Gris', tex: 'sasgris', muestra: ['#7c7d80', '#5f6063'] }, { nombre: 'Chocolate', tex: 'saschoco', muestra: ['#4d3528', '#38251b'] }], detalle: 'Con spandex y pinzas adelante.' },
];

// --- El resto de la tienda. foto = archivos en img/tienda/ ---
const TIENDA = [
  { id: '482', nombre: 'Remera over estampada', grupo: 'remeras', precio: 42000, talles: ['S', 'L'], foto: ['482-1'] },
  { id: '468', nombre: 'Remera de algodón peinado', grupo: 'remeras', precio: 36000, talles: ['S', 'M', 'L', 'XL', 'XXL'], foto: ['468-1'] },
  { id: '313', nombre: 'Remera Art Studios', grupo: 'remeras', precio: 38500, talles: ['S'], foto: ['313-1'] },
  { id: '484', nombre: 'Jean baggy blanco', grupo: 'pantalones', precio: 75000, talles: ['38', '42', '46'], foto: ['484-1'] },
  { id: '292', nombre: 'Jean mom gris', grupo: 'pantalones', precio: 59900, talles: ['38', '40', '42', '44', '46', '48'], foto: ['292-1'] },
];

// --- Las zapas del carrusel ---
const n = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
// --- Las zapas en 3D (van en la estantería). Las del mismo modelo comparten la horma: 3d/zapa-<horma>.bin; cada una lleva su foto: 3d/<id>.webp y 3d/<id>-g.webp. ---
// v = puntos, t = triángulos, l = triángulos de la versión liviana, min y max = medidas en cm, punta = hacia dónde mira (1 derecha, -1 izquierda). Una zapa sin d3 se muestra sólo con su foto, abajo de la estantería.
const HORMAS = {
  hylane: { v: 9016, t: 10400, l: 3000, min: [-15.015, 0.007, -5.709], max: [14.996, 12.766, 5.697], punta: 1 },
  dunk: { v: 10704, t: 10400, l: 3000, min: [-15.011, -0.004, -5.362], max: [15.015, 13.818, 5.363], punta: 1 },
  samba: { v: 8884, t: 10400, l: 2999, min: [-15.006, 0.006, -5.808], max: [15.006, 11.304, 5.813], punta: 1 },
  puma: { v: 7381, t: 10399, l: 3000, min: [-15.001, -0.008, -5.847], max: [15.005, 13.301, 5.857], punta: 1 },
  fuerza: { v: 9069, t: 10400, l: 2999, min: [-15.01, -0.002, -6.627], max: [15.013, 12.96, 6.634], punta: -1 },
}, horma = (k) => ({ malla: 'zapa-' + k, ...HORMAS[k] });
const ZAPAS = [
  { id: '123', nombre: 'Vans Hylane negra y gris', precio: 116100, talles: n(37, 44), foto: ['123-1'], d3: horma('hylane') },
  { id: '334', nombre: 'Vans Hylane nude', precio: 116100, talles: n(36, 43), foto: ['334-1', '334-2'], d3: horma('hylane') },
  { id: '177', nombre: 'Vans Hylane azul', precio: 116100, talles: n(38, 43), foto: ['177-1'], d3: horma('hylane') },
  { id: '381', nombre: 'Nike SB Panda', precio: 97000, talles: n(36, 43), foto: ['381-1', '381-2'], d3: horma('dunk') },
  { id: '163', nombre: 'Vans Hylane blanca y negra', precio: 116100, talles: n(38, 43), foto: ['163-1'], d3: horma('hylane') },
  { id: '199', nombre: 'Adidas Samba negra', precio: 91000, talles: n(38, 43), foto: ['199-1'], d3: horma('samba') },
  { id: '148', nombre: 'Vans Hylane white', precio: 116100, talles: n(38, 43), foto: ['148-1'], d3: horma('hylane') },
  { id: '192', nombre: 'Vans Hylane total black', precio: 116100, talles: n(37, 43), foto: ['192-1', '192-2'], d3: horma('hylane') },
  { id: '370', nombre: 'Nike SB blanca', precio: 97000, talles: n(36, 43), foto: ['370-1', '370-2'], d3: horma('dunk') },
  { id: '184', nombre: 'Vans Hylane marrón y negra', precio: 116100, talles: n(38, 43), foto: ['184-1'], d3: horma('hylane') },
  { id: '393', nombre: 'Puma 180 total black', precio: 100000, talles: n(36, 43), foto: ['393-1'], d3: horma('puma') },
  { id: '325', nombre: 'Vans Hylane gris', precio: 116100, talles: n(37, 43), foto: ['325-1', '325-2'], d3: horma('hylane') },
  { id: '349', nombre: 'Nike Air Force One', precio: 97000, talles: n(36, 43), foto: ['349-1'], d3: horma('fuerza') },
  { id: '170', nombre: 'Vans Hylane gris y marrón', precio: 116100, talles: n(37, 43), foto: ['170-1'], d3: horma('hylane') },
  { id: '359', nombre: 'Nike SB negra', precio: 97000, talles: n(36, 43), foto: ['359-1'], d3: horma('dunk') },
];

// --- Armá tu look: recortes en img/looks/ · prenda = de qué prenda es (id del perchero, o z y el id de la zapa). Si esa queda sin stock, sale de acá ---
const LOOK = {
  arriba: [
    { tex: 'montealto', nombre: 'Camiseta Monte Alto', prenda: 'montealto' }, { tex: 'lastmarron', nombre: 'Suéter The Last Edition marrón', prenda: 'lastmarron' }, { tex: 'ochos', nombre: 'Suéter trenzado azul', prenda: 'ochos' }, { tex: 'madnegro', nombre: 'Remera Madness negra y beige', prenda: 'madness' }, { tex: 'cavalery', nombre: 'Remera Cavalery chocolate', prenda: 'cavalery' },
    { tex: 'remolino', nombre: 'Campera deportiva negra', prenda: 'remolino' }, { tex: 'poloblanco', nombre: 'Buzo medio cierre blanco', prenda: 'poloblanco' }, { tex: 'stered', nombre: 'Remera St-Ered' }, { tex: 'ambling', nombre: 'Chomba Ambling negra', prenda: 'ambling' }, { tex: 'lastnegro', nombre: 'Suéter The Last Edition negro', prenda: 'lastmarron' },
  ],
  abajo: [{ tex: 'p-azul', nombre: 'Jean baggy azul' }, { tex: 'bermuda', nombre: 'Bermuda mom de jean', prenda: 'bermuda' }, { tex: 'p-gris', nombre: 'Jean gris' }, { tex: 'sastrero', nombre: 'Baggy sastrero negro', prenda: 'sastrero' }, { tex: 'p-claro', nombre: 'Jean gris claro' }],
  zapas: [{ tex: 'z-negra', nombre: 'Vans negras y grises', prenda: 'z123' }, { tex: 'z-crema', nombre: 'Vans crema', prenda: 'z148' }, { tex: 'z-blanca', nombre: 'Vans blancas y grises', prenda: 'z163' }, { tex: 'z-total', nombre: 'Vans total black', prenda: 'z192' }, { tex: 'z-nude', nombre: 'Vans nude', prenda: 'z334' }],
};

// --- Horario (para "Abierto ahora"). 1 = lunes ... 6 = sábado, 0 = domingo ---
const HORARIO = { 1: [['9:00', '12:30'], ['16:30', '20:30']], 2: [['9:00', '12:30'], ['16:30', '20:30']], 3: [['9:00', '12:30'], ['16:30', '20:30']], 4: [['9:00', '12:30'], ['16:30', '20:30']], 5: [['9:00', '12:30'], ['16:30', '20:30']], 6: [['9:00', '12:30'], ['16:30', '20:30']], 0: [] };
