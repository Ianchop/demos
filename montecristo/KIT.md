# Montecristo: demo de restaurante (diseño editorial)

Inspirada en la estructura y las animaciones de cafetroebel.estrela.studio. Los textos, los dibujos, el código y el sonido son propios. Las fotos y los videos son del negocio (Google Maps).

## Dónde se cambia cada cosa
- **Horario**: en `horario.js`. Lo usan las dos páginas: se cambia una vez y queda igual en todos lados. Ahí también están las fechas de fiesta (`FIESTAS`), en las que la página dice que consulten en vez de "abierto".
- **La carta**: en `carta.js`. Cada plato lleva sección, nombre, cómo viene, foto, precio y `top` (si va en "Los más pedidos"). Los precios se cargan en `precio` y aparecen solos en `carta.html`.
- **Menú del día**: `MENU_DIA`, en `carta.js`. Si se carga el texto (y el precio), sale en "Hoy". Vacío, invita a preguntar por WhatsApp.
- **Nombre, dirección, WhatsApp y link a las opiniones**: bloque `DATOS DEL NEGOCIO`, en el `<script>` del final de `index.html`.
- **Foto que sale al mandar el link por WhatsApp**: `og.jpg` (1200 × 630). Si cambia la dirección de la página, hay que cambiar también los links `og:` del principio de las dos páginas.
- **Fotos del salón**: los botones de `#galeria` en `index.html`, con el texto de cada una abajo.
- **Opiniones que rotan**: en `opiniones.js`. Hoy son resúmenes de opiniones reales de 5 estrellas, y la página lo aclara. Para poner una textual, con comillas y nombre, se carga `texto` y `nombre`.
- **Fotos de "Los de siempre"**: los `<a class="pila-foto">`, en el mismo orden que la lista `#favoritos`. Cada foto abre su plato en la carta, buscándolo por el nombre: si se cambia el nombre en `carta.js`, hay que cambiarlo también acá.
- **Mesas del salón**: `MESAS`, al principio de `salon.js` (hoy 12).
- **Mozos y sus PIN**: la lista `MOZOS`, al principio del `<script>` de `mozos.html`. El PIN de prueba figura en la pantalla de ingreso.

## Qué tiene
- **Portada** con el video del asador, el nombre gigante que sube letra por letra al entrar (y se desarma al bajar), el 4,7 de Google y "Bajá", con una flecha por la que corre una brasa. Tocarlo lleva a "Hoy". Al bajar, "Bajá" se va y aparece la barra fija con Carta, Cómo llegar y Reservar mesa.
- **Sin movimiento:** si el celular tiene activado "reducir movimiento", la página se ve quieta y completa (sin animaciones ni curvas que se mueven).
- **Hoy**: si está abierto o a qué hora abre, la barra del día con una llama que se mueve con el dedo (se prende en los horarios abiertos, dice cuánto falta y ofrece reservar a esa hora), menú del día, delivery y cómo llegar.
- **La casa**, la frase que se "entinta" al bajar y el puntaje real de Google (4,7 con 383 opiniones).
- **Letras**: Instrument Serif en los títulos, Alegreya Sans en los textos (las preguntas y los horarios de la reserva van con la de los títulos) y Pinyon Script en el nombre. Se cambian en `--serif`, `--sans` y `--script`, al principio del `<style>` de las dos páginas.
- **Los de siempre**: los platos fuertes. En compu, las fotos se apilan al bajar mientras se marca el plato en la lista; en celu, una grilla de fotos grandes con el nombre abajo, que aparecen de a una. Cada foto abre el plato en la carta.
- **La carta**: en celu muestra 7 platos con foto y el resto por sección; en compu, la lista entera con fotos que siguen al mouse. Cada plato abre su ficha en `carta.html`.
- **Opiniones**: rotan solas cada 6 segundos.
- **El salón**: tres fotos enteras; al tocarlas se agrandan.
- **Reservas**: personas (de 1 a 7 con un toque, hasta 30 con más y menos), día (los próximos siete abiertos o cualquier fecha hasta tres meses), hora, adentro o afuera, nombre y aclaraciones.
  - Una mesa dibujada se arma con lo elegido: sillas, torta de cumpleaños, silla de chico, silla de ruedas, afuera, luz de noche.
  - Sale el mensaje de WhatsApp completo. Después de mandarlo se puede agendar o avisarles a los demás.
  - Los horarios salen de `horario.js`: hoy solo ofrece los que faltan, y el último es una hora antes de cerrar.
- **Barra fija** abajo con Carta, Cómo llegar y Reservar mesa. Al pie, "Ingreso del personal" lleva al panel de los mozos.
- Pantalla de carga con el frente del local, cursor de tenedor (solo en compu) y música de fondo (`audio/bossa-nova.mp3`; si el archivo no está subido, el botón no aparece).

