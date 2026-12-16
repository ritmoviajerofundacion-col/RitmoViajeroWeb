import Image, { type StaticImageData } from 'next/image';

type Props = { title: string; lead?: string; image?: StaticImageData; alt?: string };

/** Encabezado de las páginas internas. */
export default function PageHero({ title, lead, image, alt = '' }: Props) {
  return (
    <div className="encabezado patron-fondo">
      <div className="contenedor">
        <div className="encabezado-texto">
          <h1>{title}</h1>
          {lead && <p className="destacado">{lead}</p>}
        </div>
        {image && (
          <Image
            className="foto-arco"
            src={image}
            alt={alt}
            sizes="(max-width: 760px) 90vw, 420px"
            preload
          />
        )}
      </div>
    </div>
  );
}
