type SectionLabelProps = {
  title: string;
  count?: string | number;
  link?: { href: string; label: string; external?: boolean };
};

export function SectionLabel({ title, count, link }: SectionLabelProps) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 text-xs text-neutral-600 dark:text-neutral-400">
      <h2 className="font-mono lowercase">
        {title}
        {count != null && <span><span aria-hidden="true" className="mx-2">/</span>{typeof count === "number" ? String(count).padStart(2, "0") : count}</span>}
      </h2>
      {link && (
        <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}
          className="hover:text-neutral-950 dark:hover:text-neutral-50">
          {link.label}{!link.external && <span aria-hidden="true"> →</span>}
        </a>
      )}
    </div>
  );
}
