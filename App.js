import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EncabezadoPerfil from './src/componentes/organismos/EncabezadoPerfil';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F4F4F4', paddingTop: 60, paddingHorizontal: 16 }}>
      <EncabezadoPerfil
        nombre="Sadek Hossen"
        correo="sadekbranding@gmail.com"
        urlAvatar="https://i.pravatar.cc/100?img=12"
        notificaciones={3}
      />
      <StatusBar style="dark" />
    </View>
  );
}
