import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RouteStore } from '../store';
import { Icon } from '../ui/icon';

@Component({
  selector: 'nv-agent-access',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <section class="wrap grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
      <div class="lg:col-span-6">
        <h1 class="text-headline sm:text-5xl">Diseña un recorrido que inspire</h1>
        <p class="mt-5 max-w-[50ch] text-lg text-muted">
          Crea rutas con paradas, días y actividades. El mapa ilustrado se dibuja mientras editas, y puedes ver el resultado como lo verá el viajero antes de publicarlo.
        </p>
        <button type="button" class="btn btn-primary mt-8" (click)="enter()">
          <nv-icon name="user" [size]="18" />Entrar al demo de agente
        </button>
        <p class="hint mt-3 max-w-[50ch]">
          Acceso de demostración: sin cuenta ni contraseña. Lo que edites se guarda sólo en este navegador.
        </p>
        <p class="mt-8"><a routerLink="/rutas" class="link">Prefiero explorar rutas como viajero</a></p>
      </div>

      <div class="note p-6 sm:p-8 lg:col-span-6">
        <h2 class="text-xl">Lo que puedes hacer en el editor</h2>
        <ol class="mt-6 grid gap-5">
          @for (t of tools; track t.t; let i = $index) {
            <li class="relative flex gap-4">
              @if (i < tools.length - 1) {
                <span class="absolute top-9 left-[14px] h-[calc(100%-0.5rem)] border-l-2 border-dashed border-turq-strong" aria-hidden="true"></span>
              }
              <span class="nv-stop relative flex-none">{{ i + 1 }}</span>
              <span>
                <span class="block font-semibold">{{ t.t }}</span>
                <span class="block text-ui text-muted">{{ t.d }}</span>
              </span>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class AgentAccess {
  private readonly store = inject(RouteStore);
  private readonly router = inject(Router);

  protected readonly tools = [
    { t: 'Agregar paradas', d: 'Desde el buscador de destinos o con un clic en el mapa.' },
    { t: 'Reordenar sin arrastrar', d: 'Botones «Mover arriba» y «Mover abajo»; el trazo se actualiza.' },
    { t: 'Editar cada parada', d: 'Día, actividad, notas, transporte y duración estimada.' },
    { t: 'Guardar y previsualizar', d: 'Borrador, «Ver como viajero» y publicación con validación.' },
  ];

  protected enter() {
    this.store.setAgent(true);
    this.router.navigateByUrl('/agente');
  }
}
