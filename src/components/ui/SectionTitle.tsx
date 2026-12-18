interface SectionTitleProps {
  id: string;
  label: string;
  title: string;
  aside?: string;
}

export function SectionTitle({ id, label, title, aside }: SectionTitleProps) {
  return (
    <div id={id} className="flex flex-col md:flex-row md:items-end justify-between gap-3 px-2 pt-20 pb-6 scroll-mt-20">
      <div>
        <p className="label">{label}</p>
        <h2 className="h2 mt-2">{title}</h2>
      </div>
      {aside && <p className="label">{aside}</p>}
    </div>
  );
}
