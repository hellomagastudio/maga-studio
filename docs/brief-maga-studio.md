# Maga Studio — Brief del sitio web (estado actual + cambios pendientes)

Documento de traspaso para organizar ideas en otro chat. Resume cómo está hoy el sitio, qué contiene cada página, los textos actuales y la lista de cambios que quiero hacer.

---

## 1. Estado y enlaces

- **Vista previa privada:** https://claude.ai/artifact/XsErLaouL139KBQtQvoy3R (versión 4, “Nueva estructura por bandas”).
- **Sitio actual publicado:** https://magastudio.xyz (sigue siendo la versión de Canva; la nueva aún no está publicada).
- **Referencia de estilo usada:** alunaestudio.com.ar (tomado solo el lenguaje: nav en cápsula, intro, manifiesto, bandas de color, carruseles, botón “Hablemos”, logo gigante en el pie).
- **Doble propósito del sitio:** estudio creativo (captar clientes) + portafolio para postulaciones laborales.
- **Dónde vive el código:** en la sesión de Claude Code donde se construyó (carpeta `maga-studio`). Los cambios al sitio se aplican **en esa sesión**, no en otro chat. Esa sesión es temporal: conviene conectar GitHub para guardar el código de forma permanente.

## 2. Tecnología (resumen)

- Sitio estático, sin dependencias ni frameworks: HTML + CSS + JavaScript.
- 15 páginas generadas con `npm run build` en la carpeta `dist/`. Se puede subir a Netlify o Cloudflare Pages.
- Imágenes optimizadas automáticamente en WebP con varios tamaños; los originales se conservan.
- Formulario con FormSubmit hacia hellomagastudio@gmail.com (el primer envío pide activar por correo).
- SEO técnico listo: títulos, descripciones, imagen para compartir, sitemap, datos estructurados.
- Accesibilidad revisada con axe (contraste AA), sin errores de consola, sin scroll horizontal, probado en escritorio y móvil.

## 3. Identidad visual actual

### Colores

| Nombre | Hex | Uso actual |
|---|---|---|
| Vino | `#47252F` | Nav, manifiesto, banda de proyectos, banda de video |
| Vino profundo | `#2F171E` | Pie de página |
| Granate | `#5B1D1F` | Títulos sobre fondos claros |
| Lila | `#C9AECB` | Banda de servicios, banda “Hablemos”, acentos sobre vino |
| Lila suave | `#E8DDE9` | Banda de perfil, héroes de Sobre mí y Contacto |
| Terracota | `#D15E45` | Estrella del logo, palabras en itálica, cinta |
| Terracota profunda | `#A8402A` | Itálicas sobre lila suave (por contraste) |
| Crema | `#F3F1EA` | Fondo base y textos sobre vino |
| Papel | `#E9E4DA` | Fondos secundarios, formulario |
| Tinta | `#2A1A1E` | Texto de lectura |

Elementos gráficos: estrella de 8 puntas (✷) como signo de marca, estrellas bordadas lila y verde lima, retrato con forma orgánica, píldora “Medellín, COL”, firma “xoxo, Leis”.

### Tipografías

- **Instrument Serif** (normal e itálica): titulares, nombres de proyectos, frases destacadas.
- **Instrument Sans** (400 y 500): textos de lectura, etiquetas, botones, navegación.
- Licencia libre (SIL OFL), uso comercial permitido. Reemplazan las fuentes de Canva, que no se pueden usar fuera de Canva.

### Tamaños tipográficos actuales (para revisar)

Los tamaños son fluidos: van del mínimo en móvil al máximo en pantallas grandes.

| Elemento | Fuente | Tamaño (móvil → escritorio) |
|---|---|---|
| Manifiesto del inicio | Serif | 48 → 140 px |
| Título de página (Proyectos, Servicios…) | Serif | 56 → 176 px |
| Título de caso de estudio (mayúsculas) | Serif | 56 → 208 px |
| Título de banda (Servicios, Video…) | Serif | 48 → 120 px |
| Botón gigante “Hablemos” | Serif | 60 → 192 px |
| Logo del pie | Serif | 64 → 296 px |
| **Párrafo “Acerca de Maga Studio”** | **Serif** | 30 → 58 px |
| **Párrafo “Solución visual” de cada caso** | **Serif** | 28 → 48 px |
| **Frase principal de cada servicio** | **Serif** | 26 → 36 px |
| Resumen del caso (itálica) | Serif | 24 → 36 px |
| Nombre de proyecto destacado | Serif | 32 → 60 px |
| Nombre en tarjetas / índice | Serif | 28 → 48 px |
| Nombre de servicio en tarjeta | Serif | 28 → 36 px |
| Textos de caso (contexto, concepto) | Sans | 18 → 21 px |
| Texto de lectura general | Sans | 16 (móvil) / 17 px |
| Etiquetas (mayúsculas espaciadas) | Sans 500 | 12 px |
| Botones | Sans 500 | 15 px (pequeños 13 px, nav 12 px) |

