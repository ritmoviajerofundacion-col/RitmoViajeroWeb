export type HelpItem = { title: string; text: string };

/** Lista de formas de ayudar ("¿Cómo puedes ayudarnos?"). */
export default function HelpList({ items }: { items: HelpItem[] }) {
  return (
    <ul className="ayudas">
      {items.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
