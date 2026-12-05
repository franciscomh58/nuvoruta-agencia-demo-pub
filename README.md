# nuvoruta-agencia-demo

Agencia digital de viajes que facilita descubrir, explorar y planear experiencias. **Cada viaje abre un mundo.**

Demo funcional con dos experiencias:

- **Viajero:** home, explorador con filtros y vista lista/mapa, detalle de ruta (mapa ilustrado, itinerario por día, galería) y solicitud de cotización simulada.
- **Agente:** acceso demo sin contraseña, panel «Mis rutas», editor con mapa (agregar, reordenar y editar paradas), borrador, «Ver como viajero» y publicación con validación.

No hay backend: rutas, sesión de agente y cotizaciones se guardan en `localStorage` del navegador. Todos los datos son de muestra.

## Desarrollo

Requiere Node 22.22+ o 24.15+.

```bash
npm install
```

```bash
npm start
```

Abre http://localhost:4200.

```bash
npm test
```

## Despliegue

```bash
npm run build
```

El sitio estático queda en `dist/nuvoruta/browser`. El destino es **Azure Static Web Apps**: `public/staticwebapp.config.json` ya va en esa carpeta y redirige cualquier ruta de la SPA a `index.html`.

En el flujo de despliegue de Static Web Apps: `app_location: "/"`, `output_location: "dist/nuvoruta/browser"`.

## Contenido externo

- Mapa: Leaflet con base Esri World Light Gray (sin clave de API) y datos de OpenStreetMap.
- Fotografía: Wikimedia Commons, enlazada desde su servidor; créditos y licencias en `/creditos`.

## Documentación

- Identidad de marca: [identidad.md](identidad.md)
- Guía de recursos de marca: [docs/marca/README.md](docs/marca/README.md)
- Caso de estudio y portafolio: [docs/portafolio/README.md](docs/portafolio/README.md)
- Sistema de diseño implementado: [DESIGN.md](DESIGN.md)
