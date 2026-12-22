# Alba Café: demo de café de especialidad (recorrido en 3D)

Sigue el estilo de los tres videos de referencia: un objeto 3D en el centro, letras gigantes atrás y una escena que cambia al bajar. Los textos, los dibujos, el código y los modelos 3D son propios. No usa fotos del negocio.

## Dónde se cambia cada cosa
- **La carta y los precios**: en `carta.js`. Cada cosa lleva nombre, cómo viene y precio. Los precios que se ven en el recorrido y en el día salen de ahí.
- **Fecha de los precios**: `CARTA_FECHA`, en `carta.js`.
- **Qué pedir según la hora**: `MOMENTOS`, en `carta.js`.
- **Los cuartos de café** (origen, gusto, precio y colores del paquete): `CUARTOS`, en `carta.js`.
- **Horario, feriados y fiestas**: en `horario.js`. Además hay que cambiar a mano, en `index.html`, la frase "Son las ocho. Alba abre de lunes a sábado, hasta las 21" (está dos veces), `openingHours`, que es el horario para Google, y la barra del día (los dos números, `min` y `max`).
- **WhatsApp**: `TEL`, al principio de `app.js`. El número que se lee está en `index.html`.
- **Los demás textos, la dirección y los links**: en `index.html`.
- **Colores y letras**: al principio de `estilos.css`. Los títulos van en Bodoni Moda y los textos en Jost. Los trazos finos de Bodoni se engrosan con `--trazo` (palabras gigantes y títulos) y `--trazo-chico` (precios, reloj y frases): número más chico, trazo más grueso. No pasar de 24, porque en muchos celulares Android los trazos finos desaparecen.
- **Foto que sale al mandar el link por WhatsApp**: `og.jpg` (1200 × 630), con las letras en el grosor de `--trazo-chico`. Si cambia la dirección de la página, hay que cambiar también los links `og:` y los de `application/ld+json`, al principio de `index.html`.
- **Los tiempos y los encuadres del recorrido**: `construir()`, en `app.js`. El código del 3D está en `taller-3d/alba-cafe`, con su propio LEEME.
- **Cuando sea la página oficial**: sacar la línea `<meta name="robots" content="noindex">` y la frase del pie, las dos en `index.html`.

## Qué tiene
- **Entrada**: amanece, y el sol se convierte en un grano de café.
- **El recorrido**, que avanza con el dedo: el grano se deshace, cae en el portafiltro, sale el espresso, se llena la taza y la leche dibuja **el gallito del logo**. Son las 7 cuando empieza y las 8, la hora en que abren, cuando canta el gallo.
- **Llevate un cuarto**: se elige Brasil, Colombia o Perú, el paquete gira y cambia al lado de la taza, sin tocarla, y el botón arma el mensaje de WhatsApp para reservarlo. Después, una ola de café tapa todo.
- **La casa**: dónde están, una opinión y el puntaje de Google (4,8 con 16 opiniones).
- **El día en Alba**: al bajar, el reloj corre de 8 a 21 y cambian la luz, la sombra de la taza y las tres ideas para pedir: Desayuná, Almorzá, Merendá y Tardecita, los mismos nombres que usan en Instagram. La barra fina de abajo avanza sola; si la tocan o la arrastran, la página va a esa hora.
- **La carta** completa en 13 partes, con lo sin gluten y lo sin TACC aparte. Promos y Brunch dicen "hoy" los días que corresponden.
- **Sábados de taller**, con botón a Instagram y reserva para grupos.
- **Cómo llegar**: mapa dibujado de Plaza Italia, si está abierto o a qué hora abre, horarios y accesibilidad.
- **Sin movimiento**: si el celular tiene activado "reducir movimiento", o es muy viejo para el 3D, sale una versión con imágenes fijas. Para verla: agregar `?quieta` al final del link.
- **Peso**: unos 800 KB la primera vez. Si el celular va lento, baja sola la calidad del dibujo.

## A confirmar con el dueño
- **Domingos**: Google dice cerrado, pero la carta ofrece brunch los domingos. La página dice cerrado y el brunch figura viernes, sábados y feriados.
- **Precios**: son los de su carta de Fudo del 22 de diciembre de 2026. Preguntar si están al día y cada cuánto cambian.
- **Sin TACC y sin gluten**: si se prepara aparte. Hoy la página dice "Así figuran en la carta de Alba. Si sos celíaco, avisá al pedir".
- **WhatsApp**: que en el 2983 385938 tomen reservas de cuartos de café y de grupos. En un posteo dan otro número: está anotado en la investigación, que no se publica.
- **Los cuartos**: que tengan los tres, y si muelen en el momento ("Recién molido" salió de un video de ellos).
- **Mesas de madera, sillas terracota y patio**: salió de sus fotos.
- **El paquete** es un dibujo de muestra: no copia el de ellos. Si pasan una foto, se hace igual.
- **El logo** está redibujado. Para la página final hace falta el original.
- **La opinión de Jose Morán** es pública, de Google. Pedir el OK para la página final.
- **Feriados**: están cargados los de 2027. Revisarlos cada año, porque los puentes cambian.
