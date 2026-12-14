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