# Nuvoruta · paquete para el portafolio

- [Caso de estudio en español](caso-de-estudio.md).
- [Case study in English](case-study.en.md).
- [Tarjeta](tarjeta.md) y [datos para la sincronización](ficha.json).
- [Logo cuadrado](logo.svg): copia exacta de [public/favicon.svg](../../public/favicon.svg).
- [Guía de marca](../marca/README.md).

Francisco incorporará los datos de `ficha.json` y ejecutará la sincronización desde su portafolio.

## Al publicar este repositorio

`ficha.json` todavía no lleva `repo`, `branch` ni `demo`, y el caso no tiene enlaces «Ver demo» · «Ver código»: se completan cuando existan la dirección de este repositorio y la de la demo.

- Añadir a `ficha.json` `repo` (`usuario/nombre`), la rama que contiene `docs/portafolio/` y `"demo"`.
- En ambos casos, antes de la portada, y en la tarjeta: «Ver demo» · «Ver código» (EN: «View demo» · «View code») con enlaces absolutos.

El caso no afirma responsabilidades personales ni plazos porque no están registrados. Por eso describe las decisiones de forma impersonal.

## Formato

Siete secciones por idioma, con las mismas cuatro imágenes. Las secciones pares llevan imagen y las impares, una lista de 3 o 4 elementos de hasta 70 caracteres. Se siguió la guía del portafolio del 2026-11-17, que pide además `logo.svg` y el título `"phone"` en la captura móvil.

## Capturas

Tomadas el 2026-12-02 de la aplicación en ejecución local (`npm start`), con Edge sin interfaz, fuentes e imágenes cargadas y los datos de muestra. Escritorio: ventana de 1600 × 1000 a densidad 1. Móvil: 390 × 844 a densidad 2 (780 × 1688). WebP de calidad 80, sin lienzo, marco ni recortes.

| Archivo | Vista | Fotografías visibles |
|---|---|---|
| [nuvoruta-portada.webp](capturas/nuvoruta-portada.webp) | `/` | Tulum, cenote Zací, Hierve el Agua, Barrancas del Cobre |
| [nuvoruta-recorrido.webp](capturas/nuvoruta-recorrido.webp) | `/rutas/sabores-y-playas-del-sureste`, parada Mérida abierta | Cochinita pibil |
| [nuvoruta-editor.webp](capturas/nuvoruta-editor.webp) | `/agente/rutas/sabores-y-playas-del-sureste` | Ninguna |
| [nuvoruta-detalle-movil.webp](capturas/nuvoruta-detalle-movil.webp) | La misma ruta pública, tramo Mérida–Tulum | Ninguna |

Los mapas muestran la base de Esri, HERE y Garmin con datos © colaboradores de OpenStreetMap. Los términos de Esri siguen sin validar para uso comercial.

Las fotografías proceden de Wikimedia Commons y conservan su licencia dentro de las capturas:

| Fotografía | Autoría | Licencia |
|---|---|---|
| [Tulum](https://commons.wikimedia.org/wiki/File:Ruins_of_Tulum,_QR.jpg) | Erik Cleves Kristensen | CC BY 2.0 |
| [Cenote Zací](https://commons.wikimedia.org/wiki/File:Cenote_Zaci,_Valladolid_de_Yucatan,_Julio_2012_04.jpg) | Kirt Edblom | CC BY-SA 2.0 |
| [Hierve el Agua](https://commons.wikimedia.org/wiki/File:Hierve_el_agua_Oaxaca_02.jpg) | ProtoplasmaKid | CC BY-SA 4.0 |
| [Barrancas del Cobre](https://commons.wikimedia.org/wiki/File:Divisadero,_Barrancas_del_Cobre,_Chihuahua.jpg) | Comisión Mexicana de Filmaciones | CC BY-SA 2.0 |
| [Cochinita pibil](https://commons.wikimedia.org/wiki/File:Cochinita_pibil,_chicharron,_steak_picado,_mole_poblano,_tinga_de_pollo,_bistek_en_salsa_roja_%2825045185962%29.jpg) | T.Tseng | CC BY 2.0 |

El registro canónico de fotografías es [src/app/data/photos.ts](../../src/app/data/photos.ts), visible en `/creditos`.

## Límites de verificación

El 2026-12-02 se comprobaron la compilación, las 12 pruebas y la carga sin errores de consola de las vistas capturadas. Las revisiones de accesibilidad citadas en el caso son las registradas en noviembre de 2026; no se repitieron. No se ha verificado ninguna publicación.
