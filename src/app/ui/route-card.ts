import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { photo } from '../data/photos';
import { TravelRoute, categoryLabel, daysLabel, routeDays, routeOrigin } from '../models';
import { Icon } from './icon';
import { separate, sketchPath } from './route-map';

/** Tarjeta de viaje (identidad.md §7): imagen 4:3, ruta, duración, estilo, inicio y «Ver ruta». Sin precio. */
@Component({
  selector: 'nv-route-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  host: { class: 'block h-full' },
  template: `
    <article class="card group relative flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-float
      focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-turq-strong"
      [class.ring-2]="highlight()" [class.ring-petrol]="highlight()">
      <div class="aspect-4/3 overflow-hidden bg-sand">
        @if (cover(); as p) {
          <img [src]="p.sm" [alt]="p.alt" loading="lazy" width="960" height="720" [style.view-transition-name]="'ruta-' + route().id"
            class="h-full w-full object-cover transition-transform duration-500 ease-out-expo motion-safe:group-hover:scale-[1.03]" />
        }
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <h3 class="text-xl">
          <a [routerLink]="['/rutas', route().id]" class="outline-none after:absolute after:inset-0">{{ route().title }}</a>
        </h3>
        <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li class="flex items-center gap-1.5"><nv-icon name="calendar" [size]="16" />{{ days() }}</li>
          <li class="flex items-center gap-1.5"><nv-icon [name]="route().style" [size]="16" />{{ style() }}</li>
          <li class="flex items-center gap-1.5"><nv-icon name="flag" [size]="16" />Inicia en {{ origin() }}</li>
        </ul>
        <!-- Boceto de la ruta con el mismo trazo de cuaderno que la nota del hero -->
        <div class="note px-3 pt-2 pb-2.5">
          @if (sketch(); as k) {
            <svg [attr.viewBox]="'0 0 ' + W + ' ' + H" class="h-auto w-full" role="img" [attr.aria-label]="'Boceto de la ruta: ' + chain()">
              <path [attr.d]="k.d" fill="none" class="stroke-turq-strong" stroke-width="1" opacity=".45" transform="translate(1.5 2)" />
              <path [attr.d]="k.d" fill="none" class="stroke-turq-strong" stroke-width="2.5" stroke-linecap="round" />
              @for (p of k.dots; track $index) {
                <circle [attr.cx]="p.x" [attr.cy]="p.y" r="7" class="fill-white stroke-petrol" stroke-width="2" />
                <text [attr.x]="p.x" [attr.y]="p.y + 3.5" text-anchor="middle" font-size="9" font-weight="700" class="fill-petrol font-heading">{{ $index + 1 }}</text>
              }
            </svg>
          }
          <p class="mt-1 text-caption leading-snug text-petrol-deep">{{ chain() }}</p>
        </div>
        <p class="mt-auto flex items-center gap-1.5 pt-1 font-semibold text-petrol">
          Ver ruta
          <nv-icon name="arrow-right" [size]="18" class="transition-transform duration-200 ease-out-expo motion-safe:group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  `,
})
export class RouteCard {
  readonly route = input.required<TravelRoute>();
  readonly highlight = input(false);
  protected readonly cover = computed(() => photo(this.route().cover));
  protected readonly days = computed(() => daysLabel(routeDays(this.route())));
  protected readonly style = computed(() => categoryLabel(this.route().style));
  protected readonly origin = computed(() => routeOrigin(this.route()));
  protected readonly chain = computed(() => this.route().stops.map((s) => s.name).join(' → '));
  protected readonly W = 260;
  protected readonly H = 64;
  /** Trazo y nodos de la ruta proyectados (equirectangular) en un recuadro de W × H. */
  protected readonly sketch = computed(() => routeSketch(this.route().stops, this.W, this.H));
}

export function routeSketch(stops: { lat: number; lng: number }[], w: number, h: number, pad = 10) {
  if (stops.length < 2) return null;
  const lngs = stops.map((s) => s.lng);
  const lats = stops.map((s) => s.lat);
  const [x0, x1, y0, y1] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const k = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1));
  // Centrado: una ruta norte-sur no se pega a la izquierda.
  const ox = (w - (x1 - x0) * k) / 2;
  const oy = (h - (y1 - y0) * k) / 2;
  // Paradas vecinas se separan como en el mapa (nodos de 14 px) y el trazo pasa por los nodos separados.
  const dots = separate(stops.map((s) => ({ x: ox + (s.lng - x0) * k, y: oy + (y1 - s.lat) * k })), 17).map((p) => ({
    x: +Math.min(w - pad, Math.max(pad, p.x)).toFixed(1),
    y: +Math.min(h - pad, Math.max(pad, p.y)).toFixed(1),
  }));
  const d = sketchPath(dots.map((p) => ({ lat: p.y, lng: p.x }))).map(([y, x], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return { d, dots };
}
