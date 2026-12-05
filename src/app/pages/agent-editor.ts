import { scrollMotion } from '../motion';
import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PHOTOS } from '../data/photos';
import { PLACES, PLACE_PHOTOS, placeFlag } from '../data/seed';
import { Flags } from '../ui/flags';
import {
  CATEGORIES, Category, RouteIssue, Stop, TRANSPORTS, TravelRoute, categoryLabel, publicVersion, routeContent, routeIssues, stopStay, workingVersion,
} from '../models';
import { RouteStore, blankRoute } from '../store';
import { Icon } from '../ui/icon';
import { RouteMap } from '../ui/route-map';

type Pane = 'paradas' | 'mapa' | 'datos';
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const value = (e: Event) => (e.target as HTMLInputElement).value;

type ConfirmKind = 'retirar' | 'descartar' | 'salir';

@Component({
  selector: 'nv-agent-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, RouteMap, Flags],
  host: { '(window:beforeunload)': 'onUnload($event)', '(window:keydown)': 'onKey($event)' },
  template: `
    @if (draft(); as r) {
      <!-- Barra de acciones y estado de guardado -->
      <div class="sticky top-0 z-[1100] border-b border-line bg-white">
        <div class="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 max-sm:flex-nowrap">
          <div class="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-0.5">
            <a routerLink="/agente" class="link flex min-h-11 items-center gap-1"><nv-icon name="arrow-left" [size]="16" />Mis rutas</a>
            @if (r.status === 'publicado') {
              <span class="badge badge-published"><nv-icon name="published" [size]="14" />Publicada</span>
            } @else if (issues().length) {
              <span class="badge badge-incomplete"><nv-icon name="alert" [size]="14" />Borrador incompleto</span>
            } @else {
              <span class="badge badge-draft"><nv-icon name="draft" [size]="14" />Borrador</span>
            }
            <p class="flex items-center gap-1.5 text-sm font-semibold" role="status"
              [class]="saveState() === 'error' ? 'text-coral-strong' : dirty() || pending() || hasDraft() || saveState() === 'retired' ? 'text-petrol-deep' : 'text-turq-strong'">
              @if (saveState() === 'error') {
                <nv-icon name="alert" [size]="16" />No pudimos guardar los cambios. Intenta de nuevo.
              } @else if (dirty()) {
                <nv-icon name="edit" [size]="16" />Cambios sin guardar
              } @else if (saveState() === 'retired') {
                <nv-icon name="draft" [size]="16" /><span>Publicación retirada<span class="max-sm:hidden">: los viajeros ya no ven esta ruta</span></span>
              } @else if (hasDraft()) {
                <nv-icon name="draft" [size]="16" /><span>Cambios guardados<span class="max-sm:hidden">, sin publicar</span></span>
              } @else if (r.status === 'publicado') {
                <nv-icon name="published" [size]="16" /><span class="sm:hidden">Al día</span><span class="max-sm:hidden">Publicada y al día</span>
              } @else if (pending()) {
                <!-- Guardado, pero incompleto: tono neutro, no el verde de «todo listo» -->
                <nv-icon name="draft" [size]="16" /><span>Guardado · {{ pending() === 1 ? 'falta 1 dato' : 'faltan ' + pending() + ' datos' }}<span class="max-sm:hidden"> para publicar</span></span>
              } @else {
                <nv-icon name="check" [size]="16" />Tu ruta está guardada
              }
            </p>
          </div>
          <!-- En móvil, las acciones bajan a una barra fija al alcance del pulgar y con texto -->
          <div class="flex flex-none flex-wrap justify-end gap-2 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-[1100] max-sm:grid max-sm:grid-cols-3 max-sm:border-t max-sm:border-line max-sm:bg-white max-sm:px-4 max-sm:py-2">
            <button type="button" class="btn btn-secondary btn-sm" (click)="previewAsTraveler()"><nv-icon name="eye" [size]="16" class="max-sm:hidden" /><span class="sm:hidden">Vista previa</span><span class="max-sm:hidden">Ver como viajero</span></button>
            @if (r.status === 'publicado') {
              <!-- Guardar en una ruta publicada no cambia lo que ven los viajeros -->
              <button type="button" class="btn btn-secondary btn-sm" (click)="save()" [disabled]="!dirty()" aria-keyshortcuts="Control+S" [title]="dirty() ? 'Guardar cambios sin publicar (Ctrl+S)' : 'No hay cambios por guardar'"><nv-icon name="save" [size]="16" class="max-sm:hidden" />Guardar</button>
              <button type="button" class="btn btn-primary btn-sm" (click)="publish()" [disabled]="!dirty() && !hasDraft()"><span>Publicar<span class="max-sm:hidden"> cambios</span></span></button>
            } @else {
              <button type="button" class="btn btn-secondary btn-sm" (click)="save()" [disabled]="!dirty()" aria-keyshortcuts="Control+S" [title]="dirty() ? 'Guardar borrador (Ctrl+S)' : 'No hay cambios por guardar'"><nv-icon name="save" [size]="16" class="max-sm:hidden" /><span>Guardar<span class="max-sm:hidden"> borrador</span></span></button>
              <button type="button" class="btn btn-primary btn-sm" (click)="publish()">Publicar</button>
            }
          </div>
        </div>
      </div>

      <div class="wrap py-6 max-sm:pb-28">
        @if (saveState() === 'published' && !dirty()) {
          <div class="note rise-in mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3" role="status">
            <p class="flex items-center gap-2 font-semibold text-petrol-deep">
              <nv-icon name="published" [size]="20" class="text-turq-strong" />Ruta publicada. Los viajeros ya pueden verla en «Explorar rutas».
            </p>
            <a [routerLink]="['/rutas', r.id]" class="btn btn-primary btn-sm">Ver ruta publicada <nv-icon name="arrow-right" [size]="16" /></a>
          </div>
        }
        <h1 class="text-2xl sm:text-headline-sm">{{ r.title || 'Ruta sin título' }}</h1>

        <!-- Móvil: edición por etapas -->
        <div class="mt-4 flex rounded-control border-[1.5px] border-petrol bg-white p-1 lg:hidden" role="group" aria-label="Secciones del editor">
          @for (p of panes; track p.id) {
            <button type="button" (click)="pane.set(p.id)" [attr.aria-pressed]="pane() === p.id"
              class="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[8px] text-ui font-semibold"
              [class]="pane() === p.id ? 'bg-petrol text-white' : 'text-petrol'">
              <nv-icon [name]="p.icon" [size]="18" />{{ p.label }}
            </button>
          }
        </div>

        @if (showIssues() && issues().length) {
          <div id="pendientes" tabindex="-1" class="mt-4 rounded-card border-2 border-coral-strong bg-[#fbeee9] p-4 outline-none" role="alert">
            <p class="flex items-center gap-2 font-semibold text-coral-strong"><nv-icon name="alert" />Falta esto para publicar</p>
            <ul class="mt-2 grid gap-1">
              @for (issue of issues(); track issue.message) {
                <li>
                  <button type="button" class="link flex min-h-11 items-center gap-1.5 text-left" (click)="goTo(issue)">
                    <nv-icon name="arrow-right" [size]="16" class="flex-none" />{{ issue.message }}
                  </button>
                </li>
              }
            </ul>
          </div>
        }

        <div class="mt-6 grid gap-6 lg:grid-cols-[26rem_1fr]">
          <div class="grid content-start gap-6">
            <!-- Paradas -->
            <section class="card p-5" [class]="pane() === 'paradas' ? '' : 'max-lg:hidden'" aria-labelledby="paradas-h">
              <h2 id="paradas-h" class="text-lg">Paradas</h2>
              <details class="group mt-2 text-sm">
                <summary class="flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-turq-strong [&::-webkit-details-marker]:hidden">
                  <nv-icon name="info" [size]="16" />Cómo armar una buena ruta
                  <nv-icon name="chevron-down" [size]="16" class="duration-200 group-open:rotate-180 motion-safe:transition-transform" />
                </summary>
                <ul class="note mt-1 grid list-disc gap-1.5 py-3 pr-3 pl-8 text-ink">
                  <li>Entre 3 y 6 paradas se leen bien en el mapa y en el itinerario.</li>
                  <li>Ordénalas como se recorren: arrastra la fila o usa las flechas.</li>
                  <li>Una actividad concreta por parada: «Ruta de cocina yucateca», no «Mérida».</li>
                  <li>Para publicar, cada parada necesita nombre y actividad, y la ruta título y resumen.</li>
                </ul>
              </details>
              <form class="mt-4" (submit)="$event.preventDefault(); addPlace(place.value) && (place.value = '')">
                <label for="add-place" class="label">Agregar un destino</label>
                <div class="mt-1.5 flex gap-2">
                  <input #place id="add-place" class="input" list="lugares" placeholder="Escribe un destino" autocomplete="off" aria-describedby="add-place-h" />
                  <datalist id="lugares">
                    @for (p of places; track p.name) { <option [value]="p.name"></option> }
                  </datalist>
                  <button type="submit" class="btn btn-secondary"><nv-icon name="plus" [size]="18" />Agregar</button>
                </div>
                @if (addError()) {
                  <p class="error-text mt-1.5" role="alert"><nv-icon name="alert" [size]="16" />{{ addError() }}</p>
                }
                <p id="add-place-h" class="hint mt-1.5">También puedes hacer clic en el mapa para colocar una parada.</p>
              </form>

              <p class="sr-only" role="status">{{ announce() }}</p>

              @if (removed(); as rm) {
                <p class="note rise-in mt-4 flex flex-wrap items-center justify-between gap-x-3 px-3 py-1.5 text-sm font-semibold">
                  <span class="flex items-center gap-1.5"><nv-icon name="trash" [size]="16" />«{{ rm.stop.name || 'Parada sin nombre' }}» eliminada</span>
                  <button type="button" class="link min-h-11" (click)="undoRemove()">Deshacer</button>
                </p>
              }

              @if (r.stops.length) {
                <ol class="mt-5 grid gap-2">
                  @for (s of r.stops; track s.id; let i = $index) {
                    <li class="overflow-hidden rounded-control border-[1.5px] transition-colors duration-200"
                      [class]="dragTo() === i && dragFrom() !== i ? 'border-turq-strong bg-turq/10 ring-2 ring-turq-strong' : selected() === s.id ? 'border-petrol bg-page' : 'border-line bg-white'"
                      [class.opacity-50]="dragFrom() === i"
                      (dragover)="dragOver($event, i)" (drop)="drop($event)">
                      <div class="flex items-center gap-1 p-1.5">
                        <!-- Arrastrar es un atajo para ratón; las flechas siguen siendo la vía de teclado y táctil -->
                        <span draggable="true" class="hidden h-11 w-6 flex-none cursor-grab place-items-center text-muted hover:text-petrol pointer-fine:grid"
                          title="Arrastra para reordenar" aria-hidden="true" (dragstart)="dragStart($event, i)" (dragend)="dragEnd()"><nv-icon name="grip" [size]="18" /></span>
                        <button type="button" class="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[8px] px-1.5 text-left"
                          (click)="selected.set(selected() === s.id ? null : s.id)" [attr.aria-expanded]="selected() === s.id">
                          <span class="nv-stop flex-none" [class.is-selected]="selected() === s.id">{{ i + 1 }}</span>
                          <span class="min-w-0">
                            <span class="flex min-w-0 items-center gap-2">
                              @if (flag(s.name); as f) { <nv-flags [codes]="[f]" /> }
                              <span class="truncate font-semibold text-petrol-deep">{{ s.name || 'Parada sin nombre' }}</span>
                            </span>
                            <span class="flex flex-wrap items-center gap-x-2 text-caption text-muted">
                              {{ stay(r.stops, i) }} · {{ label(s.category) }}
                              @if (!s.name.trim() || !s.activity.trim()) {
                                <span class="flex items-center gap-1 font-semibold text-coral-strong"><nv-icon name="alert" [size]="14" />Incompleta</span>
                              }
                            </span>
                          </span>
                          <nv-icon name="chevron-down" [size]="20" class="ml-auto text-muted duration-200 motion-safe:transition-transform"
                            [class.rotate-180]="selected() === s.id" />
                        </button>
                        <button type="button" class="btn btn-secondary btn-icon" [disabled]="i === 0" (click)="move(i, -1)"
                          [attr.aria-label]="'Mover arriba: ' + (s.name || 'parada ' + (i + 1))" title="Mover arriba"><nv-icon name="arrow-up" [size]="18" /></button>
                        <button type="button" class="btn btn-secondary btn-icon" [disabled]="i === r.stops.length - 1" (click)="move(i, 1)"
                          [attr.aria-label]="'Mover abajo: ' + (s.name || 'parada ' + (i + 1))" title="Mover abajo"><nv-icon name="arrow-down" [size]="18" /></button>
                        <button type="button" class="btn btn-quiet-danger btn-icon" (click)="removeStop(s.id)"
                          [attr.aria-label]="'Eliminar: ' + (s.name || 'parada ' + (i + 1))" title="Eliminar parada"><nv-icon name="trash" [size]="18" /></button>
                      </div>

                      @if (selected() === s.id) {
                        <div class="rise-in grid gap-4 border-t border-line p-4">
                          <div class="grid grid-cols-[1fr_5.5rem] gap-3">
                            <div class="field">
                              <label [for]="'s-name-' + s.id">Nombre</label>
                              <input [id]="'s-name-' + s.id" class="input" [value]="s.name" (input)="patchStop(s.id, { name: val($event) })"
                                [attr.aria-invalid]="showIssues() && !s.name.trim() ? true : null"
                                [attr.aria-describedby]="showIssues() && !s.name.trim() ? 's-name-e-' + s.id : null" />
                              @if (showIssues() && !s.name.trim()) {
                                <p [id]="'s-name-e-' + s.id" class="error-text"><nv-icon name="alert" [size]="16" />Escribe el nombre.</p>
                              }
                            </div>
                            <div class="field">
                              <label [for]="'s-day-' + s.id">Día</label>
                              <input [id]="'s-day-' + s.id" type="number" min="1" max="60" inputmode="numeric" class="input" [value]="s.day"
                                (input)="patchStop(s.id, { day: +val($event) || 0 })" [attr.aria-invalid]="showIssues() && s.day < 1 ? true : null" />
                            </div>
                          </div>
                          <div class="field">
                            <label [for]="'s-act-' + s.id">Actividad</label>
                            <input [id]="'s-act-' + s.id" class="input" [value]="s.activity" (input)="patchStop(s.id, { activity: val($event) })"
                              placeholder="Explora Valladolid" [attr.aria-invalid]="showIssues() && !s.activity.trim() ? true : null"
                              [attr.aria-describedby]="showIssues() && !s.activity.trim() ? 's-act-e-' + s.id : null" />
                            @if (showIssues() && !s.activity.trim()) {
                              <p [id]="'s-act-e-' + s.id" class="error-text"><nv-icon name="alert" [size]="16" />Describe qué se hace en esta parada.</p>
                            }
                          </div>
                          <div class="field">
                            <label [for]="'s-notes-' + s.id">Notas <span class="font-normal text-muted">(opcional)</span></label>
                            <textarea [id]="'s-notes-' + s.id" rows="2" class="input" [value]="s.notes" (input)="patchStop(s.id, { notes: val($event) })"></textarea>
                          </div>
                          <div class="grid grid-cols-2 gap-3">
                            <div class="field">
                              <label [for]="'s-cat-' + s.id">Experiencia</label>
                              <select [id]="'s-cat-' + s.id" class="input" (change)="patchStop(s.id, { category: $any(val($event)) })">
                                @for (c of categories; track c.id) { <option [value]="c.id" [selected]="c.id === s.category">{{ c.label }}</option> }
                              </select>
                            </div>
                            <div class="field">
                              <label [for]="'s-tr-' + s.id">Transporte</label>
                              <select [id]="'s-tr-' + s.id" class="input" [disabled]="i === 0" (change)="patchStop(s.id, { transport: val($event) })">
                                @for (t of transports; track t) { <option [value]="t" [selected]="t === s.transport">{{ t || 'Sin definir' }}</option> }
                              </select>
                            </div>
                          </div>
                          <div class="field">
                            <label [for]="'s-dur-' + s.id">Tiempo aproximado de traslado <span class="font-normal text-muted">(opcional)</span></label>
                            <input [id]="'s-dur-' + s.id" class="input" [value]="s.duration" (input)="patchStop(s.id, { duration: val($event) })"
                              placeholder="2 h aprox." [attr.aria-describedby]="'s-dur-h-' + s.id" />
                            <p [id]="'s-dur-h-' + s.id" class="hint">Aparece en el itinerario como dato aproximado; el mapa nunca indica tiempos. Déjalo vacío si no lo tienes.</p>
                          </div>
                        </div>
                      }
                    </li>
                  }
                </ol>
              } @else {
                <div class="mt-5 rounded-control border-2 border-dashed border-line px-4 py-8 text-center">
                  <nv-icon name="route" [size]="32" class="text-turq-strong" />
                  <p class="mt-2 font-heading text-lg font-bold text-petrol">Agrega tu primera parada</p>
                  <p class="mt-1 text-sm text-muted">Busca un destino arriba o haz clic en el mapa.</p>
                </div>
              }
            </section>

            <!-- Datos de la ruta -->
            <section class="card p-5" [class]="pane() === 'datos' ? '' : 'max-lg:hidden'" aria-labelledby="datos-h">
              <h2 id="datos-h" class="text-lg">Datos de la ruta</h2>
              <div class="mt-4 grid gap-4">
                <div class="field">
                  <label for="r-title">Título</label>
                  <input id="r-title" class="input" [value]="r.title" (input)="patch({ title: val($event) })"
                    [attr.aria-invalid]="showIssues() && !r.title.trim() ? true : null"
                    [attr.aria-describedby]="showIssues() && !r.title.trim() ? 'r-title-e' : null" />
                  @if (showIssues() && !r.title.trim()) {
                    <p id="r-title-e" class="error-text"><nv-icon name="alert" [size]="16" />Escribe el título de la ruta.</p>
                  }
                </div>
                <div class="field">
                  <label for="r-summary">Resumen</label>
                  <textarea id="r-summary" rows="4" class="input [field-sizing:content]" [value]="r.summary" (input)="patch({ summary: val($event) })"
                    [attr.aria-invalid]="showIssues() && !r.summary.trim() ? true : null"
                    [attr.aria-describedby]="showIssues() && !r.summary.trim() ? 'r-summary-h r-summary-e' : 'r-summary-h'"></textarea>
                  <p id="r-summary-h" class="hint">Una o dos frases que el viajero lee antes del mapa.</p>
                  @if (showIssues() && !r.summary.trim()) {
                    <p id="r-summary-e" class="error-text"><nv-icon name="alert" [size]="16" />Escribe un resumen de la ruta.</p>
                  }
                </div>
                <div class="field">
                  <label for="r-style">Estilo</label>
                  <select id="r-style" class="input" [value]="r.style" (change)="patch({ style: $any(val($event)) })">
                    @for (c of categories; track c.id) { <option [value]="c.id" [selected]="c.id === r.style">{{ c.label }}</option> }
                  </select>
                </div>
                <fieldset>
                  <legend class="label">Portada</legend>
                  <p class="hint mt-0.5">Primero, las fotos de las paradas de esta ruta.</p>
                  <div class="mt-2 grid max-h-60 grid-cols-3 gap-2 overflow-y-auto rounded-control border border-line p-2">
                    <label class="cover-opt grid aspect-4/3 place-items-center bg-sand p-1 text-center text-caption font-semibold text-petrol">
                      <input type="radio" name="r-cover" value="" class="sr-only" [checked]="!r.cover" (change)="patch({ cover: '' })" />
                      Automática
                    </label>
                    @for (p of coverOptions(); track p.key) {
                      <label class="cover-opt aspect-4/3" [title]="p.alt">
                        <input type="radio" name="r-cover" [value]="p.key" class="sr-only" [checked]="p.key === r.cover" (change)="patch({ cover: p.key })" />
                        <img [src]="p.sm" [alt]="p.alt" loading="lazy" width="160" height="120" class="h-full w-full object-cover" />
                      </label>
                    }
                  </div>
                </fieldset>
              </div>
              @if (r.status === 'publicado') {
                <div class="mt-6 border-t-2 border-dashed border-line pt-4">
                  <h3 class="text-base">Publicación</h3>
                  <p class="mt-1 text-sm text-muted">
                    Los viajeros ven la última versión publicada. Lo que guardes queda como cambios sin publicar hasta que pulses «Publicar cambios».
                  </p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    @if (hasDraft() || dirty()) {
                      <button type="button" class="btn btn-secondary btn-sm" (click)="ask('descartar')">Descartar cambios</button>
                    }
                    <button type="button" class="btn btn-danger btn-sm" (click)="ask('retirar')">Retirar publicación</button>
                  </div>
                </div>
              }
            </section>
          </div>

          <!-- Mapa editable -->
          <section [class]="pane() === 'mapa' ? '' : 'max-lg:hidden'" aria-label="Mapa editable">
            <nv-route-map class="h-[28rem] rounded-card border-[1.5px] border-petrol lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]"
              [stops]="r.stops" [selectedId]="selected()" [editable]="true" label="Mapa editable de la ruta"
              (pick)="pickStop($event)" (mapClick)="addAt($event)" />
            <p class="hint mt-2 lg:hidden">Toca el mapa para colocar una parada; después edítala en «Paradas».</p>
          </section>
        </div>
      </div>

      <dialog #confirmDlg aria-labelledby="confirm-h" (close)="dlgClosed()"
        class="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-card border border-line p-6 shadow-float backdrop:bg-petrol-deep/50">
        <h2 id="confirm-h" class="text-xl">{{ dlgText[confirmAction() ?? 'descartar'].title }}</h2>
        <p class="mt-2 text-muted">{{ dlgText[confirmAction() ?? 'descartar'].body }}</p>
        <div class="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" class="btn btn-secondary" autofocus (click)="confirmDlg.close()">{{ confirmAction() === 'salir' ? 'Seguir editando' : 'Cancelar' }}</button>
          @if (confirmAction() === 'salir') {
            <button type="button" class="btn btn-secondary" (click)="saveAndLeave()"><nv-icon name="save" [size]="18" />Guardar y salir</button>
          }
          <button type="button" class="btn btn-danger" (click)="confirmIt()">{{ dlgText[confirmAction() ?? 'descartar'].ok }}</button>
        </div>
      </dialog>
    } @else {
      <div class="wrap mx-auto max-w-md py-24 text-center">
        <h1 class="text-3xl">No encontramos esta ruta</h1>
        <p class="mt-2 text-muted">Puede que se haya eliminado o que los datos de muestra se hayan restaurado.</p>
        <a routerLink="/agente" class="btn btn-primary mt-6">Volver a mis rutas</a>
      </div>
    }
  `,
  styles: `
    /* Miniatura de portada: la elegida lleva el contorno petróleo (no sólo color: también grosor) */
    .cover-opt {
      display: block;
      overflow: hidden;
      border-radius: 8px;
      border: 1.5px solid var(--color-line);
      cursor: pointer;
    }
    .cover-opt:has(:checked) { border-color: var(--color-petrol); outline: 3px solid var(--color-petrol); outline-offset: -3px; }
    .cover-opt:has(:focus-visible) { outline: 3px solid var(--color-turq-strong); outline-offset: 2px; }
  `,
})
export class AgentEditor {
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  protected readonly categories = CATEGORIES;
  protected readonly transports = TRANSPORTS;
  protected readonly places = PLACES;
  protected readonly flag = placeFlag;
  /** Fotos para la portada: primero las de las paradas de esta ruta. */
  protected readonly coverOptions = computed(() => {
    const own = new Set(this.draft()?.stops.map((s) => s.photo));
    const all = Object.entries(PHOTOS).filter(([key]) => key !== 'hero').map(([key, p]) => ({ key, ...p }));
    return [...all.filter((p) => own.has(p.key)), ...all.filter((p) => !own.has(p.key))];
  });
  protected readonly panes: { id: Pane; label: string; icon: 'list' | 'map' | 'edit' }[] = [
    { id: 'paradas', label: 'Paradas', icon: 'list' },
    { id: 'mapa', label: 'Mapa', icon: 'map' },
    { id: 'datos', label: 'Datos', icon: 'edit' },
  ];

