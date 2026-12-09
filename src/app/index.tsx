import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCuidarEnCasa } from '../hooks/useCuidarEnCasa';
import { HeaderCuidado } from '../components/HeaderCuidado';
import { FormularioRutina } from '../components/FormularioRutina';
import { TarjetaCronograma } from '../components/TarjetaCronograma';
import { ListaPendientes } from '../components/ListaPendientes';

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
    <SafeAreaView style={s.safe}>
      <ScrollView style={s.scroll} contentContainerStyle={{ paddingBottom: 36 }}>
        <HeaderCuidado
          total={tareas.length}
          pendientes={pendientes}
          cargando={cargandoIA}
          onOptimizar={optimizarConIA}
        />

        {errorIA && (
          <View style={s.errorBox}>
            <Text style={s.errorText}>{errorIA}</Text>
          </View>
        )}

        <TarjetaCronograma plan={planIA} />
        <FormularioRutina onAgregar={agregarTarea} />

        <Text style={s.sectionTitle}>Rutinas del Día ({tareas.length})</Text>
        <ListaPendientes
          tareas={tareas}
          onToggle={alternarCompletada}
          onDelete={eliminarTarea}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F1F5F9' },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  errorText: { color: '#B91C1C', fontSize: 12, fontWeight: '600' },
  sectionTitle: { color: '#1E293B', fontWeight: '700', fontSize: 16, marginBottom: 8 },
});
