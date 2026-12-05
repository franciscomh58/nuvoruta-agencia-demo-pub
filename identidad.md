# Nuvoruta — Identidad visual y sistema de diseño

**Versión:** 1.0 · **Fecha:** 16 de noviembre de 2026  
**Proyecto:** Demo de plataforma de viajes para viajeros y agentes  
**Estado:** Guía creativa y de implementación. Logotipo y activos gráficos pendientes de producción y validación final.

---

## 1. Esencia de marca

| Elemento | Definición |
|---|---|
| **Nombre** | **Nuvoruta** |
| **Eslogan principal** | **Cada viaje abre un mundo.** |
| **Idea detrás del nombre** | Evocación de «nueva ruta»: descubrir, conectar destinos y comenzar otra historia. |
| **Categoría** | Plataforma digital para explorar viajes y diseñar rutas. |
| **Personalidad** | Moderna, aventurera, accesible, cercana y confiable. |
| **Promesa** | Hacer que imaginar, entender y organizar un recorrido sea tan sencillo como explorarlo. |
| **Diferenciador visual** | Mapas interactivos con rutas de aspecto ilustrado, inspiradas en trazos de cuaderno de viaje, pero precisas y fáciles de usar. |
| **Públicos** | Viajeros que descubren rutas y agentes que las crean, editan y presentan. |

### Manifiesto breve

Los viajes comienzan antes de salir: cuando aparece una idea, se descubre un destino o se imagina una nueva ruta. Nuvoruta convierte esa curiosidad en recorridos claros, atractivos y fáciles de explorar. La tecnología facilita el viaje; la aventura sigue siendo protagonista.

### Tres principios innegociables

1. **Claridad antes que decoración.** La interfaz debe ser legible y comprensible incluso sin conocer la plataforma.
2. **Exploración con dirección.** Las fotografías inspiran y el mapa explica cómo se conectan los destinos.
3. **Una marca, dos experiencias.** Viajero y agente comparten lenguaje visual; sus herramientas y niveles de complejidad son distintos.

---

## 2. Logotipo y firma de marca

### Concepto elegido: «La N que se convierte en ruta»

- **Logotipo:** palabra `nuvoruta` en minúsculas, con trazo sans serif redondeado, estable y contemporáneo.
- **Isotipo:** una **N** geométrica formada por un recorrido continuo y dos nodos discretos —origen y destino—. La referencia a una ruta debe reconocerse sin recurrir a un avión o a una brújula literal.
- **Estilo:** pocas curvas, geometría limpia, remates suaves; evitar aspecto infantil, trazos temblorosos excesivos y efectos 3D.
- **Eslogan:** acompañante opcional; no debe formar parte inseparable del logotipo.

### Composiciones oficiales previstas

| Variante | Uso |
|---|---|
| **Principal horizontal** | Isotipo a la izquierda + `nuvoruta`. Cabecera del sitio, pie de página, propuestas y presentaciones. |
| **Compacta** | Solo isotipo N. Favicon, avatar, botón de inicio de mapa, app icon. |
| **Vertical** | Isotipo arriba + logotipo abajo. Portadas y piezas de campaña. |
| **Monocromática** | Todo en azul petróleo o blanco. Fondos complejos, impresión sencilla, restricciones técnicas. |
| **Con eslogan** | Logotipo + «Cada viaje abre un mundo.». Hero de campañas y presentación institucional; no usar en espacios reducidos. |

### Reglas de uso

- **Zona de protección:** dejar alrededor del logo una distancia mínima igual a la altura de la letra `n` del logotipo.
- **Tamaño mínimo orientativo:** logotipo horizontal de **120 px** de ancho en interfaces digitales; isotipo de **24 × 24 px**, sujeto a pruebas de reconocimiento.
- **Fondo preferido:** blanco, marfil o azul petróleo con versión invertida.
- **No hacer:** deformar, rotar, agregar sombras pesadas, usar degradados dentro del logo, estirar el espaciado tipográfico o colocarlo sobre fotografía sin una zona de contraste.
- **El mapa puede ser ilustrado; el logotipo debe permanecer nítido y consistente.**

### Boceto técnico del isotipo (no es arte final)

El siguiente SVG sirve como **punto de partida editable**, no sustituye la revisión óptica de un diseñador:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Isotipo conceptual Nuvoruta">
  <rect width="64" height="64" rx="16" fill="#1F4E5F"/>
  <path d="M16 46V18L48 46V18" fill="none" stroke="#FFFFFF"
        stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="16" cy="46" r="4.5" fill="#F28C6B" stroke="#1F4E5F" stroke-width="1.5"/>
  <circle cx="48" cy="18" r="4.5" fill="#2CB1A1" stroke="#1F4E5F" stroke-width="1.5"/>
