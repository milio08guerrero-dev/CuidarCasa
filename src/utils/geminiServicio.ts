import { PlanCronogramaIA, TareaCuidado } from './esquemaRutina';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const MODELOS = [
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-3.6-flash',
];

function obtenerNombrePaciente(tarea: TareaCuidado): string {
  return tarea.paciente?.trim() ? tarea.paciente.trim() : 'Adulto mayor';
}

export function crearPlanRespaldo(tareas: TareaCuidado[]): PlanCronogramaIA {
  if (tareas.length === 0) {
    return {
      cronograma: [
        '08:30 - Hidratación, control básico y desayuno ligero (Adulto mayor) — Prioridad Alta',
        '11:00 - Pausa activa de 10 minutos para el cuidador — Prioridad Media',
        '16:00 - Estimulación cognitiva suave o paseo corto (Adulto mayor) — Prioridad Media',
      ],
      alertaSobrecarga:
        'Organiza bloques cortos de atención y agenda descansos fijos para prevenir agotamiento.',
      resumenClave: 'Sugerencias iniciales generadas sin rutinas previas registradas.',
    };
  }

  const altas = tareas.filter((t) => t.prioridad === 'Alta').length;
  const cronograma = tareas.map((t) => {
    const hora =
      t.franja === 'Mañana' ? '08:30' : t.franja === 'Tarde' ? '15:00' : '19:30';
    return `${hora} - ${t.actividad} (${obtenerNombrePaciente(t)}) — Prioridad ${t.prioridad}`;
  });

  return {
    cronograma,
    alertaSobrecarga:
      altas >= 2
        ? 'Tienes varias tareas de prioridad alta: alterna actividades físicas con pausas de 10 minutos.'
        : 'Carga equilibrada. Mantén hidratación y pausas breves durante la tarde.',
    resumenClave: `Total: ${tareas.length} rutinas activas (${altas} de prioridad alta).`,
  };
}

export async function generarPlanCuidadoIA(
  tareas: TareaCuidado[]
): Promise<PlanCronogramaIA> {
  const semilla = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  const listado =
    tareas.length > 0
      ? tareas
          .map(
            (t) =>
              `- [${t.franja}] ${t.actividad} (${obtenerNombrePaciente(t)}) - Prioridad: ${t.prioridad}`
          )
          .join('\n')
      : 'No hay rutinas registradas todavía.';

  const prompt = `Eres un asistente experto en apoyo a cuidadores de adultos mayores.
Semilla de variación: ${semilla}

Rutinas actuales:
${listado}

Instrucciones:
1. Genera un cronograma útil y VARIADO proponiendo nuevas rutinas (hidratación, estimulación cognitiva, movilidad suave, descanso del cuidador).
2. Si ya hay rutinas registradas, inclúyelas ordenadas y AGREGA al menos 2 rutinas nuevas complementarias.
3. Si no hay rutinas registradas, propón al menos 3 rutinas nuevas variadas para el día.
4. No repitas siempre la misma rutina ni devuelvas un arreglo vacío.

Responde SOLO en JSON válido (sin markdown) con este formato exacto:
{
  "cronograma": ["08:00 - Actividad o nueva rutina...", "11:00 - ..."],
  "alertaSobrecarga": "Consejo breve para evitar cansancio del cuidador",
  "resumenClave": "Resumen en 1 frase de las prioridades y nuevas rutinas propuestas"
}`;

  for (const modelo of MODELOS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': API_KEY,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.9,
            },
          }),
        }
      );

      if (!response.ok) {
        console.warn(
          `Modelo ${modelo} respondió ${response.status}, probando siguiente...`
        );
        continue;
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
      const cleanText = rawText.replace(/```json|```/g, '').trim();

      if (cleanText) {
        return JSON.parse(cleanText) as PlanCronogramaIA;
      }
    } catch (error) {
      console.warn(`Fallo de red en ${modelo}:`, error);
    }
  }

  return crearPlanRespaldo(tareas);
}