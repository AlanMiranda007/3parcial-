import { useState } from 'react';
import { Alert } from 'react-native';
import PlantillaPerfil from '../plantillas/PlantillaPerfil';
import EncabezadoPerfil from '../componentes/organismos/EncabezadoPerfil';
import TarjetaCuenta from '../componentes/organismos/TarjetaCuenta';
import ListaMenu from '../componentes/organismos/ListaMenu';
import BarraInferior from '../componentes/organismos/BarraInferior';
import Boton from '../componentes/atomos/Boton';

// Página: plantilla + datos reales de "Sadek Hossen"
export default function PaginaPerfil() {
  const [pestana, setPestana] = useState('perfil');

  const opciones = [
    { icono: 'language-outline', etiqueta: 'Language', alPresionar: () => Alert.alert('Language') },
    { icono: 'chatbubble-ellipses-outline', etiqueta: 'Feedback', alPresionar: () => Alert.alert('Feedback') },
    { icono: 'star-outline', etiqueta: 'Rate us', alPresionar: () => Alert.alert('Rate us') },
    { icono: 'arrow-up-circle-outline', etiqueta: 'New Version', alPresionar: () => Alert.alert('New Version') },
  ];

  return (
    <PlantillaPerfil
      encabezado={
        <EncabezadoPerfil
          nombre="Sadek Hossen"
          correo="sadekbranding@gmail.com"
          urlAvatar="https://i.pravatar.cc/100?img=12"
          notificaciones={3}
          alPresionarNotificaciones={() => Alert.alert('Notificaciones')}
        />
      }
      cuenta={<TarjetaCuenta alPresionar={() => Alert.alert('Account setting')} />}
      menu={<ListaMenu opciones={opciones} />}
      cerrarSesion={<Boton titulo="Logout" alPresionar={() => Alert.alert('Sesión cerrada')} />}
      navegacion={<BarraInferior activa={pestana} alCambiar={setPestana} />}
    />
  );
}