</svg>
```

**Entregables gráficos a producir:** `logo-horizontal.svg`, `logo-vertical.svg`, `logo-mono.svg`, `isotipo.svg`, `favicon.svg`, `icon-192.png`, `icon-512.png` y versiones sobre fondo claro/oscuro. Evitar rasterizar el logotipo principal.

---

## 3. Paleta cromática

La identidad combina confianza (azul), frescura (turquesa), calidez (arena) y energía aventurera (coral). **No utilizar todos los acentos al mismo tiempo:** los elementos interactivos deben seguir una jerarquía clara.

### Colores de marca

| Token | HEX | Función |
|---|---|---|
| **Azul petróleo — principal** | `#1F4E5F` | Identidad, encabezados, CTA principal, navegación, iconos. |
| **Turquesa — acento** | `#2CB1A1` | Detalles decorativos, selección visual, destacados secundarios. |
| **Turquesa oscuro — interactivo** | `#146D65` | Enlaces, ruta activa, foco, iconos funcionales sobre blanco. |
| **Arena — soporte** | `#F3E9D7` | Bloques cálidos, superficies editoriales, paneles del mapa. |
| **Coral — acento** | `#F28C6B` | Señales de descubrimiento, ilustraciones, hitos visuales. |
| **Coral oscuro — funcional** | `#8E3B26` | Texto e indicadores con significado sobre fondos claros. |
| **Grafito — texto** | `#2F3A40` | Texto principal y etiquetas. |
| **Gris pizarra — secundario** | `#50636A` | Metadatos, subtítulos y ayuda contextual. |
| **Blanco** | `#FFFFFF` | Superficies, fondos de tarjetas y contenido. |
| **Blanco cálido** | `#F8FAF8` | Fondo general de la app. |
| **Borde suave** | `#C5D6D5` | Separadores decorativos, bordes no esenciales. |

### Proporción recomendada

- **60 %** fondos blancos y blanco cálido.
- **25 %** azul petróleo y grafito (texto, navegación, CTA).
- **10 %** arena y superficies de apoyo.
- **5 %** turquesa/coral para acentos y narrativa visual.

No es una regla matemática; su objetivo es evitar pantallas saturadas.

### Contraste y accesibilidad

- **Texto grafito sobre blanco:** contraste aproximado **11.67:1**.
- **Texto blanco sobre azul petróleo:** contraste aproximado **9.08:1**.
- **Texto blanco sobre turquesa oscuro:** contraste aproximado **6.17:1**.
- **Texto blanco sobre turquesa claro `#2CB1A1`:** **2.65:1**, insuficiente para texto normal: **no utilizar** esa combinación.
- **Texto blanco sobre coral `#F28C6B`:** **2.40:1**, insuficiente para texto normal: **no utilizar** esa combinación.
- **Turquesa y coral claros** funcionan como colores decorativos; para enlaces, contornos de controles e indicadores relevantes usar las variantes oscuras.
- Nunca depender exclusivamente del color para indicar estado de rutas, errores o selección; usar texto, iconos y patrones adicionales.
- Objetivo de conformidad visual: **WCAG 2.2 AA**; comprobar cada composición final, incluidos estados hover, focus y disabled.

---

## 4. Tipografía

| Uso | Familia sugerida | Peso | Criterio |
|---|---|---|---|
| **Títulos y marca textual** | **Manrope** | 600–800 | Moderna, amistosa, con presencia. Ajustar ópticamente el logotipo si se usa como base. |
| **Interfaz, formularios y lectura** | **Inter** | 400–600 | Excelente legibilidad a diversos tamaños. |
| **Anotaciones ilustradas** | Sin tercera fuente por defecto | — | Simular notas de cuaderno mediante líneas, recuadros y símbolos; una fuente manuscrita solo como recurso excepcional y decorativo. |

### Escala tipográfica inicial

| Componente | Escritorio | Móvil | Interlineado |
|---|---|---|---|
| Hero | 48–60 px | 34–40 px | 1.08–1.15 |
| H1 de página | 36–44 px | 30–34 px | 1.15 |
| H2 de sección | 26–32 px | 24–28 px | 1.2 |
| H3 y título de tarjeta | 18–22 px | 18–20 px | 1.3 |
| Cuerpo | 16–18 px | 16 px | 1.5–1.65 |
| Metadato | 14 px | 14 px | 1.4 |
| Botón / control | 14–16 px | 16 px | 1.2 |

