import Image from 'next/image';
import Link from 'next/link';
import { NAV_ITEMS } from '@/lib/navigation';
import logo from '@/public/marca/logo.svg';

const ENLACES = NAV_ITEMS.flatMap((item) => ('children' in item ? item.children : [item]));

export default function Footer() {
  return (
    <>
      <div className="franja-patron" aria-hidden="true" />
      <footer className="site-footer">
        <div className="contenido">
          <nav aria-label="Enlaces del pie de página">
            <ul>
              {ENLACES.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="cierre">
            <Image src={logo} alt="Fundación Ritmo Viajero" />
            <p>
              Cada misión nos permite conocer un poco mejor el territorio. Cada comunidad nos
              demuestra que las soluciones sostenibles comienzan escuchando. Cada aliado nos permite
              llegar más lejos. Lo que empezó como una movilización ciudadana hoy busca convertirse
              en un modelo capaz de conectar comunidades, conocimiento y recursos para construir
              oportunidades que permanezcan.
            </p>
          </div>
          <ul>
            {/* PENDIENTE: reemplazar con los datos reales */}
            <li>Correo institucional: <a href="mailto:correo@pendiente.org">[correo institucional]</a></li>
            <li>WhatsApp / contacto: [pendiente]</li>
            <li>Instagram: <a href="#">[pendiente]</a></li>
            <li>Dirección: [dirección en Medellín]</li>
          </ul>
        </div>
      </footer>
    </>
  );
}
