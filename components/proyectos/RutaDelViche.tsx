import HelpList, { type HelpItem } from '@/components/HelpList';
import PageHero from '@/components/PageHero';
import Section from '@/components/Section';
import StepList, { type Step } from '@/components/StepList';
import fotoViche from '@/public/fotos/ruta-del-viche.jpg';

const ETAPAS: Step[] = [
  { titulo: 'Cultivo de la caña', texto: 'Fortalecimiento de la base agrícola que hace posible la producción.' },
  { titulo: 'Producción del viche', texto: 'Acompañamiento a procesos de producción, organización, mejoramiento y formalización.' },
  { titulo: 'Ruta comunitaria', texto: 'Desarrollo de experiencias que conecten visitantes con el territorio, sus productores, su gastronomía, su cultura y sus conocimientos.' },
];

const AYUDA: HelpItem[] = [
  { title: 'Realizando una donación económica', text: 'cualquier aporte, sin importar su monto, contribuye al desarrollo de la Ruta del Viche. Los recursos serán destinados al fortalecimiento productivo, adquisición de herramientas y equipos, formación de las comunidades, desarrollo de experiencias turísticas y consolidación del proyecto.' },
  { title: 'Financiando componentes del proyecto', text: 'empresas, instituciones y cooperantes pueden apoyar total o parcialmente iniciativas específicas de producción, infraestructura, formación, comercialización o turismo comunitario.' },
  { title: 'Aportando conocimientos y asistencia técnica', text: 'mediante formación, mentorías y acompañamiento en áreas productivas, empresariales, comerciales, turísticas, ambientales o tecnológicas.' },
  { title: 'Abriendo oportunidades de mercado', text: 'conectando a las comunidades con compradores, distribuidores, restaurantes, hoteles, operadores turísticos, eventos y nuevos canales de comercialización.' },
  { title: 'Sumándose como aliado estratégico', text: 'a través de programas de responsabilidad social, cooperación, inversión de impacto, convocatorias, alianzas público-privadas o apoyo institucional.' },
  { title: 'Ayudándonos a visibilizar la Ruta', text: 'compartiendo el proyecto y dando a conocer las historias, tradiciones y productos de las comunidades que mantienen vivo el viche.' },
];

export default function RutaDelViche() {
  return (
    <>
      <PageHero
        title="Ruta del Viche"
        lead="Una ruta que nace de la caña, atraviesa la tradición y transforma el territorio."
        image={fotoViche}
        alt="Hombre con gorra sostiene una botella pequeña junto a un camión"
      />

      <Section className="lectura introduccion">
        <p>
          La Ruta del Viche conecta producción ancestral, cultura y turismo comunitario para generar
          oportunidades económicas en el Chocó, preservar los saberes del Pacífico y acercar al mundo
          a las comunidades que mantienen viva esta tradición.
        </p>
      </Section>

      <Section title="¿Qué es la Ruta del Viche?" className="lectura">
        <p>
          La Ruta del Viche es una iniciativa de desarrollo comunitario y cultural en el Chocó que
          busca fortalecer toda la cadena de valor del viche, desde el cultivo de la caña y su
          transformación artesanal hasta su comercialización y vinculación con experiencias de
          turismo comunitario.
        </p>
        <p>
          El proyecto nace en los territorios de Amé y Beté, con Quibdó como punto de conexión, y
          busca convertir el viche en una herramienta para generar oportunidades económicas,
          preservar los saberes ancestrales del Pacífico y visibilizar la riqueza cultural,
          productiva y natural de las comunidades que mantienen viva esta tradición.
        </p>
      </Section>

      <Section title="Nuestro objetivo" className="lectura objetivo">
        <p>
          Fortalecer una cadena de valor sostenible alrededor del viche que genere ingresos y nuevas
          oportunidades para las comunidades locales, dignifique y preserve los conocimientos
          tradicionales asociados a su producción y construya una experiencia turística auténtica que
          conecte territorio, cultura, gastronomía y tradición.
        </p>
      </Section>

      <Section title="¿Qué queremos hacer?" className="lectura">
        <p>
          El proyecto integra tres grandes componentes: fortalecer la producción sostenible de caña
          en el territorio; consolidar y poner en valor la elaboración ancestral del viche, mejorando
          sus capacidades productivas y comerciales sin perder su identidad; y desarrollar una Ruta
          del Viche de turismo comunitario, en la que los visitantes puedan conocer directamente a
          las comunidades, sus cultivos, procesos, gastronomía, relatos y formas de vida.
        </p>
        <p>
          La meta no es simplemente comercializar una bebida. Es construir alrededor del viche una
          economía territorial en la que una mayor parte del valor generado permanezca en las
          comunidades y contribuya a preservar un patrimonio cultural vivo.
        </p>
      </Section>

      <Section title="3 etapas" className="bloque-oliva patron-fondo">
        <StepList steps={ETAPAS} />
      </Section>

      <Section title="¿Cómo puedes ayudarnos?" className="ayudar">
        <p>
          La Ruta del Viche busca sumar personas, empresas, organizaciones e instituciones que quieran
          contribuir al desarrollo económico de las comunidades, la preservación de los saberes
          ancestrales y el fortalecimiento de la cultura del Pacífico colombiano. Puedes ayudarnos de
          distintas maneras:
        </p>
        <HelpList items={AYUDA} />
      </Section>

      <Section title="Cada aporte cuenta" className="lectura aporte">
        <p>
          No es necesario ser una gran empresa o institución para hacer parte de la Ruta del Viche.
          Una donación de cualquier monto puede ayudar a transformar una necesidad concreta en una
          oportunidad para las comunidades.
        </p>
      </Section>
    </>
  );
}
