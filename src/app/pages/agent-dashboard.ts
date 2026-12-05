import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { photo } from '../data/photos';
import { TravelRoute, daysLabel, routeDays, routeIssues, workingVersion } from '../models';
import { RouteStore } from '../store';
import { Icon } from '../ui/icon';
import { Flags } from '../ui/flags';
import { routeFlags } from '../data/seed';

@Component({
  selector: 'nv-agent-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Flags],
  template: `
    <div class="wrap py-10">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="text-headline sm:text-page-title">Mis rutas</h1>
          <p class="mt-1 text-muted">{{ summary() }}</p>
        </div>
        <button type="button" class="btn btn-primary" (click)="create()"><nv-icon name="plus" [size]="18" />Crear ruta</button>
      </div>

      @if (error()) {
        <p class="error-text mt-6" role="alert"><nv-icon name="alert" [size]="16" />{{ error() }}</p>
      }

      <p class="sr-only" role="status">{{ announce() }}</p>
      @if (removed(); as rm) {
        <p class="note rise-in mt-6 flex flex-wrap items-center justify-between gap-x-3 px-3 py-1.5 text-sm font-semibold">
          <span class="flex items-center gap-1.5"><nv-icon name="trash" [size]="16" />«{{ rm.route.title || 'Ruta sin título' }}» eliminada{{ rm.route.status === 'publicado' ? '; ya no aparece para los viajeros' : '' }}</span>
          <button id="undo-del" type="button" class="link min-h-11" (click)="undoRemove()">Deshacer</button>
        </p>
      }

      @if (rows().length) {
        <ul class="mt-8 grid gap-3">
          @for (row of rows(); track row.route.id) {
            <li class="card grid gap-4 p-4 sm:grid-cols-[6rem_1fr_auto] sm:items-center">
              <div class="aspect-4/3 w-24 overflow-hidden rounded-control bg-sand max-sm:hidden">
                @if (row.cover; as p) { <img [src]="p.sm" alt="" loading="lazy" class="h-full w-full object-cover" /> }
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 class="text-lg">{{ row.route.title || 'Ruta sin título' }}</h2>
                  @if (row.flags.length) { <nv-flags [codes]="row.flags" /> }
                  @if (row.route.status === 'publicado') {
                    <span class="badge badge-published"><nv-icon name="published" [size]="14" />Publicada</span>
                    @if (row.route.draft) {
                      <span class="badge badge-draft"><nv-icon name="edit" [size]="14" />Cambios sin publicar</span>
                    }
                  } @else if (row.issues) {
                    <span class="badge badge-incomplete"><nv-icon name="alert" [size]="14" />Borrador incompleto</span>
                  } @else {
                    <span class="badge badge-draft"><nv-icon name="draft" [size]="14" />Borrador</span>
                  }
                </div>
                <p class="mt-1 text-sm text-muted">
                  {{ row.route.stops.length === 1 ? '1 parada' : row.route.stops.length + ' paradas' }}
                  @if (row.days) { · {{ row.days }} }
                  · Actualizada el {{ row.updated }}
                  @if (row.issues) { · {{ row.issues === 1 ? 'Falta 1 dato para publicar' : 'Faltan ' + row.issues + ' datos para publicar' }} }
                </p>
              </div>
              <div class="flex flex-wrap gap-2">
                <a [routerLink]="['/agente/rutas', row.route.id]" class="btn btn-secondary btn-sm"><nv-icon name="edit" [size]="16" />Editar</a>
                <a [routerLink]="['/rutas', row.route.id]" [queryParams]="{ desde: 'editor' }" class="btn btn-secondary btn-sm"
                  [attr.aria-label]="'Ver como viajero: ' + (row.route.title || 'ruta sin título')"><nv-icon name="eye" [size]="16" /><span class="sm:hidden">Ver</span><span class="max-sm:hidden">Ver como viajero</span></a>
                <button type="button" class="btn btn-secondary btn-sm btn-icon" (click)="duplicate(row.route)"
                  [attr.aria-label]="'Duplicar ' + (row.route.title || 'ruta sin título')" title="Duplicar como borrador"><nv-icon name="copy" [size]="18" /></button>
                <button type="button" class="btn btn-quiet-danger btn-sm btn-icon" (click)="remove(row.route)"
                  [attr.aria-label]="'Eliminar ' + (row.route.title || 'ruta sin título')"><nv-icon name="trash" [size]="18" /></button>
              </div>
            </li>
          }
        </ul>
      } @else {
        <div class="mx-auto max-w-md py-20 text-center">
          <svg viewBox="0 0 160 90" class="mx-auto w-40" aria-hidden="true">
            <path class="stroke-turq-strong" d="M16 68 C 46 18, 84 84, 144 26" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" />
            <circle class="fill-white stroke-petrol" cx="16" cy="68" r="8" stroke-width="2.5" />
            <path class="stroke-petrol" d="M16 64v8M12 68h8" stroke-width="2" stroke-linecap="round" />
            <circle class="fill-coral" cx="144" cy="26" r="6" />
          </svg>
          <h2 class="mt-6 text-2xl">Aún no tienes rutas</h2>
          <p class="mt-2 text-muted">Crea la primera o recupera las rutas de muestra del demo.</p>
          <button type="button" class="btn btn-primary mt-6" (click)="create()"><nv-icon name="plus" [size]="18" />Crear ruta</button>
        </div>
      }

      <hr class="route-rule mt-12" />
      <div class="flex flex-wrap items-center justify-between gap-4 py-6">
        <p class="hint max-w-[60ch]">Demo sin servidor: las rutas viven en este navegador. Puedes volver al estado inicial cuando quieras.</p>
        <button type="button" class="btn btn-secondary btn-sm" (click)="dialog.showModal()"><nv-icon name="refresh" [size]="16" />Restaurar datos de muestra</button>
      </div>
    </div>

    <!-- Confirmación breve: el único uso de modal del sitio (identidad.md §7) -->
    <!-- Contenido fijo (no dentro de @if) para que exista al abrir con showModal() y autofocus funcione -->
    <dialog #dialog aria-labelledby="dlg-h" class="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-card border border-line p-6 shadow-float backdrop:bg-petrol-deep/50">
      <h2 id="dlg-h" class="text-xl">¿Restaurar los datos de muestra?</h2>
      <p class="mt-2 text-muted">Se perderán las rutas que creaste y los cambios hechos en este navegador.</p>
      <div class="mt-6 flex flex-wrap justify-end gap-2">
        <button type="button" class="btn btn-secondary" autofocus (click)="dialog.close()">Cancelar</button>
        <button type="button" class="btn btn-danger" (click)="confirmReset()">Restaurar</button>
      </div>
    </dialog>
  `,
})
export class AgentDashboard {
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly removed = signal<{ route: TravelRoute; index: number } | null>(null);
  protected readonly announce = signal('');
  protected readonly error = signal('');

