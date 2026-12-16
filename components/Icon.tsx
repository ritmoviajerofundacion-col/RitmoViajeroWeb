import Image, { type StaticImageData } from 'next/image';
import brillo from '@/public/marca/iconos/brillo.svg';
import corazon from '@/public/marca/iconos/corazon.svg';
import flecha from '@/public/marca/iconos/flecha.svg';
import flor from '@/public/marca/iconos/flor.svg';
import hoja from '@/public/marca/iconos/hoja.svg';
import huellas from '@/public/marca/iconos/huellas.svg';
import montana from '@/public/marca/iconos/montana.svg';
import olas from '@/public/marca/iconos/olas.svg';
import sol from '@/public/marca/iconos/sol.svg';

const ICONS = { brillo, corazon, flecha, flor, hoja, huellas, montana, olas, sol } satisfies Record<
  string,
  StaticImageData
>;

export type IconName = keyof typeof ICONS;

/** Íconos del manual de marca. Son decorativos: el tamaño se define por CSS. */
export default function Icon({ name }: { name: IconName }) {
  return <Image className="icono" src={ICONS[name]} alt="" />;
}
