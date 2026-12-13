import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  return (
    <section>
      <h1 className="page-title">404</h1>
      <EmptyState
        message="페이지를 찾을 수 없습니다. 쉼표(𝄽)만 있는 마디예요."
        action={<Link to="/" className="btn btn--secondary">홈으로</Link>}
      />
    </section>
  )
}
