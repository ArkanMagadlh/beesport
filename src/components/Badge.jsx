const toneClasses = {
  success: 'bg-brand-soft text-[#8DE7BC] border-brand/20',
  info: 'bg-[#152235] text-[#7DBDFF] border-info/20',
  warning: 'bg-[#2B2117] text-[#F5C463] border-warning/20',
  danger: 'bg-[#2A1010] text-[#FF8585] border-live/20',
  neutral: 'bg-pitch-750 text-ink-secondary border-pitch-500',
};

export default function Badge({ children, tone = 'neutral', dot = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none ${toneClasses[tone]} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
