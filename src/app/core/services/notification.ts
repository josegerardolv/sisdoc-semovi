// src/app/core/services/notification.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  showSuccess(message: string) {
    console.log('✅', message);
  }
  
  showError(message: string) {
    console.error('❌', message);
  }
}