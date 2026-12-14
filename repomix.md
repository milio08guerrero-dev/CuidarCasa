This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
assets/
  expo.icon/
    Assets/
      expo-symbol 2.svg
      grid.png
    icon.json
  images/
    android-icon-background.png
    android-icon-foreground.png
    android-icon-monochrome.png
    favicon.png
    icon.png
    splash-icon.png
src/
  app/
    _layout.tsx
    index.tsx
  components/
    FormularioRutina.tsx
    HeaderCuidado.tsx
    ListaPendientes.tsx
    TarjetaCronograma.tsx
  hooks/
    useCuidarEnCasa.tsx
  utils/
    esquemaRutina.ts
    geminiServicio.ts
.gitignore
AGENTS.md
app.json
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: assets/expo.icon/Assets/expo-symbol 2.svg
````xml
<svg width="652" height="606" viewBox="0 0 652 606" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M353.554 0H298.446C273.006 0 249.684 14.6347 237.962 37.9539L4.37994 502.646C-1.04325 513.435 -1.45067 526.178 3.2716 537.313L22.6123 582.918C34.6475 611.297 72.5404 614.156 88.4414 587.885L309.863 222.063C313.34 216.317 319.439 212.826 326 212.826C332.561 212.826 338.659 216.317 342.137 222.063L563.559 587.885C579.46 614.156 617.352 611.297 629.388 582.918L648.728 537.313C653.451 526.178 653.043 513.435 647.62 502.646L414.038 37.9539C402.316 14.6347 378.994 0 353.554 0Z" fill="white"/>
</svg>
````

## File: assets/expo.icon/icon.json
````json
{
  "fill" : {
    "automatic-gradient" : "extended-srgb:0.00000,0.47843,1.00000,1.00000"
  },
  "groups" : [
    {
      "layers" : [
        {
          "image-name" : "expo-symbol 2.svg",
          "name" : "expo-symbol 2",
          "position" : {
            "scale" : 1,
            "translation-in-points" : [
              1.1008400065293245e-05,
              -16.046875
            ]
          }
        },
        {
          "image-name" : "grid.png",
          "name" : "grid"
        }
      ],
      "shadow" : {
        "kind" : "neutral",
        "opacity" : 0.5
      },
      "translucency" : {
        "enabled" : true,
        "value" : 0.5
      }
    }
  ],
  "supported-platforms" : {
    "circles" : [
      "watchOS"
    ],
    "squares" : "shared"
  }
}
````

## File: src/app/_layout.tsx
````typescript
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
````

## File: src/hooks/useCuidarEnCasa.tsx
````typescript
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
````

## File: src/utils/esquemaRutina.ts
````typescript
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
````

## File: .gitignore
````
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files
.env
# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files
.env*.local

# typescript
*.tsbuildinfo

example

# generated native folders
/ios
/android
````

## File: AGENTS.md
````markdown
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
````

## File: app.json
````json
{
  "expo": {
    "name": "CuidarCasa",
    "slug": "CuidarCasa",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "cuidarcasa",
    "userInterfaceStyle": "automatic",
    "ios": {
      "icon": "./assets/expo.icon"
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "output": "server",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#208AEF",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 76
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
````

## File: LICENSE
````
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": [
        "./src/*"
      ],
      "@/assets/*": [
        "./assets/*"
      ]
    }
  },
  "include": [
    "**/*.ts",
    "**/*.tsx",
    ".expo/types/**/*.ts",
    "expo-env.d.ts"
  ]
}
````

## File: src/app/index.tsx
````typescript
import { ScrollView, StyleSheet, View } from 'react-native';
import { FormularioRutina } from '../components/FormularioRutina';
import { HeaderCuidado } from '../components/HeaderCuidado';
import { ListaPendientes } from '../components/ListaPendientes';
import { TarjetaCronograma } from '../components/TarjetaCronograma';
import { useCuidarEnCasa } from '../hooks/useCuidarEnCasa';

