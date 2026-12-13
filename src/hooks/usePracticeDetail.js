// 주소의 :id 에 해당하는 기록 하나를 불러오는 커스텀 훅
import { useCallback, useEffect, useState } from 'react'
import { fetchPractice } from '../lib/practiceApi'

export function usePracticeDetail(id) {
  const [practice, setPractice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setPractice(await fetchPractice(id))
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [id])

  // 의존성 [load] → 결국 [id]: 주소의 id가 바뀌면 다시 불러온다
  useEffect(() => {
    load()
  }, [load])

  return { practice, loading, error, reload: load }
}