  /**
   * Lo guardado. Una ruta nueva (/agente/rutas/nueva, o su vista previa de vuelta) vive en memoria
   * hasta el primer guardado.
   */
  // shortcut: la vuelta desde la vista previa se reconoce por store.preview; si cambian las rutas guardadas
  // antes de guardar la nueva, se pierde. Basta mientras el editor sea la única pantalla que guarda.
  private readonly saved = computed(() => {
    const id = this.id();
    const stored = this.store.get(id);
    if (stored) return stored;
    if (id === 'nueva' || untracked(() => this.store.preview())?.id === id) return (this.fresh ??= blankRoute(id === 'nueva' ? undefined : id));
    return undefined;
  });
  private fresh?: TravelRoute;
  /** Lo guardado tal como se edita: en una ruta publicada, con sus cambios pendientes aplicados. */
  private readonly effective = computed(() => {
    const s = this.saved();
    return s ? workingVersion(s) : undefined;
  });
  /** La ruta publicada tiene cambios guardados que los viajeros todavía no ven. */
  protected readonly hasDraft = computed(() => !!this.saved()?.draft);
  protected readonly confirmAction = signal<ConfirmKind | null>(null);
  protected readonly dlgText: Record<ConfirmKind, { title: string; body: string; ok: string }> = {
    retirar: {
      title: '¿Retirar la publicación?',
      body: 'Los viajeros dejarán de ver esta ruta. Seguirá en «Mis rutas» como borrador y podrás publicarla de nuevo.',
      ok: 'Retirar publicación',
    },
    descartar: {
      title: '¿Descartar los cambios sin publicar?',
      body: 'La ruta volverá a la versión que ven los viajeros. Los cambios sin publicar se perderán.',
      ok: 'Descartar cambios',
    },
    salir: { title: '¿Salir sin guardar?', body: 'Tienes cambios sin guardar en esta ruta. Si sales ahora, se perderán.', ok: 'Salir sin guardar' },
  };
  /** Respuesta pendiente del guard de salida: se resuelve al confirmar o cerrar el diálogo. */
  private leaveAnswer: ((ok: boolean) => void) | null = null;
  private readonly confirmDlg = viewChild<ElementRef<HTMLDialogElement>>('confirmDlg');
  protected readonly draft = signal<TravelRoute | null>(null);
  protected readonly selected = signal<string | null>(null);
  protected readonly pane = signal<Pane>('paradas');
  protected readonly saveState = signal<'idle' | 'saved' | 'retired' | 'published' | 'error'>('idle');
  protected readonly showIssues = signal(false);
  protected readonly addError = signal('');
  protected readonly announce = signal('');
  /** Última parada eliminada, para poder deshacer. */
  protected readonly removed = signal<{ stop: Stop; index: number } | null>(null);
  /** La navegación a «Ver como viajero» no debe pedir confirmación: el borrador viaja en memoria. */
  private toPreview = false;
  /** Tras el primer guardado de una ruta nueva la URL pasa de «nueva» a su id: sin diálogo de salida. */
  private renaming = false;

