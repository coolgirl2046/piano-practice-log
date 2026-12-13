// 빈 상태. action 으로 "첫 기록 추가" 같은 버튼/링크를 넣을 수 있다
export default function EmptyState({ message = '아직 쉼표뿐이에요. 표시할 기록이 없습니다.', action }) {
  return (
    <div className="state state--empty">
      <p className="state__title">
      <span className="state__glyph" aria-hidden="true">𝄽</span>
      {message}</p>
      {action}
    </div>
  )
}
