import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePracticeDetail } from '../hooks/usePracticeDetail'
import { updatePractice } from '../lib/practiceApi'
import { useToast } from '../context/ToastContext'
import PracticeForm from '../components/PracticeForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

export default function PracticeEditPage() {
  const { id } = useParams()
  const { practice, loading, error, reload } = usePracticeDetail(id)
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleUpdate(payload) {
    await updatePractice(id, payload)
    showToast('수정 내용을 저장했어요.')
    navigate(`/practices/${id}`)
  }

  if (loading) return <Loading />
  if (error) return <ErrorState detail={error.message} onRetry={reload} />
  if (!practice)
    return (
      <EmptyState
        message="수정할 기록을 찾을 수 없습니다."
        action={<Link to="/practices" className="btn btn--secondary">목록으로</Link>}
      />
    )

  return (
    <section>
      <h1 className="page-title">기록 수정</h1>
      <PracticeForm
        initialValues={{ ...practice, minutes: String(practice.minutes), memo: practice.memo ?? '' }}
        submitLabel="수정 저장"
        onSubmit={handleUpdate}
        onCancel={() => navigate(-1)}
      />
    </section>
  )
}
