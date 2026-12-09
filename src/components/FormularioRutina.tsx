import { zodResolver } from '@hookform/resolvers/zod';
import { PlusCircle } from 'lucide-react-native';
import { Controller, useForm } from 'react-hook-form';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RutinaFormValues, rutinaSchema } from '../utils/esquemaRutina';

interface Props {
  onAgregar: (datos: RutinaFormValues) => void;
}

const FRANJAS: RutinaFormValues['franja'][] = ['Mañana', 'Tarde', 'Noche'];
const PRIORIDADES: RutinaFormValues['prioridad'][] = ['Alta', 'Media', 'Baja'];

export function FormularioRutina({ onAgregar }: Props) {
  const { control, handleSubmit, reset, formState: { errors } } = useForm<RutinaFormValues>({
    resolver: zodResolver(rutinaSchema),
    defaultValues: { paciente: '', actividad: '', franja: 'Mañana', prioridad: 'Alta', notas: '' },
  });

  const enviar = (data: RutinaFormValues) => {
    onAgregar(data);
    reset({ paciente: data.paciente, actividad: '', franja: 'Mañana', prioridad: 'Media', notas: '' });
  };

  return (
    <View className="bg-white rounded-2xl p-4 mb-4 border border-slate-200">
      <Text className="text-slate-800 font-bold text-base mb-3">Nueva Rutina o Cuidado</Text>

      <Controller
        control={control}
        name="paciente"
        render={({ field: { onChange, value } }) => (
          <TextInput
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 h-11 text-slate-900 mb-1"
            placeholder="Nombre del familiar (ej. Abuela Rosa)"
            placeholderTextColor="#94A3B8"
            value={value ?? ''}
            onChangeText={onChange}
          />
        )}
      />
      {errors.paciente && <Text className="text-red-600 text-xs mb-2">{errors.paciente.message}</Text>}

      <Controller
        control={control}
        name="actividad"
        render={({ field: { onChange, value } }) => (
          <TextInput
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 h-11 text-slate-900 mt-2 mb-1"
            placeholder="Actividad (ej. Hidratación, control, paseo)"
            placeholderTextColor="#94A3B8"
            value={value ?? ''}
            onChangeText={onChange}
          />
        )}
      />
      {errors.actividad && <Text className="text-red-600 text-xs mb-2">{errors.actividad.message}</Text>}

      <Text className="text-xs font-bold text-slate-500 mt-2 mb-1">Franja horaria</Text>
      <Controller
        control={control}
        name="franja"
        render={({ field: { onChange, value } }) => (
          <View className="flex-row gap-2 mb-2">
            {FRANJAS.map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => onChange(f)}
                className={`flex-1 py-2 rounded-xl border items-center ${value === f ? 'bg-teal-600 border-teal-600' : 'bg-slate-50 border-slate-300'}`}
              >
                <Text className={`text-xs font-bold ${value === f ? 'text-white' : 'text-slate-700'}`}>{f}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <Text className="text-xs font-bold text-slate-500 mb-1">Prioridad</Text>
      <Controller
        control={control}
        name="prioridad"
        render={({ field: { onChange, value } }) => (
          <View className="flex-row gap-2 mb-3">
            {PRIORIDADES.map((p) => (
              <TouchableOpacity
                key={p}
                onPress={() => onChange(p)}
                className={`flex-1 py-2 rounded-xl border items-center ${value === p ? 'bg-slate-800 border-slate-800' : 'bg-slate-50 border-slate-300'}`}
              >
                <Text className={`text-xs font-bold ${value === p ? 'text-white' : 'text-slate-700'}`}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <TouchableOpacity
        onPress={handleSubmit(enviar)}
        className="bg-teal-600 py-3 rounded-xl flex-row items-center justify-center gap-2"
      >
        <PlusCircle size={18} color="#FFFFFF" />
        <Text className="text-white font-bold text-sm">Agregar al Cronograma</Text>
      </TouchableOpacity>
    </View>
  );
}