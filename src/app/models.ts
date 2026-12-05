export type Category = 'gastronomia' | 'cultura' | 'naturaleza' | 'playa' | 'aventura' | 'hospedaje';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'gastronomia', label: 'Gastronomía' },
  { id: 'cultura', label: 'Cultura' },
  { id: 'naturaleza', label: 'Naturaleza' },
  { id: 'playa', label: 'Playa' },
  { id: 'aventura', label: 'Aventura' },
  { id: 'hospedaje', label: 'Hospedaje' },
];
export const categoryLabel = (id: Category) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

export const TRANSPORTS = ['', 'Vuelo', 'Carretera', 'Tren', 'Lancha', 'A pie'] as const;

export interface Stop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  day: number;
  category: Category;
  activity: string;
  notes: string;
  /** Cómo se llega a esta parada desde la anterior. Vacío si no se conoce. */
  transport: string;
  /** Duración estimada; vacía si el dato no existe. */
  duration: string;
  photo?: string;
}

export type RouteStatus = 'borrador' | 'publicado';

export interface TravelRoute {
  id: string;
  title: string;
  summary: string;
  style: Category;
  cover: string;
  gallery: string[];
  stops: Stop[];
  status: RouteStatus;
  updatedAt: string;
  /** Cambios guardados de una ruta publicada que los viajeros todavía no ven. */
  draft?: RouteContent;
}

/** Lo que el agente edita de una ruta. */
export type RouteContent = Pick<TravelRoute, 'title' | 'summary' | 'style' | 'cover' | 'gallery' | 'stops'>;

export const routeContent = ({ title, summary, style, cover, gallery, stops }: TravelRoute): RouteContent => ({
  title, summary, style, cover, gallery, stops,
});

/** La versión que ven los viajeros: sin cambios pendientes. */
export function publicVersion(r: TravelRoute): TravelRoute {
  const { draft: _, ...live } = r;
  return live;
}

/** La versión que se edita: la pública con sus cambios pendientes aplicados. */
export function workingVersion(r: TravelRoute): TravelRoute {
  const { draft, ...live } = r;
  return { ...live, ...draft };
}

export interface QuoteRequest {
  routeId: string;
  name: string;
  email: string;
  travelers: number;
  when: string;
  message: string;
  sentAt: string;
}

export const routeDays = (r: TravelRoute) => r.stops.reduce((max, s) => Math.max(max, s.day), 0);
export const routeOrigin = (r: TravelRoute) => r.stops[0]?.name ?? '';
export const daysLabel = (n: number) => (n === 1 ? '1 día' : `${n} días`);

/** «Día 2» o, si la siguiente parada llega días después, «Días 2–3»: la estancia queda explícita. */
export const stopStay = (stops: Stop[], i: number) => {
  const day = stops[i].day;
  const until = (stops[i + 1]?.day ?? day) - 1;
  return until > day ? `Días ${day}–${until}` : `Día ${day}`;
};

/** Un dato que falta para publicar y el campo del editor que lo resuelve. */
export interface RouteIssue {
  message: string;
  /** id del control en el editor. */
  field: string;
  stopId?: string;
}

/** Lo que falta para poder publicar una ruta. Vacío = lista para publicar. */
export function routeIssues(r: TravelRoute): RouteIssue[] {
  const issues: RouteIssue[] = [];
  if (!r.title.trim()) issues.push({ message: 'Escribe el título de la ruta.', field: 'r-title' });
  if (!r.summary.trim()) issues.push({ message: 'Escribe un resumen de la ruta.', field: 'r-summary' });
  if (r.stops.length < 2) issues.push({ message: 'Agrega al menos dos paradas.', field: 'add-place' });
  r.stops.forEach((s, i) => {
    const missing = [
      !s.name.trim() && ['nombre', 's-name'],
      !(s.day >= 1) && ['día', 's-day'],
      !s.activity.trim() && ['actividad', 's-act'],
    ].filter((m): m is string[] => !!m);
    if (missing.length)
      issues.push({ message: `Parada ${i + 1}: falta ${missing.map((m) => m[0]).join(', ')}.`, field: `${missing[0][1]}-${s.id}`, stopId: s.id });
  });
  const late = r.stops.findIndex((s, i) => i > 0 && s.day < r.stops[i - 1].day);
  if (late > 0)
    issues.push({
      message: 'Los días deben ir en orden: una parada no puede ocurrir antes que la anterior.',
      field: `s-day-${r.stops[late].id}`,
      stopId: r.stops[late].id,
    });
  return issues;
}
