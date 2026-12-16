import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Placeholder from '@/components/Placeholder';
import Section from '@/components/Section';

export const metadata: Metadata = { title: 'Impacto' };

// Nota de diseño: página principalmente visual (cifras grandes, fotografías,
// mapa de comunidades y enlaces a historias).
export default function ImpactoPage() {
  return (
    <>
      <PageHero title="Impacto" />
      <Section id="resultados" title="Resultados generales de los últimos dos meses">
        <Placeholder>Cifras grandes, fotografías y mapa de comunidades: pendiente.</Placeholder>
      </Section>
      <Section id="mision-choco-1" title="Misión Chocó 1">
        <Placeholder>Contenido de la misión: pendiente.</Placeholder>
      </Section>
      <Section id="mision-choco-2" title="Misión Chocó 2">
        <Placeholder>Contenido de la misión: pendiente.</Placeholder>
      </Section>
      <Section id="otras-ciudades" title="Cifras de las entregas hacia otras ciudades">
        <Placeholder>Cifras de entregas: pendiente.</Placeholder>
      </Section>
    </>
  );
}
