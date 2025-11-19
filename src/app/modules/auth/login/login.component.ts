// src/app/modules/auth/login/login.component.ts - CORREGIDO
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router'; // ← AÑADIR Router
import { AuthService } from '../../../core/services/auth.service'; // ← AÑADIR AuthService

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService, // ← INYECTAR AuthService
    private router: Router // ← INYECTAR Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  onLogin() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      
      console.log('Login attempt:', this.loginForm.value);
      
      // Simular petición de autenticación
      setTimeout(() => {
        //  GUARDAR TOKEN y REDIRIGIR
        this.authService.login(this.loginForm.value);
        this.isLoading = false;
        
        //  REDIRIGIR AL DASHBOARD
        this.router.navigate(['/dashboard']);
      }, 1500);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }
}