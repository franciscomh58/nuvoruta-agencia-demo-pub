import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Ilustración de «camino sin salida»: estados vacíos y páginas no encontradas. */
@Component({
  selector: 'nv-dead-end',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <svg viewBox="0 0 160 90" class="mx-auto w-40" aria-hidden="true">
      <path class="stroke-turq-strong" d="M14 70 C 40 20, 70 80, 96 40" fill="none" stroke-width="3" stroke-linecap="round" />
      <path class="stroke-turq-strong" d="M104 36 l14 -8" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" />
      <circle class="fill-white stroke-petrol" cx="14" cy="70" r="7" stroke-width="2.5" />
      <path class="stroke-coral-strong" d="M134 14 l12 12 M146 14 l-12 12" stroke-width="3" stroke-linecap="round" />
    </svg>
  `,
})
export class DeadEnd {}
