import { Image, StyleSheet } from 'react-native';

// Átomo: imagen circular del usuario
export default function Avatar({ uri, tamano = 40 }) {
  return (
    <Image
      source={{ uri }}
      style={[estilos.imagen, { width: tamano, height: tamano, borderRadius: tamano / 2 }]}
    />
  );
}

const estilos = StyleSheet.create({
  imagen: { backgroundColor: '#CBD5E0' },
});