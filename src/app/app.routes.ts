import { inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, Router, Routes } from '@angular/router';
import { RouteStore } from './store';

const agentOnly: CanActivateFn = () => inject(RouteStore).agent() || inject(Router).parseUrl('/agentes');
const confirmLeave: CanDeactivateFn<{ canLeave(): boolean | Promise<boolean> }> = (page) => page.canLeave();

export const routes: Routes = [
  { path: '', title: 'Nuvoruta · Cada viaje abre un mundo', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'rutas', title: 'Explorar rutas · Nuvoruta', loadComponent: () => import('./pages/explore').then((m) => m.Explore) },
  { path: 'rutas/:id', title: 'Ruta · Nuvoruta', loadComponent: () => import('./pages/route-detail').then((m) => m.RouteDetail) },
  { path: 'agentes', title: 'Acceso para agentes · Nuvoruta', loadComponent: () => import('./pages/agent-access').then((m) => m.AgentAccess) },
  { path: 'creditos', title: 'Créditos · Nuvoruta', loadComponent: () => import('./pages/credits').then((m) => m.Credits) },
  {
    path: 'agente',
    canActivate: [agentOnly],
    children: [
      { path: '', title: 'Mis rutas · Nuvoruta', loadComponent: () => import('./pages/agent-dashboard').then((m) => m.AgentDashboard) },
      {
        path: 'rutas/:id',
        title: 'Editor de ruta · Nuvoruta',
        canDeactivate: [confirmLeave],
        loadComponent: () => import('./pages/agent-editor').then((m) => m.AgentEditor),
      },
    ],
  },
  { path: '**', title: 'Página no encontrada · Nuvoruta', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
