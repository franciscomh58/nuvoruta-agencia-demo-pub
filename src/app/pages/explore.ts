import { DeadEnd } from '../ui/dead-end';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIES, Category, daysLabel, routeDays } from '../models';
import { RouteStore } from '../store';
import { regionOf } from '../data/seed';
import { Icon } from '../ui/icon';
import { RouteCard } from '../ui/route-card';
import { RouteMap, routeLetter } from '../ui/route-map';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

@Component({
  selector: 'nv-explore',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DeadEnd, RouterLink, Icon, RouteCard, RouteMap],
  template: `
    <div class="wrap pt-10 pb-8">
      <h1 class="text-headline sm:text-page-title">Explorar rutas</h1>
      <p class="mt-2 text-muted">Recorridos de muestra por México y el mundo. Filtra por destino, estilo o duración.</p>

      <search class="block" aria-label="Buscar y filtrar rutas">
      <form class="mt-8 max-w-xl" (submit)="$event.preventDefault()">
        <label for="explore-q" class="label">¿A dónde te gustaría ir?</label>
        <div class="relative mt-1.5">
          <nv-icon name="search" class="pointer-events-none absolute top-3 left-3 text-muted" />
          <input id="explore-q" type="search" class="input pl-10" placeholder="Busca un destino o una ruta" autocomplete="off"
            [value]="query()" (input)="query.set($any($event.target).value)" />
        </div>
      </form>

      <!-- Plegados en móvil y en la vista de mapa, para que los resultados entren en la primera pantalla -->
      <details class="group mt-4" [open]="filtersOpen()" (toggle)="filtersOpen.set($any($event.target).open)">
        <summary class="chip w-fit list-none [&::-webkit-details-marker]:hidden" [attr.aria-label]="'Filtros' + (activeFilters() ? ', ' + activeFilters() + ' activos' : '')">
          <nv-icon name="list" [size]="16" />Filtros
          @if (activeFilters()) { <span class="rounded-full bg-petrol px-2 text-sm font-semibold text-white">{{ activeFilters() }}</span> }
          <nv-icon name="chevron-down" [size]="18" class="duration-200 group-open:rotate-180 motion-safe:transition-transform" />
        </summary>
      <div class="mt-4 grid gap-4">
        <fieldset>
          <legend class="label mb-2">Estilo de viaje</legend>
          <div class="flex flex-wrap gap-2">
            @for (c of categories; track c.id) {
              <button type="button" class="chip" [attr.aria-pressed]="styles().includes(c.id)" (click)="toggleStyle(c.id)">
                @if (styles().includes(c.id)) { <nv-icon name="check" [size]="16" /> } @else { <nv-icon [name]="c.id" [size]="16" class="text-muted" /> }
                {{ c.label }}
              </button>
            }
          </div>
        </fieldset>
        <fieldset>
          <legend class="label mb-2">Duración</legend>
          <div class="flex flex-wrap gap-2">
            @for (d of durations; track d.id) {
              <button type="button" class="chip" [attr.aria-pressed]="duration() === d.id" (click)="duration.set(duration() === d.id ? null : d.id)">
                @if (duration() === d.id) { <nv-icon name="check" [size]="16" /> }
                {{ d.label }}
              </button>
            }
          </div>
        </fieldset>
      </div>
      </details>
      </search>
    </div>

    <div class="wrap">
      <hr class="route-rule" />
      <div class="flex flex-wrap items-center justify-between gap-4 py-5">
        <p class="font-semibold text-petrol-deep" role="status">
          {{ results().length === 1 ? '1 ruta' : results().length + ' rutas' }}
          @if (filtered()) {
            <button type="button" class="link ml-3 min-h-11" (click)="clear()">Quitar filtros</button>
          }
        </p>
        <div class="flex rounded-control border-[1.5px] border-petrol bg-white p-1" role="group" aria-label="Vista de resultados">
          @for (v of views; track v.id) {
            <button type="button" (click)="view.set(v.id)" [attr.aria-pressed]="view() === v.id"
              class="flex min-h-11 items-center gap-2 rounded-[8px] px-4 text-ui font-semibold transition-colors duration-200"
              [class]="view() === v.id ? 'bg-petrol text-white' : 'text-petrol hover:bg-sand'">
              <nv-icon [name]="v.id === 'lista' ? 'list' : 'map'" [size]="18" />{{ v.label }}
            </button>
          }
        </div>
      </div>

      @if (!results().length) {
        <div class="mx-auto max-w-md py-16 text-center">
          <nv-dead-end />
          <h2 class="mt-6 text-2xl">No encontramos rutas con esos filtros</h2>
          <p class="mt-2 text-muted">Prueba con otro destino o quita algún filtro para ver más recorridos.</p>
          <button type="button" class="btn btn-primary mt-6" (click)="clear()">Quitar filtros</button>
        </div>
      } @else if (view() === 'lista') {
        <!-- Las tarjetas usan h3: este h2 mantiene el orden de encabezados bajo el h1 -->
        <h2 class="sr-only">Resultados</h2>
        <ul class="grid gap-6 pb-4 sm:grid-cols-2 lg:grid-cols-3">
          @for (r of results(); track r.id) {
            <li><nv-route-card [route]="r" /></li>
          }
        </ul>
      } @else {
        <div class="grid gap-6 pb-4 lg:grid-cols-12">
          <nv-route-map class="h-[24rem] rounded-card border border-line shadow-card lg:sticky lg:top-24 lg:order-2 lg:col-span-7 lg:h-[calc(100vh-8rem)] lg:max-h-[44rem]"
            [overview]="results()" [selectedId]="active()" [highlightId]="hot()" (pick)="toggle($event)" (hover)="hot.set($event)"
            label="Mapa con las rutas encontradas" />
          <ol class="grid content-start gap-3 lg:order-1 lg:col-span-5">
            @for (r of results(); track r.id; let i = $index) {
              <li class="card flex items-stretch overflow-hidden transition-colors duration-200" [class.border-petrol]="active() === r.id || hot() === r.id"
                [class.bg-sand]="active() === r.id" (mouseenter)="hot.set(r.id)" (mouseleave)="hot.set(null)" (focusin)="hot.set(r.id)" (focusout)="hot.set(null)">
                <button type="button" class="flex flex-1 items-center gap-3 p-4 text-left" (click)="toggle(r.id)" [attr.aria-pressed]="active() === r.id">
                  <span class="nv-stop is-route flex-none" [class.is-selected]="active() === r.id">{{ letter(i) }}</span>
                  <span>
                    <span class="block font-heading text-lg font-bold text-petrol">{{ r.title }}</span>
                    <span class="block text-sm text-muted">{{ days(r) }} · {{ chain(r) }}</span>
                  </span>
                </button>
                <a [routerLink]="['/rutas', r.id]" class="flex min-w-24 items-center justify-center gap-1 border-l border-line px-3 text-sm font-semibold text-petrol hover:bg-white"
                  [attr.aria-label]="'Ver ruta ' + r.title">Ver ruta <nv-icon name="arrow-right" [size]="16" /></a>
              </li>
            }
          </ol>
        </div>
      }
    </div>
  `,
})
export class Explore {
  protected readonly letter = routeLetter;
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);

  /** Parámetros de la URL (enlaces desde la home). */
  readonly q = input<string>();
  readonly estilo = input<string>();

  protected readonly categories = CATEGORIES;
  protected readonly durations = [
    { id: 'corta', label: 'Hasta 6 días', min: 1, max: 6 },
    { id: 'media', label: '7 a 10 días', min: 7, max: 10 },
    { id: 'larga', label: 'Más de 10 días', min: 11, max: Infinity },
  ];
  protected readonly views = [
    { id: 'lista', label: 'Lista' },
    { id: 'mapa', label: 'Mapa' },
  ];

  protected readonly query = signal('');
  protected readonly styles = signal<Category[]>([]);
  protected readonly duration = signal<string | null>(null);
  protected readonly view = signal('lista');
  /** Una sola regla: abiertos en escritorio, plegados en móvil; después manda el usuario. */
  protected readonly filtersOpen = signal(typeof matchMedia === 'function' && matchMedia('(min-width: 640px)').matches);
  protected readonly activeFilters = computed(() => this.styles().length + (this.duration() ? 1 : 0));
  protected readonly active = signal<string | null>(null);
  /** Ruta bajo el puntero o con foco, en la lista o en el mapa. */
  protected readonly hot = signal<string | null>(null);

  /** Elegir la ruta activa la enfoca en el mapa; elegirla otra vez vuelve a la vista general. */
  protected toggle(id: string) {
    this.active.set(this.active() === id ? null : id);
  }

  protected readonly filtered = computed(() => !!(this.query().trim() || this.styles().length || this.duration()));
  protected readonly results = computed(() => {
    const q = norm(this.query().trim());
    const styles = this.styles();
    const duration = this.durations.find((x) => x.id === this.duration());
    return this.store.published().filter((r) => {
      const d = routeDays(r);
      return (
        (!q || norm([r.title, r.summary, ...r.stops.flatMap((s) => [s.name, regionOf(s.name)])].join(' ')).includes(q)) &&
        (!styles.length || styles.some((c) => r.style === c || r.stops.some((s) => s.category === c))) &&
        (!duration || (d >= duration.min && d <= duration.max))
      );
    });
  });

  constructor() {
    effect(() => this.query.set(this.q() ?? ''));
    effect(() => {
      const c = CATEGORIES.find((x) => x.id === this.estilo());
      this.styles.set(c ? [c.id] : []);
    });
  }

  protected days = (r: Parameters<typeof routeDays>[0]) => daysLabel(routeDays(r));
  protected chain = (r: Parameters<typeof routeDays>[0]) => r.stops.map((s) => s.name).join(' → ');

  protected toggleStyle(id: Category) {
    this.styles.update((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }

  protected clear() {
    this.query.set('');
    this.styles.set([]);
    this.duration.set(null);
    this.router.navigate([], { queryParams: {} });
  }
}