En **negrita** los textos largos que hoy están en serif y conviene pasar a sans.

## 4. Estructura del sitio

**Navegación** (cápsula vino flotante): Proyectos · Redes · Video · Servicios · Sobre mí · botón “Hablemos”.

### Inicio (`/`)
1. Intro animada (estrella + “Maga Studio” + contador 000→100, botón Saltar; una vez por visita).
2. Manifiesto sobre vino, se enciende línea a línea con el scroll. Abajo: “Para marcas → Iniciar un proyecto” y “Para equipos → Ver mi perfil”.
3. Acerca de Maga Studio (crema): párrafo + datos (08 años, clientes internacionales, Canva Creator LATAM).
4. Servicios (lila): 4 tarjetas con imagen.
5. Proyectos destacados (vino): Champagne Pages grande, The Habit Base + Bare Skin, índice con vista previa al pasar el mouse.
6. Redes sociales (crema): dos carruseles automáticos.
7. Video (vino): carrusel de 9 reels con flechas.
8. Perfil profesional (lila suave): foto, rol, resumen tipo CV, enlace a Sobre mí.
9. Hablemos (lila): botón gigante.
10. Pie: menú, correos, redes, logo gigante que se mueve al pasar el mouse.

### Proyectos (`/proyectos/`)
Banda lila con título. Filtros: Todo, Identidad, Packaging, Digital, Social media, Video. Galería editorial con tarjetas de distintos tamaños.

### Casos de estudio (`/proyectos/[nombre]/`)
Hero del color del proyecto, ficha (proyecto, industria, categoría, aplicaciones), (A) Contexto, (B) Concepto creativo, galería, (C) Solución visual, más galería, enlace al siguiente proyecto. Imágenes ampliables al hacer clic.

### Social media (`/proyectos/social-media/`)
Cuatro colecciones: Podcast, Fitness & wellness, Marca personal, Lifestyle.

### Edición de video (`/proyectos/edicion-de-video/`)
Nueve reels: Tutoriales, Contenido, Unboxing, Voice over, Promoción, Bienestar, Moda & lifestyle, Inspiracional, E-commerce.

### Servicios (`/servicios/`)
Banda vino con índice. Cuatro servicios (descripción, “Incluye”, proyectos relacionados, botón “Cotizar” que marca el servicio en el formulario). Proceso en 4 pasos.

### Sobre mí (`/sobre-mi/`)
Estructura tipo CV: hero, perfil con foto, experiencia, habilidades, herramientas, proceso, “Hablemos”.

### Contacto (`/contacto/`)
Mensaje de bienvenida, correos, redes, ubicación y formulario (nombre, correo, marca, servicios, mensaje).

## 5. Proyectos actuales

| # | Proyecto | Industria | Categorías | Imágenes |
|---|---|---|---|---|
| 01 | Champagne Pages | Papelería y planners | Identidad, Monograma, Editorial | Logo, lámina del monograma, tablet, planners |
| 02 | The Habit Base | Bienestar | Identidad, Editorial, Social media | Logo, libro, retícula de Instagram |
| 03 | Bare Skin | Skincare | Identidad, Packaging, Social media | Logo, serum, rutina, historias |
| 04 | Aire | Lifestyle | Identidad, Papelería, Moodboard | Logo crema, moodboard, tarjetas, logo azul |
| 05 | Onar | Belleza y cuidado personal | Identidad, Packaging, Papelería | Productos, línea, tarjetas |
| 06 | Botanical Repair | Cuidado capilar natural | Diseño de empaque | Troquel de caja, frasco |
| 07 | Astro | Joyería | Diseño digital, Landing page | Desktop, página completa, móvil |
| 08 | Social media | Varios nichos | Dirección de arte, Redes | 27 publicaciones en 4 colecciones |
| 09 | Edición de video | Varios nichos | Dirección de arte, Reels | 9 reels |

