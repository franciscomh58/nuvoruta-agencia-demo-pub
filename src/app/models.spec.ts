import { describe, expect, it } from 'vitest';
import { REGIONS, REGION_FLAGS, SEED_ROUTES, regionOf, routeFlags } from './data/seed';
import { publicVersion, routeContent, routeDays, routeIssues, stopStay, workingVersion } from './models';
import { routeSketch } from './ui/route-card';
import { crowdedRun, placeNotes, separate, sketchPath } from './ui/route-map';

describe('separate', () => {
  it('ningún par de nodos queda más cerca que la distancia mínima', () => {
    const pos = separate([{ x: 100, y: 100 }, { x: 110, y: 104 }, { x: 104, y: 112 }, { x: 300, y: 50 }], 34);
    for (let i = 0; i < pos.length; i++)
      for (let j = i + 1; j < pos.length; j++)
        expect(Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y)).toBeGreaterThanOrEqual(33.9);
    expect(pos[3]).toEqual({ x: 300, y: 50 }); // el nodo lejano no se mueve
  });
});

describe('routeIssues', () => {
  it('las rutas de muestra publicadas están completas', () => {
    for (const r of SEED_ROUTES.filter((r) => r.status === 'publicado')) expect(routeIssues(r)).toEqual([]);
  });

  it('señala lo que falta en un borrador', () => {
    const draft = SEED_ROUTES.find((r) => r.status === 'borrador')!;
    const issues = routeIssues(draft).map((i) => i.message);
    expect(issues).toContain('Escribe un resumen de la ruta.');
    expect(issues).toContain('Parada 2: falta actividad.');
  });

  it('rechaza días fuera de orden', () => {
    const r = structuredClone(SEED_ROUTES[0]);
    r.stops[1].day = 9;
    const order = routeIssues(r).find((i) => i.message.includes('orden'));
    expect(order?.field).toBe(`s-day-${r.stops[2].id}`); // la parada que queda antes que la anterior
    expect(routeDays(r)).toBe(9);
  });
});

describe('sketchPath', () => {
  it('pasa exactamente por cada parada', () => {
    const stops = SEED_ROUTES[0].stops;
    const path = sketchPath(stops);
    stops.forEach((s, i) => expect(path[i * 24]).toEqual([s.lat, s.lng]));
  });
});

describe('regionOf', () => {
  it('toda parada de las rutas de muestra tiene región (si no, desaparece de la home)', () => {
    const sin = SEED_ROUTES.flatMap((r) => r.stops.map((s) => s.name)).filter((n) => !regionOf(n));
    expect(sin).toEqual([]);
  });

  it('la ruta europea muestra la bandera de cada país que visita, sin repetir', () => {
    expect(routeFlags(SEED_ROUTES.find((r) => r.id === 'europa-de-paris-a-budapest')!.stops)).toEqual(['fr', 'be', 'nl', 'cz', 'at', 'hu']);
    expect(routeFlags([{ name: 'Mérida' }, { name: 'Tulum' }, { name: 'Lugar sin región' }])).toEqual(['mx']);
  });

  it('toda región tiene bandera', () => {
    expect(Object.keys(REGIONS).filter((r) => !REGION_FLAGS[r]?.length)).toEqual([]);
  });
});

describe('copia en borrador de una ruta publicada', () => {
  it('los viajeros ven la versión publicada; el agente edita la que tiene los cambios', () => {
    const live = structuredClone(SEED_ROUTES[0]);
    const route = { ...live, draft: { ...routeContent(live), title: 'Título nuevo' } };
    expect(publicVersion(route).title).toBe(live.title);
    expect('draft' in publicVersion(route)).toBe(false);
    expect(workingVersion(route).title).toBe('Título nuevo');
    expect(workingVersion(route).status).toBe('publicado');
    expect('draft' in workingVersion(route)).toBe(false);
  });
});

