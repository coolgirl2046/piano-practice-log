// 주소의 :id 에 해당하는 기록 하나를 불러오는 커스텀 훅
import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPractice } from '../lib/practiceApi'

export function usePracticeDetail(id) {
  const [practice, setPractice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // 가장 최근 요청의 번호. 응답이 왔을 때 번호가 다르면 "늦게 도착한 옛 응답"이므로 무시한다
  const latestRequest = useRef(0)

  const load = useCallback(async () => {
    const requestId = ++latestRequest.current
    // 다시 시도할 때도 여기서 시작: 로딩을 켜고 이전 오류를 지운다
    setLoading(true)
    setError(null)
    try {
      const data = await fetchPractice(id)
      if (requestId !== latestRequest.current) return // 옛 응답이면 버림
      setPractice(data)
    } catch (err) {
      if (requestId !== latestRequest.current) return
      setError(err)
    }
    if (requestId === latestRequest.current) setLoading(false)
  }, [id])

  // 의존성 [load] → 결국 [id]: 주소의 id가 바뀌면 다시 불러온다
  useEffect(() => {
    load()
    // 정리(cleanup): 화면을 떠나거나 id가 바뀌기 직전에 실행된다.
    // 요청 번호를 올려 두면, 진행 중이던 요청의 응답이 나중에 와도 상태를 바꾸지 않는다.
    return () => {
      latestRequest.current += 1
    }
  }, [load])

  return { practice, loading, error, reload: load }
}