Notas:
- Las imágenes salen de la exportación de Canva (comprimidas, algunas de solo 800 px). Se reemplazarán por los originales.
- Varias piezas de social media tienen textos de relleno (“Lorem ipsum”, “@hellogreatsite”), así que se presentan como colecciones de contenido, no como clientes.
- Faltan los proyectos de Fiverr (Fiverr bloquea el acceso automatizado; se enviarán por Drive).

## 6. Textos actuales (para corregir)

Todos son provisionales. Escribir la versión nueva debajo de cada uno.

### Inicio

**Manifiesto:** Toda marca guarda / un poco de magia. / Nuestro trabajo / es encontrarla / y hacerla visible.

**Debajo del manifiesto:** Branding & dirección de arte · Medellín, COL · Para marcas: Iniciar un proyecto · Para equipos: Ver mi perfil

**Acerca de Maga Studio:** Maga Studio es el estudio de Leis: ocho años diseñando identidades, empaques y contenido para clientes internacionales. Cada marca se trabaja a medida, con estrategia y con estética, pensando en cómo va a vivir en el mundo real.
Datos: Años de oficio 08 · Clientes Internacionales · Canva Creator LATAM

**Servicios (subtítulo):** Cuatro disciplinas para que tu marca se vea, se sienta y se mueva con coherencia.

**Redes sociales (subtítulo):** Publicaciones con una línea visual propia para cada marca y cada nicho.
Carruseles: Podcast · Wellness / Marca personal · Lifestyle

**Video (subtítulo):** Reels con ritmo, subtítulos y tipografía en movimiento.

**Perfil profesional:** Hola, soy Leis / Diseñadora gráfica y directora creativa / Ocho años en comunicación visual, branding e identidades visuales para clientes internacionales. Creo conceptos, sistemas gráficos y piezas que combinan estrategia, estética y funcionalidad.
Especialidad: Branding · Packaging · Dirección de arte · Contenido digital
Herramientas: Illustrator · Photoshop · InDesign · Figma · Canva · CapCut · IA generativa
Destacado: Canva Creator LATAM
Modalidad: Desde Medellín para clientes de todo el mundo

**Hablemos:** ¿Tienes una idea o un proyecto en mente? / Hablemos / Cuéntame qué quieres construir y le damos forma juntos.

**Pie:** Marcas con magia, diseñadas con criterio.

### Proyectos

Selected work — 9 proyectos / PROYECTOS / Identidades, empaques, piezas digitales y contenido. Una selección del trabajo de Maga Studio, presentada como merece cada marca.

### Casos de estudio

**Champagne Pages**
- Resumen: Identidad y monograma para una línea de planners y journals.
- Contexto: Champagne Pages es una marca de planners y journals: Weekly Planner, Daily Wellness Planner, Dream Life Planner y un Manifestation Journal en formato digital. La identidad tenía que funcionar igual de bien en una portada impresa que en la pantalla de una tablet.
- Concepto: El monograma superpone las dos iniciales para que se lean fluidas y equilibradas, sin perder legibilidad. Las curvas se refinaron para reflejar la suavidad y la elegancia de la marca, mientras el trazo vertical de la “P” ancla la composición y le da estabilidad.
- Solución: Un marco envolvente convierte el monograma en un sello: más icónico y contenido, listo para aplicaciones pequeñas como íconos de app, portadas o detalles sutiles. El logotipo en versales de alto contraste convive con una paleta de vino profundo, azul empolvado, rosa antiguo y verde oliva.

**The Habit Base**
- Resumen: Una marca de bienestar construida alrededor de los hábitos.
- Contexto: The Habit Base es una marca de bienestar centrada en los hábitos. Su identidad acompaña un wellness book y una línea de contenido para redes con mensajes como “Mind. Body. Soul. Aligned.”
- Concepto: Verde oliva, tonos tierra y círculos concéntricos que remiten a los ciclos y a la rutina. El logotipo combina una serif de alto contraste con un trazo caligráfico en la palabra “Habit”, como una firma.
- Solución: El sistema va del objeto impreso —una portada en lino donde el círculo es el único gráfico— a una retícula de piezas para Instagram que alterna fotografía, frases tipográficas y diagramas circulares.