  protected readonly dirty = computed(() => JSON.stringify(this.draft()) !== JSON.stringify(this.effective() ?? null));
  protected readonly issues = computed(() => {
    const d = this.draft();
    return d ? routeIssues(d) : [];
  });
  /** Datos que faltan para publicar un borrador ya guardado (0 si está publicado o completo). */
  protected readonly pending = computed(() => (this.draft()?.status === 'borrador' ? this.issues().length : 0));

  constructor() {
    // La copia de trabajo parte de lo guardado y se resincroniza tras cada guardado.
    // Al volver de la vista previa se retoma el borrador sin guardar.
    effect(() => {
      const s = this.effective();
      untracked(() => {
        const p = this.store.preview();
        const from = p && s && p.id === s.id ? p : s;
        if (p) this.store.preview.set(null);
        this.draft.set(from ? JSON.parse(JSON.stringify(from)) : null);
      });
    });
  }

  /** Lleva al campo que resuelve un pendiente: cambia de pestaña en móvil, abre la parada y enfoca. */
  protected goTo(issue: RouteIssue) {
    this.pane.set(issue.field.startsWith('r-') ? 'datos' : 'paradas');
    if (issue.stopId) this.selected.set(issue.stopId);
    setTimeout(() => {
      const el = document.getElementById(issue.field);
      el?.scrollIntoView({ block: 'center', behavior: scrollMotion() });
      el?.focus({ preventScroll: true });
    });
  }

