import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Logo horizontal: isotipo conceptual de identidad.md §2 + palabra en Manrope. No es arte final. */
@Component({
  selector: 'nv-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center gap-2.5' },
  template: `
    <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" [attr.fill]="inverse() ? '#FFFFFF' : '#1F4E5F'" />
      <path d="M16 46V18L48 46V18" fill="none" [attr.stroke]="inverse() ? '#1F4E5F' : '#FFFFFF'"
        stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <circle class="fill-coral" cx="16" cy="46" r="4.5" [attr.stroke]="inverse() ? '#FFFFFF' : '#1F4E5F'" stroke-width="1.5" />
      <circle class="fill-turq" cx="48" cy="18" r="4.5" [attr.stroke]="inverse() ? '#FFFFFF' : '#1F4E5F'" stroke-width="1.5" />
    </svg>
    <span class="font-heading text-[1.6rem] leading-none font-extrabold tracking-[-0.03em]"
      [class]="inverse() ? 'text-white' : 'text-petrol'">nuvoruta</span>
  `,
})
export class Logo {
  readonly inverse = input(false);
}