**Bare Skin**
- Resumen: Una rutina simple, una marca que se dice en voz baja.
- Contexto: Bare Skin es una línea de cuidado facial de cuatro productos —Gentle Cleanser, Essence Serum, Bean Cream y Daily Protection— planteada como “una rutina simple para cada tipo de piel”.
- Concepto: “Calm starts with less.” Un logotipo en minúsculas, redondo y directo, y una paleta de blancos, grises cálidos y negro que le deja todo el protagonismo a la piel.
- Solución: El packaging combina una sans limpia con una serif itálica para el nombre de cada producto. El sistema se traslada a historias de Instagram con fotografía cercana y titulares cortos.

**Aire**
- Resumen: Una identidad que respira: ligera, serena, casi táctil.
- Contexto: Aire nace de un moodboard de lifestyle: luz natural, lino, agua, espacios de trabajo tranquilos y una paleta de azules grisáceos y crema.
- Concepto: El nombre pide ligereza. El logotipo usa una serif de contraste fino con una “A” caligráfica que respira, y un monograma circular para las aplicaciones más pequeñas.
- Solución: Papelería en relieve sobre papel crema y azul, donde el logotipo se lee más por textura que por color.

**Onar**
- Resumen: “Shine your beauty”: una marca sobria que habla de brillo.
- Contexto: Onar —“Shine your beauty”— es una marca de cuidado personal con crema, tubo, frasco dispensador y jabón.
- Concepto: Un logotipo de alto contraste en minúsculas que se puede apilar (“on / ar”) y un pequeño destello como símbolo. Blanco, negro y gris piedra: una paleta sobria para una marca que habla de brillo.
- Solución: El packaging alterna bloques de blanco y negro entre envases y cajas, y la versión apilada del logotipo funciona como sello en tarjetas y frentes de caja.

**Botanical Repair**
- Resumen: Empaque con alma de herbolario para una línea capilar natural.
- Contexto: Empaque para un sérum capilar reparador y un agua de rosas, ambos con ingredientes 100 % naturales: aceite de argán, extracto de romero, vitamina E, lavanda y ortiga.
- Concepto: Ilustración botánica de línea fina y un monograma dentro de un arco: un lenguaje de herbolario, delicado y honesto.
- Solución: Una caja troquelada con ilustraciones que recorren todas sus caras y la información organizada con una jerarquía clara. La etiqueta del frasco repite el monograma y las ilustraciones para que la línea se reconozca como familia.

**Astro**
- Resumen: Una landing page cálida y táctil para una marca de joyería.
- Contexto: Landing page para Astro, una marca de joyería: nueva colección, piezas destacadas, cuidado de las joyas, novedades y una cápsula de joyas.
- Concepto: Una dirección de arte cálida y táctil —manos, oro, lino— y una tipografía fina que deja respirar al producto.
- Solución: Secciones modulares en arena, crema y verde oliva, y un diseño que se adapta a móvil sin perder el ritmo editorial.

**Social media:** Sistemas de contenido para Instagram con una línea visual propia para cada nicho. / Cada nicho pide un tono distinto. Estas colecciones muestran cómo una misma retícula puede sentirse íntima, energética, aspiracional o espontánea según la tipografía, el color y la fotografía.

**Edición de video:** Reels verticales: ritmo, subtítulos y tipografía en movimiento. / Nueve formatos, nueve ritmos. De tutoriales y unboxing a voice over y piezas para e-commerce: edición pensada para retener, con subtítulos y tipografía integrados en la imagen.

### Servicios

**Hero:** Cuatro formas de hacer magia / Trabajamos cada disciplina por separado o como un sistema completo: de la identidad al empaque, del contenido a la pantalla.

**01 Identidad de marca**
- Frase: Logotipo, monograma, color y tipografía: el sistema que hace que tu marca se reconozca en cualquier lugar.
- Descripción: Partimos de quién eres y a quién quieres llegar para construir una identidad con concepto, no solo un logotipo bonito. El resultado es un sistema completo, coherente y fácil de aplicar.
- Incluye: Concepto creativo y moodboard · Logotipo y variaciones · Monograma o símbolo · Paleta de color y tipografía · Papelería y aplicaciones · Guía de uso de marca

