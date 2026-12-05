import { reducedMotion } from '../motion';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import { Stop, TravelRoute, categoryLabel } from '../models';
import { Icon, IconName, iconSvg } from './icon';

const ROUTE = '#146D65';
const PETROL = '#1F4E5F';
const MEXICO: L.LatLngExpression = [23.2, -101.6];
/** Distancia mínima en pantalla entre centros de nodos (nodo de 30 px + aire). */
const MIN_GAP = 34;

/**
 * Curva ilustrada entre paradas: un arco por tramo, alternando el lado, como un trazo de cuaderno.
 * No sigue carreteras; por eso el mapa siempre lleva la etiqueta «Recorrido ilustrativo».
 */
export function sketchPath(stops: { lat: number; lng: number }[]): [number, number][] {
  const out: [number, number][] = [];
  const len = (i: number) => Math.hypot(stops[i + 1].lat - stops[i].lat, stops[i + 1].lng - stops[i].lng);
  const longest = Math.max(1e-9, ...stops.slice(1).map((_, i) => len(i)));
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    // El tramo más largo se curva más: a escala de país, una recta parece una carretera.
    const bend = (i % 2 ? -1 : 1) * (0.12 + 0.16 * (len(i) / longest));
    const cx = (a.lat + b.lat) / 2 + (b.lng - a.lng) * bend;
    const cy = (a.lng + b.lng) / 2 - (b.lat - a.lat) * bend;
    for (let s = i ? 1 : 0; s <= 24; s++) {
      const t = s / 24;
      const u = 1 - t;
      out.push([u * u * a.lat + 2 * u * t * cx + t * t * b.lat, u * u * a.lng + 2 * u * t * cy + t * t * b.lng]);
    }
  }
  return out;
}

/** Las rutas del explorador se marcan con letras: los números son de las paradas. */
// shortcut: A–Z alcanza para 26 rutas, pasar a AA… si el catálogo crece.
export const routeLetter = (i: number) => String.fromCharCode(65 + (i % 26));

type Point = { x: number; y: number };
type Rect = { x0: number; y0: number; x1: number; y1: number };

export type NoteDir = 'top' | 'bottom' | 'left' | 'right';
/** Nota a colocar junto a su nodo: centro del nodo, ancho estimado, prioridad y lado preferido. */
export interface NoteBox { x: number; y: number; w: number; rank: number; prefer: NoteDir }

const NOTE_H = 26;
const NODE_R = 17;
const opposite: Record<NoteDir, NoteDir> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

/**
 * Coloca las notas sin que se encimen entre sí, con nodos ajenos ni con `blocked` (controles del mapa).
 * Por prioridad: la seleccionada (rank 3) se muestra siempre; inicio y final (2) e intermedias (1)
 * prueban su lado preferido, el opuesto y los laterales, y se omiten si no caben: la lista las nombra.
 * Ninguna nota de rank < 3 tapa un nodo ajeno (en móvil «Final» tapaba los nodos vecinos).
 */
