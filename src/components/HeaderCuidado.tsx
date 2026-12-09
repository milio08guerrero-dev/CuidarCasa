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
