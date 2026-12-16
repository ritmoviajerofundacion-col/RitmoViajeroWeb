import type { ReactNode } from 'react';

/** Marca un bloque de contenido pendiente. Reemplazar por el componente real. */
export default function Placeholder({ children }: { children: ReactNode }) {
  return <div className="placeholder">{children}</div>;
}
