// 홈 제목 자리의 문구 + "다른 문구" 버튼
// 지금 몇 번째 문구인지(index)는 이 컴포넌트의 state → 버튼 클릭 → state 변경 → 문구 변경
// 명언(author 있음)과 연습 노트(author 없음)는 모양을 다르게 그린다 (조건부 렌더링)
import { useState } from 'react'
import { QUOTES, randomQuoteIndex } from '../lib/quotes'

export default function QuoteBlock({ quotes = QUOTES }) {
  // useState에 함수를 넘기면 처음 화면이 그려질 때 딱 한 번만 무작위로 고른다
  const [index, setIndex] = useState(() => randomQuoteIndex(-1, quotes.length))
  const quote = quotes[index]
  const isSaying = Boolean(quote.author)

  const nextButton = quotes.length > 1 && (
    <button type="button" className="quote__next" onClick={() => setIndex((i) => randomQuoteIndex(i, quotes.length))}>
      다른 문구 ↻
    </button>
  )

  if (isSaying) {
    // 명언: 악보 표지처럼 큰 명조체 + 따옴표 + 말한 사람
    return (
      <figure className="quote quote--saying">
        <blockquote className="quote__text">
          <h1>“{quote.text}”</h1>
        </blockquote>
        <figcaption className="quote__author">
          — {quote.author}
          {quote.source && <span className="quote__source"> ({quote.source})</span>}
          {nextButton}
        </figcaption>
      </figure>
    )
  }

  // 연습 노트: 선생님이 악보 여백에 연필로 적어 준 메모처럼
  return (
    <figure className="quote quote--note">
      <p className="note__tag">
        연습 노트{quote.category && <span className="note__category"> · {quote.category}</span>}
      </p>
      <h1 className="note__text">{quote.text}</h1>
      <div className="quote__author">{nextButton}</div>
    </figure>
  )
}
