// 최근 7일 연습 시간을 오선지 위 음표로 그리는 그래프 (SVG)
// 많이 연습한 날일수록 음표가 높은 곳에 놓이고, 쉰 날은 쉼표로 표시된다
import { formatMinutes } from '../lib/practice'

const LINE_GAP = 12
const TOP = 46 // 첫 번째 줄의 y (위에 기둥 그릴 자리 확보)
const BOTTOM = TOP + LINE_GAP * 4 // 다섯 번째 줄의 y
const MIDDLE = TOP + LINE_GAP * 2 // 셋째 줄(가운데 줄)의 y
const COL = 70
const LEFT = 60
const GOAL = 180 // 전공생 기준 하루 목표 3시간
const SCALE = 240 // 맨 윗줄 = 4시간

export default function WeeklyStaff({ days }) {
  const max = Math.max(SCALE, ...days.map((d) => d.minutes))
  const width = LEFT + COL * days.length + 10
  // 1분 → 맨 아랫줄 근처, 최대값 → 맨 윗줄. 음표가 오선 안에 머물게 한다
  const yFor = (m) => {
    const raw = BOTTOM - (m / max) * (BOTTOM - TOP)
    const half = LINE_GAP / 2
    return BOTTOM - Math.round((BOTTOM - raw) / half) * half // 음표가 반드시 줄 위나 칸 안에 놓이도록 맞춤
  }

  return (
    <figure className="staff">
      <svg viewBox={`0 0 ${width} 160`} role="img" aria-label="최근 7일 연습 시간 오선 그래프">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="10" x2={width - 6} y1={TOP + i * LINE_GAP} y2={TOP + i * LINE_GAP} className="staff__line" />
        ))}
        <text x="14" y={BOTTOM + 8} className="staff__clef">𝄞</text>
        {/* 목표선: 하루 3시간 */}
        <line x1="54" x2={width - 6} y1={yFor(GOAL)} y2={yFor(GOAL)} className="staff__goal" />
        <text x={width - 12} y={TOP - 8} className="staff__goal-label">- - 목표 3시간</text>
        <line x1={width - 6} x2={width - 6} y1={TOP} y2={BOTTOM} className="staff__bar" />
        {days.map((d, i) => {
          const x = LEFT + COL * i + COL / 2
          const y = yFor(d.minutes)
          return (
            <g key={d.date}>
              <title>{`${d.date} · ${d.minutes ? formatMinutes(d.minutes) : '쉼'}`}</title>
              {d.minutes > 0 ? (
                <>
                  <ellipse cx={x} cy={y} rx="7" ry="5" transform={`rotate(-20 ${x} ${y})`} className="staff__note" />
                  {/* 기보법: 셋째 줄(가운데 줄)과 그 위의 음은 기둥이 왼쪽에서 아래로, 그 아래 음은 오른쪽에서 위로 */}
                  {y <= MIDDLE ? (
                    <line x1={x - 6} x2={x - 6} y1={y} y2={y + 32} className="staff__stem" />
                  ) : (
                    <line x1={x + 6} x2={x + 6} y1={y} y2={y - 32} className="staff__stem" />
                  )}
                </>
              ) : (
                <text x={x} y={TOP + LINE_GAP * 2 + 9} className="staff__rest">𝄽</text>
              )}
              <text x={x} y="134" className="staff__day">{d.label}</text>
              <text x={x} y="152" className="staff__value">{d.minutes ? `${d.minutes}분` : '쉼'}</text>
            </g>
          )
        })}
      </svg>
      <figcaption className="muted">최근 7일 · 높은 음일수록 오래 연습한 날(맨 윗줄 4시간), 점선은 하루 목표 3시간, <span className="music">𝄽</span>는 쉰 날</figcaption>
    </figure>
  )
}
