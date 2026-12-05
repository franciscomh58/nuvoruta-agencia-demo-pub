---
name: Nuvoruta
description: Cada viaje abre un mundo. Rutas dibujadas parada por parada, para viajeros y agentes.
colors:
  petrol: "#1f4e5f"
  petrol-deep: "#173c49"
  turq: "#2cb1a1"
  turq-strong: "#146d65"
  sand: "#f3e9d7"
  sand-deep: "#e3d3b5"
  coral: "#f28c6b"
  coral-strong: "#8e3b26"
  ink: "#2f3a40"
  muted: "#50636a"
  page: "#f8faf8"
  line: "#c5d6d5"
  on-petrol: "#d3e3e4"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  ui:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
  caption:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.35
  map-note:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.35
rounded:
  focus: "4px"
  control: "12px"
  card: "16px"
  pill: "999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  card-pad: "20px"
  grid-gap: "24px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "8px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.petrol-deep}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.petrol}"
    rounded: "{rounded.control}"
    padding: "8px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.sand}"
  button-danger:
    backgroundColor: "{colors.white}"
    textColor: "{colors.coral-strong}"
    rounded: "{rounded.control}"
    height: "44px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.white}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  note:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.petrol-deep}"
  map-stop:
    backgroundColor: "{colors.white}"
    textColor: "{colors.petrol}"
    rounded: "{rounded.pill}"
    size: "30px"
  map-stop-selected:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.white}"
    size: "38px"
  badge-published:
    textColor: "{colors.turq-strong}"
    rounded: "{rounded.pill}"
  badge-incomplete:
    textColor: "{colors.coral-strong}"
    rounded: "{rounded.pill}"
---

# Design System: Nuvoruta

La identidad vinculante vive en [identidad.md](identidad.md). Este documento registra lo que el build realmente implementa (tokens en `src/styles.css`, UI compartida en `src/app/ui`); donde difieren, aquí manda el código y la diferencia se anota.

## Overview

**Creative North Star: "La bitácora de viaje"**

El mapa con la ruta dibujada a mano es el protagonista y la fotografía inspira. Sobre un sistema de producto limpio (blanco cálido, petróleo, controles de 44 px) aparece una sola capa de cuaderno: notas color arena con borde petróleo y radios irregulares, trazos turquesa oscuro con un segundo trazo fino desfasado y paradas numeradas en círculos blancos. El cuaderno es el acento; la estructura es sobria y legible.

Viajero y agente comparten el mismo lenguaje visual con densidades distintas. El área de agente se distingue por la barra petróleo con la etiqueta «Modo agente», no por otra paleta. Se rechaza el portal de viajes de rejilla de ofertas: no hay precios, banners promocionales ni sellos de descuento.

