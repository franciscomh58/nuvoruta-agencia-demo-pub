import { DeadEnd } from '../ui/dead-end';
import { scrollMotion } from '../motion';
import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { photo } from '../data/photos';
import { PLACE_PHOTOS } from '../data/seed';
import { Stop, categoryLabel, daysLabel, routeDays, routeOrigin, stopStay } from '../models';
import { RouteStore } from '../store';
import { Icon } from '../ui/icon';
import { RouteMap } from '../ui/route-map';

type View = 'mapa' | 'itinerario' | 'galeria';

@Component({
  selector: 'nv-route-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DeadEnd, RouterLink, ReactiveFormsModule, Icon, RouteMap],
  template: `
    @if (route(); as r) {
      @if (preview()) {
        <div class="border-b-[1.5px] border-petrol bg-sand">
          <div class="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
            <p class="flex items-center gap-2 font-semibold text-petrol-deep">
              <nv-icon name="eye" [size]="18" />Vista previa como viajero
              @if (r.status === 'borrador') {
                <span class="badge badge-draft"><nv-icon name="draft" [size]="14" />Borrador sin publicar</span>
              }
              @if (unsaved() && r.status === 'publicado') {
                <span class="badge badge-draft"><nv-icon name="edit" [size]="14" />Cambios sin publicar</span>
              }
            </p>
            <a [routerLink]="['/agente/rutas', r.id]" class="link flex min-h-11 items-center gap-1"><nv-icon name="arrow-left" [size]="16" />Volver al editor</a>
          </div>
        </div>
      }

      <div class="wrap pt-4">
        <a routerLink="/rutas" class="link inline-flex min-h-11 items-center gap-1"><nv-icon name="arrow-left" [size]="16" />Explorar rutas</a>
        <header class="mt-3 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-8">
            <h1 class="text-headline sm:text-page-title">{{ r.title || 'Ruta sin título' }}</h1>
            <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-muted">
              <li class="flex items-center gap-1.5"><nv-icon name="calendar" [size]="18" />{{ days() }}</li>
              <li class="flex items-center gap-1.5"><nv-icon [name]="r.style" [size]="18" />{{ label(r.style) }}</li>
              @if (origin()) {
                <li class="flex items-center gap-1.5"><nv-icon name="flag" [size]="18" />Inicia en {{ origin() }}</li>
              }
              <li class="flex items-center gap-1.5"><nv-icon name="pin" [size]="18" />{{ r.stops.length }} paradas</li>
            </ul>
            @if (r.summary) {
              <p class="mt-4 max-w-[68ch] text-lg">{{ r.summary }}</p>
            }
          </div>
          <div class="lg:col-span-4 lg:justify-self-end lg:text-right">
            <div class="flex flex-wrap gap-2 lg:justify-end">
              <a href="#cotizacion" class="btn btn-primary" (click)="$event.preventDefault(); toQuote()">Solicitar cotización <nv-icon name="arrow-right" [size]="18" /></a>
              <button type="button" class="link inline-flex min-h-11 items-center gap-1.5 px-1" (click)="share(r.title)"><nv-icon name="send" [size]="16" />Compartir ruta</button>
            </div>
            <p class="hint mt-2" role="status">{{ shared() || 'Sin compromiso. En este demo no hay reservas ni precios.' }}</p>
          </div>
        </header>

        @if (cover(); as p) {
          <!-- Mismo nombre que la foto de la tarjeta: la vista se transforma al navegar -->
          <img [src]="p.src" [alt]="p.alt" width="1280" height="720" fetchpriority="high" [style.view-transition-name]="'ruta-' + r.id"
            class="mt-8 aspect-video max-h-[30rem] w-full rounded-card bg-sand object-cover shadow-card" />
        }
      </div>

      <div class="wrap mt-10">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h2 class="text-headline-sm sm:text-headline">Descubre el camino, parada por parada</h2>
          <div class="flex rounded-control border-[1.5px] border-petrol bg-white p-1" role="group" aria-label="Cómo ver la ruta">
            @for (v of views; track v.id) {
              <button type="button" (click)="view.set(v.id)" [attr.aria-pressed]="view() === v.id"
                class="flex min-h-11 items-center gap-2 rounded-[8px] px-3 text-ui font-semibold transition-colors duration-200 sm:px-4"
                [class]="view() === v.id ? 'bg-petrol text-white' : 'text-petrol hover:bg-sand'">
                <nv-icon [name]="v.icon" [size]="18" />
                @if (v.id === 'itinerario') { <span>Itinerario<span class="max-sm:hidden"> por día</span></span> } @else { {{ v.label }} }
              </button>
            }
          </div>
        </div>

        @switch (view()) {
          @case ('mapa') {
            <div class="mt-6 grid gap-6 lg:grid-cols-12">
              <nv-route-map class="h-[24rem] rounded-card border border-line shadow-card lg:sticky lg:top-24 lg:col-span-7 lg:h-[calc(100vh-8rem)] lg:max-h-[40rem]"
                [stops]="r.stops" [selectedId]="selected()" (pick)="select($event)" [label]="'Mapa ilustrado de ' + r.title" />
              <ol class="grid content-start gap-3 lg:col-span-5" aria-label="Paradas de la ruta">
                @for (s of r.stops; track s.id; let i = $index) {
                  <li [id]="'parada-' + s.id" class="card overflow-hidden transition-colors duration-200" [class.border-petrol]="selected() === s.id">
                    <h3>
                      <button type="button" class="flex min-h-16 w-full items-center gap-3 p-4 text-left" (click)="select(selected() === s.id ? null : s.id)"
                        [attr.aria-expanded]="selected() === s.id" [attr.aria-controls]="'ficha-' + s.id">
                        <span class="nv-stop flex-none" [class.is-selected]="selected() === s.id">{{ i + 1 }}</span>
                        <span class="flex-1">
                          <span class="block font-heading text-lg font-bold text-petrol">{{ s.name || 'Parada sin nombre' }}</span>
                          <!-- El itinerario escrito no depende de abrir la ficha (identidad: el mapa no lo reemplaza) -->
                          @if (s.activity && selected() !== s.id) {
                            <span class="block font-body text-sm font-normal text-ink">{{ s.activity }}</span>
                          }
                          <span class="flex items-center gap-1.5 font-body text-sm font-normal text-muted">
                            <nv-icon [name]="s.category" [size]="16" />{{ stay(r.stops, i) }} · {{ label(s.category) }}
                            @if (i === 0) { · Inicio } @else if (i === r.stops.length - 1) { · Final }
                          </span>
                        </span>
                        <nv-icon name="chevron-down" [size]="20" class="text-petrol duration-200 motion-safe:transition-transform" [class.rotate-180]="selected() === s.id" />
                      </button>
                    </h3>
                    @if (selected() === s.id) {
                      <div [id]="'ficha-' + s.id" class="rise-in border-t-2 border-dashed border-sand-deep bg-sand p-4">
                        @if (pic(s); as p) {
                          <img [src]="p.sm" [alt]="p.alt" width="960" height="640" loading="lazy" class="mb-4 aspect-3/2 w-full rounded-control bg-sand object-cover" />
                        }
                        <p class="font-heading text-lg font-bold text-petrol-deep">{{ stay(r.stops, i) }} · {{ s.activity || 'Actividad por definir' }}</p>
                        @if (s.notes) { <p class="mt-1">{{ s.notes }}</p> }
                        @if (s.transport && i > 0) {
                          <p class="mt-3 text-sm text-muted">Llegada desde {{ r.stops[i - 1].name }}: {{ s.transport.toLowerCase() }}@if (s.duration) {, {{ s.duration }} }.</p>
                        }
                      </div>
                    }
                  </li>
                }
              </ol>
            </div>
          }
          @case ('itinerario') {
            <!-- Escritorio: el itinerario se lee junto al mapa fijo, sin dejar media pantalla vacía -->
            <div class="mt-8 grid gap-8 lg:grid-cols-12">
            <ol class="grid content-start gap-8 lg:col-span-7">
              @for (d of itinerary(); track d.label) {
                <li class="grid gap-3 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                  <h3 class="text-xl sm:pt-3">{{ d.label }}</h3>
                  <ul class="grid gap-3">
                    @for (s of d.stops; track s.id) {
                      <li [id]="'parada-' + s.id" class="card flex gap-4 p-4 transition-colors duration-200" [class.border-petrol]="selected() === s.id">
                        <span class="grid h-11 w-11 flex-none place-items-center rounded-full bg-sand text-petrol"><nv-icon [name]="s.category" [size]="22" /></span>
                        <div>
                          <p class="font-heading text-lg font-bold text-petrol">{{ s.name }}</p>
                          <p class="font-semibold text-petrol-deep">{{ s.activity || 'Actividad por definir' }}</p>
                          @if (s.notes) { <p class="mt-1 text-muted">{{ s.notes }}</p> }
                          @if (s.transport) { <p class="mt-2 text-sm text-muted">Traslado: {{ s.transport.toLowerCase() }}@if (s.duration) {, {{ s.duration }} }</p> }
                        </div>
                      </li>
                    }
                  </ul>
                </li>
              }
            </ol>
            <nv-route-map class="h-[22rem] rounded-card border border-line shadow-card max-lg:hidden lg:sticky lg:top-24 lg:col-span-5 lg:h-[calc(100vh-8rem)] lg:max-h-[36rem]"
              [stops]="r.stops" [selectedId]="selected()" (pick)="select($event)" [label]="'Mapa ilustrado de ' + r.title" />
            </div>
          }
          @case ('galeria') {
            @if (gallery().length) {
              <!-- Con un número par de fotos, 2 columnas: sin una foto huérfana en la última fila -->
              <ul class="mt-6 grid gap-5 sm:grid-cols-2" [class]="gallery().length % 2 ? 'lg:grid-cols-3' : ''">
                @for (g of gallery(); track g.p.src) {
                  @let p = g.p;
                  <li>
                    <figure>
                      <img [src]="p.sm" [alt]="p.alt" width="960" height="640" loading="lazy" class="aspect-3/2 w-full rounded-card bg-sand object-cover" />
                      <figcaption class="mt-2 text-sm text-muted">
                        @if (g.place) { <span class="font-semibold text-ink">{{ g.place }}</span> · }Foto: {{ p.credit }} · <a [href]="p.page" class="link font-medium" target="_blank" rel="noopener">{{ p.license }}</a>
                      </figcaption>
                    </figure>
                  </li>
                }
              </ul>
            } @else {
              <p class="mt-8 text-muted">Esta ruta todavía no tiene fotografías.</p>
            }
          }
        }
        <p class="hint mt-6 max-w-[75ch]">
          El trazo del mapa es un recorrido ilustrativo: no representa carreteras, tiempos de traslado ni instrucciones de navegación. Itinerario con datos de muestra.
        </p>
      </div>

      @if (!quoteInView() && !sent()) {
        <div class="fixed inset-x-0 bottom-0 z-[1000] border-t border-line bg-white px-4 py-2 sm:hidden">
          <a href="#cotizacion" class="btn btn-primary w-full" (click)="$event.preventDefault(); toQuote()">Solicitar cotización <nv-icon name="arrow-right" [size]="18" /></a>
        </div>
      }

      <section #quote id="cotizacion" tabindex="-1" class="mt-20 bg-sand py-16 outline-none max-sm:pb-24" aria-labelledby="cotizacion-h">
        <div class="wrap grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <h2 id="cotizacion-h" class="text-headline-sm sm:text-headline">Solicitar cotización</h2>
            <p class="mt-3 max-w-[46ch]">Cuéntanos cuándo quieres viajar y cuántas personas van. Un agente prepararía una propuesta para <strong class="font-semibold">{{ r.title }}</strong>.</p>
            <p class="note mt-6 inline-flex max-w-[46ch] items-start gap-2 px-4 py-3 text-sm font-medium">
              <nv-icon name="info" [size]="18" class="mt-0.5" />
              Demostración: la solicitud se guarda sólo en este navegador y no se envía a nadie.
            </p>
          </div>

          <div class="card p-6 sm:p-8 lg:col-span-7">
            @if (sent()) {
              <div class="rise-in py-6 text-center" role="status">
                <span class="mx-auto grid h-14 w-14 place-items-center rounded-full border-[2.5px] border-turq-strong text-turq-strong"><nv-icon name="check" [size]="28" /></span>
                <h3 class="mt-4 text-2xl">Recibimos tu solicitud</h3>
                <p class="mx-auto mt-2 max-w-[44ch] text-muted">Gracias, {{ form.value.name }}. En un sitio real, un agente te escribiría a {{ form.value.email }} con la propuesta.</p>
                <dl class="note mx-auto mt-6 grid max-w-sm grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4 text-left text-sm">
                  <dt class="font-semibold">Ruta</dt><dd>{{ r.title }}</dd>
                  <dt class="font-semibold">Personas</dt><dd>{{ form.value.travelers }}</dd>
                  <dt class="font-semibold">Cuándo</dt><dd>{{ form.value.when || 'Sin fecha definida' }}</dd>
                  @if (form.value.message) { <dt class="font-semibold">Nota</dt><dd class="break-words">{{ form.value.message }}</dd> }
                </dl>
                <a routerLink="/rutas" class="btn btn-secondary mt-6">Explorar más rutas</a>
              </div>
            } @else {
              @if (preview()) {
                <p class="note mb-5 flex items-start gap-2 px-4 py-3 text-sm font-medium">
                  <nv-icon name="info" [size]="18" class="mt-0.5" />Vista previa: el formulario está desactivado para no registrar solicitudes de prueba.
                </p>
              }
              <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
                <fieldset [disabled]="preview()" class="grid gap-5 disabled:opacity-60 sm:grid-cols-2">
                <div class="field">
                  <label for="q-name">Nombre</label>
                  <input id="q-name" class="input" formControlName="name" autocomplete="name" [attr.aria-invalid]="bad('name')" [attr.aria-describedby]="bad('name') ? 'q-name-e' : null" />
                  @if (bad('name')) { <p id="q-name-e" class="error-text"><nv-icon name="alert" [size]="16" />Escribe tu nombre.</p> }
                </div>
                <div class="field">
                  <label for="q-email">Correo electrónico</label>
                  <input id="q-email" type="email" class="input" formControlName="email" autocomplete="email" [attr.aria-invalid]="bad('email')" [attr.aria-describedby]="bad('email') ? 'q-email-e' : null" />
                  @if (bad('email')) { <p id="q-email-e" class="error-text"><nv-icon name="alert" [size]="16" />Escribe un correo válido, por ejemplo nombre&#64;correo.com.</p> }
                </div>
                <div class="field">
                  <label for="q-travelers">Personas que viajan</label>
                  <input id="q-travelers" type="number" min="1" max="40" inputmode="numeric" class="input" formControlName="travelers" [attr.aria-invalid]="bad('travelers')" [attr.aria-describedby]="bad('travelers') ? 'q-travelers-e' : null" />
                  @if (bad('travelers')) { <p id="q-travelers-e" class="error-text"><nv-icon name="alert" [size]="16" />Indica entre 1 y 40 personas.</p> }
                </div>
                <div class="field">
                  <label for="q-when">¿Cuándo te gustaría viajar? <span class="font-normal text-muted">(opcional)</span></label>
                  <input id="q-when" class="input" formControlName="when" placeholder="Marzo, Semana Santa, sin fecha…" />
                </div>
                <div class="field sm:col-span-2">
                  <label for="q-message">Algo que debamos saber <span class="font-normal text-muted">(opcional)</span></label>
                  <textarea id="q-message" rows="3" class="input" formControlName="message"></textarea>
                </div>
                @if (failed()) {
                  <p class="error-text sm:col-span-2" role="alert"><nv-icon name="alert" [size]="16" />No pudimos guardar tu solicitud. Intenta de nuevo.</p>
                }
                <div class="sm:col-span-2">
                  <button type="submit" class="btn btn-primary max-sm:w-full"><nv-icon name="send" [size]="18" />Solicitar cotización</button>
                </div>
                </fieldset>
              </form>
            }
          </div>
        </div>
      </section>
    } @else {
      <div class="wrap mx-auto max-w-md py-24 text-center">
        <nv-dead-end />
        <h1 class="mt-6 text-3xl">Esta ruta no está disponible</h1>
        <p class="mt-2 text-muted">Puede que aún no esté publicada o que el enlace haya cambiado.</p>
        <a routerLink="/rutas" class="btn btn-primary mt-6">Explorar rutas</a>
      </div>
    }
  `,
})
export class RouteDetail {
  private readonly store = inject(RouteStore);
  private readonly title = inject(Title);

