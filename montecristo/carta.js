// ===== LA CARTA DE MONTECRISTO =====
// La usan las dos páginas: la principal (index.html) y la carta para la mesa (carta.html).
// Cada plato: sec = sección, n = nombre, d = cómo viene, foto = archivo en fotos/ (o ''),
// precio = número en pesos (o '' si todavía no está), top = true si va en "Los más pedidos".
// Menú del día: si se carga el texto (y el precio), aparece en la portada. Vacío = "Preguntá qué hay hoy".
window.MENU_DIA = { texto:'', precio:'' };
window.SECCIONES = ['Parrilla','Milanesas','Pastas','Del mar','De la casa','Guarniciones','Postres','Bebidas'];
window.CARTA = [
  { sec:'Parrilla', n:'Asado de tira', d:'A la parrilla, para compartir', foto:'parrilla', precio:'' },
  { sec:'Parrilla', n:'Costillar de cerdo', d:'Dorado a las brasas', foto:'parrilla', precio:'' },
  { sec:'Parrilla', n:'Bife de chorizo a caballo', d:'Con huevo frito y papas fritas', foto:'bife-huevo', precio:'', top:true },
  { sec:'Parrilla', n:'Bife con papas españolas', d:'Con ensalada y salsa criolla', foto:'bife-espanolas', precio:'' },
  { sec:'Parrilla', n:'Mollejas', d:'Crocantes, con limón', foto:'', precio:'' },
  { sec:'Parrilla', n:'Costillitas a la riojana', d:'Con morrones y huevo', foto:'', precio:'' },
  { sec:'Milanesas', n:'Milanesa napolitana', d:'De ternera, con papas fritas', foto:'napolitana', precio:'', top:true },
  { sec:'Milanesas', n:'Milanesa con jamón y queso', d:'Gratinada al horno', foto:'milanesas', precio:'' },
  { sec:'Milanesas', n:'Milanesa catalana', d:'La de la casa', foto:'', precio:'' },
  { sec:'Pastas', n:'Pastas caseras con estofado', d:'Salsa de tomate y carne', foto:'sorrentinos', precio:'' },
  { sec:'Del mar', n:'Cazuela de mariscos', d:'Langostinos, calamar y fideos', foto:'cazuela', precio:'', top:true },
  { sec:'Del mar', n:'Rabas', d:'Fritas en el momento', foto:'rabas', precio:'', top:true },
  { sec:'Del mar', n:'Langostinos', d:'Preguntá cómo vienen hoy', foto:'', precio:'' },
  { sec:'De la casa', n:'Revuelto Gramajo', d:'Papas, huevo, jamón y arvejas', foto:'gramajo', precio:'' },
  { sec:'De la casa', n:'Lomo a la crema', d:'Con jamón, verdeo y papas fritas', foto:'lomo-salsa', precio:'' },
  { sec:'De la casa', n:'Bife a la pimienta', d:'Con papas pay', foto:'bife-pimienta', precio:'' },
  { sec:'De la casa', n:'Suprema a la crema', d:'Salsa blanca con espinaca', foto:'suprema-salsa', precio:'' },
  { sec:'De la casa', n:'Carne rellena al horno', d:'Con verduras asadas', foto:'pollo-relleno', precio:'' },
  { sec:'Guarniciones', n:'Papas fritas', d:'Cortadas en casa', foto:'', precio:'' },
  { sec:'Guarniciones', n:'Papas españolas', d:'En rodajas, doradas', foto:'', precio:'' },
  { sec:'Guarniciones', n:'Ensalada mixta', d:'Lechuga, tomate y cebolla', foto:'', precio:'' },
  { sec:'Postres', n:'Cheesecake', d:'Con frutos rojos', foto:'cheesecake', precio:'', top:true },
  { sec:'Postres', n:'Copa helada', d:'Crema, chocolate, nueces y oblea', foto:'copa-helada', precio:'' },
  { sec:'Postres', n:'Pobre Bebé', d:'El postre de la casa', foto:'', precio:'' },
  { sec:'Bebidas', n:'Gaseosas', d:'Línea Pepsi', foto:'', precio:'' },
  { sec:'Bebidas', n:'Cerveza', d:'Quilmes', foto:'', precio:'' },
  { sec:'Bebidas', n:'Vinos', d:'Preguntá por los vinos de la casa', foto:'', precio:'' },
  { sec:'Bebidas', n:'Agua', d:'Con o sin gas', foto:'', precio:'' }
];
