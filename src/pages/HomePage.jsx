import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { usePractices } from '../hooks/usePractices'
import QuoteBlock from '../components/QuoteBlock'
import StatCard from '../components/StatCard'
import PracticeList from '../components/PracticeList'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import WeeklyStaff from '../components/WeeklyStaff'
import { formatMinutes, groupByPiece, lastSevenDays } from '../lib/practice'

export default function HomePage() {
  const { practices, loading, error, reload } = usePractices()

  // 목록이 바뀔 때만 다시 계산 (useMemo)
  const stats = useMemo(() => {
    const total = practices.reduce((sum, p) => sum + p.minutes, 0)
    const pieces = groupByPiece(practices)
    const done = pieces.filter((p) => p.status === 'done').length
    return { total, songs: pieces.length, done, week: lastSevenDays(practices) }
  }, [practices])

  return (
    <section>
      <div className="hero">
        <h1 className="page-title">오늘도 한 마디씩</h1>
        <QuoteBlock />
        <Link to="/practices/new" className="btn btn--primary">
          + 오늘 연습 기록하기
        </Link>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState detail={error.message} onRetry={reload} />
      ) : practices.length === 0 ? (
        <EmptyState
          message="아직 연습 기록이 없어요."
          action={<Link to="/practices/new" className="btn btn--secondary">첫 기록 남기기</Link>}
        />
      ) : (
        <>
          <div className="stats">
            <StatCard label="총 연습 시간" value={formatMinutes(stats.total)} />
            <StatCard label="연습한 곡" value={`${stats.songs}곡`} />
            <StatCard label="완성한 곡" value={`${stats.done}곡`} />
          </div>
          <h2 className="section-title">이번 주 연습 악보</h2>
          <WeeklyStaff days={stats.week} />
          <h2 className="section-title">최근 기록</h2>
          <PracticeList practices={practices.slice(0, 3)} />
          <Link to="/practices" className="more-link">전체 기록 보기 →</Link>
        </>
      )}
    </section>
  )
}
