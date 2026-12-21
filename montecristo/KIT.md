# Montecristo: demo de restaurante (diseño editorial)

Inspirada en la estructura y las animaciones de cafetroebel.estrela.studio. Los textos, los dibujos, el código y el sonido son propios. Las fotos y los videos son del negocio (Google Maps).

## Dónde se cambia cada cosa
- **Datos del negocio** (nombre, dirección, WhatsApp, horario, link a las opiniones): bloque `DATOS DEL NEGOCIO` al principio del `<script>` del final.
- **La carta**: en `carta.js`. La usan las dos páginas. Cada plato lleva sección, nombre, cómo viene, foto, precio y `top` (si va en "Los más pedidos"). Cuando haya precios, se cargan en `precio` y aparecen solos en `carta.html`.
- **Carta para la mesa**: `carta.html`. Es para poner en un QR en cada mesa.
- **Fotos que flotan en "El salón"**: lista `FLOTAN` (foto, altura, posición, ancho, velocidad y los mismos datos para celu).
- **Fotos apiladas de "De la cocina"**: las `<figure class="pila-foto">` del HTML, en el mismo orden que la lista `#favoritos`.

## Qué tiene
- Pantalla de carga: el frente del local se dibuja solo y se prenden los faroles. Sale una vez por visita.
- Portada con el video del asador. Al bajar, las letras de MONTECRISTO se caen una por una.
- Bordes curvos, títulos que suben palabra por palabra y fotos que pasan de cuadrado a círculo.
- Una frase que se "entinta" al bajar, con fotitos adentro, y los números reales de Google (4,7 y 383 opiniones).
- La carta con filtros. En compu, las fotos de los platos siguen al mouse; en celu, la foto salta al tocar el plato. Cada plato tiene "Pedir" por WhatsApp.
- Fotos apiladas con la lista de los favoritos, que se marca a medida que cambia la foto.
- El salón: el título queda fijo y las fotos suben flotando por encima.
- Reservas y delivery, más "Armá tu reserva" (personas, día y turno), que arma el mensaje de WhatsApp.
- Pie con horario en vivo, mapa, links y el nombre gigante.
- Cursor de tenedor que larga chispas (solo en compu) y botón "Música de fondo" con una bossa nova (`audio/bossa-nova.mp3`), que entra y sale suave.

## Carta para la mesa (carta.html)
- Va directo a la carta, pensada para el celular y con poca luz (tiene modo noche).
- "Los más pedidos" con fotos grandes, secciones fijas arriba que se marcan solas al bajar, y un buscador ("papas" encuentra todo lo que viene con papas).
- Al tocar un plato se abre con su foto. Se puede anotar en **Mi pedido**: en el salón se le muestra al mozo; para llevar o delivery, se manda por WhatsApp con la lista armada.
- Guarniciones y bebidas aparecen solo en esta carta.
- **Pedido en el salón:** por ahora la lista se le muestra al mozo cuando viene a la mesa (no se manda). Más adelante se puede hacer que le llegue directo a los mozos.
- **Llamar al mozo:** con el botón "Mozo" de la barra se puede pedir que se acerque, la cuenta o pan y agua (sale por WhatsApp a `telMozo`, en `carta.html`).
- **Número de mesa:** lo trae el QR de cada mesa (`carta.html?mesa=5`). Si entran sin QR, el botón "Mozo" lo pide.
- Alguien del salón tiene que tener ese WhatsApp a mano durante el servicio.

## A confirmar con el dueño
- **Horario real.** Hoy figura martes a domingo de 11:30 a 15 y de 20 a 00, con los lunes cerrado. Google, Instagram y Facebook dicen cosas distintas.
- **WhatsApp:** que el 2983 55-1513 lo tenga, y que ahí tomen reservas y delivery.
- **Nombres de los platos** según su carta: "Carne rellena al horno", "Suprema a la crema", "Lomo a la crema" y "Pastas caseras con estofado" salieron de las fotos. También falta saber cuál es el Pobre Bebé.
- **Precios:** no se muestran. Hacen falta para que la carta de la mesa sirva de verdad. Se consultan por WhatsApp hasta tener la carta actualizada.
- **Zona y horario del delivery.**
- **Qué celular recibe los pedidos de las mesas** (`telMozo`) y cuántas mesas tienen, para armar los QR.
- El video del salón muestra a una empleada y a clientes. Si prefieren, se cambia por otro.
