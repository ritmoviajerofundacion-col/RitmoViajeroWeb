import HelpList, { type HelpItem } from '@/components/HelpList';
import PageHero from '@/components/PageHero';
import Section from '@/components/Section';
import fotoLancha from '@/public/fotos/lancha.jpg';

const AYUDA: HelpItem[] = [
  { title: 'Realizando una donación económica', text: 'puedes aportar cualquier monto. Cada contribución suma y será destinada a financiar materiales, equipos, transporte, infraestructura y soluciones priorizadas junto con las comunidades.' },
  { title: 'Financiando una solución específica', text: 'puedes apoyar componentes como sistemas de almacenamiento y tratamiento de agua, energía solar o saneamiento.' },
  { title: 'Donando materiales o equipos', text: 'herramientas, materiales de construcción, sistemas solares, tanques, filtros y otros elementos requeridos en las intervenciones.' },
  { title: 'Aportando conocimiento técnico', text: 'ingenieros, arquitectos, profesionales ambientales, especialistas en agua y saneamiento, energía, salud, telecomunicaciones y otras áreas pueden contribuir al diseño y mejoramiento de las soluciones.' },
  { title: 'Sumándose como empresa u organización aliada', text: 'mediante cooperación, responsabilidad social empresarial, inversión social, convocatorias o alianzas institucionales.' },
  { title: 'Ayudándonos a visibilizar el proyecto', text: 'compartir la iniciativa también permite conectar las necesidades de las comunidades con nuevas personas y organizaciones dispuestas a ayudar.' },
];

export default function AguaYEnergia() {
  return (
    <>
      <PageHero
        title="Agua y energía"
        lead="Servicios básicos para comunidades. Infraestructura que nace de las necesidades del territorio."
        image={fotoLancha}
        alt="Joven con impermeable viaja en lancha por el río durante una misión"
      />

      <Section className="lectura introduccion">
        <p>
          Trabajamos junto a comunidades indígenas del Chocó para identificar sus necesidades y
          desarrollar soluciones sostenibles en agua, energía y saneamiento. El proyecto busca
          identificar el estado de los sistemas existentes y definir qué necesita cada comunidad para
          mejorar su acceso a agua segura y energía. El principio es diagnosticar antes de
          reemplazar: recuperar lo que funciona y construir únicamente lo necesario.
        </p>
      </Section>

      <Section title="¿Qué queremos hacer?" className="lectura">
        <p>
          Queremos fortalecer las condiciones básicas de comunidades indígenas del Chocó mediante la
          adecuación e implementación de puntos comunitarios para el saneamiento de aguas, diseñados
          de acuerdo con las necesidades reales de cada territorio.
        </p>
        <p>
          Ritmo Viajero está realizando un levantamiento directo en las comunidades para conocer qué
          infraestructura existe, cómo funciona, qué hace falta y cuáles intervenciones pueden
          generar un impacto concreto y sostenible.
        </p>
        <p>
          Estos puntos podrán integrar, según las necesidades de cada comunidad, soluciones para
          acceso y tratamiento de agua, saneamiento básico y restauración de paneles de energía
          solar.
        </p>
      </Section>

      <Section title="Nuestro objetivo" className="lectura objetivo">
        <p>
          Mejorar las condiciones de vida y fortalecer la autonomía de las comunidades indígenas del
          Chocó mediante soluciones de infraestructura básica, sostenibles y adaptadas a cada
          territorio.
        </p>
        <p>
          Buscamos que cada intervención responda a problemas concretos y pueda mantenerse en el
          tiempo por la propia comunidad. Por eso, además de instalar infraestructura o equipos,
          queremos trabajar en la transferencia de conocimiento, capacitación para su uso y
          mantenimiento y apropiación comunitaria de las soluciones implementadas.
        </p>
        <p>El propósito no es simplemente construir. Es dejar capacidad instalada en el territorio.</p>
      </Section>

      <Section title="¿Cómo puedes ayudarnos?" className="ayudar">
        <p>
          Este proyecto puede crecer con el aporte de personas, empresas, organizaciones e
          instituciones que quieran contribuir directamente al mejoramiento de las condiciones de
          vida de estas comunidades. Puedes ayudarnos de diferentes maneras:
        </p>
        <HelpList items={AYUDA} />
      </Section>

      <Section title="Cualquier aporte puede convertirse en una solución concreta" className="lectura aporte">
        <p>
          No necesitas financiar una intervención completa para hacer parte del proyecto. Una
          donación de cualquier monto puede contribuir a comprar materiales, instalar un sistema de
          agua, mejorar una estructura, o acercar energía y conectividad a una comunidad.
        </p>
      </Section>
    </>
  );
}
