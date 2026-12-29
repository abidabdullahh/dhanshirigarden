export default function Button({
  variant = 'primary',
  href,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  onClick,
  ...rest
}) {
  const classes = `dg-btn dg-btn-${variant} ${className}`.trim()

  if (href) {
    const isBlocked = disabled || loading
    return (
      <a
        href={isBlocked ? undefined : href}
        className={classes}
        aria-disabled={isBlocked || undefined}
        tabIndex={isBlocked ? -1 : undefined}
        onClick={isBlocked ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {loading && <span className="dg-btn-spinner" aria-hidden="true" />}
        <span>{children}</span>
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {loading && <span className="dg-btn-spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
