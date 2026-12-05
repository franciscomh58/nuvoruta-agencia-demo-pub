# Nuvoruta · demo de agencia de viajes

![Nuvoruta](public/logos/nuvoruta/nuvoruta-principal.svg)

[Logos de marca en SVG y PNG y guía de uso](docs/marca/README.md).

Proyecto ficticio de portafolio para descubrir rutas de viaje por México y diseñarlas. Los viajeros recorren cada ruta parada por parada sobre un mapa ilustrado y piden una cotización simulada; los agentes crean, editan y publican rutas. Nuvoruta, sus rutas y sus actividades son de muestra.

## Demo y presentación del proyecto

[Ver demo](https://demo-nuvoruta.fmejiadev.com/) · [Caso de estudio (ES)](docs/portafolio/caso-de-estudio.md) · [Case study (EN)](docs/portafolio/case-study.en.md) · [Ficha para portafolio](docs/portafolio/tarjeta.md)

![Portada de Nuvoruta con buscador y una ruta dibujada sobre el mapa.](docs/portafolio/capturas/nuvoruta-portada.webp)

El [paquete de presentación](docs/portafolio/README.md) reúne el caso de estudio bilingüe, una ficha del proyecto, [ficha.json](docs/portafolio/ficha.json) y cuatro capturas locales de la interfaz. Describe el recorrido, las decisiones técnicas y los límites de la demostración.

## La experiencia

- Explorador con búsqueda por destino o región y filtros por estilo y duración, en lista o mapa.
- Detalle de ruta con mapa ilustrado, itinerario por día y galería.
- Solicitud de cotización simulada, sin precios ni reservas.
- Área de agente con editor de paradas sobre el mapa, borrador, vista previa como viajero y publicación.

## Stack

Angular 22 standalone, TypeScript y Tailwind CSS 4, con renderizado del lado del cliente (CSR) y carga de código por ruta. El mapa usa Leaflet con la base Esri World Light Gray (sin clave de API) y datos de OpenStreetMap; el trazo y las notas del recorrido son propios. La identidad visual está en [identidad.md](identidad.md) y el sistema de diseño implementado, en [DESIGN.md](DESIGN.md).

## Requisitos y ejecución

Requiere Node.js 22.22+ o 24.15+; comprobado con Node.js 24 y npm 11.

```powershell
npm ci
npm start
```

Abre <http://localhost:4200/>. Para verificar cambios:

```powershell
npm test -- --watch=false
npm run build
```

El sitio estático queda en `dist/nuvoruta/browser`. [`public/staticwebapp.config.json`](public/staticwebapp.config.json) redirige las rutas de la aplicación a `index.html` en Azure Static Web Apps; otro alojamiento necesita una regla equivalente.

## Rutas

- `/`: portada, rutas destacadas y destinos por región.
- `/rutas`: explorador de rutas en lista o mapa.
- `/rutas/<id>`: detalle de cada ruta y solicitud de cotización.
- `/agentes`: acceso de demostración para agentes, sin contraseña.
- `/agente` y `/agente/rutas/<id>`: panel «Mis rutas» y editor de ruta.
- `/creditos`: autoría y licencias de fotografías y mapas.
- Las rutas desconocidas muestran una página 404.

## Límites de la demo

No hay backend, reservas, precios, pagos ni agencia real. Las rutas, la sesión de agente y las cotizaciones se guardan sólo en el navegador y no se comparten entre dispositivos. El acceso de agente es una simulación pública, sin autenticación real. No introduzcas datos personales reales.

Los trazos del mapa son recorridos ilustrativos, no indicaciones de navegación ni tiempos de traslado. El mapa y las fotografías dependen de servicios externos: las fotos se enlazan desde Wikimedia Commons con su crédito y licencia en `/creditos`, y los términos de uso de la base cartográfica deben revisarse antes de un uso comercial.

El símbolo de la marca es un boceto conceptual, no un logotipo definitivo. No se declara una licencia general de código ni de marca.

## Apóyame

Si te gusta este proyecto, puedes invitarme a un café:

<a href="https://www.buymeacoffee.com/fmejiadev" target="_blank" rel="noopener noreferrer"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="150" height="40"></a>
