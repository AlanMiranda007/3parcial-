import { Ionicons } from '@expo/vector-icons';
import { colores } from '../../tema';

// Átomo: ícono
export default function Icono({ nombre, tamano = 22, color = colores.texto }) {
  return <Ionicons name={nombre} size={tamano} color={color} />;
}