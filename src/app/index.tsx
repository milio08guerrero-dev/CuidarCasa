import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { FormularioRutina } from '../components/FormularioRutina';
import { HeaderCuidado } from '../components/HeaderCuidado';
import { ListaPendientes } from '../components/ListaPendientes';
import { TarjetaCronograma } from '../components/TarjetaCronograma';
import { useCuidarEnCasa } from '../hooks/useCuidarEnCasa';

export default function CuidarEnCasaScreen() {
  const {
    tareas,
    pendientes,
    planIA,
    cargandoIA,
    errorIA,
    agregarTarea,
    alternarCompletada,
    eliminarTarea,
    optimizarConIA,
  } = useCuidarEnCasa();

  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <ScrollView className="flex-1 px-4 pt-4" contentContainerStyle={{ paddingBottom: 36 }}>
        <HeaderCuidado
          total={tareas.length}
          pendientes={pendientes}
          cargando={cargandoIA}
          onOptimizar={optimizarConIA}
        />

        {errorIA && (
          <View className="bg-red-50 border border-red-300 rounded-xl p-3 mb-3">
            <Text className="text-red-700 text-xs font-semibold">{errorIA}</Text>
          </View>
        )}

        <TarjetaCronograma plan={planIA} />
        <FormularioRutina onAgregar={agregarTarea} />

        <Text className="text-slate-800 font-bold text-base mb-2">
          Rutinas del Día ({tareas.length})
        </Text>
        <ListaPendientes
          tareas={tareas}
          onToggle={alternarCompletada}
          onDelete={eliminarTarea}
        />
      </ScrollView>
    </SafeAreaView>
  );
}