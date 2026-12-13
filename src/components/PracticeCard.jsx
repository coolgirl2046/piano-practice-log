import { memo } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

// [보너스] React.memo: 같은 practice가 들어오면 검색어를 칠 때 이 카드는 다시 그리지 않는다
function PracticeCard({ practice }) {
  return (
    <Link to={`/practices/${practice.id}`} className={`card card--${practice.status}`}>
      <div className="card__top">
        <StatusBadge status={practice.status} />
        <span className="card__date">{practice.practiced_on}</span>
      </div>
      <h3 className="card__title">{practice.title}</h3>
      <p className="card__composer">{practice.composer}</p>
      <p className="card__minutes">⏱ {practice.minutes}분</p>
    </Link>
  )
}

export default memo(PracticeCard)
