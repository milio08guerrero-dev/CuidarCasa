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
