import { View, Text, StyleSheet } from 'react-native';
import { colores } from '../../tema';

// Átomo: círculo rojo con el contador de notificaciones
export default function Insignia({ cantidad }) {
  if (!cantidad) return null;
  return (
    <View style={estilos.insignia}>
      <Text style={estilos.texto}>{cantidad}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  insignia: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colores.peligro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: { color: '#fff', fontSize: 8, fontWeight: '700' },
});