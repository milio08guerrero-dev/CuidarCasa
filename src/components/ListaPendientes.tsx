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
