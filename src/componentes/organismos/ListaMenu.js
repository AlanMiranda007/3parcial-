import { View, StyleSheet } from 'react-native';
import ItemMenu from '../moleculas/ItemMenu';
import { colores, radio, sombra } from '../../tema';

// Organismo (COMPONENTE 2): lista de opciones del menú
export default function ListaMenu({ opciones }) {
  return (
    <View style={estilos.tarjeta}>
      {opciones.map((opcion) => (
        <ItemMenu
          key={opcion.etiqueta}
          icono={opcion.icono}
          etiqueta={opcion.etiqueta}
          alPresionar={opcion.alPresionar}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: radio.md,
    paddingHorizontal: 18,
    paddingVertical: 6,
    ...sombra,
  },
});