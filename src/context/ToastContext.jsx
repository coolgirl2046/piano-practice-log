// [보너스] 전역 상태 2: 알림(토스트). 저장/삭제 성공 시 페이지를 이동해도 알림이 보이도록 전역에 둔다
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import Toast from '../components/Toast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null) // { message, type }

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, key: Date.now() })
  }, [])

  // 알림이 생기면 2.5초 뒤 자동으로 사라지게
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(timer) // 정리(cleanup): 새 알림이 오면 이전 타이머 취소
  }, [toast])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && <Toast key={toast.key} message={toast.message} type={toast.type} />}
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastContext)