**02 Diseño de empaques**
- Frase: Cajas, etiquetas y sistemas de línea que se ven tan bien en el estante como en una foto de producto.
- Descripción: El empaque es el primer contacto físico con tu marca. Diseñamos piezas que organizan bien la información, se sienten especiales en la mano y funcionan como familia cuando la línea crece.
- Incluye: Arquitectura de línea · Diseño de cajas y etiquetas · Troqueles listos para imprenta · Mockups de presentación · Adaptación a nuevas referencias

**03 Dirección de arte**
- Frase: La mirada que une fotografía, video y contenido para que todo lo que publica tu marca hable el mismo idioma.
- Descripción: Definimos cómo se ve y cómo se mueve tu marca en redes: moodboards, líneas gráficas, plantillas y edición de reels con ritmo, subtítulos y tipografía integrada.
- Incluye: Moodboards y dirección visual · Línea gráfica para redes · Plantillas para Instagram · Edición de video y reels · Guías para sesiones de foto

**04 Diseño digital**
- Frase: Landing pages y piezas digitales con la misma sensibilidad editorial que una pieza impresa.
- Descripción: Llevamos tu identidad a la pantalla: landing pages responsive, productos digitales como planners y journals, y recursos para campañas que convierten sin perder estética.
- Incluye: Landing pages y sitios web · Diseño responsive · Productos digitales · Presentaciones y documentos · Piezas para campañas

**Proceso:** 01 Escuchar — Una conversación para entender tu marca, tu público y lo que necesitas lograr. · 02 Explorar — Moodboard y concepto creativo: la dirección antes del diseño. · 03 Diseñar — Desarrollamos la propuesta y la afinamos contigo en rondas claras. · 04 Entregar — Archivos finales organizados y una guía para usarlos con confianza.

**Cierre:** ¿Tienes un proyecto en mente? / Cuéntame qué necesitas y te envío una propuesta a la medida de tu marca.

### Sobre mí

**Hero:** Hola, soy Leis / Diseñadora gráfica y directora creativa. Fundé Maga Studio para crear marcas con concepto, cuidadas hasta el detalle.

**Perfil:** Ocho años convirtiendo ideas en marcas. / Trabajo en comunicación visual, branding y desarrollo de identidades visuales para clientes internacionales. / Me especializo en crear conceptos creativos, sistemas gráficos y piezas de comunicación que combinan estrategia, estética y funcionalidad. Mi experiencia incluye diseño de packaging, materiales promocionales y contenido digital. / Como Canva Creator LATAM, sigo explorando nuevas formas de crear recursos visuales que inspiren, comuniquen y conecten a las marcas con sus audiencias. / xoxo, Leis

**Experiencia:**
- Maga Studio — Fundadora y directora creativa — Branding, packaging, dirección de arte y contenido digital para marcas de distintos países.
- Canva LATAM — Canva Creator — Creación de recursos visuales y plantillas para la comunidad de Canva en Latinoamérica.
- Clientes internacionales — Diseñadora gráfica freelance — Identidades visuales, empaques, materiales promocionales y contenido para redes.

**Habilidades:** Lo que aporto a un equipo o a una marca.
- Identidad de marca: Concepto creativo · Logotipos y monogramas · Sistemas gráficos · Guías de marca
- Packaging: Cajas y etiquetas · Troqueles · Mockups de producto
- Dirección de arte: Moodboards · Líneas gráficas para redes · Edición de reels
- Diseño digital: Landing pages · Productos digitales · Piezas para campañas

**Herramientas:** Oficio clásico, herramientas nuevas / Combino la suite de Adobe, Canva y CapCut con herramientas de inteligencia artificial generativa para explorar conceptos, generar recursos visuales, desarrollar propuestas y optimizar flujos de trabajo. Siempre con criterio de diseño, para lograr resultados coherentes con la identidad de cada marca.
Diseño: Illustrator, Photoshop, InDesign, Figma, Canva · Video y contenido: CapCut, Canva, Notion · IA generativa: Midjourney, Nano Banana, ChatGPT

**Cierre:** ¿Buscas una diseñadora para tu equipo o tu marca? / Escríbeme y conversemos sobre tu proyecto o tu vacante.

