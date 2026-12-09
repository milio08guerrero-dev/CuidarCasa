import { useState } from 'react';
import { PlanIA, RutinaFormValues, TareaCuidado } from '../utils/esquemaRutina';
import { generarPlanCuidadoIA } from '../utils/geminiServicio';

const TAREAS_INICIALES: TareaCuidado[] = [
  {
    id: '1',
    paciente: 'Abuela Rosa',
    actividad: 'Control de presión y desayuno ligero',
    franja: 'Mañana',
    prioridad: 'Alta',
    notas: 'Antes de las 9:00 AM',
    completada: false,
  },
  {
    id: '2',
    paciente: 'Abuela Rosa',
    actividad: 'Caminata asistida de 15 minutos',
    franja: 'Tarde',
    prioridad: 'Media',
    notas: 'En el patio con sombra',
    completada: false,
  },
];

export function useCuidarEnCasa() {
  const [tareas, setTareas] = useState<TareaCuidado[]>(TAREAS_INICIALES);
  const [planIA, setPlanIA] = useState<PlanIA | null>(null);
  const [cargandoIA, setCargandoIA] = useState(false);
  const [errorIA, setErrorIA] = useState<string | null>(null);

  const agregarTarea = (datos: RutinaFormValues) => {
    const nueva: TareaCuidado = {
      ...datos,
      id: Date.now().toString(),
      notas: datos.notas ?? '',
      completada: false,
    };
    setTareas((prev) => [nueva, ...prev]);
  };

  const alternarCompletada = (id: string) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const eliminarTarea = (id: string) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const optimizarConIA = async () => {
    if (tareas.length === 0) {
      setErrorIA('Agrega al menos una rutina antes de generar el plan.');
      return;
    }
    setErrorIA(null);
    setCargandoIA(true);
    try {
      const resultado = await generarPlanCuidadoIA(tareas);
      setPlanIA(resultado);
    } catch {
      setErrorIA('No se pudo conectar con Gemini. Revisa tu API Key.');
    } finally {
      setCargandoIA(false);
    }
  };

  const pendientes = tareas.filter((t) => !t.completada).length;

  return {
    tareas,
    pendientes,
    planIA,
    cargandoIA,
    errorIA,
    agregarTarea,
    alternarCompletada,
    eliminarTarea,
    optimizarConIA,
  };
}