export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  icon: Icon,
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      disabled={disabled}
      {...props}
    >
      {Icon ? <Icon size={18} strokeWidth={2} aria-hidden="true" /> : null}
      {children}
    </button>
  )
}