**Key Characteristics:**
- Blanco cálido (#F8FAF8) y blanco dominan; petróleo para texto, navegación y CTA.
- Arena sólo en bandas de sección y notas de cuaderno.
- Ruta dibujada en turquesa oscuro (#146D65) con curva ilustrativa, nunca trazado de carretera.
- Coral reservado al halo de selección; coral fuerte para error e incompleto.
- Manrope en títulos, Inter en texto; cifras tabulares.
- Sombras suaves teñidas de petróleo; ninguna sombra dura.

## Colors

Una base fría y casi blanca, un petróleo profundo que sostiene la voz, y acentos de cuaderno (arena, turquesa, coral) usados con escasez.

### Primary
- **Petróleo** (#1F4E5F): titulares, CTA primario, botones secundarios con borde, contorno y número de las paradas, borde de las notas, barra del modo agente.
- **Petróleo profundo** (#173C49): hover del primario, texto dentro de notas arena, color de selección de texto.

### Secondary
- **Turquesa de ruta** (#146D65): el trazo del mapa, enlaces de texto (`.link`), anillo de foco, insignia «Publicada», estado «Sin cambios pendientes».
- **Turquesa claro** (#2CB1A1): sólo en el nodo final del isotipo del logo.

### Tertiary
- **Coral** (#F28C6B): halo de 3 px alrededor de la parada seleccionada y nodo de origen del isotipo. Nada más.
- **Coral fuerte** (#8E3B26): errores de formulario, insignia «Incompleta», alerta «Falta esto para publicar», botón de borrar. Fondo de apoyo #FBEEE9.

### Neutral
- **Blanco cálido** (#F8FAF8): fondo de página.
- **Blanco** (#FFFFFF): tarjetas, header público, controles.
- **Arena** (#F3E9D7): notas de cuaderno, bandas de sección (cotización), hover de botones secundarios, chips y enlaces de navegación.
- **Arena profunda** (#E3D3B5): `::selection`.
- **Tinta** (#2F3A40): texto de cuerpo.
- **Gris petróleo** (#50636A): texto secundario, placeholder, bordes de input y chip.
- **Línea** (#C5D6D5): bordes de tarjeta, divisores, separador punteado de ruta.
- **Sobre petróleo** (#D3E3E4): texto y borde secundarios sobre la barra petróleo.

### Named Rules
**La Regla del Coral Escaso.** Fuera del isotipo, el coral claro sólo marca «aquí estás» (la parada seleccionada). Nunca rellena botones, fondos ni texto. El coral fuerte comunica problema y siempre va acompañado de icono y texto.

**La Regla de la Arena con Borde.** Arena como recuadro siempre lleva borde petróleo de 1.5 px y radios irregulares; como banda de sección va a sangre completa y sin borde.

## Typography

**Display Font:** Manrope Variable (con system-ui)
**Body Font:** Inter Variable (con system-ui)

**Character:** Manrope geométrica y compacta da a los titulares la firmeza de una marca de mapas; Inter mantiene el itinerario y los formularios neutros y muy legibles.

### Hierarchy
Cada paso es un token de `@theme` en `src/styles.css` (`text-display`, `text-page-title`, `text-headline`, `text-headline-sm`, `text-ui`, `text-caption`); no se usan tamaños sueltos. En móvil cada titular baja un paso.

- **Display** (800, 2.5rem → 3rem → 3.75rem en base/sm/xl, 1.12, -0.025em): sólo el H1 del home.
- **Page title** (800, 2rem → 2.5rem, 1.12, -0.025em): H1 de página (explorador, detalle, panel, créditos) y la banda petróleo de cierre.
- **Headline** (700, 1.75rem → 2rem, 1.2, -0.02em): H2 de sección, también en el detalle.
- **Title** (700, 1.25rem, 1.3): títulos de tarjeta de ruta, de panel y de parada.
- **Body** (400, 1rem, 1.6): texto corrido, 36 a 52ch; bajadas en 1.125rem color gris petróleo. Cifras tabulares globales.
- **Label** (600, 0.875rem): etiquetas de campo, metadatos.
- **UI** (600, 0.9375rem): controles segmentados (Lista / Mapa, Mapa / Itinerario / Galería), enlaces de la barra del agente, cadena de lugares de la tarjeta.
- **Caption** (600, 0.8125rem): insignias, sellos («Modo agente», «Recorrido ilustrativo») y notas del mapa.
- El logotipo (1.6rem, 800) es una marca, no un paso de la escala.

### Named Rules
**La Regla del Petróleo Titular.** Todo h1 a h4 es Manrope en petróleo con `text-wrap: balance`. Sin mayúsculas sostenidas, sin tracking abierto, sin antetítulos sobre los titulares.

## Layout

Contenedor `.wrap` de 1280 px máximo con márgenes de 16 / 24 / 32 px (base, 640, 1024). Rejilla de 12 columnas en lg: el hero divide texto y foto 4:3; detalle y explorador ponen mapa y lista lado a lado y apilan en móvil con alternancia Mapa / Itinerario / Galería. Tarjetas de ruta en 1 / 2 / 3 columnas con 24 px de separación. Ritmo de sección de 80 px vertical (96 px en el hero lg). Header público sticky de 72 px; `scroll-padding-top` de 88 px. Todo control mide al menos 44 × 44 px.

## Elevation & Depth

Híbrido sobrio: las superficies se separan por borde de línea y una sombra ambiental teñida de petróleo; la elevación crece sólo en hover o en piezas flotantes.

### Shadow Vocabulary
- **Tarjeta** (`box-shadow: 0 1px 2px rgb(31 78 95 / 0.06), 0 10px 24px -14px rgb(31 78 95 / 0.22)`): reposo de `.card`.
- **Flotante** (`box-shadow: 0 2px 4px rgb(31 78 95 / 0.08), 0 18px 40px -18px rgb(31 78 95 / 0.35)`): hover de tarjeta de ruta y nota superpuesta del hero.
- **Parada** (`box-shadow: 0 2px 6px -2px rgb(31 78 95 / 0.5)`): círculo de parada sobre el mapa.

### Named Rules
**La Regla de la Nota Plana.** Las notas de cuaderno dentro del mapa no llevan sombra; se apoyan en el papel.

## Shapes

Dos familias. El producto usa esquinas suaves regulares: 12 px en controles, 16 px en tarjetas, píldora en chips e insignias. El cuaderno usa radios elípticos irregulares controlados (`18px 26px 15px 23px / 24px 15px 27px 17px` en `.note`, versión menor en `.nv-note`) y trazo de 1.5 px. Las paradas son círculos perfectos. El separador `.route-rule` es un guion de 10 px con hueco de 8 px. La fotografía va recortada a 4:3 dentro del radio de tarjeta.

## Components

### Buttons
Firmes y táctiles, sin adorno.
- **Shape:** esquinas suaves (12px), altura mínima 44 px, borde de 1.5 px.
- **Primary:** petróleo con texto blanco, 600, padding 8 × 20 px; icono a la derecha cuando avanza.
- **Hover / Focus:** hover a petróleo profundo en 180 ms; `:active` baja 1 px; foco con contorno turquesa de 2 px a 2 px.
- **Secondary:** blanco con borde y texto petróleo; hover arena. **Inverse:** blanco sobre petróleo. **Danger:** borde y texto coral fuerte. **Disabled:** opacidad 0.55.

### Chips
- **Style:** píldora blanca, borde gris petróleo 1.5 px, Inter 500 a 15px, 44 px de alto.
- **State:** hover arena con borde petróleo; `aria-pressed="true"` rellena de petróleo con texto blanco 600.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** blanco.
- **Shadow Strategy:** sombra de tarjeta en reposo, flotante en hover.
- **Border:** 1 px línea.
- **Internal Padding:** 20 px. La tarjeta de ruta: imagen 4:3, título, días · estilo · inicio con iconos de 16 px, cadena de paradas con «→», y «Ver ruta» con flecha que avanza 4 px en hover. Sin precio.

### Inputs / Fields
- **Style:** blanco, borde gris petróleo 1.5 px, 12 px de radio, 44 px de alto, etiqueta encima en 14px 600.
- **Focus:** contorno turquesa de 2 px; hover borde petróleo.
- **Error / Disabled:** borde coral fuerte de 2 px y mensaje con icono de alerta en coral fuerte.

### Navigation
Header público blanco y sticky con borde inferior de línea: logo, enlaces Inter 600 en tinta (hover petróleo sobre arena, activo subrayado de 2 px) y «Acceso para agentes» como botón secundario. En móvil, botón de menú de 44 px y panel desplegado con `rise-in`. El área de agente usa barra petróleo con logo invertido y la píldora «Modo agente» en sobre petróleo.

### Notas de cuaderno
Recuadro arena, borde petróleo 1.5 px, radios irregulares, texto petróleo profundo. Se usa para avisos de demostración, la etiqueta «Recorrido ilustrativo» del mapa y la nota superpuesta del hero. En el mapa (`.nv-note`): 13px 600, icono SVG de 15 px, se abre del lado contrario a la parada vecina.

### Mapa de rutas dibujadas
Base Esri Light Gray sin etiquetas con filtro sepia 0.18. Trazo principal turquesa oscuro de 3 px (4 px activo), extremos redondeados, en arcos alternos por tramo; segundo trazo de 1.5 px al 70 % desplazado 2 × 3 px. Paradas: círculo blanco de 30 px, borde petróleo 2.5 px, número Manrope 700; seleccionada 38 px rellena de petróleo con halo coral de 3 px. Nodos a menos de 34 px se separan y una guía punteada petróleo los une a su punto real. El trazo se dibuja una vez en 650 ms. Mapa y lista están sincronizados y el mapa siempre muestra «Recorrido ilustrativo».

### Insignias de estado
Píldora con borde `currentColor` de 1.5 px, 13px 600, con icono: Publicada (turquesa oscuro sobre #EEF7F5), Borrador (gris petróleo, borde punteado), Incompleta (coral fuerte sobre #FBEEE9).

## Do's and Don'ts

### Do:
- **Do** usar petróleo (#1F4E5F) para todo CTA primario y titular, y turquesa oscuro (#146D65) sólo para el trazo, enlaces, foco y estado publicado.
- **Do** dibujar cada ruta con el trazo doble (3 px + 1.5 px desfasado) y paradas numeradas en círculo blanco con borde petróleo.
- **Do** acompañar cualquier mapa con la nota «Recorrido ilustrativo» y con una lista equivalente sincronizada.
- **Do** usar los iconos de `src/app/ui/icon.ts`: una familia outline, trazo 1.75, terminales redondeadas.
- **Do** mantener controles de 44 × 44 px y foco turquesa de 2 px visible.
- **Do** limitar el movimiento a 180 ms en estados, 280 ms en entradas y 650 ms en el trazo inicial, con `cubic-bezier(0.16, 1, 0.3, 1)`, y respetar `prefers-reduced-motion`.

### Don't:
- **Don't** mostrar precios, ofertas, banners promocionales ni el verbo «reservar».
- **Don't** usar coral claro como relleno, texto o botón; es sólo el halo de selección.
- **Don't** poner antetítulos en mayúsculas ni tracking abierto sobre los titulares.
- **Don't** usar sombras duras desplazadas ni sombras negras; toda sombra es petróleo translúcido.
- **Don't** usar la arena como recuadro sin su borde petróleo, ni dar radios irregulares a tarjetas o botones: la irregularidad es exclusiva de las notas.
- **Don't** indicar estado sólo con color: insignias y errores llevan icono y texto.
