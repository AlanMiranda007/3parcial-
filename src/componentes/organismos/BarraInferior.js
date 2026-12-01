import { View, StyleSheet } from 'react-native';
import ItemNavegacion from '../moleculas/ItemNavegacion';
import { colores, sombra } from '../../tema';

const PESTANAS = [
  { clave: 'inicio', icono: 'home-outline' },
  { clave: 'reservas', icono: 'clipboard-outline' },
  { clave: 'perfil', icono: 'person' },
];

// Organismo: barra de navegación inferior
export default function BarraInferior({ activa, alCambiar }) {
  return (
    <View style={estilos.barra}>
      {PESTANAS.map((pestana) => (
        <ItemNavegacion
          key={pestana.clave}
          icono={pestana.icono}
          activo={activa === pestana.clave}
          alPresionar={() => alCambiar(pestana.clave)}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colores.tarjeta,
    paddingTop: 8,
    paddingBottom: 22,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...sombra,
  },
});