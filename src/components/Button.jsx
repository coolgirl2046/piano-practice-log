// variant로 모양을, loading으로 "제출 중" 상태를 바꿀 수 있는 버튼
export default function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  children,
  ...rest
}) {
  return (
    <button
      className={`btn btn--${variant}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="spinner spinner--small" aria-hidden="true" />}
      {children}
    </button>
  )
}
