import { statusLabel, statusDynamic } from '../lib/practice'

// 진도를 셈여림 기호(pp → mf → ff)와 한글 이름으로 함께 보여준다
export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge--${status}`}>
      <em className="badge__dynamic">{statusDynamic(status)}</em>
      {statusLabel(status)}
    </span>
  )
}
