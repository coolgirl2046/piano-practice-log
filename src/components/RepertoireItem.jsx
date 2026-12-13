// 곡 하나의 레퍼토리 요약. "회차 보기"를 누르면 그 곡의 연습 기록이 펼쳐진다
import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import { formatMinutes, statusDynamic } from '../lib/practice'

export default function RepertoireItem({ piece }) {
  const [open, setOpen] = useState(false) // 이 곡만의 펼침 상태 → 곡마다 따로 관리됨

  return (
    <li className={`piece piece--${piece.status}`}>
      <div className="piece__head">
        <div>
          <h3 className="piece__title">{piece.title}</h3>
          <p className="piece__composer">{piece.composer}</p>
        </div>
        <StatusBadge status={piece.status} />
      </div>
      <p className="piece__journey" aria-label="진도 흐름">
        {piece.journey.map((s, i) => (
          <span key={i}>
            {i > 0 && <span className="piece__cresc" aria-hidden="true">{' < '}</span>}
            <em>{statusDynamic(s)}</em>
          </span>
        ))}
      </p>
      <p className="piece__meta">
        누적 <strong>{formatMinutes(piece.totalMinutes)}</strong> · {piece.sessions.length}회 연습 · {piece.firstDate} ~ {piece.lastDate}
      </p>
      <button type="button" className="piece__toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? '회차 접기 ▲' : '회차 보기 ▼'}
      </button>
      {open && (
        <ol className="piece__sessions">
          {piece.sessions.map((s) => (
            <li key={s.id}>
              <Link to={`/practices/${s.id}`}>
                {s.practiced_on} · {s.minutes}분 · <em>{statusDynamic(s.status)}</em>
                {s.memo && <span className="muted"> — {s.memo}</span>}
              </Link>
            </li>
          ))}
        </ol>
      )}
    </li>
  )
}