export default function IndexScreen() {
  const {
    tareas,
    totalPendientes,
    totalTareas,
    planIA,
    cargandoIA,
    agregarRutina,
    alternarRutina,
    eliminarRutina,
    generarCronogramaIA,
  } = useCuidarEnCasa();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <HeaderCuidado
        total={totalTareas}
        pendientes={totalPendientes}
        cargando={cargandoIA}
        onOptimizar={generarCronogramaIA}
      />

      {planIA && <TarjetaCronograma plan={planIA} />}

      <View style={styles.section}>
        <FormularioRutina onAgregar={agregarRutina} />
      </View>

      <View style={styles.section}>
        <ListaPendientes
          tareas={tareas}
          onToggle={alternarRutina}
          onDelete={eliminarRutina}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  section: {
    gap: 8,
  },
});
````

## File: src/components/FormularioRutina.tsx
````typescript
import { zodResolver } from '@hookform/resolvers/zod';
import { PlusCircle } from 'lucide-react-native';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RutinaFormValues, rutinaSchema } from '../utils/esquemaRutina';

interface Props {
  onAgregar: (datos: RutinaFormValues) => void;
}

const FRANJAS: RutinaFormValues['franja'][] = ['Mañana', 'Tarde', 'Noche'];
const PRIORIDADES: RutinaFormValues['prioridad'][] = ['Alta', 'Media', 'Baja'];

