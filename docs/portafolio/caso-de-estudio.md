# Nuvoruta · Rutas de viaje dibujadas sobre mapas

Nuvoruta es una demo de agencia digital de viajes para quienes descubren rutas y para los agentes que las crean. Permite recorrer un viaje parada por parada sobre un mapa ilustrado, pedir una cotización simulada y editar o publicar rutas. La marca, las rutas y las actividades son de muestra.

[Ver demo](https://demo-nuvoruta.fmejiadev.com/) · [Ver código](https://github.com/franciscomh58/nuvoruta-agencia-demo-pub)

![Portada con buscador y una ruta dibujada](capturas/nuvoruta-portada.webp)

## El reto

Una lista de destinos no explica cómo se conectan. Quien viaja necesita imaginar el recorrido completo, y quien lo diseña necesita editarlo sin que un cambio a medias llegue al público.

- Mostrar el orden y la estancia de cada parada de un vistazo.
- Dar a viajeros y agentes herramientas distintas con una sola marca.
- No prometer reservas, precios ni traslados que la demo no tiene.

El mapa debía inspirar como un cuaderno de viaje y seguir siendo preciso. Un trazo decorativo que no pasara por cada lugar habría confundido más de lo que ayuda.

## La solución

El viajero filtra rutas en lista o mapa, abre una y la recorre por paradas, por día o en galería. Al final, solicita una cotización simulada.

![Ruta con la parada de Mérida abierta junto al mapa](capturas/nuvoruta-recorrido.webp)

Mapa y lista están sincronizados: elegir una parada abre su ficha con fotografía, actividad y forma de llegada. Las estancias largas se nombran de forma explícita, como «Días 2–3», para que no parezca que falta un día.

La cotización se guarda solo en el navegador y no llega a ninguna agencia. La interfaz lo dice; tampoco muestra precios.

## Rutas dibujadas

El trazo imita una línea repasada a mano, pero pasa exactamente por cada parada. Todo mapa lleva el sello «Recorrido ilustrativo» para no confundirlo con indicaciones de navegación.

- Las paradas cercanas se separan en pantalla para poder elegirlas.
- Las notas se colocan por prioridad y evitan encimarse entre sí.
- Un botón amplía el tramo donde las paradas se amontonan.
- En el explorador, señalar una ruta en la lista la resalta en el mapa.

A escala de país, una ruta corta cabe debajo de su propio marcador. En ese caso se dibuja una zona punteada, de modo que siga siendo visible y seleccionable.

## El editor del agente

El agente agrega paradas desde el buscador o el mapa, las reordena y completa sus datos. Puede ver el resultado como viajero antes de guardar o publicar.

![Editor con paradas ordenables y mapa editable](capturas/nuvoruta-editor.webp)

Una ruta publicada guarda sus cambios en una copia aparte: lo que ven los viajeros no cambia hasta elegir «Publicar cambios». Descartar cambios y retirar una publicación piden confirmación.

Si faltan datos para publicar, cada pendiente lleva al campo que lo resuelve. Eliminar una parada se puede deshacer, y salir con cambios sin guardar abre un aviso.

## Decisiones de implementación

Se eligió una aplicación estática sin servidor para probar los dos recorridos completos con un despliegue simple. Las rutas, la sesión y las cotizaciones se guardan en el navegador.

- El almacenamiento está aislado para poder cambiarlo por un servicio.
- Si no se puede guardar, se avisa y se conserva lo que hay en pantalla.
- Cada página se carga por separado para reducir el código inicial.
- El mapa usa una base sin clave; el trazo y las notas son propios.

El acceso de agente es un interruptor de demostración sin contraseña, presentado como tal. Las fotografías se enlazan desde Wikimedia Commons, con autoría y licencia visibles en la página de créditos.

## Experiencia y accesibilidad

El mapa siempre tiene una lista equivalente. En móvil, la cotización queda a mano y el mapa puede ampliar el tramo final para distinguir sus paradas.

![Tramo Mérida–Tulum ampliado en el móvil](capturas/nuvoruta-detalle-movil.webp "phone")

Las revisiones locales de noviembre de 2026 comprobaron las pantallas a 1280 y 390 px sin desplazamiento horizontal. La comprobación automática con axe no encontró violaciones en la portada, el explorador, el detalle, la página no encontrada y el editor.

También se verificó el foco al navegar entre páginas, el cierre de diálogos con Esc y la preferencia de movimiento reducido. Estas comprobaciones no equivalen a una certificación de accesibilidad.

## Resultado y límites

La demo funciona de extremo a extremo: 18 rutas de muestra (por México, otros 10 países y un recorrido por varios países de Europa): 17 publicadas y una en borrador. Quince pruebas automáticas verifican reglas de publicación, trazo y notas del mapa.

- Sin reservas, precios, pagos ni agencia real detrás.
- Los datos no se comparten entre navegadores ni dispositivos.
- El mapa y las fotos dependen de servicios externos.
- Sin mediciones con usuarios ni resultados comerciales.

Las capturas se tomaron de la aplicación en ejecución local el 2 de diciembre de 2026. El símbolo actual es un boceto conceptual de la guía de marca, no un logotipo definitivo.
