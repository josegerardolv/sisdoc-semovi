// src/app/core/services/documentos.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentosService {
  
  getDocumentos(): Observable<any[]> {
    return of([
      {
        folio: 'SEMOVI-2024-001',
        remitente: 'Juan Pérez',
        dependencia: 'Finanzas',
        asunto: 'Solicitud presupuestal',
        fechaRecepcion: new Date(),
        estado: 'recibido',
        prioridad: 'alta'
      }
    ]);
  }
}