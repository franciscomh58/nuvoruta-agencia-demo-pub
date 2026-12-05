import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AgentHeader, SiteFooter, SiteHeader } from './ui/site-chrome';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SiteHeader, AgentHeader, SiteFooter],
  template: `
    <a href="#contenido" class="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[2000]"
      (click)="$event.preventDefault(); main.focus()">Saltar al contenido</a>
    @if (agentArea()) {
      <nv-agent-header />
    } @else {
      <nv-site-header />
    }
    <main #main id="contenido" tabindex="-1" class="outline-none"><router-outlet /></main>
    @if (!agentArea()) {
      <nv-site-footer />
    }
  `,
})
export class App {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map((e) => e.urlAfterRedirects)),
    { initialValue: this.router.url },
  );
  /** /agente y /agente/… son el área de trabajo; /agentes es la entrada pública. */
  protected readonly agentArea = computed(() => /^\/agente(\/|$|\?)/.test(this.url()));
}