  protected label = categoryLabel;
  protected stay = stopStay;
  protected val = value;

  protected patch(part: Partial<TravelRoute>) {
    this.draft.update((d) => d && { ...d, ...part });
    this.saveState.set('idle');
  }

  protected patchStop(id: string, part: Partial<Stop>) {
    this.patch({ stops: this.draft()!.stops.map((s) => (s.id === id ? { ...s, ...part } : s)) });
  }

  protected addPlace(text: string): boolean {
    const q = norm(text);
    const place = q && (PLACES.find((p) => norm(p.name) === q) ?? PLACES.find((p) => norm(p.name).startsWith(q)));
    if (!place) {
      this.addError.set(q ? `No encontramos «${text.trim()}». Elige un destino de la lista o haz clic en el mapa.` : 'Escribe un destino o haz clic en el mapa.');
      return false;
    }
    this.addStop({ name: place.name, lat: place.lat, lng: place.lng, photo: PLACE_PHOTOS[place.name] });
    return true;
  }

  protected addAt(at: { lat: number; lng: number }) {
    this.addStop({ name: '', ...at });
    this.pane.set('paradas');
  }

  private addStop(part: Pick<Stop, 'name' | 'lat' | 'lng'> & { photo?: string }) {
    const stops = this.draft()!.stops;
    const stop: Stop = {
      id: crypto.randomUUID().slice(0, 8),
      day: stops.at(-1)?.day ?? 1,
      category: 'cultura' as Category,
      activity: '',
      notes: '',
      transport: stops.length ? 'Carretera' : '',
      duration: '',
      ...part,
    };
    this.patch({ stops: [...stops, stop] });
    this.removed.set(null);
    this.selected.set(stop.id);
    this.addError.set('');
    this.announce.set(`${stop.name || 'Nueva parada'} agregada como parada ${stops.length + 1}.`);
  }

