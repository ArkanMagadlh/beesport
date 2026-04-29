export default function TeamLogo({ code, size = 'md' }) {
  const sizes = {
    sm: 'h-9 w-9 text-[11px]',
    md: 'h-12 w-12 text-sm',
    lg: 'h-16 w-16 text-base',
  };

  return (
    <div
      className={`${sizes[size]} grid shrink-0 place-items-center rounded-2xl border border-brand/20 bg-gradient-to-br from-brand/25 to-info/10 font-extrabold text-brand shadow-glow`}
      aria-label={`شعار ${code}`}
    >
      {code}
    </div>
  );
}