describe('placeNotes', () => {
  const size = { x: 600, y: 400 };
  const box = (x: number, y: number, rank: number) => ({ x, y, w: 140, rank, prefer: 'top' as const });
  const rect = (n: { x: number; y: number }, p: { dir: string; dx: number }) =>
    p.dir === 'top' ? [n.x - 70 + p.dx, n.y - 46, n.x + 70 + p.dx, n.y - 20]
    : p.dir === 'bottom' ? [n.x - 70 + p.dx, n.y + 20, n.x + 70 + p.dx, n.y + 46]
    : p.dir === 'right' ? [n.x + 18, n.y - 13, n.x + 158, n.y + 13] : [n.x - 158, n.y - 13, n.x - 18, n.y + 13];

  it('dos notas de paradas cercanas no se enciman', () => {
    const nodes = [{ x: 300, y: 200 }, { x: 330, y: 205 }];
    const out = placeNotes([box(300, 200, 2), box(330, 205, 2)], nodes, size);
    const [a, b] = out.map((p, i) => (p ? rect(nodes[i], p) : null));
    expect(a && b).toBeTruthy();
    const overlap = a![0] < b![2] && a![2] > b![0] && a![1] < b![3] && a![3] > b![1];
    expect(overlap).toBe(false);
  });

  it('la seleccionada siempre se muestra y la secundaria cede si no cabe', () => {
    // Tres nodos apiñados: no caben tres notas, pero la seleccionada nunca se omite.
    const nodes = [{ x: 300, y: 200 }, { x: 320, y: 200 }, { x: 310, y: 222 }];
    const out = placeNotes([box(300, 200, 1), box(320, 200, 3), box(310, 222, 1)], nodes, size, [{ x0: 0, y0: 0, x1: 600, y1: 150 }]);
    expect(out[1]).not.toBeNull();
  });

  it('inicio y final no tapan otros nodos: si no caben, se omiten', () => {
    // Final pegado a dos nodos y con el resto del mapa ocupado: antes su nota cubría a los vecinos.
    const nodes = [{ x: 300, y: 200 }, { x: 330, y: 200 }, { x: 360, y: 205 }];
    const out = placeNotes([null, null, box(360, 205, 2)], nodes, size, [{ x0: 0, y0: 0, x1: 600, y1: 160 }, { x0: 0, y0: 225, x1: 600, y1: 400 }, { x0: 380, y0: 0, x1: 600, y1: 400 }]);
    expect(out[2]).toBeNull();
  });
});

describe('crowdedRun', () => {
  it('encuentra el tramo amontonado y no ofrece ampliar la ruta entera', () => {
    const p = (x: number, y = 0) => ({ x, y });
    expect(crowdedRun([p(0), p(400), p(440), p(470)])).toEqual([1, 3]);
    expect(crowdedRun([p(0), p(20), p(40)])).toBeNull(); // toda la ruta: nada que ampliar
    expect(crowdedRun([p(0), p(200), p(400)])).toBeNull(); // nada amontonado
  });
});

describe('routeSketch', () => {
  it('cabe en el recuadro y pone un nodo por parada', () => {
    const k = routeSketch(SEED_ROUTES[0].stops, 260, 64)!;
    expect(k.dots.length).toBe(SEED_ROUTES[0].stops.length);
    for (const p of k.dots) {
      expect(p.x).toBeGreaterThanOrEqual(10 - 0.1);
      expect(p.x).toBeLessThanOrEqual(250 + 0.1);
      expect(p.y).toBeGreaterThanOrEqual(10 - 0.1);
      expect(p.y).toBeLessThanOrEqual(54 + 0.1);
    }
    expect(routeSketch(SEED_ROUTES[0].stops.slice(0, 1), 260, 64)).toBeNull();
  });
});

describe('stopStay', () => {
  it('la estancia cubre hasta el día antes de la siguiente parada', () => {
    const st = (day: number) => ({ day }) as Parameters<typeof stopStay>[0][number];
    const stops = [st(1), st(2), st(4), st(4)];
    expect(stops.map((_, i) => stopStay(stops, i))).toEqual(['Día 1', 'Días 2–3', 'Día 4', 'Día 4']);
  });
});
