import type { Step } from '@/components/StepList';

/** "¿Cómo trabajamos?": se usa en Nosotros y en la cinta del inicio. */
export const PASOS = [
  { titulo: 'Escuchamos', texto: 'Conocemos el territorio desde las personas que lo habitan.', icon: 'flor' },
  { titulo: 'Diagnosticamos', texto: 'Identificamos necesidades, capacidades, infraestructura y recursos existentes.', icon: 'hoja' },
  { titulo: 'Priorizamos', texto: 'Definimos junto a la comunidad qué necesidades pueden convertirse en proyectos.', icon: 'sol' },
  { titulo: 'Diseñamos', texto: 'Estructuramos soluciones con actividades, recursos y resultados esperados.', icon: 'brillo' },
  { titulo: 'Conectamos', texto: 'Movilizamos aliados, conocimiento, financiación y voluntariado.', icon: 'corazon' },
  { titulo: 'Implementamos', texto: 'Desarrollamos las actividades en territorio.', icon: 'montana' },
  { titulo: 'Fortalecemos', texto: 'Transferimos conocimientos para operar, administrar o mantener las soluciones.', icon: 'huellas' },
  { titulo: 'Medimos y aprendemos', texto: 'Documentamos resultados y utilizamos los aprendizajes para mejorar y replicar.', icon: 'olas' },
] as const satisfies readonly Step[];
