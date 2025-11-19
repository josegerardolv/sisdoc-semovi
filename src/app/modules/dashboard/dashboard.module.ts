// src/app/modules/dashboard/dashboard.routes.ts - CORREGIDO
import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RecepcionComponent } from './pages/recepcion/recepcion.component';
import { ConsultaComponent } from './pages/consulta/consulta.component';
import { SeguimientoComponent } from './pages/seguimiento/seguimiento.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'recepcion', component: RecepcionComponent },
      { path: 'consulta', component: ConsultaComponent },
      { path: 'seguimiento', component: SeguimientoComponent }
    ]
  }
];