/** Proyectos activos. Al agregar uno aquí aparece en el menú; falta crear su página en app/proyectos/<slug>/page.tsx. */
export const PROJECT_LINKS = [
  { href: '/proyectos/ruta-del-viche', label: 'Ruta del Viche' },
  { href: '/proyectos/agua-y-energia', label: 'Agua y energía' },
] as const;

type NavLink = { href: string; label: string };
type NavGroup = { label: string; children: readonly NavLink[] };

export const NAV_ITEMS: readonly (NavLink | NavGroup)[] = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { label: 'Proyectos', children: PROJECT_LINKS },
  { href: '/impacto', label: 'Impacto' },
  { href: '/sumate', label: 'Súmate' },
  { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
];
