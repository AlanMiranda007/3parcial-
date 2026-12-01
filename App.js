import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EncabezadoPerfil from './src/componentes/organismos/EncabezadoPerfil';
import ListaMenu from './src/componentes/organismos/ListaMenu';

const opciones = [
  { icono: 'language-outline', etiqueta: 'Language' },
  { icono: 'chatbubble-ellipses-outline', etiqueta: 'Feedback' },
  { icono: 'star-outline', etiqueta: 'Rate us' },
  { icono: 'arrow-up-circle-outline', etiqueta: 'New Version' },
];

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F4F4F4', paddingTop: 60, paddingHorizontal: 16 }}>
      <EncabezadoPerfil
        nombre="Sadek Hossen"
        correo="sadekbranding@gmail.com"
        urlAvatar="https://i.pravatar.cc/100?img=12"
        notificaciones={3}
      />
      <View style={{ marginTop: 24 }}>
        <ListaMenu opciones={opciones} />
      </View>
      <StatusBar style="dark" />
    </View>
  );
}