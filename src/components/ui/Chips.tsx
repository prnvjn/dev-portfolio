interface ChipsProps {
  items: string[];
  violet?: boolean;
}

export function Chips({ items, violet = false }: ChipsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className={violet ? "chip chip-on-violet" : "chip"}>{s}</span>
      ))}
    </div>
  );
}