## Carta para la mesa (carta.html)
- Va directo a la carta, pensada para el celular y con poca luz (tiene modo noche).
- "Los más pedidos" con fotos grandes, secciones fijas arriba que se marcan solas al bajar, y un buscador ("papas" encuentra todo lo que viene con papas).
- Al tocar un plato se abre con su foto. Se puede anotar en **Mi pedido**: en el salón se le manda al mozo con un toque; para llevar o delivery, se manda por WhatsApp con la lista armada.
- Guarniciones y bebidas aparecen solo en esta carta.
- **Pedido en el salón:** "Mandar el pedido al mozo" lo manda al panel de los mozos. También está "Prefiero que venga el mozo a tomarlo", para el que no se anima: la barra dice "Ya le avisamos al mozo" y después "El mozo ya viene".
- **Si pidieron o no, a la vista:** la barra de abajo lo dice siempre con palabras simples: "Todavía no pidieron", "Todavía no lo mandaste" (con lo anotado y el botón "Mandar"), "Pedido enviado" y después "El mozo ya lo vio" y "Ya está en la mesa". En "Mi pedido" está todo lo que pidió la mesa, con esos tres pasos.
- **Llamar al mozo:** con el botón "Mozo" de la barra se puede pedir que se acerque, la cuenta o pan y agua. Le llega al panel, y la mesa ve "Ya le avisamos al mozo" y después "El mozo ya viene". Sin `salon.js`, sale por WhatsApp a `telMozo`, en `carta.html`.
- **Desde la página:** `carta.html?plato=3` abre ese plato, y `carta.html?para=llevar` deja listo el pedido para llevar (sin el botón "Mozo").
- **Número de mesa:** lo trae el QR de cada mesa (`carta.html?mesa=5`). Si entran sin QR, se les pide al mandar el pedido o al llamar al mozo.
- Para llevar y delivery siguen por WhatsApp.

## Panel de los mozos (mozos.html)
- Se entra desde "Ingreso del personal", al pie de las dos páginas. Cada mozo pone su PIN en un teclado grande.
- Arriba dice cuántas mesas esperan y cuántas ya pidieron, no pidieron todavía o están libres. Debajo, los avisos (pedidos nuevos y mesas que llaman), el que más espera primero, con "Lo vi" y "Voy" a mano.
- Las mesas, siempre en el mismo orden, con su estado en palabras y en color: **Pedido nuevo**, **Te llama** (la cuenta, que se acerque, pan y agua), **Eligiendo en el celu** (anotaron pero no mandaron; si pasan 5 minutos sin tocar nada pasa a **Anotó y no lo mandó**, con aviso, porque capaz creen que ya pidieron), **No pidió todavía** (con cuánto hace que se sentaron; a los 10 minutos se marca), **Ya pidió** (por la web o con el mozo) y **Libre**.
- Al tocar una mesa: lo que pidió, "Lo vi, va a la cocina" y "Ya está en la mesa" (el cliente lo ve en su celu); lo anotado sin mandar, que el mozo puede confirmar; "Ya les tomé el pedido" para los que no usan el celu; "Se sentaron" y "La mesa se fue: dejarla libre".
- Cuando el mozo confirma lo anotado o toma el pedido en la mesa, la lista del celular del cliente se vacía sola. Cuando deja libre una mesa, el celular que quedó con la carta abierta no la vuelve a ocupar (solo si el cliente anota algo nuevo).
- Cuando entra algo: cartel arriba, sonido (se puede apagar) y vibración. Mientras está abierto, la pantalla no se apaga (en los celulares que lo permiten).
- **Es una demo:** los pedidos viajan dentro del mismo celular o compu. Para mostrarlo, se abre la carta de una mesa en otra pestaña (el panel tiene el botón) o se usa "Llenar con mesas de ejemplo" (mesas inventadas, para mostrar).
- **Para usarlo de verdad**, del celular de cada cliente al de cada mozo, hay que conectar `leer()` y `guardar()` de `salon.js` a un servidor (por ejemplo Firebase o Supabase) con una cuenta del local, y revisar los PIN ahí. Las páginas no cambian.

## A confirmar con el dueño
- **Horario real.** Hoy figura martes a domingo de 11:30 a 15 y de 20 a 00, con los lunes cerrado. Google, Instagram y Facebook dicen cosas distintas.
- **WhatsApp:** que el 2983 55-1513 lo tenga, y que ahí tomen reservas y delivery.
- **Nombres de los platos** según su carta: "Carne rellena al horno", "Suprema a la crema", "Lomo a la crema" y "Pastas caseras con estofado" salieron de las fotos. También falta saber cuál es el Pobre Bebé.
- **Precios:** no se muestran. Hacen falta para que la carta de la mesa sirva de verdad. Se consultan por WhatsApp hasta tener la carta actualizada.
- **Zona y horario del delivery.**
- **Cuántas mesas tienen** (para los QR y el panel), cuántos mozos trabajan y si el panel va en el celu de cada mozo o en una tablet fija.
- **Si quieren el panel de mozos de verdad:** hace falta el servidor, con una cuenta del local.
- El video del salón muestra a una empleada y a clientes. Si prefieren, se cambia por otro.
