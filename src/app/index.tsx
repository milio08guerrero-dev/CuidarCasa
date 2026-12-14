import { ScrollView, StyleSheet, View } from 'react-native';
import { FormularioRutina } from '../components/FormularioRutina';
import { HeaderCuidado } from '../components/HeaderCuidado';
import { ListaPendientes } from '../components/ListaPendientes';
import { TarjetaCronograma } from '../components/TarjetaCronograma';
import { useCuidarEnCasa } from '../hooks/useCuidarEnCasa';

export default function IndexScreen() {
  const {
    tareas,
    totalPendientes,
    totalTareas,
    planIA,
    cargandoIA,
    agregarRutina,
    alternarRutina,
    eliminarRutina,
    generarCronogramaIA,
  } = useCuidarEnCasa();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <HeaderCuidado
        total={totalTareas}
        pendientes={totalPendientes}
        cargando={cargandoIA}
        onOptimizar={generarCronogramaIA}
      />

      {planIA && <TarjetaCronograma plan={planIA} />}

      <View style={styles.section}>
        <FormularioRutina onAgregar={agregarRutina} />
      </View>

      <View style={styles.section}>
        <ListaPendientes
          tareas={tareas}
          onToggle={alternarRutina}
          onDelete={eliminarRutina}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 40,
  },
  section: {
    gap: 8,
  },
});