  readonly id = input.required<string>();
  /** `?desde=editor`: el agente llegó con «Ver como viajero». */
  readonly desde = input<string>();

  protected readonly views: { id: View; label: string; icon: 'map' | 'calendar' | 'image' }[] = [
    { id: 'mapa', label: 'Mapa', icon: 'map' },
    { id: 'itinerario', label: 'Itinerario por día', icon: 'calendar' },
    { id: 'galeria', label: 'Galería', icon: 'image' },
  ];
  protected readonly view = signal<View>('mapa');
  protected readonly selected = signal<string | null>(null);
  protected readonly sent = signal(false);
  protected readonly failed = signal(false);
  protected readonly shared = signal('');
  /** El formulario de cotización está en pantalla: el botón fijo de móvil sobra. */
  protected readonly quoteInView = signal(false);
  private readonly quote = viewChild<ElementRef<HTMLElement>>('quote');

  /** Los borradores sólo los ve el agente (vista previa). */
  protected readonly route = computed(() => {
    const p = this.store.preview();
    if (p && p.id === this.id() && this.desde() === 'editor' && this.store.agent()) return p;
    const r = this.store.get(this.id());
    return r && (r.status === 'publicado' || this.store.agent()) ? r : undefined;
  });
  /** La vista previa muestra una versión distinta de la que ven los viajeros. */
  protected readonly unsaved = computed(() => this.store.preview()?.id === this.id() && this.desde() === 'editor');
  protected readonly preview = computed(() => this.store.agent() && (this.route()?.status === 'borrador' || this.desde() === 'editor'));
  protected readonly cover = computed(() => photo(this.route()?.cover));
  protected readonly days = computed(() => daysLabel(routeDays(this.route()!)));
  protected readonly origin = computed(() => routeOrigin(this.route()!));
  /** La portada ya se ve arriba: no se repite en la galería salvo que sea la única foto. */
  protected readonly gallery = computed(() => {
    const r = this.route();
    if (!r) return [];
    const keys = r.gallery.length > 1 ? r.gallery.filter((k) => k !== r.cover) : r.gallery;
    return keys.flatMap((k) => {
      const p = photo(k);
      const place = r.stops.find((s) => s.photo === k)?.name ?? Object.keys(PLACE_PHOTOS).find((n) => PLACE_PHOTOS[n] === k);
      return p ? [{ p, place }] : [];
    });
  });

