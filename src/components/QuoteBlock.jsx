// 연습 명언 한 줄 + "다른 문구" 버튼
// 지금 몇 번째 문구인지(index)는 이 컴포넌트의 state → 버튼 클릭 → state 변경 → 문구 변경
import { useState } from 'react'
import { QUOTES, randomQuoteIndex } from '../lib/quotes'

export default function QuoteBlock({ quotes = QUOTES }) {
  // useState에 함수를 넘기면 처음 화면이 그려질 때 딱 한 번만 무작위로 고른다
  const [index, setIndex] = useState(() => randomQuoteIndex())
  const quote = quotes[index]

  return (
    <figure className="quote">
      <blockquote className="quote__text">
        <h1>“{quote.text}”</h1>
      </blockquote>
      <figcaption className="quote__author">
        — {quote.author}
        {quote.source && <span className="quote__source"> ({quote.source})</span>}
        {quotes.length > 1 && (
          <button type="button" className="quote__next" onClick={() => setIndex((i) => randomQuoteIndex(i))}>
            다른 문구 ↻
          </button>
        )}
      </figcaption>
    </figure>
  )
}
