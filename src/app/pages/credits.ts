import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PHOTOS } from '../data/photos';

@Component({
  selector: 'nv-credits',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap max-w-4xl py-12">
      <h1 class="text-headline sm:text-page-title">Créditos</h1>

      <h2 class="mt-10 text-2xl">Mapas</h2>
      <p class="mt-3 max-w-[70ch]">
        Base cartográfica <a class="link" href="https://www.esri.com/" target="_blank" rel="noopener">Esri World Light Gray</a> (Esri, HERE, Garmin) con datos de
        <a class="link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> y sus colaboradores.
        Los trazos de ruta son ilustrativos y propios de este demo.
      </p>

      <h2 class="mt-10 text-2xl">Banderas</h2>
      <p class="mt-3 max-w-[70ch]">
        Banderas de <a class="link" href="https://flagpedia.net/" target="_blank" rel="noopener">Flagpedia</a>, de dominio público.
      </p>

      <h2 class="mt-10 text-2xl">Fotografía</h2>
      <p class="mt-3 max-w-[70ch]">
        Las fotografías provienen de Wikimedia Commons y se muestran sin modificaciones, bajo la licencia indicada en cada una.
      </p>
      <ul class="mt-6 grid gap-x-8 sm:grid-cols-2">
        @for (p of photos; track p.src) {
          <li class="flex gap-3 border-t border-line py-3">
            <img [src]="p.sm" alt="" loading="lazy" class="h-14 w-20 flex-none rounded-[8px] bg-sand object-cover" />
            <p class="text-sm">
              <span class="block text-ink">{{ p.alt }}</span>
              <span class="text-muted">{{ p.credit }} · </span>
              <a class="link font-medium" [href]="p.page" target="_blank" rel="noopener">{{ p.license || 'Ver licencia' }}</a>
            </p>
          </li>
        }
      </ul>
    </div>
  `,
})
export class Credits {
  protected readonly photos = Object.values(PHOTOS);
}
