'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavDropdown from '@/components/NavDropdown';
import { NAV_ITEMS } from '@/lib/navigation';
import logo from '@/public/marca/logo.svg';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  return (
    <header className="site-header">
      <Link className="marca" href="/" onClick={() => setOpen(false)}>
        <Image src={logo} alt="Ritmo Viajero Fundación" loading="eager" />
      </Link>
      <button
        type="button"
        className="boton-menu"
        aria-label="Menú"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d={open ? 'M5 5l12 12M17 5L5 17' : 'M3 6h16M3 11h16M3 16h10'} />
        </svg>
      </button>
      <nav
        id={menuId}
        aria-label="Menú principal"
        className={open ? 'abierto' : undefined}
        onClick={(event) => {
          // En celular, el menú se cierra al elegir un enlace.
          if ((event.target as HTMLElement).closest('a')) setOpen(false);
        }}
      >
        <ul>
          {NAV_ITEMS.map((item) =>
            'children' in item ? (
              <NavDropdown
                key={item.label}
                label={item.label}
                links={item.children}
                pathname={pathname}
              />
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={item.href === '/sumate' ? 'boton boton-coral' : undefined}
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
}
