# Kit de panadería: cómo armar una demo nueva

Esta carpeta es la plantilla. Para un negocio nuevo:

1. Copiá la carpeta completa con el nombre del negocio (por ejemplo `demos/panaderia-x`).
2. Cambiá las fotos, el logo y los datos como dice abajo.
3. Probala, publicala y mandá el link: `https://ianchop.github.io/demos/<carpeta>/`

## 1. Fotos (carpeta `fotos`)

Reemplazá cada archivo por otro **con el mismo nombre**: la página los toma solos.
Conviene que sean JPG de unos 1600 px de lado y menos de 300 KB.

| Archivo | Dónde aparece | Forma ideal |
|---|---|---|
| `portada-1.jpg` a `portada-3.jpg` | Las 3 fotos grandes de arriba | Vertical |
| `video-historia.mp4` + `video-historia.jpg` | Video de "Hecho a mano" (el .jpg se ve mientras carga) | Vertical 3:4, sin sonido |
| `banda-1.jpg` a `banda-4.jpg` | Franja fija con fotos que pasan solas | Cualquiera |
| `producto-1.jpg` a `producto-6.jpg` | Carrusel de productos (cada uno en un círculo) | Cuadrada o vertical, producto al centro |
| `tarjeta-1.jpg`, `tarjeta-2.jpg` | Las 2 tarjetas grandes ("Encargá con tiempo" y la de temporada) | Vertical |
| `galeria-1.jpg` a `galeria-6.jpg` | Grilla de "Seguinos" | Cuadrada |
| `logo-claro.png` | Logo arriba, sobre el fondo oscuro | PNG transparente, en color claro |
| `logo-oscuro.png` | Logo del pie, sobre el fondo crema | PNG transparente, en color oscuro |
| `logo-original.jpg` | Iconito de la pestaña del navegador | Cuadrado |
| `fondo-logos.png` | Logos de fondo en "Te esperamos" | PNG transparente, 500×320 |

Si falta una foto, la página no se rompe: ese lugar queda vacío o con un dibujo de respaldo.

## 2. Colores (en `index.html`, buscá `:root`)

```
--azul      color oscuro principal (fondos oscuros y textos)
--azul-osc  una versión todavía más oscura
--crema     fondo claro
--crema-2   fondo claro un poco más oscuro
--manteca   color de acento (botones, detalles)
--verde     color secundario de la marca
```

Cambiá también `theme-color`, que está casi al principio del archivo.

## 3. WhatsApp y horario (un solo lugar)

Al final de `index.html`, al principio del `<script>`, está el bloque **DATOS DEL NEGOCIO**:

- `NEGOCIO`: el nombre que va en los mensajes ("¡Hola El Nuevo Ciervo! …").
- `tel`: el WhatsApp con 549 + característica sin 0 + número sin 15. Ejemplo: 2983 43-3530 → `5492983433530`.
- `HOR`: el horario que usa el cartel "Abierto ahora / Abre a las…".
  - `T(8,21)` quiere decir de 8 a 21.
  - `T(7,12.5)` quiere decir de 7 a 12:30.
  - Para horario cortado se ponen dos tramos: `[T(8,13), T(16,20)]`.

## 4. Textos

Buscá y reemplazá en `index.html` (con Cmd+F en el editor):

- **Nombre del negocio:** "El Nuevo Ciervo".
- **Dirección:** "Moreno 255". El mapa, el botón "Cómo llegar" (abre la ruta en Google Maps) y las direcciones tocables salen solos de `var LUGAR` en el bloque DATOS DEL NEGOCIO: poné ahí "Nombre, Dirección, Ciudad" tal como aparece en Google Maps.
- **Teléfono:** "43-3530" y el `tel:+54…`.
- **Horario escrito:** "Lun a Sáb / 7 a 14 y 16 a 20:30" (arriba del mapa, tarjeta del local, pilares y pie). Un día cerrado en `HOR` se pone como `[]`.
- **Opiniones de Google:** la nota y la cantidad ("4,2" y "94 opiniones") están escritas a mano en la sección opiniones (y `--llenas:84%` = nota ÷ 5). El botón usa `var RESENAS` (link de la ficha de Maps).
- **Facebook o Instagram:** la dirección de `instagram.com/...` (el @ de "Seguinos", el ícono y las fotos de la galería) y la de `facebook.com/...`.
- **Productos:** los 6 bloques `<div class="slide">`. Cada uno tiene:
  - el nombre grande;
  - la foto;
  - la descripción;
  - los botones (`data-msg` es lo que se escribe solo en WhatsApp).
- **Cintas que se mueven:** `cinta-fila uno` (productos) y `cinta-fila dos` (frases).
- **"Lo más pedido":** las 3 tarjetas de la sección `opiniones`. Cuando haya opiniones reales de Google, se pueden poner ahí.
- **Datos para Google:** el bloque `application/ld+json` del principio (nombre, teléfono, dirección y horario).

## 5. Antes de mandarla

- [ ] Abrila en el celular y en la compu.
- [ ] Tocá un botón de WhatsApp y fijate que abra el chat del negocio, no otro.
- [ ] Revisá que el mapa marque el local correcto.
- [ ] Confirmá con el negocio el horario y el teléfono.
