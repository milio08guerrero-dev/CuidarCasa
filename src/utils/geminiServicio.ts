import { GoogleGenAI } from '@google/genai';
import { PlanIA, TareaCuidado } from './esquemaRutina';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';

export async function generarPlanCuidadoIA(tareas: TareaCuidado[]): Promise<PlanIA> {
  if (!API_KEY) return crearPlanRespaldo(tareas);

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const listado = tareas
    .map(
      (t) =>
        `- [${t.franja}] ${t.actividad} (Familiar: ${t.paciente}, Prioridad: ${t.prioridad})`
    )
    .join('\n');

  const prompt = `Eres un asistente experto en apoyo a cuidadores de adultos mayores.
Analiza estas rutinas diarias:
${listado}

Responde SOLO en JSON válido (sin markdown) con este formato exacto:
{
  "cronograma": ["08:00 - Actividad ordenada...", "14:00 - ..."],
  "alertaSobrecarga": "Consejo breve para evitar cansancio del cuidador",
  "resumenClave": "Resumen en 1 frase de las prioridades críticas de hoy"
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    const rawText = (response.text ?? '').replace(/```json|```/g, '').trim();
    if (!rawText) return crearPlanRespaldo(tareas);
    return JSON.parse(rawText) as PlanIA;
  } catch {
    return crearPlanRespaldo(tareas);
  }
}

function crearPlanRespaldo(tareas: TareaCuidado[]): PlanIA {
  const altas = tareas.filter((t) => t.prioridad === 'Alta').length;
  return {
    cronograma: tareas.map(
      (t) => `${t.franja}: ${t.actividad} (${t.paciente}) — Prioridad ${t.prioridad}`
    ),
    alertaSobrecarga:
      altas >= 3
        ? 'Tienes varias tareas de alta prioridad hoy. Reserva 15 minutos de pausa entre franjas.'
        : 'Carga equilibrada. Mantén hidratación y pausas breves durante la tarde.',
    resumenClave: `Total: ${tareas.length} rutinas activas (${altas} de prioridad alta).`,
  };
}