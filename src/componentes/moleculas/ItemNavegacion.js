import { Pressable } from 'react-native';
import Icono from '../atomos/Icono';
import { colores } from '../../tema';

// Molécula: ítem de la barra inferior (activo = verde)
export default function ItemNavegacion({ icono, activo, alPresionar }) {
  return (
    <Pressable onPress={alPresionar} style={{ padding: 10 }}>
      <Icono nombre={icono} tamano={26} color={activo ? colores.primario : colores.texto} />
    </Pressable>
  );
}