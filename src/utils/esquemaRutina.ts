import { z } from 'zod';

export type FranjaHoraria = 'Mañana' | 'Tarde' | 'Noche';
export type PrioridadCuidado = 'Alta' | 'Media' | 'Baja';

export const rutinaSchema = z.object({
  paciente: z.string().trim().optional(),
  familiar: z.string().trim().optional(),
  nombreFamiliar: z.string().trim().optional(),
  actividad: z.string().trim().min(1, 'La actividad es obligatoria'),
  franja: z.enum(['Mañana', 'Tarde', 'Noche']),
  prioridad: z.enum(['Alta', 'Media', 'Baja']),
  notas: z.string().trim().optional(),
});

export interface RutinaFormValues {
  paciente?: string;
  familiar?: string;
  nombreFamiliar?: string;
  actividad: string;
  franja: FranjaHoraria;
  prioridad: PrioridadCuidado;
  notas?: string;
}

export interface TareaCuidado {
  id: string;
  paciente: string;
  actividad: string;
  franja: FranjaHoraria | string;
  prioridad: PrioridadCuidado | string;
  notas?: string;
  completada: boolean;
}

export type RutinaCuidado = TareaCuidado;

export interface PlanCronogramaIA {
  cronograma: string[];
  alertaSobrecarga: string;
  resumenClave: string;
}