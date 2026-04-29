import Button from './Button.jsx';

export default function SectionHeader({ eyebrow, title, description, actionLabel, actionHref }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>}
        <h2 className="text-2xl font-extrabold text-ink-primary sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-secondary">{description}</p>}
      </div>
      {actionLabel && actionHref && (
        <Button href={actionHref} variant="outline" size="sm" className="self-start sm:self-auto">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
