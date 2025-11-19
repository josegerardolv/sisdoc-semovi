import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {
  navigation = [
    { label: 'Inicio', route: '/dashboard', icon: '🏠' },
    { label: 'Recepción', route: '/dashboard/recepcion', icon: '📥' },
    { label: 'Consulta', route: '/dashboard/consulta', icon: '🔍' },
    { label: 'Seguimiento', route: '/dashboard/seguimiento', icon: '📊' }
  ];

  userEmail = '';

  constructor(private authService: AuthService) {
    this.userEmail = this.authService.getUserEmail();
  }

  logout() {
    this.authService.logout();
  }
}
