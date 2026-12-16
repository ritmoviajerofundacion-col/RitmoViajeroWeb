import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Section from '@/components/Section';
import fotoAgua from '@/public/fotos/agua-y-energia.jpg';

export const metadata: Metadata = { title: 'Súmate' };

const DONA = ['Transporte y combustible.', 'Materiales y herramientas.', 'Agua y energía.', 'Infraestructura.', 'Salud.', 'Bienestar animal.', 'Educación.', 'Proyectos productivos.'];
const ALIADO = ['Financiación.', 'Tecnología y equipos.', 'Transporte y materiales.', 'Conocimiento técnico.', 'Formación e investigación.', 'Medición de impacto.', 'Voluntariado especializado.', 'Ingeniería y construcción.', 'Educación.', 'Fotografía y video.'];

export default function SumatePage() {
  return (
    <>
      <PageHero
        title="Súmate"
        image={fotoAgua}
        alt="Dos hombres navegan un río de selva en canoa de madera"
      />

      <Section id="dona" title="Dona" className="lectura">
        <p>
          Tu aporte puede contribuir a financiar actividades directamente relacionadas con nuestros
          proyectos y misiones.
        </p>
        <ul className="opciones">
          {DONA.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="financia" title="Financia un proyecto" className="lectura">
        <p>
          Personas y organizaciones pueden financiar total o parcialmente un proyecto o uno de sus
          componentes.
        </p>
        <ul className="acciones">
          <li><Link className="boton boton-turquesa" href="/proyectos/ruta-del-viche">Ruta del Viche</Link></li>
          <li><Link className="boton boton-turquesa" href="/proyectos/agua-y-energia">Agua y energía</Link></li>
        </ul>
      </Section>

      <Section id="aliado" title="Conviértete en aliado" className="lectura">
        <p>
          Buscamos empresas, fundaciones, organizaciones y aliados de cooperación que quieran
          construir relaciones de mediano y largo plazo.
        </p>
        <ul className="opciones">
          {ALIADO.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="empresas" title="Empresas y cooperación internacional" className="bloque-oliva patron-fondo lectura">
        <p>
          Estamos construyendo una red de empresas, fundaciones y organizaciones internacionales
          que quieran convertirse en aliados permanentes de nuestros proyectos.
        </p>
        <p>
          No buscamos únicamente apoyos puntuales. Queremos establecer relaciones de largo plazo
          con organizaciones que puedan realizar aportes económicos, financiar componentes
          específicos de los proyectos o suministrar insumos directamente relacionados con las
          necesidades identificadas en las comunidades.
        </p>
        <p>
          Nuestro objetivo es que las empresas no sean únicamente donantes, sino aliados
          estratégicos del desarrollo territorial, vinculados a procesos medibles y sostenibles que
          puedan acompañar en el tiempo.
        </p>
        <p>
          Buscamos organizaciones internacionales dispuestas a asumir compromisos de mediano y
          largo plazo y a contribuir de manera directa al fortalecimiento económico, social y
          comunitario.
        </p>
      </Section>
    </>
  );
}
