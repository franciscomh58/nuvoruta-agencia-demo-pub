import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { RouteStore } from '../store';
import { Icon } from './icon';
import { Logo } from './logo';

/** Header público (identidad.md §7): logo, explorar rutas, destinos, cómo funciona, acceso para agentes. */
@Component({
  selector: 'nv-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Logo, Icon],
  template: `
    <header class="sticky top-0 z-[1100] border-b border-line bg-white">
      <div class="wrap flex min-h-[4.5rem] items-center justify-between gap-6">
        <a routerLink="/" aria-label="Nuvoruta, inicio" class="flex min-h-11 items-center" (click)="open.set(false)"><nv-logo /></a>

        <nav aria-label="Principal" class="hidden items-center gap-1 md:flex">
          <a routerLink="/rutas" routerLinkActive="text-petrol underline" class="nav-link">Explorar rutas</a>
          <a routerLink="/" fragment="destinos" class="nav-link">Destinos</a>
          <a routerLink="/" fragment="como-funciona" class="nav-link">Cómo funciona</a>
          <a [routerLink]="store.agent() ? '/agente' : '/agentes'" class="btn btn-secondary btn-sm ml-3">
            <nv-icon name="user" [size]="18" />{{ store.agent() ? 'Panel de agente' : 'Acceso para agentes' }}
          </a>
        </nav>

        <button type="button" class="btn btn-secondary btn-icon md:hidden" (click)="open.set(!open())"
          [attr.aria-expanded]="open()" aria-controls="menu-movil" [attr.aria-label]="open() ? 'Cerrar menú' : 'Abrir menú'">
          <nv-icon [name]="open() ? 'close' : 'menu'" />
        </button>
      </div>

      @if (open()) {
        <nav id="menu-movil" aria-label="Principal" class="wrap rise-in flex flex-col gap-1 border-t border-line pt-2 pb-4 md:hidden">
          <a routerLink="/rutas" class="nav-link" (click)="open.set(false)">Explorar rutas</a>
          <a routerLink="/" fragment="destinos" class="nav-link" (click)="open.set(false)">Destinos</a>
          <a routerLink="/" fragment="como-funciona" class="nav-link" (click)="open.set(false)">Cómo funciona</a>
          <a [routerLink]="store.agent() ? '/agente' : '/agentes'" class="btn btn-secondary mt-2" (click)="open.set(false)">
            <nv-icon name="user" [size]="18" />{{ store.agent() ? 'Panel de agente' : 'Acceso para agentes' }}
          </a>
        </nav>
      }
    </header>
  `,
  styles: `
    .nav-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 0 0.875rem;
      border-radius: 12px;
      color: var(--color-ink);
      font-weight: 600;
      text-underline-offset: 6px;
      text-decoration-thickness: 2px;
      transition: color 180ms, background-color 180ms;
    }
    .nav-link:hover { color: var(--color-petrol); background: var(--color-sand); }
  `,
})
export class SiteHeader {
  protected readonly store = inject(RouteStore);
  protected readonly open = signal(false);
}

/** Barra del área de agente: fondo petróleo y etiqueta «Modo agente» para distinguir editar de explorar. */
@Component({
  selector: 'nv-agent-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Logo, Icon],
  template: `
    <header class="bg-petrol text-white">
      <div class="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <div class="flex items-center gap-4">
          <a routerLink="/agente" aria-label="Nuvoruta, panel de agente" class="flex min-h-11 items-center"><nv-logo [inverse]="true" /></a>
          <span class="flex items-center gap-1.5 rounded-full border-[1.5px] border-on-petrol px-3 py-1 text-caption font-semibold text-on-petrol">
            <nv-icon name="edit" [size]="14" />Modo agente
          </span>
        </div>
        <nav aria-label="Agente" class="flex items-center gap-1">
          <a routerLink="/agente" class="agent-link" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">Mis rutas</a>
          <a routerLink="/rutas" class="agent-link"><nv-icon name="eye" [size]="18" /><span class="sm:hidden">Sitio</span><span class="max-sm:hidden">Ver sitio público</span></a>
          <button type="button" class="agent-link" (click)="logout()"><nv-icon name="logout" [size]="18" />Salir</button>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .agent-link {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      min-height: 44px;
      min-width: 44px;
      justify-content: center;
      padding: 0 0.75rem;
      border-radius: 12px;
      color: #fff;
      font-weight: 600;
      font-size: var(--text-ui);
      transition: background-color 180ms;
    }
    .agent-link:hover { background: var(--color-petrol-deep); }
    .agent-link.is-active { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 6px; }
    .agent-link:focus-visible { outline-color: #fff; }
  `,
})
export class AgentHeader {
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);
  protected logout() {
    this.store.setAgent(false);
    this.router.navigateByUrl('/');
  }
}

@Component({
  selector: 'nv-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Logo],
  template: `
    <footer class="mt-24 border-t border-line bg-white">
      <div class="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div class="max-w-sm">
          <nv-logo />
          <p class="mt-4 font-heading text-lg font-bold text-petrol">Cada viaje abre un mundo.</p>
          <p class="mt-3 text-sm text-muted">
            Sitio de demostración. Las rutas, actividades y notas son datos de muestra; no se realizan reservas ni se muestran precios reales.
          </p>
        </div>
        <nav aria-label="Viajeros" class="flex flex-col gap-1">
          <h2 class="mb-2 text-base">Para viajar</h2>
          <a routerLink="/rutas" class="foot-link">Explorar rutas</a>
          <a routerLink="/" fragment="destinos" class="foot-link">Destinos</a>
          <a routerLink="/" fragment="como-funciona" class="foot-link">Cómo funciona</a>
        </nav>
        <nav aria-label="Agentes y créditos" class="flex flex-col gap-1">
          <h2 class="mb-2 text-base">Para agentes</h2>
          <a routerLink="/agentes" class="foot-link">Acceso para agentes</a>
          <a routerLink="/creditos" class="foot-link">Créditos de fotografía y mapas</a>
        </nav>
      </div>
      <div class="wrap"><hr class="route-rule" /></div>
      <p class="wrap py-6 text-sm text-muted">Nuvoruta · Demo 2026 · Los trazos del mapa son recorridos ilustrativos, no indicaciones de navegación.</p>
    </footer>
  `,
  styles: `
    .foot-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--color-turq-strong);
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .foot-link:hover { text-decoration-thickness: 2.5px; }
  `,
})
export class SiteFooter {}
