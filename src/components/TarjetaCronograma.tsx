import { AlertTriangle, Clock, Sparkles } from 'lucide-react-native';
import { Text, View } from 'react-native';
import { PlanIA } from '../utils/esquemaRutina';

interface Props {
  plan: PlanIA | null;
}

export function TarjetaCronograma({ plan }: Props) {
  if (!plan) return null;

  return (
    <View className="bg-indigo-950 rounded-2xl p-4 mb-4">
      <View className="flex-row items-center gap-2 mb-2">
        <Sparkles size={18} color="#FBBF24" />
        <Text className="text-amber-300 font-extrabold text-sm">Cronograma Inteligente IA</Text>
      </View>

      <Text className="text-indigo-100 text-xs mb-3">{plan.resumenClave}</Text>

      <View className="bg-indigo-900/70 rounded-xl p-3 mb-3 gap-2">
        {plan.cronograma.map((linea, idx) => (
          <View key={idx} className="flex-row items-start gap-2">
            <Clock size={14} color="#5EEAD4" />
            <Text className="text-white text-xs flex-1">{linea}</Text>
          </View>
        ))}
      </View>

      <View className="bg-amber-500/20 border border-amber-400/40 rounded-xl p-3 flex-row items-start gap-2">
        <AlertTriangle size={16} color="#FBBF24" />
        <Text className="text-amber-100 text-xs flex-1">{plan.alertaSobrecarga}</Text>
      </View>
    </View>
  );
}