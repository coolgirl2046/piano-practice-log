// 라벨 + 입력칸 + 에러 메시지를 한 묶음으로. as 로 input / select / textarea 를 고른다
export default function FormField({ label, name, error, as = 'input', options = [], ...rest }) {
  const id = `field-${name}`
  const common = {
    id,
    name,
    className: `field__control${error ? ' field__control--error' : ''}`,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    ...rest,
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      {as === 'select' ? (
        <select {...common}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : as === 'textarea' ? (
        <textarea rows={4} {...common} />
      ) : (
        <input {...common} />
      )}
      {error && (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
