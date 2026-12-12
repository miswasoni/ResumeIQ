export default function Input({
  label,
  error,
  hint,
  id,
  className = '',
  ...props
}) {
  const inputId = id || props.name

  return (
    <div className={`field ${className}`.trim()}>
      {label ? (
        <label className="field-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={`input ${error ? 'input-error' : ''}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${inputId}-support` : undefined}
        {...props}
      />
      {error ? (
        <p className="field-message field-error" id={`${inputId}-support`}>
          {error}
        </p>
      ) : hint ? (
        <p className="field-message" id={`${inputId}-support`}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