export function placeNotes(notes: (NoteBox | null)[], nodes: Point[], size: Point, blocked: Rect[] = []): ({ dir: NoteDir; dx: number } | null)[] {
  const out: ({ dir: NoteDir; dx: number } | null)[] = notes.map(() => null);
  const placed = [...blocked];
  const rectFor = (n: NoteBox, dir: NoteDir): { r: Rect; dx: number } => {
    if (dir === 'left' || dir === 'right') {
      const x0 = dir === 'right' ? n.x + 18 : n.x - 18 - n.w;
      return { r: { x0, y0: n.y - NOTE_H / 2, x1: x0 + n.w, y1: n.y + NOTE_H / 2 }, dx: 0 };
    }
    // Arriba o abajo, corrida en horizontal para no salirse por los bordes.
    const dx = Math.max(8 - (n.x - n.w / 2), Math.min(0, size.x - 8 - (n.x + n.w / 2)));
    const x0 = n.x - n.w / 2 + dx;
    const y0 = dir === 'top' ? n.y - 20 - NOTE_H : n.y + 20;
    return { r: { x0, y0, x1: x0 + n.w, y1: y0 + NOTE_H }, dx };
  };
  const clash = (r: Rect, own: number) =>
    r.x0 < 4 || r.x1 > size.x - 4 || r.y0 < 4 || r.y1 > size.y - 4 ||
    placed.some((p) => r.x0 < p.x1 + 4 && r.x1 > p.x0 - 4 && r.y0 < p.y1 + 4 && r.y1 > p.y0 - 4) ||
    nodes.some((c, j) => j !== own && Math.hypot(c.x - Math.max(r.x0, Math.min(c.x, r.x1)), c.y - Math.max(r.y0, Math.min(c.y, r.y1))) < NODE_R);

  const order = notes.map((_, i) => i).filter((i) => notes[i]).sort((a, b) => notes[b]!.rank - notes[a]!.rank);
  for (const i of order) {
    const n = notes[i]!;
    const tries = [...new Set<NoteDir>([n.prefer, opposite[n.prefer], 'top', 'bottom', 'right', 'left'])];
    for (const dir of tries) {
      const { r, dx } = rectFor(n, dir);
      if (clash(r, i)) continue;
      placed.push(r);
      out[i] = { dir, dx: Math.round(dx) };
      break;
    }
    if (!out[i] && n.rank >= 3) {
      const { r, dx } = rectFor(n, n.prefer);
      placed.push(r);
      out[i] = { dir: n.prefer, dx: Math.round(dx) };
    }
  }
  return out;
}

/** Separa en pantalla los puntos a menos de `gap` px, empujándolos en sentidos opuestos. */
/**
 * Tramo amontonado: la racha más larga de paradas consecutivas a menos de `gap` px entre sí.
 * Devuelve [primera, última] si son al menos dos y no son toda la ruta (para ofrecer «Ver tramo»).
 */
export function crowdedRun(points: Point[], gap = 70): [number, number] | null {
  let best: [number, number] | null = null;
  for (let a = 0, b = 0; b < points.length; b++) {
    if (b > a && Math.hypot(points[b].x - points[b - 1].x, points[b].y - points[b - 1].y) >= gap) a = b;
    if (b > a && (!best || b - a > best[1] - best[0])) best = [a, b];
  }
  return best && best[1] - best[0] + 1 < points.length ? best : null;
}

export function separate(points: Point[], gap = MIN_GAP): Point[] {
  const pos = points.map((p) => ({ ...p }));
  for (let it = 0; it < 40; it++) {
    let moved = false;
    for (let i = 0; i < pos.length; i++)
      for (let j = i + 1; j < pos.length; j++) {
        let dx = pos[j].x - pos[i].x;
        let dy = pos[j].y - pos[i].y;
        let d = Math.hypot(dx, dy);
        if (d >= gap - 0.01) continue;
        if (d < 0.5) [dx, dy, d] = [Math.cos(j), Math.sin(j), 1];
        const push = (gap - d) / 2;
        pos[i].x -= (dx / d) * push;
        pos[i].y -= (dy / d) * push;
        pos[j].x += (dx / d) * push;
        pos[j].y += (dy / d) * push;
        moved = true;
      }
    if (!moved) break;
  }
  return pos;
}