- Priorizar frases cortas y composición fluida; limitar el ancho de lectura de párrafos a **60–75 caracteres**.
- Reservar tipografías manuscritas para ilustraciones sin información indispensable.
- Evitar texto esencial directamente sobre fotografía sin capa de contraste.

---

## 5. Dirección fotográfica e ilustración

### Fotografía

**Fotografía humana, luminosa y auténtica**, con destinos, paisajes, experiencias, gastronomía y momentos en movimiento. Mostrar variedad de viajeros sin recurrir siempre a fotografías de lujo, poses publicitarias o panoramas imposibles.

**Preferir:** luz natural, colores reales, sensación de escala, puntos de interés reconocibles, personas interactuando con el entorno.  
**Evitar:** filtros excesivos, saturación artificial, collages densos, monumentos representados en países incorrectos, imágenes engañosas sobre los destinos ofrecidos.

- Hero: una imagen dominante con espacio negativo para el texto o un bloque de texto fuera de la imagen.
- Tarjetas: relación **4:3** o **3:2** constante por listado.
- Detalle de ruta: portada **16:9**, galería complementaria y mapa como visualización principal del itinerario.
- Incluir texto alternativo que describa la escena y el destino cuando sea informativo.

### Ilustración

- Lenguaje **sketch controlado**: dibujos rápidos pero bien construidos, sin ruido visual.
- Trazos con remates redondeados, curvas suaves e imperfección mínima.
- Iconos de mochila, montaña, ola, comida, cultura y hospedaje en una misma familia gráfica.
- El color coral destaca momentos especiales; el turquesa oscuro ayuda a identificar elementos interactivos.
- Las ilustraciones **acompañan** al mapa, pero no sustituyen nombres, horarios ni indicaciones.

---

## 6. Sistema de mapas: «rutas dibujadas»

Este es el principal elemento reconocible de Nuvoruta: **un mapa vivo que cuenta un viaje**, como si una ruta se dibujara en un cuaderno, sin sacrificar ubicación, navegación ni comprensión.

### Dos capas complementarias

1. **Capa geográfica:** base cartográfica simplificada, ubicación real de ciudades/paradas y referencias suficientes para orientar al usuario.
2. **Capa narrativa:** línea de recorrido con apariencia ilustrada, paradas numeradas, iconos de experiencias, pequeñas notas y animación de dibujo inicial.

**Regla crítica:** si una línea ilustrada simplifica el trayecto y no coincide con carreteras o rutas reales, debe etiquetarse como **«recorrido ilustrativo»**. No presentarla como instrucción de navegación, tiempo de traslado ni trayectoria exacta.

### Gramática visual del mapa

| Elemento | Tratamiento sugerido |
|---|---|
| **Base** | Marfil / gris muy claro; límites y relieve discretos; nombres de lugares imprescindibles. |
| **Ruta principal** | Trazo turquesa oscuro `#146D65`, **3 px** en reposo; hasta **4 px** al seleccionar. Extremos redondeados. |
| **Ruta alternativa** | Trazo azul petróleo o punteado; mostrar leyenda explícita y no depender solo del color. |
| **Paradas** | Círculos numerados con contorno fuerte o pines tipo boceto; etiquetas legibles. |
| **Origen y destino** | Tratamiento distinguible con icono de inicio/bandera y texto; nunca solo un cambio de color. |
| **Experiencias** | Pictogramas mínimos: playa, senderismo, cultura, gastronomía, hospedaje. |
| **Conexión larga** | Curva limpia con un arco discreto y, opcionalmente, icono de transporte; sin inventar trayectos reales. |
| **Nota editorial** | Etiqueta breve: «Día 2 · Cenotes», «Parada gastronómica». |
| **Ruta seleccionada** | Mayor grosor + resaltado y panel asociado visible. |
| **Estados** | Borrador, publicado, incompleto y error con texto e icono, nunca únicamente color. |

### Comportamientos esenciales

**Para el viajero:**

1. Explora una ruta desde un mapa y una lista sincronizados.
2. Selecciona una parada y se abre una ficha con nombre, día, foto y descripción.
3. Cambia entre «mapa», «itinerario por día» y, cuando proceda, «galería».
4. Puede comparar rutas o solicitar cotización **sin tener que aprender a editar**.

**Para el agente:**

