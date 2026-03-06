import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/usinas/usinas-page/usinas-page.component').then(m => m.UsinasPageComponent)
  },
  {
    path: 'usina/:id',
    loadComponent: () => import('./features/usina-detalhe/usina-detalhe-page/usina-detalhe-page.component').then(m => m.UsinaDetalhePageComponent)
  },
  {
    path: 'usina/:id/equipamentos',
    loadComponent: () => import('./features/equipamentos/equipamentos-page/equipamentos-page.component').then(m => m.EquipamentosPageComponent)
  },
  {
    path: 'usina/:id/equipamentos/:tipoId',
    loadComponent: () => import('./features/maquinas/maquinas-page/maquinas-page.component').then(m => m.MaquinasPageComponent)
  },
  {
    path: 'usina/:id/diagramas',
    loadComponent: () => import('./features/diagramas/diagramas-page/diagramas-page.component').then(m => m.DiagramasPageComponent)
  },
  { path: '**', redirectTo: '' }
];
