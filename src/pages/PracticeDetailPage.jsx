import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePracticeDetail } from '../hooks/usePracticeDetail'
import { deletePractice } from '../lib/practiceApi'
import { useToast } from '../context/ToastContext'
import { formatMinutes } from '../lib/practice'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

export default function PracticeDetailPage() {
  const { id } = useParams() // 주소 /practices/:id 의 id
  const { practice, loading, error, reload } = usePracticeDetail(id)
  const navigate = useNavigate()
  const showToast = useToast()
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState(null)

  async function handleDelete() {
    if (!window.confirm('이 기록을 삭제할까요?')) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deletePractice(id)
      showToast('기록을 삭제했어요.')
      navigate('/practices') // 삭제 후 목록으로 → 목록이 새로 불러와짐
    } catch (err) {
      setDeleteError(err.message)
      setDeleting(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorState detail={error.message} onRetry={reload} />
  if (!practice)
    return (
      <EmptyState
        message="해당 기록을 찾을 수 없습니다."
        action={<Link to="/practices" className="btn btn--secondary">목록으로</Link>}
      />
    )

  return (
    <article className="detail">
      <Link to="/practices" className="more-link">← 목록으로</Link>
      <div className="detail__head">
        <StatusBadge status={practice.status} />
        <span className="muted">{practice.practiced_on}</span>
      </div>
      <h1 className="page-title">{practice.title}</h1>
      <p className="detail__composer">{practice.composer}</p>
      <p className="detail__minutes">⏱ {formatMinutes(practice.minutes)}</p>
      <div className="detail__memo">{practice.memo || <span className="muted">메모 없음</span>}</div>

      {deleteError && (
        <p className="form__error" role="alert">
          삭제에 실패했습니다: {deleteError}
        </p>
      )}
      <div className="form__actions">
        <Link to={`/practices/${practice.id}/edit`} className="btn btn--secondary">수정</Link>
        <Button variant="danger" loading={deleting} onClick={handleDelete}>
          {deleting ? '삭제 중…' : '삭제'}
        </Button>
      </div>
    </article>
  )
}