interface MapNode {
  at: { lat: number; lng: number };
  text: string;
  selected: boolean;
  id: string;
  title: string;
  note: string | null;
  /** Parada contigua: la nota se abre del lado contrario. */
  neighbor?: { lat: number; lng: number };
  /** Pictograma de la experiencia (identidad §6). */
  icon?: IconName;
  /** Parada intermedia en la vista general: nodo pequeño con pictograma, sin número. */
  mini?: boolean;
  /** Ruta resaltada desde la lista o el puntero (vista general). */
  lit?: boolean;
  /** Prioridad de la nota: 3 seleccionada, 2 inicio o final, 1 intermedia. */
  rank?: number;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

@Component({
  selector: 'nv-route-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  host: { class: 'relative block isolate' },
  template: `
    <div #el class="absolute inset-0 rounded-[inherit]" [class.nv-map-editable]="editable()"
      role="region" [attr.aria-label]="label()"></div>
    <p class="note pointer-events-none absolute top-3 right-3 z-[500] px-2.5 py-1 text-caption font-semibold">
      Recorrido ilustrativo
    </p>
    @if (section()) {
      <button type="button" class="btn btn-secondary btn-sm absolute bottom-3 left-3 z-[500] shadow-card" (click)="section.set(null)">
        <nv-icon name="map" [size]="16" />Ver ruta completa
      </button>
    } @else if (crowd(); as c) {
      <button type="button" class="btn btn-secondary btn-sm absolute bottom-3 left-3 z-[500] shadow-card" (click)="section.set(c.range)">
        <nv-icon name="search" [size]="16" />Ver tramo {{ c.label }}
      </button>
    }
  `,
})
export class RouteMap {
  /** Paradas de una ruta (detalle y editor). */
  readonly stops = input<Stop[]>([]);
  /** Varias rutas a la vez (explorador): un trazo y un nodo de inicio por ruta. */
  readonly overview = input<TravelRoute[] | null>(null);
  readonly selectedId = input<string | null>(null);
  /** Ruta resaltada desde la lista sincronizada (vista general): se marca sin reencuadrar. */
  readonly highlightId = input<string | null>(null);
  readonly editable = input(false);
  readonly label = input('Mapa de la ruta');

  /** Id de la parada elegida, o de la ruta en modo `overview`. */
  readonly pick = output<string>();
  /** Ruta bajo el puntero o con el foco en el mapa (vista general); null al salir. */
  readonly hover = output<string | null>();
  readonly mapClick = output<{ lat: number; lng: number }>();

  private readonly el = viewChild.required<ElementRef<HTMLElement>>('el');
  /** Paradas amontonadas a la escala actual, que se pueden ampliar con «Ver tramo». */
  protected readonly crowd = signal<{ range: [number, number]; label: string } | null>(null);
  /** Tramo ampliado (índices de parada), o null para la ruta completa. */
  protected readonly section = signal<[number, number] | null>(null);
  private routeKey = '';
  private map?: L.Map;
  private layer = L.layerGroup();
  private fitKey = '';
  private drawn = false;
  private busy = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const host = this.el().nativeElement;
      const map = (this.map = L.map(host, { scrollWheelZoom: false, zoomSnap: 0.25, zoomControl: false, zoomAnimation: !reducedMotion(), fadeAnimation: !reducedMotion(), markerZoomAnimation: !reducedMotion() }).setView(MEXICO, 5));
      map.attributionControl.setPrefix(false);
      L.control.zoom({ zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map);
      // Esri Light Gray base: discreta, sin clave de API y casi sin rótulos (sólo mares y estados, tenues). Los nombres los ponen las notas de parada.
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        attribution:
          'Base &copy; <a href="https://www.esri.com/">Esri</a>, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 14,
      }).addTo(map);
      this.layer.addTo(map);
      map.on('click', (e) => this.editable() && this.mapClick.emit({ lat: e.latlng.lat, lng: e.latlng.lng }));
      // Al hacer zoom cambian las distancias en pantalla: se recalcula la separación de nodos.
      map.on('zoomend', () => this.draw());

