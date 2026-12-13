// 연습 기록과 관련된 상수, 검증, 포맷 함수 (React와 무관한 순수 함수)

export const STATUS_OPTIONS = [
  { value: 'started', label: '시작' },
  { value: 'practicing', label: '연습 중' },
  { value: 'done', label: '완성' },
]

export const statusLabel = (value) =>
  STATUS_OPTIONS.find((o) => o.value === value)?.label ?? value

export const today = () => new Date().toLocaleDateString('sv-SE') // YYYY-MM-DD

export const EMPTY_FORM = {
  title: '',
  composer: '',
  minutes: '',
  practiced_on: today(),
  status: 'started',
  memo: '',
}

// 폼 값 → 에러 메시지 객체. 비어 있으면 통과
export function validatePractice(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = '곡명을 입력해 주세요.'
  if (!values.composer.trim()) errors.composer = '작곡가를 입력해 주세요.'
  const m = Number(values.minutes)
  if (values.minutes === '' || Number.isNaN(m)) errors.minutes = '연습 시간을 숫자로 입력해 주세요.'
  else if (!Number.isInteger(m) || m <= 0) errors.minutes = '1분 이상의 정수로 입력해 주세요.'
  else if (m > 600) errors.minutes = '하루 600분(10시간) 이하로 입력해 주세요.'
  if (!values.practiced_on) errors.practiced_on = '날짜를 선택해 주세요.'
  return errors
}

// 폼 값(문자열) → DB에 보낼 값(숫자 등)으로 정리
export function toPayload(values) {
  return {
    title: values.title.trim(),
    composer: values.composer.trim(),
    minutes: Number(values.minutes),
    practiced_on: values.practiced_on,
    status: values.status,
    memo: values.memo.trim() || null,
  }
}

export function formatMinutes(total) {
  const h = Math.floor(total / 60)
  const m = total % 60
  if (h === 0) return `${m}분`
  return m === 0 ? `${h}시간` : `${h}시간 ${m}분`
}
