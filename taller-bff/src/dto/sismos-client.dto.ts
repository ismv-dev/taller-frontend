export type SeveridadSismo = 'Leve' | 'Moderado' | 'Fuerte';

export type SeveridadColor = 'success' | 'warning' | 'error';

export interface SismoClientDto {
  id: string;
  fechaHora: string;
  fecha: string;
  hora: string;
  tiempoTranscurrido: string;
  referenciaGeografica: string;
  magnitud: number;
  profundidadKm: number;
  severidad: SeveridadSismo;
  severidadColor: SeveridadColor;
  escalaVisual: number;
  fechaActualizacion: string;
}

export interface SismosResponseDto {
  fuente: string;
  degradado: boolean;
  mensaje: string | null;
  actualizadoEn: string;
  total: number;
  sismos: SismoClientDto[];
}
