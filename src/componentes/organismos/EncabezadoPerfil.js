import { View, StyleSheet } from 'react-native';
import InfoUsuario from '../moleculas/InfoUsuario';
import BotonNotificacion from '../moleculas/BotonNotificacion';
import { colores, radio, sombra } from '../../tema';

// Organismo (COMPONENTE 1): tarjeta superior con usuario y notificaciones
export default function EncabezadoPerfil({ nombre, correo, urlAvatar, notificaciones, alPresionarNotificaciones }) {
  return (
    <View style={estilos.tarjeta}>
      <InfoUsuario nombre={nombre} correo={correo} urlAvatar={urlAvatar} />
      <BotonNotificacion cantidad={notificaciones} alPresionar={alPresionarNotificaciones} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: radio.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...sombra,
  },
});