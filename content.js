/* ============================================================
   CONTENIDO DEL PORTAFOLIO  —  edita SOLO este archivo para
   cambiar textos, fichas, imágenes o agregar obras.
   · Agregar una obra: copia un bloque de `genealogia.items`.
   · Cambiar imagen: pon el archivo en /assets y ajusta `src`.
   · Varias fotos por obra: agrega más objetos en `media`.
   · Video: pega el enlace normal en `video` (YouTube, Vimeo, Google Drive) o la ruta de un archivo (assets/mi-video.mp4).
     Está disponible en Bacteriófago T4 y en Render 3D general; para otra obra/imagen, agrega `video: ""` en su bloque.
   · fx = fondo animado: rings | hyphae | cups | tentacles | hex | network | blueprint | flow
   ============================================================ */
const SITE = {
  title: "Una mirada artística desde los futuros especulativos para la creación de seres artificiales",
  authors: "Eva Quezada & Antonio Viñachi",
  program: "Taller de Titulación — Arte y Nuevos Medios · FAUCE · Universidad Central del Ecuador",

  statement: [
    `Nuestra práctica artística se construye desde el dibujo, la escultura y los nuevos medios, mediante materiales y recursos que permiten investigar la forma, el volumen y sus posibilidades de transformación. Nos interesa la naturaleza como un campo de formas de existencia y como punto de partida para imaginar otras configuraciones entre lo orgánico y lo artificial, orientadas a la creación de seres artificiales y atravesadas por un interés particular en la ciencia ficción.`,
    `Entendemos la materia como portadora de propiedades y capacidades de transformación; por ello, su comportamiento interviene activamente en los procesos de creación. Desde esta postura, concebimos las formas y la abstracción de lo natural como entidades capaces de establecer relaciones con su entorno, el movimiento y la percepción. Nuestra búsqueda trasciende lo disciplinar y las barreras de lo natural y lo artificial, abriendo posibilidades de existencia híbrida donde convergen arte, tecnología e imaginación.`
  ],

  portals: [
    { to: "genealogia", n: "02", t: "Genealogía", d: "Cuatro obras antecedentes" },
    { to: "titulacion", n: "03", t: "Proyecto de Titulación", d: "Texto conceptual" },
    { to: "maqueta",    n: "04", t: "Espacialidad y Maqueta", d: "Bocetos, renders y sistema" }
  ],

  genealogia: {
    items: [
      { id: "flavus", fx: "hyphae", title: "El bosque de los flavus", author: "Eva Quezada", year: "2024",
        ficha: [["Técnica", "Mixta, talla en madera y ensamble"], ["Materiales", "Madera, metal y lana"], ["Dimensiones", "Variables"]],
        concepto: `Traduce referentes biológicos (moho <em>Aspergillus flavus</em>) a estructuras escultóricas mediante el uso táctil de madera y lana. Establece el vínculo entre problemáticas de contaminación ambiental y materialidad orgánica-textil que luego se retoma en la piel blanda del proyecto de titulación.`,
        media: [{ src: "assets/obra1-flavus.webp", label: "El bosque de los flavus" }] },

      { id: "cartografia", fx: "cups", title: "Cartografía espacial / Inmersiva", author: "Eva Quezada & Antonio Viñachi", year: "2024–2025",
        ficha: [["Técnica", "Instalación sensorial"], ["Materiales", "Tubos de cartón, pintura en spray plateada, dispositivos móviles y audífonos"], ["Dimensiones", "Variables"]],
        concepto: `Inspirada en el coral copa naranja y la percepción según Gilbert Simondon. Constituye el antecedente directo de integración entre escultura y medios audiovisuales: el espectador se aproxima corporalmente a cavidades opacas para descubrir registros íntimos, prefigurando la relación con el espejo infinito de la tesis.`,
        media: [{ src: "assets/obra2-cartografia.webp", label: "Cartografía espacial / Inmersiva" }] },

      { id: "xylanthar", fx: "tentacles", title: "Xyl'anthar", author: "Antonio Viñachi", year: "2024",
        ficha: [["Técnica", "Modelado 3D y renderizado digital"], ["Software", "Blender 5.0.1"], ["Dimensiones", "Entorno virtual de escala monumental"]],
        concepto: `Explora morfologías no humanas de inspiración pulpoide en un escenario especulativo en ruinas (en diálogo con Hito Steyerl). Introduce la estética híbrida entre lo orgánico y lo mecánico, así como el interés por entidades tentaculares que habitan futuros transformados.`,
        media: [{ src: "assets/obra3-xylanhtar.webp", label: "Xyl'anthar" }] },

      { id: "bacteriofago", fx: "hex", title: "Bacteriófago T4", author: "Antonio Viñachi", year: "2026",
        ficha: [["Técnica", "Escultura robótica e instalación interactiva"], ["Materiales", "Estructura metálica, sensores ultrasónicos, LEDs, Arduino, locomoción hexápoda y base resonante"], ["Dimensiones", "Variables"]],
        concepto: `Traslada el comportamiento biológico de un virus al funcionamiento de un sistema cibernético que percibe y responde al entorno (Wiener, Weibel, Zielinski). Demuestra cómo la tecnología y la retroalimentación sensorial convierten a la escultura en un organismo con comportamiento propio.`,
        media: [{ src: "assets/obra4-bacteriofago.webp", label: "Bacteriófago T4" }],
        video: "https://youtu.be/-IFEZsLC0hk" /* enlace del video de funcionamiento */ }
    ]
  },

  /* Cada `text` es una lista de párrafos: agrega o quita líneas entre corchetes. Usa <em>…</em> para cursivas. */
  titulacion: {
    items: [
      { id: "fundamentacion", short: "Fundamentación", fx: "network", title: "Fundamentación teórica y estética",
        chips: ["Reina-Rozo", "Haraway · simpoiesis", "Giovine Yáñez · intermedialidad", "Larios · presencia sensible", "Pulpo azul de Galápagos"],
        text: [
          `Las crisis ambientales y la acelerada transformación tecnológica contemporáneas interrogan los modos de adaptación y supervivencia de la sociedad y su entorno. Frente a este escenario, nuestro proyecto propone crear un ser artificial proveniente de un futuro especulativo, concebido como una entidad híbrida que fusiona lo orgánico y lo tecnológico. Desde el aporte de Juan David Reina-Rozo, se entiende la práctica especulativa como una herramienta crítica para imaginar horizontes posibles y cuestionar cómo habitamos el planeta.`,
          `Desde la filosofía de Donna Haraway, asumimos la simpoiesis y el pensamiento tentacular como ejes estructurantes: ningún organismo existe de manera aislada, sino mediante redes de interdependencia y relaciones de devenir-con. Asimismo, retomamos a María Andrea Giovine Yáñez para articular la Escultura y los Nuevos Medios desde la intermedialidad, como medios de materialización de la obra. En diálogo con Shaday Larios, concebimos esta entidad no humana como una presencia sensible capaz de activar vínculos y conservar memorias, desde la interacción con el espectador y la autonomía de la entidad.`,
          `Estéticamente, la obra parte del <em>Microeledone galapagensis</em>, conocido como pulpo azul de Galápagos, lo que nos sitúa desde nuestro territorio; su morfología y tonalidades azules constituyen referentes para la construcción del ser. Su paleta cromática evoca la profundidad oceánica, el misterio de lo desconocido y la memoria de un territorio amenazado. La estructura interna representa su cuerpo activo, mientras que la capa textil funciona como una piel sensible que invita al contacto y permite exteriorizar sus movimientos.`] },
      { id: "referentes", short: "Referentes", fx: "tentacles", title: "Referentes",
        chips: ["Microeledone galapagensis", "Nicolas Schöffer", "Coral Morph", "Paúl Rosero Contreras", "The Garden of Forking Paths"],
        text: [
          `El <em>Microeledone galapagensis</em> constituye nuestro referente biológico y territorial. Su elección responde al interés por la biodiversidad ecuatoriana y por aquellas formas de vida cuyo conocimiento todavía es limitado. Su presencia permite reflexionar sobre los misterios de los ecosistemas, la existencia de especies aún poco conocidas y la vulnerabilidad de la vida frente a las transformaciones ambientales.`,
          `En el campo artístico, dialogamos con tres propuestas. Primero, Nicolas Schöffer, pionero del arte cibernético, constituye un referente por incorporar motores y sistemas de respuesta en sus esculturas, otorgándoles movimiento y autonomía. Por otra parte, la instalación textil interactiva <em>Coral Morph</em>, de Xinyi Huang y Daniela M. Romano, aporta una aproximación a las posibilidades expresivas de las superficies textiles y sus comportamientos a través de la investigación y la experimentación. Finalmente, Paúl Rosero Contreras, artista ecuatoriano, en <em>The Garden of Forking Paths</em> y en el resto de sus propuestas, establece un diálogo desde su relación entre naturaleza, tecnología y especulación, que aporta a la construcción de morfologías híbridas que invitan a reconstruir los organismos.`] },
      { id: "dispositivo", short: "Dispositivo", fx: "hex", title: "Justificación del dispositivo tecnológico y material",
        chips: ["Formato 2.5 × 2 m", "Esponjas, lanas y textiles", "Motorreductores 60 RPM", "Arduino y sensores", "Espejo central"],
        text: [
          `La obra se materializa como un cuerpo escultórico irregular y asimétrico de gran formato (2.5 × 2 m), sostenido por una estructura interna que alberga los mecanismos electrónicos. Su envolvente combina esponjas flexibles, lanas y textiles de distintas texturas, seleccionados por sus cualidades táctiles y su capacidad de transmitir los movimientos internos.`,
          `El sistema incorpora motorreductores de 60 RPM conectados a ruedas excéntricas que generan deformaciones bajo la superficie textil, además de pequeños ventiladores que producen movimientos espontáneos. Mediante Arduino, sensores de proximidad y sensores de contacto, se activan respuestas mecánicas ante la presencia e interacción del espectador, que combinan movimientos autónomos y reactivos.`,
          `En la zona superior se integra un espejo central sobre el cual se proyectan imágenes abstractas y fragmentadas, controladas desde una computadora. Estas visuales representan los recuerdos del ser: evocaciones de una Tierra anterior a sus transformaciones ecológicas. El espejo simboliza su interioridad y la memoria que conserva de ese mundo. Así, el contacto humano activa tanto sus respuestas corporales como la manifestación de sus recuerdos, para convertir la obra en un sistema donde materia, movimiento y tecnología construyen una experiencia de interdependencia.`] }
    ]
  },

  maqueta: {
    visor: { id: "visor", fx: "blueprint", title: "Bocetos y renders",
      media: [
        { src: "assets/render-3d-general.webp", label: "Render 3D general",
          video: "https://youtu.be/-IFEZsLC0hk" /* enlace del video del render (YouTube, Vimeo, Drive o assets/archivo.mp4) */ },
        { src: "assets/boceto-2d.webp", label: "Boceto 2D" },
        { src: "assets/maqueta-plastilina.webp", label: "Maqueta en plastilina" } ] },
    sistema: { id: "sistema", fx: "network", title: "Arquitectura del sistema",
      /* de abajo hacia arriba */
      layers: [
        { t: "Estructura interna", d: "Sostiene la obra y alberga los mecanismos electrónicos." },
        { t: "Volumen y piel", d: "Espumas flexibles + lanas y textiles: interfaz táctil." },
        { t: "Comportamiento cinético", d: "Arduino, sensores de proximidad y de contacto, motorreductores de 60 RPM con ruedas excéntricas y ventiladores: movimientos autónomos y reactivos." },
        { t: "Núcleo audiovisual", d: "Espejo infinito superior con visuales fragmentadas de memoria ecológica." } ] }
  },

  /* 05. Proceso: botón que abre tu archivo en Are.na */
  proceso: { fx: "flow", kicker: "05 · Archivo vivo", title: "Proceso",
    text: "Documentación del proceso de investigación y creación: referencias, bocetos y apuntes del proyecto.",
    label: "Ver proceso en Are.na", url: "https://www.are.na/antonio-vinachi" }
};