  /** Agrupa paradas por día; si la siguiente parada llega días después, el rango cubre la estancia. */
  protected readonly itinerary = computed(() => {
    const stops = this.route()?.stops ?? [];
    const dayList = [...new Set(stops.map((s) => s.day))].sort((a, b) => a - b);
    return dayList.map((day, i) => {
      const end = i < dayList.length - 1 ? dayList[i + 1] - 1 : day;
      return { label: end > day ? `Días ${day}–${end}` : `Día ${day}`, stops: stops.filter((s) => s.day === day) };
    });
  });

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    travelers: [2, [Validators.required, Validators.min(1), Validators.max(40)]],
    when: [''],
    message: [''],
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const io = new IntersectionObserver(([e]) => this.quoteInView.set(e.isIntersecting));
      // La sección aparece tras resolver la ruta: se observa cuando exista.
      const watch = setInterval(() => {
        const el = this.quote()?.nativeElement;
        if (el) { io.observe(el); clearInterval(watch); }
      }, 200);
      destroyRef.onDestroy(() => { clearInterval(watch); io.disconnect(); });
    });
    effect(() => {
      const r = this.route();
      if (r) this.title.setTitle(`${r.title || 'Ruta sin título'} · Nuvoruta`);
    });
  }

  protected label = categoryLabel;
  protected stay = stopStay;
  protected pic = (s: Stop) => photo(s.photo);
  protected bad = (name: 'name' | 'email' | 'travelers') => (this.form.controls[name].touched && this.form.controls[name].invalid) || null;

  protected select(id: string | null) {
    this.selected.set(id);
    // Selección desde el mapa: acerca la ficha asociada en la lista.
    if (id) setTimeout(() => document.getElementById('parada-' + id)?.scrollIntoView({ block: 'nearest', behavior: scrollMotion() }));
  }

  /** Comparte con el menú del sistema; si no existe, copia el enlace. */
  protected async share(title: string) {
    const url = location.href.split('?')[0];
    try {
      if (navigator.share) await navigator.share({ title: `${title} · Nuvoruta`, url });
      else {
        await navigator.clipboard.writeText(url);
        this.shared.set('Enlace copiado. Pégalo donde quieras compartir la ruta.');
      }
    } catch (e) {
      // Cerrar el menú de compartir no es un error.
      if ((e as Error).name !== 'AbortError') this.shared.set('No pudimos copiar el enlace. Cópialo desde la barra del navegador.');
    }
  }

  protected toQuote() {
    const el = this.quote()?.nativeElement;
    el?.scrollIntoView({ behavior: scrollMotion() });
    el?.focus({ preventScroll: true });
  }

  protected submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      setTimeout(() => document.querySelector<HTMLElement>('#cotizacion [aria-invalid="true"]')?.focus());
      return;
    }
    const ok = this.store.addQuote({ routeId: this.id(), ...this.form.getRawValue(), sentAt: new Date().toISOString() });
    this.sent.set(ok);
    this.failed.set(!ok);
  }
}