  /** Nodo del mapa → su ficha: la abre, la trae a la vista y enfoca el nombre. */
  protected pickStop(id: string | null) {
    this.selected.set(id);
    if (!id) return;
    this.pane.set('paradas');
    setTimeout(() => {
      const el = document.getElementById('s-name-' + id);
      el?.scrollIntoView({ block: 'center', behavior: scrollMotion() });
      el?.focus({ preventScroll: true });
    });
  }

  protected readonly dragFrom = signal<number | null>(null);
  protected readonly dragTo = signal<number | null>(null);

  protected dragStart(e: DragEvent, i: number) {
    this.dragFrom.set(i);
    e.dataTransfer?.setData('text/plain', String(i));
    const row = (e.target as HTMLElement).closest('li');
    if (row && e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setDragImage(row, 20, 20); }
  }

  protected dragOver(e: DragEvent, i: number) {
    if (this.dragFrom() === null) return;
    e.preventDefault();
    this.dragTo.set(i);
  }

  protected drop(e: DragEvent) {
    e.preventDefault();
    const from = this.dragFrom(), to = this.dragTo();
    this.dragEnd();
    if (from === null || to === null || from === to) return;
    const stops = [...this.draft()!.stops];
    const [moved] = stops.splice(from, 1);
    stops.splice(to, 0, moved);
    this.patch({ stops });
    this.announce.set(`${moved.name || 'Parada'} ahora es la parada ${to + 1}.`);
  }

