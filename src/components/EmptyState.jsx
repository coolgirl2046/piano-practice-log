// 빈 상태. action 으로 "첫 기록 추가" 같은 버튼/링크를 넣을 수 있다
export default function EmptyState({ message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div className="state state--empty">
      <p className="state__title">🎹 {message}</p>
      {action}
    </div>
  )
}
