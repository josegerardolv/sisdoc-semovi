// src/app/core/interfaces/documento.interface.ts
export interface Documento {
  folio: string;
  remitente: string;
  dependencia: string;
  asunto: string;
  fechaRecepcion: Date;
  estado: string;
  prioridad: string;
}