import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import Section from '@/components/Section';
import StepList from '@/components/StepList';
import { PASOS } from '@/lib/pasos';
import fotoAyudas from '@/public/fotos/entrega-de-ayudas.jpg';
import fotoNosotros from '@/public/fotos/nosotros.jpg';

export const metadata: Metadata = { title: 'Nosotros' };

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        title="Nosotros"
        image={fotoNosotros}
        alt="Selfie de dos integrantes del equipo"
      />

      <Section title="¿Quiénes somos?" className="lectura">
        <p>
          Fundación Ritmo Viajero trabaja junto a comunidades rurales, étnicas y en situación de
          vulnerabilidad para contribuir a transformar de manera sostenible sus condiciones de
          vida, su entorno y sus capacidades.
        </p>
        <p>
          Nuestro enfoque combina respuesta humanitaria, infraestructura, formación,
          fortalecimiento comunitario, salud, educación, desarrollo económico, cultura, protección
          ambiental y bienestar animal. Buscamos que cada intervención sea construida desde las
          necesidades, capacidades y conocimientos existentes en el territorio.
        </p>
      </Section>

      <Section className="historia">
        <Image
          src={fotoAyudas}
          alt="Voluntaria coordina la entrega de ayudas desde un camión"
          sizes="(max-width: 800px) 90vw, 460px"
        />
        <div>
          <h2>¿Cómo nacimos?</h2>
          <p>
            Después del terremoto del 10 de agosto comenzó una movilización ciudadana para recolectar
            y transportar ayudas. Pan y Pedazo se convirtió en punto de acopio y más de 100 personas
            participaron en la preparación de las primeras misiones.
          </p>
          <p>
            Durante esa primera etapa se movilizaron 85,3 toneladas mediante 24 camiones y tres
            viajes hacia las zonas afectadas, incluyendo comunidades ribereñas del Medio Atrato.
          </p>
          <p>
            En uno de los primeros viajes al Chocó conocimos comunidades con necesidades profundas,
            pero también con capacidades, conocimientos y oportunidades de desarrollo. A partir de
            esa experiencia entendimos que nuestra presencia no podía terminar con una entrega. Así
            nació Fundación Ritmo Viajero.
          </p>
        </div>
      </Section>

      <div className="pareja">
        <Section title="Nuestro propósito">
          <p>
            Trabajar junto a las comunidades para convertir necesidades identificadas en territorio
            en soluciones sostenibles que mejoren sus condiciones de vida y fortalezcan sus
            capacidades.
          </p>
        </Section>

        <Section title="Nuestra visión">
          <p>
            Consolidar modelos de intervención comunitaria que generen resultados medibles, aprendan
            de cada experiencia y puedan adaptarse a otros territorios con condiciones similares.
          </p>
        </Section>
      </div>

      <Section title="¿Cómo trabajamos?" className="bloque-oliva patron-fondo">
        <StepList steps={PASOS} />
      </Section>
    </>
  );
}
