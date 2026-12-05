import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PHOTOS } from '../data/photos';
import { REGIONS, REGION_FLAGS, regionOf } from '../data/seed';
import { Flags } from '../ui/flags';
import { CATEGORIES } from '../models';
import { RouteStore } from '../store';
import { Icon } from '../ui/icon';
import { RouteCard } from '../ui/route-card';
import { RouteMap } from '../ui/route-map';

@Component({
  selector: 'nv-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, RouteCard, RouteMap, Flags],
  template: `
    <!-- Hero: texto fuera de la fotografía; la nota de cuaderno adelanta el mapa ilustrado -->
    <section class="wrap grid items-center gap-x-8 gap-y-10 pt-8 pb-20 lg:grid-cols-12 lg:pt-14 lg:pb-24">
      <div class="lg:col-span-5">
        <h1 class="text-page-title sm:text-5xl xl:text-display">Cada viaje abre un mundo.</h1>
        <p class="mt-5 max-w-[36ch] text-lg text-muted">
          Descubre rutas, explora destinos y encuentra experiencias para tu próxima aventura.
        </p>
        <form class="mt-8 max-w-xl" (submit)="$event.preventDefault(); search(q.value)">
          <label for="hero-q" class="label">¿A dónde te gustaría ir?</label>
          <div class="mt-1.5 flex flex-col gap-2 sm:flex-row">
            <div class="relative flex-1">
              <nv-icon name="search" class="pointer-events-none absolute top-3 left-3 text-muted" />
              <input #q id="hero-q" type="search" class="input pl-10" placeholder="Mérida, Oaxaca, playa…" autocomplete="off" />
            </div>
            <button type="submit" class="btn btn-primary">Explorar rutas <nv-icon name="arrow-right" [size]="18" /></button>
          </div>
        </form>
      </div>

      <div class="relative lg:col-span-7">
        <img [src]="hero.src" [alt]="hero.alt" width="1280" height="960" fetchpriority="high"
          class="aspect-4/3 w-full rounded-card bg-sand object-cover shadow-card xl:aspect-[5/4]" />
        @if (preview(); as r) {
          <a [routerLink]="['/rutas', r.id]"
            class="note rise-in relative mx-3 -mt-12 block p-4 shadow-float transition-transform duration-200 ease-out-expo motion-safe:hover:-translate-y-1 sm:absolute sm:-bottom-10 sm:left-6 sm:mx-0 sm:mt-0 sm:w-[min(22rem,calc(100%-3rem))]"
            style="animation-delay: 120ms">
            <svg viewBox="0 0 320 124" class="w-full" role="img" aria-label="Boceto de la ruta: Ciudad de México, Mérida, Valladolid y Tulum">
              <path class="stroke-turq-strong" d="M30 86 C 70 16, 122 14, 170 32 S 214 60, 232 50 S 278 52, 290 82" fill="none"
                stroke-width="1" opacity=".45" transform="translate(2 3)" />
              <path class="draw-route stroke-turq-strong" pathLength="1" d="M30 86 C 70 16, 122 14, 170 32 S 214 60, 232 50 S 278 52, 290 82"
                fill="none" stroke-width="3" stroke-linecap="round" style="animation-delay: 300ms" />
              @for (p of sketch; track p.n) {
                <circle class="fill-white stroke-petrol" [attr.cx]="p.x" [attr.cy]="p.y" r="11" stroke-width="2.5" />
                <text class="fill-petrol" [attr.x]="p.x" [attr.y]="p.y + 4.5" text-anchor="middle" font-size="12" font-weight="700"
                  font-family="Manrope Variable, sans-serif">{{ p.n }}</text>
                <text class="fill-petrol-deep" [attr.x]="p.x" [attr.y]="p.y + 30" text-anchor="middle" font-size="12.5" font-weight="600">{{ p.label }}</text>
              }
            </svg>
            <span class="mt-1 flex items-center justify-between gap-3 text-sm font-semibold">
              {{ r.title }}
              <nv-icon name="arrow-right" [size]="18" />
            </span>
            <span class="block text-caption font-medium text-muted">Recorrido ilustrativo · datos de muestra</span>
          </a>
        }
      </div>
    </section>

    <!-- Rutas destacadas -->
    <section class="wrap pb-20" aria-labelledby="destacadas">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 id="destacadas" class="text-headline-sm sm:text-headline">Rutas para empezar a imaginar</h2>
        <a routerLink="/rutas" class="link inline-flex min-h-11 items-center gap-1">Ver todas las rutas<nv-icon name="arrow-right" [size]="16" /></a>
      </div>
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (r of featured(); track r.id) {
          <li><nv-route-card [route]="r" /></li>
        }
      </ul>
    </section>

    <!-- Adelanto del mapa: lista y mapa sincronizados -->
    @if (preview(); as r) {
      <section class="bg-sand py-20" aria-labelledby="camino">
        <div class="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-5">
            <h2 id="camino" class="text-headline-sm sm:text-headline">Descubre el camino, parada por parada</h2>
            <p class="mt-4 max-w-[52ch]">
              El mapa dibuja cómo se conectan los destinos de <strong class="font-semibold">{{ r.title }}</strong>.
              Elige una parada en la lista o en el mapa: las dos vistas muestran lo mismo.
            </p>
            <ol class="mt-6 grid gap-2">
              @for (s of r.stops; track s.id; let i = $index) {
                <li>
                  <button type="button" (click)="selected.set(s.id)" [attr.aria-pressed]="selected() === s.id"
                    class="group flex min-h-14 w-full items-center gap-3 rounded-control border-[1.5px] px-3 py-2 text-left transition-colors duration-200"
                    [class]="selected() === s.id ? 'border-petrol bg-white' : 'border-transparent hover:border-sand-deep hover:bg-white/60'">
                    <span class="nv-stop flex-none" [class.is-selected]="selected() === s.id">{{ i + 1 }}</span>
                    <span class="flex-1">
                      <span class="block font-semibold text-petrol-deep">{{ s.name }}</span>
                      <span class="block text-sm text-muted">Día {{ s.day }} · {{ s.activity }}</span>
                    </span>
                    @if (selected() === s.id) {
                      <span class="flex items-center gap-1 text-caption font-semibold text-petrol"><nv-icon name="check" [size]="16" />En el mapa</span>
                    }
                  </button>
                </li>
              }
            </ol>
            <a [routerLink]="['/rutas', r.id]" class="btn btn-primary mt-6">Ver itinerario <nv-icon name="arrow-right" [size]="18" /></a>
          </div>
          <nv-route-map class="h-[26rem] rounded-card border-[1.5px] border-petrol lg:col-span-7 lg:h-[32rem]"
            [stops]="r.stops" [selectedId]="selected()" (pick)="selected.set($event)" [label]="'Mapa ilustrado de ' + r.title" />
        </div>
      </section>
    }

    <!-- Encuentra tu ruta: por estilo o por región (antes eran dos secciones y un muro de 26 destinos) -->
    <section id="destinos" class="wrap py-20" aria-labelledby="destinos-h">
      <h2 id="destinos-h" class="text-headline-sm sm:text-headline">Elige por lo que quieres vivir</h2>
      <ul class="mt-6 flex flex-wrap gap-2" aria-label="Estilos de viaje">
        @for (c of categories(); track c.id) {
          <li>
            <a [routerLink]="['/rutas']" [queryParams]="{ estilo: c.id }" class="chip">
              <nv-icon [name]="c.id" [size]="18" class="text-petrol" />{{ c.label }}
              <span class="text-sm font-normal text-muted">{{ c.count }}</span>
            </a>
          </li>
        }
      </ul>

      <h3 class="mt-14 text-xl">O por región</h3>
      <ul class="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        @for (g of regions(); track g.name) {
          <li class="border-t-2 border-dashed border-line py-4">
            <a [routerLink]="['/rutas']" [queryParams]="{ q: g.name }" class="group flex min-h-11 items-center justify-between gap-3">
              <span class="flex items-center gap-2">
                <nv-flags [codes]="g.flags" />
                <span class="font-heading text-lg font-bold text-petrol decoration-2 underline-offset-4 group-hover:underline">{{ g.name }}</span>
              </span>
              <span class="flex flex-none items-center gap-1 text-ui font-semibold text-turq-strong">{{ g.routes === 1 ? '1 ruta' : g.routes + ' rutas' }}<nv-icon name="arrow-right" [size]="16" /></span>
            </a>
            <!-- Cada lugar va pegado a su «·»: el separador nunca abre un renglón -->
            <p class="flex flex-wrap gap-x-1.5 text-ui text-muted">
              @for (d of g.places; track d; let last = $last) {
                <span class="whitespace-nowrap"><a [routerLink]="['/rutas']" [queryParams]="{ q: d }" class="inline-block py-1.5 text-ink underline decoration-line underline-offset-4 hover:text-turq-strong hover:decoration-turq-strong">{{ d }}</a>@if (!last) {<span aria-hidden="true">&nbsp;·</span>}</span>
              }
            </p>
          </li>
        }
      </ul>
    </section>

    <!-- Cómo funciona: una marca, dos experiencias -->
    <section id="como-funciona" class="border-y border-line bg-white py-20" aria-labelledby="como-h">
      <div class="wrap">
        <h2 id="como-h" class="text-headline-sm sm:text-headline">Cómo funciona</h2>
        <div class="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
          @for (side of how; track side.title) {
            <div>
              <h3 class="text-xl">{{ side.title }}</h3>
              <ol class="mt-6 grid gap-6">
                @for (step of side.steps; track step.t; let i = $index) {
                  <li class="relative flex gap-4">
                    @if (i < side.steps.length - 1) {
                      <span class="absolute top-9 left-[14px] h-[calc(100%-0.75rem)] border-l-2 border-dashed border-turq-strong" aria-hidden="true"></span>
                    }
                    <span class="nv-stop relative flex-none">{{ i + 1 }}</span>
                    <span>
                      <span class="block font-semibold text-petrol-deep">{{ step.t }}</span>
                      <span class="block max-w-[48ch] text-muted">{{ step.d }}</span>
                    </span>
                  </li>
                }
              </ol>
              <a [routerLink]="side.link" class="btn mt-8" [class]="side.primary ? 'btn-primary' : 'btn-secondary'">
                {{ side.cta }} <nv-icon name="arrow-right" [size]="18" />
              </a>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Cierre -->
    <section class="wrap">
      <div class="relative overflow-hidden rounded-card bg-petrol px-6 py-14 sm:px-12 lg:py-20">
        <svg viewBox="0 0 600 200" class="pointer-events-none absolute right-0 bottom-0 hidden h-full w-1/2 md:block" aria-hidden="true">
          <path class="stroke-turq" d="M60 160 C 160 60, 240 190, 340 110 S 480 20, 570 60" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12" opacity=".7" />
          <circle class="fill-coral" cx="60" cy="160" r="9" />
          <circle class="stroke-turq" cx="570" cy="60" r="9" fill="none" stroke-width="3" />
        </svg>
        <h2 class="relative max-w-[18ch] text-headline text-white sm:text-page-title">Tu próxima ruta empieza con una idea.</h2>
        <p class="relative mt-4 max-w-[46ch] text-lg text-on-petrol">Explora los recorridos y pide una cotización cuando encuentres el tuyo.</p>
        <a routerLink="/rutas" class="btn btn-inverse relative mt-8">Explorar rutas <nv-icon name="arrow-right" [size]="18" /></a>
      </div>
    </section>
  `,
})
export class Home {
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);

  protected readonly hero = PHOTOS['hero'];
  protected readonly featured = computed(() => this.store.published().slice(0, 3));
  protected readonly preview = computed(() => this.store.published()[0]);
  protected readonly selected = signal<string | null>(null);

  protected readonly categories = computed(() =>
    CATEGORIES.map((c) => ({
      ...c,
      count: this.store.published().filter((r) => r.style === c.id || r.stops.some((s) => s.category === c.id)).length,
    })).filter((c) => c.count),
  );
  /** Destinos de las rutas publicadas agrupados por región, en el orden de REGIONS. */
  protected readonly regions = computed(() => {
    const published = this.store.published();
    return Object.keys(REGIONS)
      .map((name) => ({
        name,
        flags: REGION_FLAGS[name] ?? [],
        places: [...new Set(published.flatMap((r) => r.stops.map((s) => s.name)))]
          .filter((p) => regionOf(p) === name)
          .sort((a, b) => a.localeCompare(b, 'es')),
        routes: published.filter((r) => r.stops.some((s) => regionOf(s.name) === name)).length,
      }))
      .filter((g) => g.places.length);
  });

  protected readonly sketch = [
    { n: 1, x: 30, y: 86, label: 'CDMX' },
    { n: 2, x: 170, y: 32, label: 'Mérida' },
    { n: 3, x: 232, y: 50, label: 'Valladolid' },
    { n: 4, x: 290, y: 82, label: 'Tulum' },
  ];

  protected readonly how = [
    {
      title: 'Si vas a viajar',
      cta: 'Explorar rutas',
      link: '/rutas',
      primary: true,
      steps: [
        { t: 'Explora', d: 'Busca por destino o por lo que quieres vivir: playa, cultura, gastronomía.' },
        { t: 'Entiende el recorrido', d: 'El mapa ilustrado y el itinerario por día muestran las mismas paradas, en el mismo orden.' },
        { t: 'Solicita una cotización', d: 'Cuéntanos fechas y cuántas personas viajan. En este demo la solicitud es simulada.' },
      ],
    },
    {
      title: 'Si eres agente de viajes',
      cta: 'Diseña un recorrido que inspire',
      link: '/agentes',
      primary: false,
      steps: [
        { t: 'Crea una ruta', d: 'Agrega paradas desde el buscador o directamente en el mapa.' },
        { t: 'Ordena y describe', d: 'Mueve las paradas, define días, actividades y notas; el trazo se actualiza solo.' },
        { t: 'Revisa y publica', d: 'Guarda como borrador, mírala como viajero y publícala cuando esté completa.' },
      ],
    },
  ];

  protected search(q: string) {
    this.router.navigate(['/rutas'], { queryParams: q.trim() ? { q: q.trim() } : {} });
  }
}
