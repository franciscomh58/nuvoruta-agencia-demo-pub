# Nuvoruta · Recursos de marca

La identidad está definida en [identidad.md](../../identidad.md): «La N que se convierte en ruta» y la palabra `nuvoruta`. **El isotipo es un boceto conceptual (§2), no arte final**, y estas exportaciones no cambian ese estado.

Maestros utilizados:

- Símbolo: [public/favicon.svg](../../public/favicon.svg), con la misma geometría que el SVG de `identidad.md` §2.
- Logo horizontal: el componente [src/app/ui/logo.ts](../../src/app/ui/logo.ts), con sus variantes normal e inversa.

## Vista previa

![Variantes de Nuvoruta sobre blanco, arena y petróleo](variantes.png)

La hoja lleva fondo para mostrar el contraste; los archivos individuales son transparentes.

## Archivos y dimensiones

Todos están en [public/logos/nuvoruta/](../../public/logos/nuvoruta/).

| Variante | Archivos | SVG / proporción | PNG | Fondo recomendado |
|---|---|---|---|---|
| Logo principal | [SVG](../../public/logos/nuvoruta/nuvoruta-principal.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-principal.png) | 278 × 64 / 139:32 | 1760 × 405 | Blanco, blanco cálido y arena |
| Logo claro | [SVG](../../public/logos/nuvoruta/nuvoruta-claro.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-claro.png) | 278 × 64 / 139:32 | 1760 × 405 | Azul petróleo |
| Logo monocromático | [SVG](../../public/logos/nuvoruta/nuvoruta-monocromo.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-monocromo.png) | 278 × 64 / 139:32 | 1760 × 405 | Claro; una tinta petróleo |
| Símbolo principal | [SVG](../../public/logos/nuvoruta/nuvoruta-simbolo-principal.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-simbolo-principal.png) | 64 × 64 / 1:1 | 1024 × 1024 | Claro |
| Símbolo claro | [SVG](../../public/logos/nuvoruta/nuvoruta-simbolo-claro.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-simbolo-claro.png) | 64 × 64 / 1:1 | 1024 × 1024 | Azul petróleo |
| Símbolo monocromático | [SVG](../../public/logos/nuvoruta/nuvoruta-simbolo-monocromo.svg) · [PNG](../../public/logos/nuvoruta/nuvoruta-simbolo-monocromo.png) | 64 × 64 / 1:1 | 1024 × 1024 | Claro; una tinta petróleo |

Los SVG son autónomos: sin fuentes, scripts ni recursos externos. Las composiciones vertical y con eslogan previstas en la identidad no se entregan: no existe un maestro.

## Derivaciones

- **Palabra:** Manrope 800 convertida a trazados con el tamaño, espaciado y línea base medidos en la cabecera real de la aplicación. No se redibujaron letras.
- **Claro:** los colores de la variante `inverse` de la aplicación; conserva coral y turquesa.
- **Monocromático:** derivación nueva de la variante prevista en la identidad. Lo blanco y los nodos de color pasan a transparente; el resto es petróleo.

## Colores y uso

| Color | Valor |
|---|---|
| Azul petróleo | `#1F4E5F` |
| Blanco | `#FFFFFF` |
| Coral (nodo de origen) | `#F28C6B` |
| Turquesa (nodo de destino) | `#2CB1A1` |

Blanco y petróleo contrastan 9,08:1. Coral y turquesa son acentos: no deben usarse como texto pequeño sobre blanco.

Normas existentes (`identidad.md` §2): espacio libre igual a la altura de la `n`; ancho mínimo orientativo de 120 px para el logo y 24 × 24 px para el símbolo; no deformar, rotar, sombrear, aplicar degradados ni colocarlo sobre fotografía sin zona de contraste.

Recomendación de aplicación nueva: usar SVG en web y reservar los PNG para documentos y presentaciones.

## Símbolo en tamaños pequeños

![Símbolo a 16, 24, 32, 48 y 64 px](simbolo-tamanos.png)

La hoja muestra los tamaños reales. A 16 px se reconoce la N, pero los nodos casi se pierden; a 24 px ya se distinguen. No se preparó una versión óptica.

## Favicon e integración

[public/favicon.svg](../../public/favicon.svg) sigue enlazado en `src/index.html` y no se modificó. No hay ICO, Apple Touch ni iconos de 192 y 512 px.

La aplicación dibuja el logo con su propio componente; estos archivos están disponibles en `/logos/nuvoruta/` del build, pero ninguna pantalla los usa. La integración no formó parte del encargo.

## Procedencia y licencias

Símbolo conceptual y paleta: guía de identidad del proyecto. Lettering: [Manrope](https://github.com/sharanda/manrope), SIL Open Font License 1.1, incluida como dependencia `@fontsource-variable/manrope`. PNG y hojas de vista previa: rasterizaciones de los SVG, sin IA.

No se asigna una licencia pública a la marca ni al código, y no se acredita registro ni exclusividad. Fotografías y mapas: ver [paquete de portafolio](../portafolio/README.md#capturas).

## Indicaciones para futuros agentes

1. Partir de los maestros indicados arriba; no trazar capturas ni PNG.
2. Conservar trazados, `viewBox` y proporciones. Rediseñar el símbolo, crear la composición vertical o integrar los archivos en la aplicación requieren un encargo propio.
3. Si cambian `logo.ts`, `favicon.svg` o la identidad, regenerar las seis variantes, las dos hojas y `docs/portafolio/logo.svg`.
4. Después, comprobar transparencia, dimensiones, colores y el símbolo a 16, 24, 32, 48 y 64 px, y comparar el logo con la cabecera.
