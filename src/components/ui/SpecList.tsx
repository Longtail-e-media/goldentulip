interface Spec {
  label: string;
  value: string | number;
}

// Tiny caps label over a large condensed numeral - the reference's apartment spec column.
// Entries with an empty/zero value are dropped (CMS rooms often have no size or price yet).
export default function SpecList({ specs, className = "" }: { specs: Spec[]; className?: string }) {
  const shown = specs.filter((s) => s.value !== "" && s.value !== 0);
  if (shown.length === 0) return null;

  return (
    <dl className={`flex flex-wrap gap-x-10 gap-y-5 ${className}`}>
      {shown.map((s) => (
        <div key={s.label}>
          <dt className="section-label text-[0.6rem]! opacity-60 mb-2">{s.label}</dt>
          <dd className="display-caps text-[clamp(1.75rem,2.6vw,2.5rem)]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
