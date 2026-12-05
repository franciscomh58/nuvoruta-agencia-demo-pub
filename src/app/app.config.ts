import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { Router, provideRouter, withComponentInputBinding, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // La foto de la tarjeta se transforma en la portada del detalle. La transición no mueve el foco:
      // al terminar se lleva al contenido principal para que el lector de pantalla anuncie la página nueva.
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          // El scroll del router llega después de la transición: en navegación nueva se sube antes de la captura
          // para que la foto se transforme hacia su lugar real. Atrás/adelante y anclas conservan su posición.
          const nav = inject(Router).currentNavigation();
          if (nav?.trigger === 'imperative' && !nav.extractedUrl.fragment)
            transition.updateCallbackDone.then(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          transition.finished.then(() => document.getElementById('contenido')?.focus({ preventScroll: true }));
        },
      }),
    ),
  ],
};
