import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
      <View className="bg-white rounded-2xl p-5 border border-slate-200 items-center">
        <Text className="text-slate-500 text-sm">No hay rutinas registradas hoy.</Text>
      </View>
    );
  }

  return (
    <View className="gap-2">
      {tareas.map((t) => (
        <View
          key={t.id}
          className={`bg-white rounded-2xl p-3.5 border flex-row items-center justify-between ${
            t.completada ? 'border-emerald-200 opacity-70' : 'border-slate-200'
          }`}
        >
          <TouchableOpacity
            onPress={() => onToggle(t.id)}
            className="flex-row items-center gap-3 flex-1"
          >
            {t.completada ? (
              <CheckCircle2 size={22} color="#10B981" />
            ) : (
              <Circle size={22} color="#64748B" />
            )}
            <View className="flex-1">
              <Text className={`font-bold text-sm ${t.completada ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                {t.actividad}
              </Text>
              <Text className="text-xs text-slate-500">
                {t.paciente} • {t.franja} • Prioridad {t.prioridad}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onDelete(t.id)} className="p-2">
            <Trash2 size={17} color="#EF4444" />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}