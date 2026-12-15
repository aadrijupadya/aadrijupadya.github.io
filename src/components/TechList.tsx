interface TechListProps {
  items: readonly string[];
  /** Accessible name for the list. */
  label: string;
}

/** Wrapping row of small technology names. */
export function TechList({ items, label }: TechListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-soft">
      {items.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
