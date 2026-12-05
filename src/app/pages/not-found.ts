import { DeadEnd } from '../ui/dead-end';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'nv-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DeadEnd, RouterLink],
  template: `
    <div class="wrap mx-auto max-w-md py-24 text-center">
      <nv-dead-end />
      <h1 class="mt-6 text-3xl text-balance">Este camino no lleva a ningún lado</h1>
      <p class="mt-2 text-muted">La página que buscas no existe o cambió de lugar.</p>
      <a routerLink="/rutas" class="btn btn-primary mt-6">Explorar rutas</a>
    </div>
  `,
})
export class NotFound {}
