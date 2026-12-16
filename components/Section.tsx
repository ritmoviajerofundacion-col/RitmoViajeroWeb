import type { ReactNode } from 'react';

type Props = { id?: string; title?: string; className?: string; children: ReactNode };

export default function Section({ id, title, className, children }: Props) {
  return (
    <section id={id} className={className}>
      <div className="contenedor">
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </section>
  );
}
