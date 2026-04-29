const variantClasses = {
  primary:
    'bg-brand text-pitch-950 hover:bg-brand-hover active:bg-brand-pressed shadow-glow',
  secondary:
    'bg-pitch-750 text-ink-primary border border-pitch-500 hover:bg-pitch-700',
  outline:
    'bg-transparent text-ink-primary border border-pitch-500 hover:border-brand/60 hover:bg-brand/5',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-white/5 hover:text-ink-primary',
  danger:
    'bg-live text-pitch-950 hover:brightness-95',
  disabled:
    'bg-pitch-700 text-ink-disabled border border-pitch-600 cursor-not-allowed',
};

const sizeClasses = {
  sm: 'h-9 px-3 text-xs rounded-xl',
  md: 'h-11 px-4 text-sm rounded-xl',
  lg: 'h-12 px-5 text-base rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  icon,
  ...rest
}) {
  const classes = [
    'focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition duration-200',
    sizeClasses[size],
    disabled ? variantClasses.disabled : variantClasses[variant],
    className,
  ].join(' ');

  if (href && !disabled) {
    return (
      <a className={classes} href={href} onClick={onClick} {...rest}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick} {...rest}>
      {icon}
      {children}
    </button>
  );
}
