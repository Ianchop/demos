/* ================================================================
   DATOS DEL NEGOCIO  ·  Lo único que hay que editar es este archivo.
   - Cambiá los textos entre comillas.
   - Si una sección no te sirve, borrala entera (ej: opiniones) y desaparece de la página.
   - Fotos: guardalas en la carpeta "fotos" y escribí acá su nombre (ej: "fotos/portada.jpg").
   - Guardá y recargá index.html en el navegador para ver el cambio.
   ================================================================ */

window.NEGOCIO = {

  // Estilos disponibles: cafe, restaurante, parrilla, heladeria, panaderia,
  //                      belleza, barberia, tienda, servicios, campo
  estilo: "cafe",

  // (Opcional) para usar los colores del logo del negocio:
  // colores: { acento: "#b5562b", acento2: "#3c5a46" },

  nombre: "Café del Parque",
  rubro: "Cafetería de especialidad",
  ciudad: "Tres Arroyos",
  eslogan: "Café de especialidad, pastelería casera y el mejor lugar para frenar un rato.",

  logo: "fotos/logo.jpg",
  portada: "fotos/portada.jpg",

  // WhatsApp con código de país, sin espacios ni signos: 549 + característica sin 0 + número sin 15
  // Ejemplo Tres Arroyos: 02983 15 123456  →  "5492983123456"
  whatsapp: "5492983000000",
  telefonoVisible: "2983 00-0000",
  mensajeWhatsapp: "¡Hola! Vi su página web y quería hacer un pedido 😊",
  botonPrincipal: "Pedí por WhatsApp",

  instagram: "cafedelparque",           // sin @
  facebook: "",                          // link completo o vacío
  direccion: "Av. Moreno 100",

  nosotros: {
    titulo: "Un lugar para quedarse",
    parrafos: [
      "Abrimos en 2021 con una idea simple: buen café, cosas ricas hechas por nosotros y un lugar cálido para charlar.",
      "Todo lo que ves en la vitrina sale de nuestra cocina cada mañana."
    ],
    foto: "fotos/local.jpg",
    // hasta 3 datos destacados: [número o palabra, descripción]
    datos: [["2021", "abrimos"], ["100%", "casero"], ["4.8★", "en Google"]]
  },

  carta: {
    titulo: "Para acompañar el momento",
    bajada: "Preguntá por las opciones sin TACC y veganas.",
    nota: "Precios sujetos a cambios. Aceptamos efectivo, débito y transferencia.",
    categorias: [
      { nombre: "Cafetería", items: [
        { nombre: "Espresso", precio: "$2.500", detalle: "Blend de la casa" },
        { nombre: "Flat white", precio: "$3.800", detalle: "Doble espresso con leche texturizada" },
        { nombre: "Latte", precio: "$3.600" },
        { nombre: "Submarino", precio: "$3.900", detalle: "Con barra de chocolate semiamargo" }
      ]},
      { nombre: "Pastelería", items: [
        { nombre: "Medialunas (x3)", precio: "$2.700" },
        { nombre: "Cheesecake de frutos rojos", precio: "$4.500" },
        { nombre: "Alfajor de maicena", precio: "$1.800" }
      ]},
      { nombre: "Salado", items: [
        { nombre: "Tostado jamón y queso", precio: "$5.200", detalle: "En pan de campo" },
        { nombre: "Avocado toast", precio: "$6.400", detalle: "Palta, huevo y semillas" }
      ]}
    ]
  },

  galeria: [
    "fotos/1.jpg", "fotos/2.jpg", "fotos/3.jpg", "fotos/4.jpg", "fotos/5.jpg"
  ],

  // Copiá 3 opiniones reales de Google Maps (con el nombre como figura ahí)
  opiniones: [
    { texto: "El mejor café de la ciudad, y las medialunas son increíbles.", autor: "María G.", estrellas: 5 },
    { texto: "Lugar hermoso y muy buena atención. Volvemos siempre.", autor: "Lucas P.", estrellas: 5 },
    { texto: "Ideal para ir a trabajar un rato, buen wifi y tranquilo.", autor: "Sofía R.", estrellas: 5 }
  ],

  // Formato: "8 a 13 y 17 a 21"  ·  Si un día cierra, borrá la línea.
  horarios: {
    "Lunes": "8 a 20",
    "Martes": "8 a 20",
    "Miércoles": "8 a 20",
    "Jueves": "8 a 20",
    "Viernes": "8 a 21",
    "Sábado": "9 a 21"
  },

  // Mientras sea una muestra, dejalo en true: aparece un cartelito abajo.
  esDemo: true,
  textoDemo: "Página de muestra hecha para Café del Parque",
  credito: "Página hecha por Ian · WhatsApp 2983 00-0000"
};
