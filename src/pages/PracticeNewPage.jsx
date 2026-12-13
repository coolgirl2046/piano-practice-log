import { useNavigate } from 'react-router-dom'
import PracticeForm from '../components/PracticeForm'
import { createPractice } from '../lib/practiceApi'
import { useToast } from '../context/ToastContext'

export default function PracticeNewPage() {
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleCreate(payload) {
    const created = await createPractice(payload) // 실패하면 throw → 폼이 에러를 보여줌
    showToast('연습 기록을 저장했어요.')
    navigate(`/practices/${created.id}`)
  }

  return (
    <section>
      <h1 className="page-title">새 연습 기록</h1>
      <PracticeForm submitLabel="등록" onSubmit={handleCreate} onCancel={() => navigate(-1)} />
    </section>
  )
}
