import { Pressable, View, StyleSheet } from 'react-native';
import Icono from '../atomos/Icono';
import Texto from '../atomos/Texto';
import { colores } from '../../tema';

// Molécula: ícono + etiqueta + flecha (Language, Feedback, Rate us...)
export default function ItemMenu({ icono, etiqueta, alPresionar }) {
  return (
    <Pressable onPress={alPresionar} style={estilos.fila}>
      <View style={estilos.izquierda}>
        <Icono nombre={icono} tamano={20} />
        <Texto style={estilos.etiqueta}>{etiqueta}</Texto>
      </View>
      <Icono nombre="chevron-forward" tamano={16} color={colores.atenuado} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  izquierda: { flexDirection: 'row', alignItems: 'center' },
  etiqueta: { marginLeft: 14 },
});