  protected dragEnd() {
    this.dragFrom.set(null);
    this.dragTo.set(null);
  }

  protected onKey(e: KeyboardEvent) {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 's') return;
    e.preventDefault(); // nunca el «Guardar página» del navegador
    if (this.draft() && this.dirty() && !document.querySelector('dialog[open]')) this.save();
  }

  protected move(i: number, dir: -1 | 1) {
    const stops = [...this.draft()!.stops];
    [stops[i], stops[i + dir]] = [stops[i + dir], stops[i]];
    this.patch({ stops });
    this.announce.set(`${stops[i + dir].name || 'Parada'} ahora es la parada ${i + dir + 1}.`);
  }

  protected removeStop(id: string) {
    const stops = this.draft()!.stops;
    const index = stops.findIndex((s) => s.id === id);
    this.patch({ stops: stops.filter((s) => s.id !== id) });
    if (this.selected() === id) this.selected.set(null);
    this.removed.set({ stop: stops[index], index });
    this.announce.set(`${stops[index].name || 'Parada'} eliminada. Puedes deshacerlo.`);
  }

  protected undoRemove() {
    const rm = this.removed();
    if (!rm) return;
    const stops = [...this.draft()!.stops];
    stops.splice(Math.min(rm.index, stops.length), 0, rm.stop);
    this.patch({ stops });
    this.removed.set(null);
    this.selected.set(rm.stop.id);
    this.announce.set(`${rm.stop.name || 'Parada'} restaurada como parada ${rm.index + 1}.`);
  }

  /**
   * guardar: en un borrador, lo guarda; en una ruta publicada, guarda los cambios sin publicarlos.
   * publicar: los cambios pasan a la versión que ven los viajeros. retirar: deja de ser pública.
   */
  protected save(mode: 'guardar' | 'publicar' | 'retirar' = 'guardar'): boolean {
    const w = this.draft()!;
    const photos = w.stops.map((s) => s.photo).filter((p): p is string => !!p);
    const d: TravelRoute = { ...w, cover: w.cover || photos[0] || '', gallery: [...new Set([...w.gallery, ...photos])] };
    const live = this.saved()!;
    const next: TravelRoute =
      mode === 'publicar' ? { ...d, status: 'publicado', draft: undefined }
      : mode === 'retirar' ? { ...d, status: 'borrador', draft: undefined }
      : live.status === 'publicado' ? { ...publicVersion(live), draft: routeContent(d) }
      : { ...d, draft: undefined };
    return this.commit(next, mode === 'retirar' ? 'retired' : mode === 'publicar' ? 'published' : 'saved');
  }

  /** Guarda y resincroniza ya la copia de trabajo (si no, el guard vería «cambios sin guardar»). */
  private commit(next: TravelRoute, state: 'saved' | 'retired' | 'published'): boolean {
    const ok = this.store.save(next);
    if (ok) this.draft.set(JSON.parse(JSON.stringify(workingVersion(this.store.get(next.id)!))));
    this.saveState.set(ok ? state : 'error');
    // Primer guardado de una ruta nueva: la URL toma su id (salvo si se está saliendo del editor).
    if (ok && this.id() !== next.id && !this.leaveAnswer) {
      this.renaming = true;
      this.router.navigate(['/agente/rutas', next.id], { replaceUrl: true }).finally(() => (this.renaming = false));
    }
    return ok;
  }

  protected ask(action: ConfirmKind) {
    this.confirmAction.set(action);
    this.confirmDlg()?.nativeElement.showModal();
  }

  protected confirmIt() {
    if (this.confirmAction() === 'salir') this.answerLeave(true);
    else if (this.confirmAction() === 'retirar') {
      this.showIssues.set(false);
      this.save('retirar');
    } else this.commit(publicVersion(this.saved()!), 'saved');
    this.confirmDlg()?.nativeElement.close();
  }

  protected publish() {
    if (this.issues().length) {
      this.showIssues.set(true);
      setTimeout(() => document.getElementById('pendientes')?.focus());
      return;
    }
    this.showIssues.set(false);
    this.save('publicar');
  }

  /** Muestra el borrador tal como está, sin guardarlo ni publicarlo. */
  protected previewAsTraveler() {
    // Se previsualiza lo que se está editando siempre que difiera de lo que ven los viajeros.
    const live = this.saved();
    if (live && (!this.store.get(live.id) || JSON.stringify(this.draft()) !== JSON.stringify(publicVersion(live))))
      this.store.preview.set(JSON.parse(JSON.stringify(this.draft())));
    this.toPreview = true;
    this.router.navigate(['/rutas', this.draft()!.id], { queryParams: { desde: 'editor' } });
  }

  /** Guard de navegación (app.routes.ts). */
  canLeave(): boolean | Promise<boolean> {
    if (this.toPreview || this.renaming || !this.dirty()) return true;
    this.answerLeave(false); // una navegación anterior sin responder se cancela
    this.ask('salir');
    return new Promise((resolve) => (this.leaveAnswer = resolve));
  }

  protected saveAndLeave() {
    // En una ruta publicada, guardar deja los cambios sin publicar: los viajeros siguen viendo la versión anterior.
    if (this.save()) this.answerLeave(true);
    this.confirmDlg()?.nativeElement.close();
  }

  protected dlgClosed() {
    this.answerLeave(false); // Cancelar, Esc o «Seguir editando»
    this.confirmAction.set(null);
  }

  private answerLeave(ok: boolean) {
    this.leaveAnswer?.(ok);
    this.leaveAnswer = null;
  }

  protected onUnload(event: BeforeUnloadEvent) {
    if (this.dirty()) event.preventDefault();
  }
}
