import { useState } from 'react';
import {
  PlanCronogramaIA,
  RutinaFormValues,
  TareaCuidado,
} from '../utils/esquemaRutina';
import { generarPlanCuidadoIA } from '../utils/geminiServicio';

export function useCuidarEnCasa() {
  const [tareas, setTareas] = useState<TareaCuidado[]>([]);
  const [planIA, setPlanIA] = useState<PlanCronogramaIA | null>(null);
  const [cargandoIA, setCargandoIA] = useState(false);

  const agregarRutina = (
    datosOrPaciente: RutinaFormValues | string,
    actividadArg?: string,
    franjaArg?: string,
    prioridadArg?: string
  ) => {
    const esObjeto =
      typeof datosOrPaciente === 'object' && datosOrPaciente !== null;

    const paciente = esObjeto
      ? datosOrPaciente.paciente ||
        datosOrPaciente.familiar ||
        datosOrPaciente.nombreFamiliar ||
        'Adulto mayor'
      : datosOrPaciente || 'Adulto mayor';

    const actividad = esObjeto
      ? datosOrPaciente.actividad
      : actividadArg || '';

    const franja = esObjeto
      ? datosOrPaciente.franja
      : franjaArg || 'Mañana';

    const prioridad = esObjeto
      ? datosOrPaciente.prioridad
      : prioridadArg || 'Alta';

    const notas = esObjeto ? datosOrPaciente.notas : undefined;

    if (!actividad.trim()) return;

    const nueva: TareaCuidado = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      paciente: paciente.trim() || 'Adulto mayor',
      actividad: actividad.trim(),
      franja,
      prioridad,
      notas: notas?.trim() || undefined,
      completada: false,
    };

    setTareas((prev) => [...prev, nueva]);
  };

  const alternarRutina = (id: string) => {
    setTareas((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completada: !item.completada } : item
      )
    );
  };

  const eliminarRutina = (id: string) => {
    setTareas((prev) => prev.filter((item) => item.id !== id));
  };

  const generarCronogramaIA = async () => {
    setCargandoIA(true);
    try {
      const resultado = await generarPlanCuidadoIA(tareas);
      setPlanIA(resultado);
    } finally {
      setCargandoIA(false);
    }
  };

  const totalPendientes = tareas.filter((t) => !t.completada).length;

  return {
    tareas,
    rutinas: tareas,
    totalPendientes,
    totalTareas: tareas.length,
    planIA,
    cargandoIA,
    agregarRutina,
    alternarRutina,
    eliminarRutina,
    generarCronogramaIA,
  };
}