import { View, StyleSheet } from 'react-native';
import Avatar from '../atomos/Avatar';
import Texto from '../atomos/Texto';

// Molécula: avatar + nombre + correo
export default function InfoUsuario({ nombre, correo, urlAvatar }) {
  return (
    <View style={estilos.fila}>
      <Avatar uri={urlAvatar} tamano={40} />
      <View style={estilos.textos}>
        <Texto variante="titulo">{nombre}</Texto>
        <Texto variante="leyenda">{correo}</Texto>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center' },
  textos: { marginLeft: 12 },
});