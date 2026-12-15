// 목록 데이터를 불러오고 { 데이터, 로딩, 에러, 다시 불러오기 } 를 돌려주는 커스텀 훅
import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPractices } from '../lib/practiceApi'

export function usePractices() {
  const [practices, setPractices] = useState([])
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
      const data = await fetchPractices()
      if (requestId !== latestRequest.current) return // 옛 응답이면 버림
      setPractices(data)
    } catch (err) {
      if (requestId !== latestRequest.current) return
      setError(err)
    }
    if (requestId === latestRequest.current) setLoading(false)
  }, [])

  // 의존성 [load]: load는 useCallback으로 고정돼 있으므로 화면이 처음 나타날 때 한 번 실행된다
  useEffect(() => {
    load()
    // 정리(cleanup): 화면을 떠나거나 id가 바뀌기 직전에 실행된다.
    // 요청 번호를 올려 두면, 진행 중이던 요청의 응답이 나중에 와도 상태를 바꾸지 않는다.
    return () => {
      latestRequest.current += 1
    }
  }, [load])

  return { practices, loading, error, reload: load }
}
