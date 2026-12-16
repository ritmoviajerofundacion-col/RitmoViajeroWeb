import Icon, { type IconName } from '@/components/Icon';

export type Step = { titulo: string; texto: string; icon?: IconName };

/** Lista numerada de pasos o etapas. */
export default function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="pasos">
      {steps.map(({ titulo, texto, icon }) => (
        <li key={titulo}>
          {icon && <Icon name={icon} />}
          <h3>{titulo}</h3>
          <p>{texto}</p>
        </li>
      ))}
    </ol>
  );
}
