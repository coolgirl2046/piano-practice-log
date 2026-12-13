export default function Loading({ message = '조율 중… 데이터를 불러오고 있어요' }) {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
