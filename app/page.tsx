import Image from 'next/image';
import Link from 'next/link';
import CardGrid, { type Card } from '@/components/CardGrid';
import Icon from '@/components/Icon';
import Section from '@/components/Section';
import Stats from '@/components/Stats';
import Ticker from '@/components/Ticker';
import fotoAgua from '@/public/fotos/agua-y-energia.jpg';
import fotoHistoria from '@/public/fotos/historia.jpg';
import fotoPortada from '@/public/fotos/portada.jpg';
import fotoTambores from '@/public/fotos/tambores.jpg';
import fotoViche from '@/public/fotos/ruta-del-viche.jpg';
import humanosSolidarios from '@/public/marca/humanos-solidarios.svg';

// PROVISIONAL: cifras de la primera etapa, tomadas de "¿Cómo nacimos?" (Nosotros).
const CIFRAS = [
  { value: '85,3', label: 'toneladas de ayuda movilizadas' },
  { value: '24', label: 'camiones cargados' },
  { value: '+100', label: 'personas en las primeras misiones' },
  { value: '3', label: 'viajes a las zonas afectadas' },
];

const QUE_HACEMOS: Card[] = [
  { title: 'Infraestructura y servicios básicos', text: 'Agua, energía, saneamiento y espacios comunitarios.', icon: 'olas' },
  { title: 'Desarrollo comunitario', text: 'Formación, fortalecimiento organizativo y capacidades locales.', icon: 'huellas' },
  { title: 'Economía, cultura y territorio', text: 'Proyectos productivos, viche, turismo comunitario y patrimonio cultural.', icon: 'montana' },
  { title: 'Salud y respuesta humanitaria', text: 'Salud humana, bienestar animal y atención frente a emergencias.', icon: 'corazon' },
];

const DESTACADOS: Card[] = [
  {
    title: 'Ruta del Viche',
    text: 'Desarrollo económico comunitario alrededor de la caña, la producción tradicional de viche, la gastronomía, la cultura y experiencias de turismo comunitario.',
    href: '/proyectos/ruta-del-viche',
    linkLabel: 'Conoce la ruta',
    image: fotoViche,
    alt: 'Degustación de viche en comunidad',
    tag: 'Amé, Beté y Quibdó',
  },
  {
    title: 'Agua y energía',
    text: 'Diagnóstico, recuperación y desarrollo de sistemas comunitarios de agua segura y energía.',
    href: '/proyectos/agua-y-energia',
    linkLabel: 'Conoce el proyecto',
    image: fotoAgua,
    alt: 'Dos hombres navegan un río de selva en canoa de madera',
    tag: 'Comunidades indígenas del Chocó',
  },
];

export default function InicioPage() {
  return (
    <>
      <Section className="portada">
        <Image
          className="portada-foto"
          src={fotoPortada}
          alt="Hombre del Pacífico con los brazos abiertos frente al río"
          fill
          sizes="100vw"
          preload
        />
        <h1>
          <span>Nacimos de una emergencia.</span> <span>Nos quedamos por convicción.</span>
        </h1>
        <p className="destacado">
          Fundación Ritmo Viajero trabaja junto a comunidades rurales, ribereñas e indígenas del
          Chocó para transformar necesidades urgentes en soluciones sostenibles de infraestructura,
          bienestar y desarrollo comunitario.
        </p>
        <p>
          Conectamos comunidades, conocimiento, voluntariado, aliados y recursos para construir
          soluciones que puedan permanecer en el territorio.
        </p>
      </Section>

      <Ticker />

      <Section className="historia">
        <Image
          src={fotoHistoria}
          alt="Lanchero transportando tejas por el río"
          sizes="(max-width: 800px) 90vw, 460px"
        />
        <div>
          <h2>Nuestra historia</h2>
          <h3>Todo comenzó ayudando.</h3>
          <p>
          Después del terremoto del 10 de agosto, más de 100 personas se movilizaron para
          recolectar, clasificar y transportar ayudas hacia las comunidades afectadas. Lo que
          comenzó como una respuesta humanitaria nos llevó hasta comunidades del Chocó donde
          entendimos que entregar ayuda era apenas el primer paso.
          </p>
          <p>
            Desde entonces decidimos <mark>permanecer, escuchar y trabajar</mark> junto a las
            comunidades para construir soluciones de mayor alcance y duración.
          </p>
          <p className="acciones">
            <Link className="boton boton-oliva" href="/nosotros">Conoce nuestra historia</Link>
            <Icon name="flecha" />
          </p>
        </div>
      </Section>

      <Section title="Impacto en cifras">
        <Stats items={CIFRAS} />
      </Section>

      <Section title="¿Qué hacemos?">
        <CardGrid cards={QUE_HACEMOS} />
      </Section>

      <Section title="Proyectos destacados" className="bloque-oliva patron-fondo">
        <CardGrid cards={DESTACADOS} />
      </Section>

      <Section className="juntos">
        <div>
          <Image className="lettering" src={humanosSolidarios} alt="Humanos solidarios" />
          <h2>¿Qué podemos construir juntos?</h2>
          <p>
          Personas, empresas y organizaciones pueden ayudarnos a financiar proyectos, aportar
          conocimiento, equipos o participar en nuestras próximas misiones.
        </p>
          <p className="acciones">
            <Link className="boton boton-coral" href="/sumate#dona">Dona</Link>
            <Link className="boton boton-oliva" href="/sumate#financia">Financia un proyecto</Link>
            <Link className="boton boton-borde" href="/sumate#aliado">Conviértete en aliado</Link>
          </p>
        </div>
        <Image
          className="foto-arco"
          src={fotoTambores}
          alt="Grupo de música tradicional del Pacífico tocando tambores"
          sizes="(max-width: 800px) 90vw, 500px"
        />
      </Section>
    </>
  );
}
