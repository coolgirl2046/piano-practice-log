import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePractices } from '../hooks/usePractices'
import PracticeList from '../components/PracticeList'
import StatusFilter from '../components/StatusFilter'
import SearchInput from '../components/SearchInput'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { formatMinutes } from '../lib/practice'

export default function PracticeListPage() {
  const { practices, loading, error, reload } = usePractices()
  // 필터와 검색어는 이 페이지만 쓰므로 여기(페이지)에 상태를 둔다
  const [status, setStatus] = useState('all')
  const [query, setQuery] = useState('')

  // 필터/검색어 변경 → 보이는 목록 변경
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return practices.filter((p) => {
      const statusOk = status === 'all' || p.status === status
      const queryOk = !q || p.title.toLowerCase().includes(q) || p.composer.toLowerCase().includes(q)
      return statusOk && queryOk
    })
  }, [practices, status, query])

  const totalMinutes = filtered.reduce((sum, p) => sum + p.minutes, 0)

  return (
    <section>
      <div className="page-head">
        <h1 className="page-title">연습 기록</h1>
        <Link to="/practices/new" className="btn btn--primary">+ 새 기록</Link>
      </div>

      <div className="toolbar">
        <StatusFilter value={status} onChange={setStatus} />
        <SearchInput value={query} onChange={setQuery} />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState detail={error.message} onRetry={reload} />
      ) : practices.length === 0 ? (
        <EmptyState
          action={<Link to="/practices/new" className="btn btn--secondary">첫 기록 남기기</Link>}
        />
      ) : filtered.length === 0 ? (
        <EmptyState message="조건에 맞는 기록이 없습니다." />
      ) : (
        <>
          <p className="summary">
            {filtered.length}개 기록 · 합계 <strong>{formatMinutes(totalMinutes)}</strong>
          </p>
          <PracticeList practices={filtered} />
        </>
      )}
    </section>
  )
}
