import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icon';

export type Card = {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  /** Ícono del manual de marca sobre el título. */
  icon?: IconName;
  /** Con foto, la tarjeta usa el formato alto de los proyectos. */
  image?: StaticImageData;
  alt?: string;
  tag?: string;
};

export default function CardGrid({ cards }: { cards: Card[] }) {
  const conFoto = cards.some(({ image }) => image);

  return (
    <ul className={conFoto ? 'tarjetas tarjetas-foto' : 'tarjetas'}>
      {cards.map(({ title, text, href, linkLabel, icon, image, alt = '', tag }) => (
        <li key={title}>
          {image && <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 600px" />}
          {tag && <span className="etiqueta">{tag}</span>}
          {icon && <Icon name={icon} />}
          <h3>{title}</h3>
          <div className="tarjeta-cuerpo">
            <p>{text}</p>
            {href && (
              <Link className="boton boton-turquesa" href={href}>
                {linkLabel ?? 'Conocer más'}
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