1. Crea una ruta y añade destinos desde búsqueda o directamente en el mapa.
2. Reordena paradas en un listado visible; el trazo se actualiza.
3. Edita cada parada: día, actividad, notas, transporte y duración estimada (si el dato existe).
4. Guarda como borrador, obtiene vista previa de viajero y publica cuando corresponde.
5. Tiene indicadores claros de contenido incompleto, cambios sin guardar y errores.

### Reglas de interacción y acceso

- Todos los elementos clicables del mapa tendrán alternativa accesible en **lista**.
- Selección desde la lista enfoca la parada del mapa; selección desde el mapa resalta su ficha asociada.
- No obligar a arrastrar para ordenar: incluir botones **«Mover arriba / abajo»**.
- Soporte para teclado, foco visible y lectores de pantalla; controles táctiles de al menos **44 × 44 px**.
- Animación inicial del dibujo: **400–800 ms** como orientación visual, con opción de movimiento reducido; **no** retrasar el acceso al contenido.
- Evitar múltiples etiquetas que se solapen; agrupar o simplificar por nivel de zoom.
- El mapa no reemplaza la información escrita del itinerario.

### Ejemplo editorial (solo datos de muestra)

**Ruta: Sabores y playas del sureste**  
Ciudad de México → Mérida → Valladolid → Tulum  
Paradas ilustradas: gastronomía → historia → cenotes → playa.

La línea cuenta una historia visual; los tiempos, precios y disponibilidad deben derivarse de datos reales o etiquetarse explícitamente como simulados dentro del demo.

---

## 7. Diseño de interfaz compartido

### Geometría y composición

| Token | Valor de referencia | Uso |
|---|---|---|
| Grid base | **8 px** | Espaciado y ritmo general. |
| Espacios | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 px | Separaciones coherentes. |
| Radio de tarjetas | **16 px** | Superficies y paneles. |
| Radio de controles | **10–12 px** | Inputs, filtros y botones. |
| Botones pill | **999 px** | Chips de filtros, etiquetas no invasivas. |
| Contenedor de contenido | **1200–1280 px** máximo | Legibilidad en escritorio. |
| Altura mínima de controles | **44 px** | Comodidad táctil y accesibilidad. |
| Sombra de tarjeta | Muy suave | Separar superficies sin estética de dashboard pesado. |
| Borde interactivo | 1–2 px, contraste verificable | Definir claramente áreas clicables. |

### Componentes base

- **Header público:** logo, explorar rutas, destinos, cómo funciona, acceso para agentes; buscador visible en contexto.
- **Botón principal:** fondo azul petróleo, texto blanco, icono opcional de flecha; mismo estilo para una única acción principal por bloque.
- **Botón secundario:** blanco con borde visible y texto azul petróleo.
- **Links:** turquesa oscuro subrayado o con una señal visual adicional; no depender del color.
- **Chips de filtros:** compactos, seleccionados con texto y marca de verificación.
- **Tarjeta de viaje:** imagen, destino/ruta, duración, estilo, desde dónde inicia, precio **solo si está sustentado** y CTA «Ver ruta».
- **Formulario:** etiqueta persistente, ayuda breve, validación junto al campo y mensajes específicos.
- **Panel contextual de mapa:** ficha flotante o lateral según pantalla; cierre, regreso y foco previsibles.
- **Modales:** reservarlos para confirmaciones y tareas cortas. Para edición prolongada del agente, preferir panel o pantalla.
- **Estados vacíos:** ilustración mínima + explicación + siguiente acción útil.
- **Estados de carga:** esqueletos de tarjetas/mapa con tamaño estable; evitar saltos de layout.
- **Errores:** explicar lo ocurrido y cómo recuperarse; no depender de un toast efímero.

### Estados obligatorios para componentes

Definir **default, hover, focus-visible, active/selected, loading, empty, error, success y disabled** según corresponda. Los estados importantes deben ser perceptibles sin animación ni distinción de colores.

---

## 8. Experiencia del viajero vs. experiencia del agente

La marca es una, pero la densidad de la interfaz cambia según el trabajo que se realiza.

| Aspecto | Viajero | Agente |
|---|---|---|
| **Objetivo** | Descubrir y entender un viaje. | Construir y presentar un viaje. |
| **Tono visual** | Inspirador, fotográfico, espacioso. | Operativo, organizado, visual. |
| **Mapa** | Recorrido ilustrado fácil de explorar. | Recorrido editable con controles y validaciones. |
| **Acción primaria** | «Explorar rutas», «Ver itinerario» o «Solicitar cotización». | «Crear ruta», «Guardar borrador» o «Publicar». |
| **Densidad** | Baja a media; destacar contenido y experiencias. | Media; mostrar datos útiles sin saturar. |
| **Navegación** | Por destinos, intereses y recorridos. | Por rutas, borradores, edición y vista previa. |
| **Ayuda** | Contextual, lenguaje cotidiano. | Etiquetas funcionales, validación, feedback de cambios. |

