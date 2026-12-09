import { PlanIA, TareaCuidado } from './esquemaRutina';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';
const MODEL_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export async function generarPlanCuidadoIA(tareas: TareaCuidado[]): Promise<PlanIA> {
  if (!API_KEY) return crearPlanRespaldo(tareas);

  const listado = tareas
    .map((t) => `- [${t.franja}] ${t.actividad} (Familiar: ${t.paciente}, Prioridad: ${t.prioridad})`)
    .join('\n');

  const prompt = `Eres un asistente experto en apoyo a cuidadores de adultos mayores.
Analiza estas rutinas diarias:\n${listado}\n
Responde SOLO en JSON válido con este formato exacto:
{
  "cronograma": ["08:00 - Actividad ordenada...", "14:00 - ..."],
  "alertaSobrecarga": "Consejo breve para evitar cansancio del cuidador",
  "resumenClave": "Resumen en 1 frase de las prioridades críticas de hoy"
}`;

  const res = await fetch(`${MODEL_URL}?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  });

  if (!res.ok) return crearPlanRespaldo(tareas);
  const data = await res.json();
  const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  return JSON.parse(texto) as PlanIA;
}

function crearPlanRespaldo(tareas: TareaCuidado[]): PlanIA {
  const altas = tareas.filter((t) => t.prioridad === 'Alta').length;
  return {
    cronograma: tareas.map((t) => `${t.franja}: ${t.actividad} (${t.paciente}) — Prioridad ${t.prioridad}`),
    alertaSobrecarga:
      altas >= 3
        ? 'Tienes varias tareas de alta prioridad hoy. Reserva 15 minutos de pausa entre franjas.'
        : 'Carga equilibrada. Mantén hidratación y pausas breves durante la tarde.',
    resumenClave: `Total: ${tareas.length} rutinas activas (${altas} de prioridad alta).`,
  };
}