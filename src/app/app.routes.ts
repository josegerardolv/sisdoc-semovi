// src/app/app.routes.ts - 
import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { 
    path: 'login', 
    loadComponent: () => 
      import('./modules/auth/login/login.component')
        .then(m => m.LoginComponent) 
  },
  { 
    path: 'dashboard',
    loadChildren: () => 
      import('./modules/dashboard/dashboard.routes')
        .then(m => m.DASHBOARD_ROUTES),
    canActivate: [AuthGuard]
  },
  // ✅ REDIRECCIÓN CORRECTA
  { 
    path: '', 
    redirectTo: '/login',  // ← Redirigir a login en lugar de dashboard
    pathMatch: 'full' 
  },
  { 
    path: '**', 
    redirectTo: '/login'   // ← Para rutas no encontradas también al login
  }
];