### Referencias de composición

**Home pública:** hero fotográfico + búsqueda intuitiva + rutas destacadas + vista previa del mapa ilustrado + categorías de experiencias + llamada a explorar.

**Detalle de ruta:** encabezado con nombre/duración + mapa ilustrado y paradas + itinerario por día + experiencias/fotografías + CTA consistente.

**Editor de agente (escritorio):** panel lateral de paradas y propiedades + mapa central editable + barra superior de acciones y estado de guardado; vista previa como viajero.

**Editor de agente (móvil):** priorizar lista de paradas y edición por etapas; alternar a mapa. No intentar copiar sin cambios el layout de tres paneles del escritorio.

---

## 9. Iconografía y microinteracciones

### Iconografía

- Familia única de iconos **outline**, grosor aproximado **1.75–2 px**, terminales redondeadas.
- Tamaños principales: **16, 20 y 24 px**; mapas pueden utilizar pictogramas más visibles cuando sea necesario.
- Reservar iconos de relleno para estados activos o categorías ilustrativas coherentes.
- Evitar mezclar iconos 3D, emojis, glifos ultrafinos e ilustraciones a mano en un mismo componente.
- Los iconos sin texto deben llevar etiqueta accesible; los puramente decorativos, ocultarse del lector de pantalla.

### Movimiento

- **Microinteracciones:** 150–250 ms (hover, selección, pequeños cambios).
- **Paneles y fichas:** 200–350 ms con entrada/salida sin sobresaltos.
- **Trazo inicial de ruta:** 400–800 ms, una vez por contexto, sin bloquear información.
- **Easing:** suave y natural; evitar rebotes repetitivos.
- Respetar `prefers-reduced-motion: reduce`: omitir trazado animado y transiciones no esenciales.

---

## 10. Voz visual y microcopy

**Tono:** claro, optimista, aventurero y sin exageraciones. Se habla de descubrir y planear, no de «la mejor oferta del universo». Evitar tecnicismos de mapas cuando la persona solo quiere explorar un recorrido.

| Contexto | Texto recomendado |
|---|---|
| Hero | **Cada viaje abre un mundo.** |
| Bajada del hero | «Descubre rutas, explora destinos y encuentra experiencias para tu próxima aventura». |
| Buscador | «¿A dónde te gustaría ir?» |
| CTA público | «Explorar rutas» |
| Explorador | «Descubre el camino, parada por parada». |
| Tarjeta | «Ver ruta» |
| Ficha de parada | «Día 2 · Explora Valladolid». |
| CTA de consulta | «Solicitar cotización» |
| Entrada del agente | «Diseña un recorrido que inspire». |
| Editor | «Agrega tu primera parada». |
| Guardado correcto | «Tu ruta está guardada». |
| Error de guardado | «No pudimos guardar los cambios. Intenta de nuevo». |
| Vista previa | «Ver como viajero». |

**Regla editorial:** para el público general, **«ruta»** e **«itinerario»**; para el agente, también **«parada»**, **«borrador»** y **«publicación»**. No mezclar «reservar» con «solicitar cotización» si el demo aún no tiene reservas reales.

---

## 11. Tokens listos para implementar

Estos valores son una **base inicial**, no sustituyen las pruebas de componentes y los ajustes responsive.

