# CuidarEnCasa

## Ficha del proyecto
- **Nombre de la app:** CuidarEnCasa
- **Integrantes:** [Nombre del integrante 1], [Nombre del integrante 2] *(completa aquí tu equipo)*
- **Problemática social que resuelve:** Quienes cuidan a adultos mayores o familiares dependientes enfrentan rutinas fragmentadas, horarios exigentes, olvidos y riesgo de sobrecarga física o emocional. **CuidarEnCasa** centraliza el seguimiento diario y apoya la organización del cuidado con recomendaciones de prevención de fatiga.
- **Módulos y funcionalidades completados hasta el momento:**
  - **Arquitectura y navegación (`src/app/_layout.tsx`, `src/app/index.tsx`):** Estructura modular en Expo Router con archivos acotados ($\le 128$ líneas).
  - **Esquema y validación (`src/utils/esquemaRutina.ts`, `src/components/FormularioRutina.tsx`):** Registro de rutinas por familiar, actividad, franja horaria (`Mañana`, `Tarde`, `Noche`) y prioridad (`Alta`, `Media`, `Baja`) usando React Hook Forms y Zod.
  - **Gestión de estado y checklist (`src/hooks/useCuidarEnCasa.tsx`, `src/components/ListaPendientes.tsx`, `src/components/HeaderCuidado.tsx`):** Alta, marcado de completadas, eliminación y contador de pendientes.
  - **Servicio de IA (`src/utils/geminiServicio.ts`, `src/components/TarjetaCronograma.tsx`):** Generación de cronograma, resumen clave y alerta de sobrecarga con `@google/genai` y respaldo local automático.

## Ejecución rápida
1. Instala dependencias y crea `.env` en la raíz con `EXPO_PUBLIC_GEMINI_API_KEY=...`.
2. Inicia el servidor de desarrollo (por ejemplo, `npx expo start --tunnel ngrok` o `npx expo start`).
