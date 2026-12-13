// 홈 화면에 돌아가며 보여줄 연습 명언 목록
// 새 문구를 넣으려면 { text, author, source } 한 줄을 추가하면 된다
export const QUOTES = [
  {
    text: '아주 천천히 연습하면, 아주 빠르게 발전합니다.',
    author: '슈테판 헬러',
    source: '이시도르 필리프가 인용한 헬러의 좌우명',
  },
  {
    text: '천천히 연습해야 한다. 그다음엔 더 천천히, 그리고 마지막에도 천천히.',
    author: '카미유 생상스',
    source: '이시도르 필리프 인용',
  },
]

// 지금 보여주는 번호(current)를 빼고 무작위로 하나 고른다 → 버튼을 누르면 항상 다른 문구
export function randomQuoteIndex(current = -1) {
  if (QUOTES.length < 2) return 0
  let next = current
  while (next === current) next = Math.floor(Math.random() * QUOTES.length)
  return next
}
