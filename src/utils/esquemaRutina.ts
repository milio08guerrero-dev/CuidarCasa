import { z } from 'zod';

export const rutinaSchema = z.object({
  paciente: z.string().min(2, 'Ingresa el nombre del familiar'),
  actividad: z.string().min(3, 'Describe la actividad o cuidado'),
  franja: z.enum(['Mañana', 'Tarde', 'Noche']),
  prioridad: z.enum(['Alta', 'Media', 'Baja']),
  notas: z.string().optional(),
});

export type RutinaFormValues = z.infer<typeof rutinaSchema>;

export interface TareaCuidado extends RutinaFormValues {
  id: string;
  completada: boolean;
}

export interface PlanIA {
  cronograma: string[];
  alertaSobrecarga: string;
  resumenClave: string;
}