export function FormularioRutina({ onAgregar }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RutinaFormValues>({
    resolver: zodResolver(rutinaSchema) as any,
    defaultValues: {
      paciente: '',
      actividad: '',
      franja: 'Mañana',
      prioridad: 'Alta',
      notas: '',
    },
  });

  const enviar: SubmitHandler<RutinaFormValues> = (data) => {
    onAgregar(data);
    reset({
      paciente: data.paciente ?? '',
      actividad: '',
      franja: 'Mañana',
      prioridad: 'Media',
      notas: '',
    });
  };

  return (
    <View style={s.card}>
      <Text style={s.heading}>Nueva Rutina o Cuidado</Text>

      <Controller
        control={control}
        name="paciente"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={s.input}
            placeholder="Nombre del familiar (ej. Abuela Rosa)"
            placeholderTextColor="#94A3B8"
            value={value ?? ''}
            onChangeText={onChange}
          />
        )}
      />
      {errors.paciente && <Text style={s.err}>{errors.paciente.message}</Text>}

      <Controller
        control={control}
        name="actividad"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[s.input, { marginTop: 8 }]}
            placeholder="Actividad (ej. Hidratación, control, paseo)"
            placeholderTextColor="#94A3B8"
            value={value ?? ''}
            onChangeText={onChange}
          />
        )}
      />
      {errors.actividad && <Text style={s.err}>{errors.actividad.message}</Text>}

      <Text style={s.label}>Franja horaria</Text>
      <Controller
        control={control}
        name="franja"
        render={({ field: { onChange, value } }) => (
          <View style={s.row}>
            {FRANJAS.map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => onChange(f)}
                style={[s.chip, value === f && s.chipTeal]}
              >
                <Text style={[s.chipText, value === f && s.chipTextActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <Text style={s.label}>Prioridad</Text>
      <Controller
        control={control}
        name="prioridad"
        render={({ field: { onChange, value } }) => (
          <View style={[s.row, { marginBottom: 12 }]}>
            {PRIORIDADES.map((p) => (
              <TouchableOpacity
                key={p}
                onPress={() => onChange(p)}
                style={[s.chip, value === p && s.chipDark]}
              >
                <Text style={[s.chipText, value === p && s.chipTextActive]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => {
          void handleSubmit(enviar)();
        }}
        style={s.submit}
      >
        <PlusCircle size={18} color="#FFFFFF" />
        <Text style={s.submitText}>Agregar al Cronograma</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  heading: { color: '#1E293B', fontWeight: '700', fontSize: 16, marginBottom: 12 },
  input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 12, paddingHorizontal: 12, height: 44, color: '#0F172A' },
  err: { color: '#DC2626', fontSize: 12, marginTop: 4 },
  label: { fontSize: 12, fontWeight: '700', color: '#64748B', marginTop: 10, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 8 },
  chip: { flex: 1, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#CBD5E1', backgroundColor: '#F8FAFC', alignItems: 'center' },
  chipTeal: { backgroundColor: '#0D9488', borderColor: '#0D9488' },
  chipDark: { backgroundColor: '#1E293B', borderColor: '#1E293B' },
  chipText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  chipTextActive: { color: '#FFFFFF' },
  submit: { backgroundColor: '#0D9488', paddingVertical: 12, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  submitText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});
````

## File: src/components/HeaderCuidado.tsx
````typescript
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { HeartHandshake, Sparkles } from 'lucide-react-native';

interface Props {
  total: number;
  pendientes: number;
  cargando: boolean;
  onOptimizar: () => void;
}

export function HeaderCuidado({ total, pendientes, cargando, onOptimizar }: Props) {
  return (
    <View style={s.card}>
      <View style={s.topRow}>
        <View style={s.brandRow}>
          <HeartHandshake size={26} color="#CCFBF1" />
          <Text style={s.title}>CuidarEnCasa</Text>
        </View>
        <View style={s.badge}>
          <Text style={s.badgeText}>{pendientes}/{total} pendientes</Text>
        </View>
      </View>

      <Text style={s.subtitle}>
        Organizador inteligente de rutinas y prevención de sobrecarga para cuidadores
      </Text>

      <TouchableOpacity onPress={onOptimizar} disabled={cargando} style={s.btn}>
        {cargando ? (
          <ActivityIndicator color="#0F172A" />
        ) : (
          <>
            <Sparkles size={18} color="#0F172A" />
            <Text style={s.btnText}>Organizar Día y Prevenir Sobrecarga con IA</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#0F766E', borderRadius: 24, padding: 20, marginBottom: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  badge: { backgroundColor: '#115E59', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 99 },
  badgeText: { color: '#CCFBF1', fontSize: 12, fontWeight: '700' },
  subtitle: { color: '#CCFBF1', fontSize: 12, marginBottom: 16 },
  btn: { backgroundColor: '#FBBF24', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnText: { color: '#0F172A', fontWeight: '800', fontSize: 13 },
});
````

## File: src/components/ListaPendientes.tsx
````typescript
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react-native';
import { TareaCuidado } from '../utils/esquemaRutina';

interface Props {
  tareas: TareaCuidado[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ListaPendientes({ tareas, onToggle, onDelete }: Props) {
  if (tareas.length === 0) {
    return (
      <View style={s.empty}>
        <Text style={s.emptyText}>No hay rutinas registradas hoy.</Text>
      </View>
    );
  }

  return (
    <View style={s.list}>
      {tareas.map((t) => (
        <View key={t.id} style={[s.card, t.completada && s.cardDone]}>
          <TouchableOpacity onPress={() => onToggle(t.id)} style={s.left}>
            {t.completada ? (
              <CheckCircle2 size={22} color="#10B981" />
            ) : (
              <Circle size={22} color="#64748B" />
            )}
            <View style={{ flex: 1 }}>
              <Text style={[s.title, t.completada && s.titleDone]}>{t.actividad}</Text>
              <Text style={s.meta}>
                {t.paciente} • {t.franja} • Prioridad {t.prioridad}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(t.id)} style={{ padding: 8 }}>
            <Trash2 size={17} color="#EF4444" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  empty: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  emptyText: { color: '#64748B', fontSize: 14 },
  list: { gap: 8 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDone: { borderColor: '#A7F3D0', opacity: 0.7 },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  title: { fontWeight: '700', fontSize: 14, color: '#1E293B' },
  titleDone: { textDecorationLine: 'line-through', color: '#94A3B8' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
});
````

## File: src/components/TarjetaCronograma.tsx
````typescript
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, Clock, Sparkles } from 'lucide-react-native';
import { PlanIA } from '../utils/esquemaRutina';

interface Props {
  plan: PlanIA | null;
}

export function TarjetaCronograma({ plan }: Props) {
  if (!plan) return null;

  return (
    <View style={s.card}>
      <View style={s.header}>
        <Sparkles size={18} color="#FBBF24" />
        <Text style={s.title}>Cronograma Inteligente IA</Text>
      </View>

      <Text style={s.summary}>{plan.resumenClave}</Text>

      <View style={s.listBox}>
        {plan.cronograma.map((linea, idx) => (
          <View key={idx} style={s.itemRow}>
            <Clock size={14} color="#5EEAD4" />
            <Text style={s.itemText}>{linea}</Text>
          </View>
        ))}
      </View>

      <View style={s.alertBox}>
        <AlertTriangle size={16} color="#FBBF24" />
        <Text style={s.alertText}>{plan.alertaSobrecarga}</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#1E1B4B', borderRadius: 16, padding: 16, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { color: '#FCD34D', fontWeight: '800', fontSize: 14 },
  summary: { color: '#E0E7FF', fontSize: 12, marginBottom: 12 },
  listBox: { backgroundColor: 'rgba(49, 46, 129, 0.7)', borderRadius: 12, padding: 12, marginBottom: 12, gap: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  itemText: { color: '#FFFFFF', fontSize: 12, flex: 1 },
  alertBox: { backgroundColor: 'rgba(245, 158, 11, 0.2)', borderWidth: 1, borderColor: 'rgba(251, 191, 36, 0.4)', borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  alertText: { color: '#FEF3C7', fontSize: 12, flex: 1 },
});
````

## File: src/utils/geminiServicio.ts
````typescript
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
````

## File: package.json
````json
{
  "name": "cuidarcasa",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ui": "~58.1.1",
    "@google/genai": "^3.8.0",
    "@hookform/resolvers": "^7.0.12",
    "expo": "~58.1.2",
    "expo-constants": "~58.0.16",
    "expo-device": "~58.0.5",
    "expo-font": "~58.0.12",
    "expo-glass-effect": "~58.0.6",
    "expo-image": "~58.0.19",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.35",
    "expo-splash-screen": "~58.0.15",
    "expo-status-bar": "~58.0.6",
    "expo-symbols": "~58.0.5",
    "expo-system-ui": "~58.0.7",
    "expo-web-browser": "~58.1.0",
    "lucide-react-native": "^1.89.0",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-hook-form": "^7.93.0",
    "react-native": "0.88.2",
    "react-native-gesture-handler": "~3.3.0",
    "react-native-reanimated": "4.7.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.31.0",
    "react-native-web": "~0.21.4",
    "react-native-worklets": "0.13.0",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "start": "expo start",
    "reset-project": "node ./scripts/reset-project.js",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true
}
````

## File: README.md
````markdown
# CuidarEnCasa

## Ficha del proyecto
- **Nombre de la app:** CuidarEnCasa
- **Integrantes:** Emilio Guerrero y José Riera
- **Problemática social que resuelve:** Quienes cuidan a adultos mayores o familiares dependientes enfrentan rutinas fragmentadas, horarios exigentes, olvidos y riesgo de sobrecarga física o emocional. **CuidarEnCasa** centraliza el seguimiento diario y apoya la organización del cuidado con recomendaciones de prevención de fatiga.
- **Módulos y funcionalidades completados hasta el momento:**
  - **Arquitectura y navegación (`src/app/_layout.tsx`, `src/app/index.tsx`):** Estructura modular en Expo Router con archivos acotados ($\le 128$ líneas).
  - **Esquema y validación (`src/utils/esquemaRutina.ts`, `src/components/FormularioRutina.tsx`):** Registro de rutinas por familiar, actividad, franja horaria (`Mañana`, `Tarde`, `Noche`) y prioridad (`Alta`, `Media`, `Baja`) usando React Hook Forms y Zod.
  - **Gestión de estado y checklist (`src/hooks/useCuidarEnCasa.tsx`, `src/components/ListaPendientes.tsx`, `src/components/HeaderCuidado.tsx`):** Alta, marcado de completadas, eliminación y contador de pendientes.
  - **Servicio de IA (`src/utils/geminiServicio.ts`, `src/components/TarjetaCronograma.tsx`):** Generación de cronograma, resumen clave y alerta de sobrecarga con `@google/genai` y respaldo local automático.

## Ejecución rápida
1. Instala dependencias y crea `.env` en la raíz con `EXPO_PUBLIC_GEMINI_API_KEY=...`.
2. Inicia el servidor de desarrollo (por ejemplo, `npx expo start --tunnel ngrok` o `npx expo start`).
````