      // El contenedor cambia de tamaño al alternar pestañas o paneles.
      const ro = new ResizeObserver(() => {
        map.invalidateSize();
        this.fitKey = ''; // el encuadre depende del tamaño: se recalcula
        this.draw();
      });
      ro.observe(host);
      destroyRef.onDestroy(() => {
        ro.disconnect();
        map.remove();
      });
      this.draw();
    });

    effect(() => {
      // Otra ruta (u otras paradas): se vuelve a la vista completa.
      const key = this.stops().map((s) => s.id).join();
      if (key !== this.routeKey) {
        this.routeKey = key;
        untracked(() => this.section.set(null));
      }
      this.section();
      this.overview();
      this.selectedId();
      this.highlightId();
      this.draw();
    });
  }

  private draw() {
    const map = this.map;
    // fitBounds dispara zoomend de forma síncrona: se ignora esa llamada anidada.
    if (!map || this.busy) return;
    this.busy = true;
    try {
      this.layer.clearLayers();
      const overview = this.overview();
      const selected = this.selectedId();
      const nodes: MapNode[] = [];

      if (overview) {
        const focus = overview.find((r) => r.id === selected);
        this.frame(focus ? focus.stops : overview.flatMap((r) => r.stops), focus ? 11 : 9);
        const hot = this.highlightId();
        overview.forEach((route, i) => {
          if (!route.stops.length) return;
          const active = route.id === selected;
          const lit = active || route.id === hot;
          // A escala de país una ruta corta cabe bajo su propio nodo: se marca su zona con un
          // círculo punteado y el número se coloca en el borde, sin tapar el trazo.
          const px = route.stops.map((s) => map.latLngToContainerPoint([s.lat, s.lng]));
          const xs = px.map((p) => p.x);
          const ys = px.map((p) => p.y);
          const extent = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
          let at: { lat: number; lng: number } = route.stops[0];
          if (extent < 40) {
            const c = L.point((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2);
            const radius = extent / 2 + 16;
            L.circleMarker(map.containerPointToLatLng(c), {
              radius, color: ROUTE, weight: lit ? 2.5 : 2, dashArray: '3 5', fillColor: '#F3E9D7', fillOpacity: 0.55,
              opacity: !(selected || hot) || lit ? 1 : 0.4, interactive: false,
            }).addTo(this.layer);
            at = map.containerPointToLatLng(c.subtract(L.point(0, radius)));
          }
          // Con una ruta elegida o resaltada, las demás se atenúan.
          this.line(route.stops, lit, false, !(selected || hot) || lit, route.id);
          // Sin notas en la vista general: el título vive en la lista sincronizada.
          nodes.push({ at, text: routeLetter(i), selected: active, id: route.id, title: `Ruta ${routeLetter(i)}: ${route.title}`, note: null, lit });
        });
        // La ruta enfocada muestra también sus demás paradas con su pictograma. Sin notas:
        // en paradas tan cercanas se enciman, y los nombres ya están en la tarjeta de la lista.
        focus?.stops.slice(1).forEach((s, i) =>
          nodes.push({
            at: s, text: '', selected: false, id: focus.id, mini: true, icon: s.category, note: null,
            title: `${focus.title}, parada ${i + 2}: ${s.name}, ${categoryLabel(s.category)}`,
          }),
        );
      } else {
        const stops = this.stops();
        const at = stops.findIndex((s) => s.id === selected);
        const sec = this.section();
        // Con una parada seleccionada se encuadra con sus vecinas para que se distingan.
        this.frame(at >= 0 ? stops.slice(Math.max(0, at - 1), at + 2) : sec ? stops.slice(sec[0], sec[1] + 1) : stops);
        const run = at < 0 && !sec && !this.editable() ? crowdedRun(stops.map((s) => map.latLngToContainerPoint([s.lat, s.lng]))) : null;
        this.crowd.set(run ? { range: run, label: `${stops[run[0]].name || 'sin nombre'}–${stops[run[1]].name || 'sin nombre'}` } : null);
        this.line(stops, true, !this.drawn && stops.length > 1, true);
        if (stops.length > 1) this.drawn = true;
        const last = stops.length - 1;
        // Escritorio: toda parada lleva su nombre. Móvil: inicio y final en reposo; con una
        // selección, la seleccionada y sus vecinas (el resto queda nombrado en la lista).
        const narrow = map.getSize().x < 560;
        stops.forEach((s, i) => {
          const role = i === 0 ? 'Inicio · ' : i === last && last > 0 ? 'Final · ' : '';
          const name = s.name || 'Parada sin nombre';
          // En móvil, con un tramo ampliado se nombran sus paradas.
          const named = !narrow || (at < 0 ? !!role || (!!sec && i >= sec[0] && i <= sec[1]) : Math.abs(i - at) <= 1);
          const note =
            s.id === selected
              ? `${iconSvg(s.category)}Día ${s.day} · ${esc(name)}`
              : !named
                ? null
                : role
                  ? `${iconSvg(i === 0 ? 'flag' : 'pin')}${role}${esc(name)}`
                  : esc(name);
          nodes.push({
            at: s,
            text: String(i + 1),
            selected: s.id === selected,
            id: s.id,
            note,
            neighbor: stops[i === 0 ? 1 : i - 1],
            icon: s.category,
            rank: s.id === selected ? 3 : role ? 2 : 1,
            title: `Parada ${i + 1}: ${role}${name}, día ${s.day}, ${categoryLabel(s.category)}`,
          });
        });
      }
      this.place(nodes);
    } finally {
      this.busy = false;
    }
  }

  /** Encuadra sólo cuando cambian los puntos a mostrar (o el tamaño), no al editar textos. */
  private frame(stops: { lat: number; lng: number }[], maxZoom = 11) {
    const map = this.map!;
    const key = JSON.stringify(stops.map((s) => [s.lat, s.lng]));
    if (key === this.fitKey) return;
    this.fitKey = key;
    if (stops.length > 1)
      map.fitBounds(L.latLngBounds(stops.map((s) => [s.lat, s.lng] as [number, number])), { padding: [48, 48], maxZoom, animate: false });
    else if (stops.length === 1) map.setView([stops[0].lat, stops[0].lng], 8, { animate: false });
    else map.setView(MEXICO, 5, { animate: false });
  }

  /**
   * Coloca los nodos sin que se cubran: los que quedan demasiado cerca se separan en pantalla
   * y una guía punteada los une a su ubicación real. Las notas se abren hacia dentro del mapa.
   */
  private place(nodes: MapNode[]) {
    const map = this.map!;
    const size = map.getSize();
    const real = nodes.map((n) => map.latLngToContainerPoint([n.at.lat, n.at.lng]));
    const pos = separate(real.map((p) => ({ x: p.x, y: p.y })));
    const notes = placeNotes(
      nodes.map((n, i) => {
        // Sin nota para paradas fuera del encuadre (p. ej. al ver un tramo): señalaría un punto que no se ve.
        if (!n.note || pos[i].x < 0 || pos[i].y < 0 || pos[i].x > size.x || pos[i].y > size.y) return null;
        const other = n.neighbor ? map.latLngToContainerPoint([n.neighbor.lat, n.neighbor.lng]) : null;
        // Preferencia: del lado contrario a la parada vecina; la seleccionada, arriba.
        const prefer: NoteDir = n.selected ? 'top' : other && other.y < pos[i].y ? 'bottom' : 'top';
        const text = n.note.replace(/<[^>]+>/g, '');
        return { ...pos[i], w: text.length * 7.4 + (n.note.startsWith('<') ? 44 : 22), rank: n.rank ?? 1, prefer };
      }),
      pos,
      size,
      // Controles de zoom (arriba a la izquierda), sello «Recorrido ilustrativo» (arriba a la derecha)
      // y botón «Ver tramo» (abajo a la izquierda).
      [
        { x0: 0, y0: 0, x1: 60, y1: 104 },
        { x0: size.x - 170, y0: 0, x1: size.x, y1: 44 },
        ...(untracked(() => this.crowd() || this.section()) ? [{ x0: 0, y0: size.y - 60, x1: 290, y1: size.y }] : []),
      ],
    );

    nodes.forEach((n, i) => {
      // El pictograma junto al nodo sólo cabe si ningún otro nodo está pegado.
      if (!n.mini && pos.some((q, j) => j !== i && Math.hypot(q.x - pos[i].x, q.y - pos[i].y) < 46)) n = { ...n, icon: undefined };
      const shown = map.containerPointToLatLng([pos[i].x, pos[i].y]);
      if (Math.hypot(pos[i].x - real[i].x, pos[i].y - real[i].y) > 3) {
        L.polyline([[n.at.lat, n.at.lng], shown], { color: PETROL, weight: 1.5, dashArray: '2 4', interactive: false }).addTo(this.layer);
      }
      const spot = notes[i];
      this.marker(shown, spot ? n : { ...n, note: null }, spot?.dir ?? 'top', spot?.dx ?? 0);
    });
  }

  /** `routeId` sólo en la vista general: el trazo responde al puntero y lleva un contorno claro. */
  private line(stops: Stop[], active: boolean, animate: boolean, emphasis: boolean, routeId?: string) {
    if (stops.length < 2) return;
    const path = sketchPath(stops);
    if (routeId) L.polyline(path, { color: '#FFFFFF', weight: active ? 8 : 6, opacity: emphasis ? 0.9 : 0.5, interactive: false }).addTo(this.layer);
    // Segundo trazo fino desplazado unos píxeles en pantalla (no en grados, para que no se enrede
    // al acercar): el gesto de repasar la línea a mano.
    L.polyline(path, { color: ROUTE, weight: 1.5, opacity: emphasis ? 0.7 : 0.3, interactive: false })
      .addTo(this.layer)
      .getElement()
      ?.setAttribute('transform', 'translate(2 3)');
    const main = L.polyline(path, {
      color: ROUTE, weight: active ? 4.5 : 3, opacity: emphasis ? 1 : 0.4, lineCap: 'round', lineJoin: 'round',
      interactive: !!routeId, bubblingMouseEvents: false,
    }).addTo(this.layer);
    if (routeId)
      main
        .on('mouseover', () => this.hover.emit(routeId))
        .on('mouseout', () => this.hover.emit(null))
        .on('click', () => this.pick.emit(routeId));
    if (animate) {
      const el = main.getElement();
      el?.setAttribute('pathLength', '1');
      el?.classList.add('draw-route');
    }
  }

  private marker(at: L.LatLng, n: MapNode, dir: NoteDir, dx: number) {
    const marker = L.marker(at, {
      icon: L.divIcon({
        className: 'nv-stop-icon',
        html: n.mini
          ? `<span class="nv-stop is-mini">${iconSvg(n.icon!)}</span>`
          : `<span class="nv-stop${this.overview() ? ' is-route' : ''}${n.selected ? ' is-selected' : n.lit ? ' is-lit' : ''}">${n.text}</span>` +
            (n.icon ? `<span class="nv-stop-pic">${iconSvg(n.icon)}</span>` : ''),
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      }),
      title: n.title,
      alt: n.title,
      keyboard: true,
      zIndexOffset: n.selected ? 1000 : n.lit ? 500 : 0,
    })
      .on('click', () => this.pick.emit(n.id))
      .addTo(this.layer);
    // Sólo con puntero: resaltar redibuja la capa, y un nodo con foco de teclado lo perdería.
    // Con teclado, el resaltado sale de la lista sincronizada (focusin en explore.ts).
    if (this.overview() && !n.mini) marker.on('mouseover', () => this.hover.emit(n.id)).on('mouseout', () => this.hover.emit(null));
    marker.getElement()?.setAttribute('role', 'button');
    if (n.selected) marker.getElement()?.setAttribute('aria-pressed', 'true');
    if (n.note)
      marker.bindTooltip(n.note, {
        permanent: true, direction: dir, className: 'nv-note',
        offset: dir === 'top' ? [dx, -20] : dir === 'bottom' ? [dx, 20] : [dir === 'right' ? 18 : -18, 0],
      });
  }
}
