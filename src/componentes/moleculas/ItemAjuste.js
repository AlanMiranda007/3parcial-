import { Pressable, View, StyleSheet } from 'react-native';
import Icono from '../atomos/Icono';
import Texto from '../atomos/Texto';

// Molécula: ícono + texto + ícono de acción (ej. "Account setting")
export default function ItemAjuste({ icono, etiqueta, iconoAccion, alPresionar }) {
  return (
    <Pressable onPress={alPresionar} style={estilos.fila}>
      <View style={estilos.izquierda}>
        <Icono nombre={icono} />
        <Texto style={estilos.etiqueta}>{etiqueta}</Texto>
      </View>
      <Icono nombre={iconoAccion} tamano={20} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  izquierda: { flexDirection: 'row', alignItems: 'center' },
  etiqueta: { marginLeft: 10 },
});