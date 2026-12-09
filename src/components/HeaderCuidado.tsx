import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { HeartHandshake, Sparkles } from 'lucide-react-native';

interface Props {
  total: number;
  pendientes: number;
  cargando: boolean;
  onOptimizar: () => void;
}

export function HeaderCuidado({ total, pendientes, cargando, onOptimizar }: Props) {
  return (
    <View className="bg-teal-700 rounded-3xl p-5 mb-4 shadow-sm">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center gap-2">
          <HeartHandshake size={26} color="#CCFBF1" />
          <Text className="text-white text-2xl font-extrabold">CuidarEnCasa</Text>
        </View>
        <View className="bg-teal-800 px-3 py-1 rounded-full">
          <Text className="text-teal-100 text-xs font-bold">
            {pendientes}/{total} pendientes
          </Text>
        </View>
      </View>

      <Text className="text-teal-100 text-xs mb-4">
        Organizador inteligente de rutinas y prevención de sobrecarga para cuidadores
      </Text>

      <TouchableOpacity
        onPress={onOptimizar}
        disabled={cargando}
        className="bg-amber-400 py-3 px-4 rounded-2xl flex-row items-center justify-center gap-2"
      >
        {cargando ? (
          <ActivityIndicator color="#0F172A" />
        ) : (
          <>
            <Sparkles size={18} color="#0F172A" />
            <Text className="text-slate-900 font-extrabold text-sm">
              Organizar Día y Prevenir Sobrecarga con IA
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
}