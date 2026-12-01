import { View, StyleSheet } from 'react-native';
import ItemAjuste from '../moleculas/ItemAjuste';
import { colores, radio, sombra } from '../../tema';

// Organismo: tarjeta "Account setting"
export default function TarjetaCuenta({ alPresionar }) {
  return (
    <View style={estilos.tarjeta}>
      <ItemAjuste
        icono="person-circle-outline"
        etiqueta="Account setting"
        iconoAccion="create-outline"
        alPresionar={alPresionar}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: radio.md,
    padding: 16,
    ...sombra,
  },
});