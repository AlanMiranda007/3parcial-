import { View, StyleSheet } from 'react-native';
import { colores } from '../tema';

// Plantilla: define SOLO la estructura (sin datos reales)
export default function PlantillaPerfil({ encabezado, cuenta, menu, cerrarSesion, navegacion }) {
  return (
    <View style={estilos.pantalla}>
      <View style={estilos.contenido}>
        {encabezado}
        <View style={estilos.separacion}>{cuenta}</View>
        <View style={estilos.separacion}>{menu}</View>
        <View style={estilos.cerrarSesion}>{cerrarSesion}</View>
      </View>
      {navegacion}
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenido: { flex: 1, paddingHorizontal: 16, paddingTop: 60 },
  separacion: { marginTop: 24 },
  cerrarSesion: { marginTop: 28, alignItems: 'center' },
});