### Contacto

¡Hagamos magia juntos! / Qué bueno tenerte por aquí. Cuéntanos sobre tu marca y lo que quieres construir; leemos cada mensaje con calma y te respondemos personalmente.
Datos: Estudio hellomagastudio@gmail.com · Leis withloveleis@gmail.com · Instagram, Telegram, Fiverr · Medellín, Colombia — trabajamos con marcas de todo el mundo
Formulario: Inicia tu proyecto · Nombre · Correo electrónico · Marca o empresa · ¿Qué necesitas? · Cuéntanos sobre tu proyecto · Enviar mensaje · Al enviar aceptas que usemos tus datos solo para responder a tu mensaje.

**Decisión pendiente de voz:** el sitio mezcla “nosotros” (estudio) y “yo” (Leis). Definir cuándo se usa cada uno.

## 7. Cambios que quiero hacer

### 7.1 Escala tipográfica
Definir tamaños fijos por nivel. Propuesta de partida para discutir:

| Nivel | Uso | Fuente | Móvil | Escritorio |
|---|---|---|---|---|
| Display | Manifiesto, “Hablemos”, logo del pie | Serif | 52 px | 128–160 px |
| H1 | Título de página o de caso | Serif | 44 px | 96 px |
| H2 | Título de banda / sección | Serif | 36 px | 64 px |
| H3 | Nombre de proyecto, servicio, rol | Serif | 26 px | 36 px |
| Lead | Frase destacada o introducción | Sans | 18 px | 22 px |
| Cuerpo | Párrafos | Sans | 16 px | 17–18 px |
| Pequeño | Notas, categorías | Sans | 14 px | 14 px |
| Etiqueta | Mayúsculas espaciadas | Sans 500 | 12 px | 12 px |

### 7.2 Combinación serif + sans
- Serif solo para titulares y frases cortas (máximo 1–2 líneas).
- Textos largos en sans: párrafo “Acerca de”, “Solución visual” de cada caso y frase principal de cada servicio.
- Itálica serif solo para la palabra de acento (como “magia”).
- Decidir si las etiquetas siguen en mayúsculas espaciadas.

### 7.3 Cursor con la estrella
- Estrella de 8 puntas siguiendo al cursor (solo en computador; en celular no aplica).
- Decidir: color (terracota, lila o que cambie según el fondo), tamaño, si crece o gira sobre enlaces e imágenes, y si convive con la flecha normal o la reemplaza.
- Debe respetar a quien tiene activada la reducción de movimiento.

### 7.4 Organizar los proyectos
- Elegir qué proyectos entran, el orden y cuáles van destacados en el inicio (hoy: Champagne Pages, The Habit Base, Bare Skin).
- Sumar los proyectos de Fiverr.
- Definir categorías y filtros finales.
- Decidir si social media y video siguen como colecciones o se separan por cliente.

### 7.5 Imágenes en Drive
Estructura de carpeta:

```
maga-portafolio/
  01-nombre-proyecto/
    01-portada.jpg
    02-....jpg
    info.txt   (nombre, industria, categoría, año, cliente si se puede mostrar, contexto/concepto/solución)
  sobre-mi/
    foto-leis.jpg
    cv-leis.pdf
```

- JPG calidad máxima o PNG, en RGB/sRGB (no CMYK).
- Horizontales mínimo 2400 px de ancho (ideal 3000); verticales mínimo 1600 px.
- Una portada horizontal (16:9 o 4:3) y, si se puede, otra vertical (4:5).
- Videos en MP4 1080p.
- Comprimir en .zip y compartir como “Cualquier persona con el enlace”.

### 7.6 Corregir textos
Reescribir los textos de la sección 6 con mi voz.

## 8. Información que falta

- CV en PDF (activa el botón “Descargar CV”).
- Fechas de experiencia, estudios e idiomas.
- LinkedIn y/o Behance.
- Foto de alta resolución (la actual mide 541 px).
- Logo oficial de Maga Studio, si existe (hoy hay un wordmark tipográfico con la estrella).
- Confirmar el Instagram: el sitio actual enlaza @hellomagastudio a Fiverr; en el nuevo apunta a instagram.com/hellomagastudio.
- Testimonios reales, si los hay.
- ¿Versión en inglés con selector ES/EN? (útil para postulaciones internacionales).
