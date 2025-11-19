// src/app/core/services/auth.service.ts - COMPLETO
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  constructor(private router: Router) {}
  
  login(credentials: any): void {
    //  GUARDAR TOKEN EN LOCALSTORAGE
    localStorage.setItem('token', 'mock-jwt-token-' + Date.now());
    localStorage.setItem('userEmail', credentials.email);
    localStorage.setItem('userRole', 'receptor');
    
    console.log(' Token guardado en localStorage');
  }
  
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
  
  getUserEmail(): string {
    return localStorage.getItem('userEmail') || 'usuario@semovi.gob.mx';
  }
  
  // Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}