```css
:root {
  /* Marca */
  --brand-primary: #1F4E5F;
  --brand-turquoise: #2CB1A1;
  --brand-turquoise-strong: #146D65;
  --brand-sand: #F3E9D7;
  --brand-coral: #F28C6B;
  --brand-coral-strong: #8E3B26;

  /* Superficies y contenido */
  --surface-page: #F8FAF8;
  --surface-card: #FFFFFF;
  --surface-warm: #F3E9D7;
  --text-primary: #2F3A40;
  --text-secondary: #50636A;
  --text-on-brand: #FFFFFF;
  --border-subtle: #C5D6D5;
  --border-control: #50636A;
  --link: #146D65;
  --focus-ring: #146D65;

  /* Tipografía */
  --font-heading: "Manrope", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;

  /* Layout */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --radius-control: 12px;
  --radius-card: 16px;
  --radius-pill: 999px;
  --container-max: 1280px;
  --touch-target: 44px;

  /* Mapa ilustrado */
  --map-route: #146D65;
  --map-route-alternative: #1F4E5F;
  --map-route-width: 3px;
  --map-route-width-active: 4px;
  --map-stop-fill: #FFFFFF;
  --map-stop-stroke: #1F4E5F;
  --map-note-surface: #F3E9D7;

  /* Movimiento */
  --motion-fast: 180ms;
  --motion-medium: 280ms;
  --motion-route: 650ms;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Reglas rápidas para el equipo

- **CTA principal:** `--brand-primary` con texto blanco.
- **Enlace o foco funcional:** `--brand-turquoise-strong` sobre superficies claras.
- **Nunca colocar texto blanco sobre** `--brand-turquoise` **ni** `--brand-coral`.
- **Tarjetas:** blancas, radio 16 px, sombra discreta opcional y jerarquía clara de título, metadatos y acción.
- **Mapa:** la selección debe reflejarse también en la lista; el trazo animado nunca debe ser la única forma de conocer una ruta.

---

## 12. Aplicaciones de marca

| Pieza | Dirección |
|---|---|
| **Landing page** | Fotografía dominante, H1 claro, CTA fuerte y adelanto del mapa interactivo. |
| **Buscador de viajes** | Filtros sencillos, tarjetas consistentes y alternancia lista/mapa. |
| **Mapa de itinerario** | Base geográfica discreta con recorrido ilustrado, paradas numeradas y ficha contextual. |
| **Panel de agente** | Mismo color y tipografía; mayor densidad, controles explícitos y guardado visible. |
| **Vista compartible** | Portada, resumen, mapa, días, actividades y CTA de contacto; fácil de leer en móvil. |
| **Redes sociales / portafolio** | Fotografía + trazo de ruta + frase breve; no recargar con información. |
| **Favicon / ícono de app** | Isotipo N de ruta sobre azul petróleo; sin eslogan. |

---

## 13. Criterios para aprobar diseños

Antes de dar por terminada una pantalla, verificar:

- [ ] Se identifica visualmente como Nuvoruta sin necesidad de mostrar un avión o una maleta.
- [ ] La acción principal es evidente en los primeros segundos.
- [ ] La jerarquía visual se mantiene en móvil, tablet y escritorio.
- [ ] El usuario sabe si está **explorando** o **editando** una ruta.
- [ ] El mapa y el itinerario escrito muestran las mismas paradas y el mismo orden.
- [ ] Las líneas del mapa no se presentan como una navegación exacta si son ilustrativas.
- [ ] Hay suficiente contraste en textos, enlaces, bordes relevantes, pines y foco.
- [ ] Ningún estado depende solo del color o de una animación.
- [ ] El mapa cuenta con una alternativa en lista y sus acciones son accesibles por teclado.
- [ ] Los estados vacíos, de error y de guardado están resueltos.
- [ ] Las imágenes están optimizadas y poseen textos alternativos adecuados.
- [ ] La interfaz no promete una reservación o precio real si el demo aún no implementa esa función.

---

## 14. Decisiones cerradas y pendientes

### Decisiones de identidad definidas

- Marca: **Nuvoruta**.
- Eslogan: **Cada viaje abre un mundo.**
- Posicionamiento: **moderna, aventurera y accesible**.
- Diferenciador: **mapas interactivos de estilo dibujo rápido / sketch controlado**.
- Experiencias: **viajero** y **agente**, con identidad compartida y funcionalidades diferentes.
- Paleta base, familias tipográficas y reglas de interfaz consignadas en este documento.

### Pendientes antes de una publicación comercial

1. Diseñar y validar el **logotipo vectorial definitivo** y sus variantes; el SVG anterior es conceptual.
2. Prototipar el mapa con datos reales o explícitamente simulados; validar cartografía, atribuciones y licencia del proveedor elegido.
3. Probar contrastes, interacción con teclado y movimiento reducido en componentes finales.
4. Verificar **disponibilidad de marca** y posibles semejanzas ante el **IMPI** (la búsqueda preliminar no equivale a aprobación registral), y revisar dominio/redes antes de uso comercial.
5. Definir la extensión real del demo: exploración, edición de rutas, publicación, cotización y/o reserva simulada.

---

**Síntesis visual:** *Una bitácora de viaje digital: fotografía para inspirar, mapas ilustrados para descubrir y una interfaz clara para convertir ideas en rutas.*
