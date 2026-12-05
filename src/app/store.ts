import { Injectable, computed, signal } from '@angular/core';
import { SEED_ROUTES } from './data/seed';
import { QuoteRequest, TravelRoute } from './models';

// v2: rutas internacionales; quien tenía v1 guardado vuelve a ver los datos de muestra completos.
const ROUTES_KEY = 'nuvoruta.routes.v2';
const AGENT_KEY = 'nuvoruta.agent';
const QUOTES_KEY = 'nuvoruta.quotes.v1';

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

function load(): TravelRoute[] {
  try {
    const raw = localStorage.getItem(ROUTES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Almacenamiento no disponible o dañado: se usan los datos de muestra.
  }
  return clone(SEED_ROUTES);
}

/** Ruta nueva en memoria: no se guarda hasta el primer «Guardar» (sin borradores vacíos en «Mis rutas»). */
export const blankRoute = (id = crypto.randomUUID().slice(0, 8)): TravelRoute => ({
  id, title: '', summary: '', style: 'cultura', cover: '', gallery: [], stops: [], status: 'borrador', updatedAt: '',
});

/** Rutas, sesión demo de agente y cotizaciones. Sin backend: todo vive en localStorage. */
@Injectable({ providedIn: 'root' })
export class RouteStore {
  private readonly _routes = signal<TravelRoute[]>(load());
  readonly routes = this._routes.asReadonly();
  readonly published = computed(() => this._routes().filter((r) => r.status === 'publicado'));

  /** Borrador sin guardar que el agente está previsualizando como viajero. Sólo en memoria. */
  readonly preview = signal<TravelRoute | null>(null);

  private readonly _agent = signal(this.read(AGENT_KEY) === '1');
  readonly agent = this._agent.asReadonly();

  get(id: string): TravelRoute | undefined {
    return this._routes().find((r) => r.id === id);
  }

  /** Devuelve false si no se pudo guardar; en ese caso no cambia nada. */
  save(route: TravelRoute): boolean {
    const next = clone({ ...route, updatedAt: new Date().toISOString() });
    const list = this._routes();
    const exists = list.some((r) => r.id === next.id);
    return this.commit(exists ? list.map((r) => (r.id === next.id ? next : r)) : [next, ...list]);
  }

  remove(id: string): boolean {
    return this.commit(this._routes().filter((r) => r.id !== id));
  }

  /** Deshace un remove(): vuelve a su posición sin tocar updatedAt. */
  restore(route: TravelRoute, at: number): boolean {
    const list = [...this._routes()];
    list.splice(Math.min(at, list.length), 0, route);
    return this.commit(list);
  }

  reset(): boolean {
    return this.commit(clone(SEED_ROUTES));
  }

  addQuote(quote: QuoteRequest): boolean {
    try {
      const all = JSON.parse(localStorage.getItem(QUOTES_KEY) ?? '[]');
      localStorage.setItem(QUOTES_KEY, JSON.stringify([...all, quote]));
      return true;
    } catch {
      return false;
    }
  }

  setAgent(on: boolean) {
    this._agent.set(on);
    try {
      on ? localStorage.setItem(AGENT_KEY, '1') : localStorage.removeItem(AGENT_KEY);
    } catch {
      // La sesión demo sigue activa en memoria durante esta visita.
    }
  }

  private commit(list: TravelRoute[]): boolean {
    try {
      localStorage.setItem(ROUTES_KEY, JSON.stringify(list));
    } catch {
      return false;
    }
    this._routes.set(list);
    return true;
  }

  private read(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }
}
