import type { Metadata } from 'next';
import RutaDelViche from '@/components/proyectos/RutaDelViche';

export const metadata: Metadata = {
  title: 'Ruta del Viche',
  description:
    'Una ruta que nace de la caña, atraviesa la tradición y transforma el territorio.',
};

export default function RutaDelVichePage() {
  return <RutaDelViche />;
}
