export type Stat = { value: string; label: string };

/** Bloque de cifras grandes. */
export default function Stats({ items }: { items: Stat[] }) {
  return (
    <ul className="cifras">
      {items.map(({ value, label }) => (
        <li key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
