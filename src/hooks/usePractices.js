// 목록 데이터를 불러오고 { 데이터, 로딩, 에러, 다시 불러오기 } 를 돌려주는 커스텀 훅
import { useCallback, useEffect, useState } from 'react'
import { fetchPractices } from '../lib/practiceApi'

export function usePractices() {
  const [practices, setPractices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setPractices(await fetchPractices())
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, [])

  // 의존성 [load]: load는 useCallback으로 고정돼 있으므로 화면이 처음 나타날 때 한 번 실행된다
  useEffect(() => {
    load()
  }, [load])

  return { practices, loading, error, reload: load }
}
