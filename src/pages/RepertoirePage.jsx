// 곡별 레퍼토리: 같은 데이터(practices)를 "곡" 기준으로 다시 묶어 보여주는 화면
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { usePractices } from '../hooks/usePractices'
import { groupByPiece, formatMinutes } from '../lib/practice'
import RepertoireItem from '../components/RepertoireItem'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

export default function RepertoirePage() {
  const { practices, loading, error, reload } = usePractices()
  // 누적 시간이 많은 곡부터
  const pieces = useMemo(
    () => groupByPiece(practices).sort((a, b) => b.totalMinutes - a.totalMinutes),
    [practices],
  )

  return (
    <section>
      <h1 className="page-title">레퍼토리</h1>
      <p className="muted">
        같은 곡의 연습 기록을 한데 모았어요. 진도는 셈여림처럼 <em>pp</em>(시작) → <em>mf</em>(연습 중) → <em>ff</em>(완성)으로 커져요.
      </p>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState detail={error.message} onRetry={reload} />
      ) : pieces.length === 0 ? (
        <EmptyState action={<Link to="/practices/new" className="btn btn--secondary">첫 기록 남기기</Link>} />
      ) : (
        <>
          <p className="summary">
            {pieces.length}곡 · 총 {formatMinutes(pieces.reduce((s, p) => s + p.totalMinutes, 0))}
          </p>
          <ul className="pieces">
            {pieces.map((piece) => (
              <RepertoireItem key={piece.key} piece={piece} />
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