  protected readonly rows = computed(() =>
    this.store.routes().map((route) => {
      const d = routeDays(route);
      return { route, updated: new Date(route.updatedAt).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }), cover: photo(route.cover), flags: routeFlags(route.stops), days: d ? daysLabel(d) : '', issues: route.status === 'borrador' ? routeIssues(route).length : 0 };
    }),
  );
  protected readonly summary = computed(() => {
    const all = this.store.routes();
    const pub = all.filter((r) => r.status === 'publicado').length;
    return `${pub} ${pub === 1 ? 'publicada' : 'publicadas'} · ${all.length - pub} en borrador`;
  });

  protected create() {
    this.router.navigate(['/agente/rutas', 'nueva']);
  }

  /** Sin confirmación: se elimina al momento y queda «Deshacer» hasta la siguiente eliminación. */
  protected remove(route: TravelRoute) {
    const index = this.store.routes().findIndex((r) => r.id === route.id);
    if (!this.done(this.store.remove(route.id))) return;
    this.removed.set({ route, index });
    this.announce.set(`${route.title || 'Ruta sin título'} eliminada. Puedes deshacerlo.`);
    // El botón pulsado desaparece con su fila: el foco pasa a «Deshacer».
    setTimeout(() => document.getElementById('undo-del')?.focus());
  }

  /** Parte de una ruta existente: copia la versión de trabajo como borrador nuevo y la abre en el editor. */
  protected duplicate(route: TravelRoute) {
    const copy: TravelRoute = { ...structuredClone(workingVersion(route)), id: crypto.randomUUID().slice(0, 8), status: 'borrador', title: `Copia de ${route.title || 'ruta sin título'}` };
    if (this.done(this.store.save(copy))) this.router.navigate(['/agente/rutas', copy.id]);
  }

  protected undoRemove() {
    const rm = this.removed();
    if (!rm || !this.done(this.store.restore(rm.route, rm.index))) return;
    this.removed.set(null);
    this.announce.set(`${rm.route.title || 'Ruta sin título'} restaurada.`);
  }

  protected confirmReset() {
    if (this.done(this.store.reset())) this.removed.set(null);
    this.dialog().nativeElement.close();
  }

  private done(ok: boolean) {
    this.error.set(ok ? '' : 'No pudimos guardar los cambios. Intenta de nuevo.');
    return ok;
  }
}
