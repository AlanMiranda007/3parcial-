import { Text, StyleSheet } from 'react-native';
import { colores } from '../../tema';

// Átomo: texto con variantes (titulo, cuerpo, leyenda)
export default function Texto({ variante = 'cuerpo', style, children }) {
  return <Text style={[estilos[variante], style]}>{children}</Text>;
}

const estilos = StyleSheet.create({
  titulo: { fontSize: 16, fontWeight: '700', color: colores.texto },
  cuerpo: { fontSize: 16, color: colores.texto },
  leyenda: { fontSize: 11, color: colores.atenuado },
});
