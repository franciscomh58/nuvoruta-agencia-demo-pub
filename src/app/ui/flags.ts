import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Banderas miniatura (PNG de public/flags/). Decorativas: el texto junto a ellas ya nombra el lugar. */
@Component({
  selector: 'nv-flags',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex flex-none items-center gap-1', 'aria-hidden': 'true' },
  template: `
    @for (c of codes(); track c) {
      <img [src]="'/flags/' + c + '.png'" alt="" width="20" height="15" loading="lazy" class="h-[15px] w-5 rounded-[2px] object-cover ring-1 ring-line" />
    }
  `,
})
export class Flags {
  readonly codes = input.required<string[]>();
}
