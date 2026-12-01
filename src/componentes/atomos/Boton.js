import { Pressable, Text, StyleSheet } from 'react-native';
import { colores, radio, sombra } from '../../tema';

// Átomo: botón principal (variante "peligro" para Logout)
export default function Boton({ titulo, alPresionar, variante = 'peligro' }) {
  return (
    <Pressable
      onPress={alPresionar}
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: variante === 'peligro' ? colores.peligro : colores.primario },
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text style={estilos.etiqueta}>{titulo}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: radio.md,
    alignItems: 'center',
    ...sombra,
  },
  etiqueta: { color: '#fff', fontWeight: '700', fontSize: 14 },
});