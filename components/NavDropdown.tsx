'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';

type Props = {
  label: string;
  links: readonly { href: string; label: string }[];
  pathname: string;
};

/** Ítem del menú que no navega: al hacer clic despliega sus enlaces. */
export default function NavDropdown({ label, links, pathname }: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const isActive = links.some(({ href }) => href === pathname);

  // Cierra el menú al hacer clic fuera o al presionar Escape.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={containerRef}
      className="desplegable"
      onBlur={(event) => {
        // Cierra el menú cuando el foco del teclado sale de él.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={isActive ? 'activo' : undefined}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label} <span className="flecha" aria-hidden="true" />
      </button>
      <ul id={menuId} className="submenu" hidden={!open}>
        {links.map(({ href, label: linkLabel }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {linkLabel}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
