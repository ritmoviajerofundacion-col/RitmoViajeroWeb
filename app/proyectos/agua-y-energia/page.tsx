import type { Metadata } from 'next';
import AguaYEnergia from '@/components/proyectos/AguaYEnergia';

export const metadata: Metadata = {
  title: 'Agua y energía',
  description:
    'Servicios básicos para comunidades. Infraestructura que nace de las necesidades del territorio.',
};

export default function AguaYEnergiaPage() {
  return <AguaYEnergia />;
}
