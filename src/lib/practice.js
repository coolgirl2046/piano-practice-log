// 연습 기록과 관련된 상수, 검증, 포맷 함수 (React와 무관한 순수 함수)

export const STATUS_OPTIONS = [
  { value: 'started', label: '시작', dynamic: 'pp' },
  { value: 'practicing', label: '연습 중', dynamic: 'mf' },
  { value: 'done', label: '완성', dynamic: 'ff' },
]

// 진도를 셈여림 기호로: 여리게 시작(pp) → 점점 커져서(mf) → 아주 세게 완성(ff)
export const statusDynamic = (value) =>
  STATUS_OPTIONS.find((o) => o.value === value)?.dynamic ?? ''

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
// 같은 기준을 firestore.rules에서도 한 번 더 검사한다 (화면을 거치지 않은 요청 대비)
export function validatePractice(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = '곡명을 입력해 주세요.'
  else if (values.title.trim().length > 100) errors.title = '곡명은 100자 이하로 입력해 주세요.'
  if (!values.composer.trim()) errors.composer = '작곡가를 입력해 주세요.'
  else if (values.composer.trim().length > 100) errors.composer = '작곡가는 100자 이하로 입력해 주세요.'
  const m = Number(values.minutes)
  if (values.minutes === '' || Number.isNaN(m)) errors.minutes = '연습 시간을 숫자로 입력해 주세요.'
  else if (!Number.isInteger(m) || m <= 0) errors.minutes = '1분 이상의 정수로 입력해 주세요.'
  else if (m > 600) errors.minutes = '하루 600분(10시간) 이하로 입력해 주세요.'
  if (!values.practiced_on) errors.practiced_on = '날짜를 선택해 주세요.'
  if (values.memo.trim().length > 1000) errors.memo = '메모는 1000자 이하로 입력해 주세요.'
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

const STATUS_RANK = { started: 0, practicing: 1, done: 2 }

// 같은 곡(곡명+작곡가)의 기록을 하나로 묶어 "레퍼토리"로 만든다
// practices는 최신 날짜 순으로 정렬되어 들어온다고 가정
export function groupByPiece(practices) {
  const map = new Map()
  for (const p of practices) {
    const key = `${p.title}|${p.composer}`
    if (!map.has(key)) {
      map.set(key, { key, title: p.title, composer: p.composer, sessions: [], totalMinutes: 0 })
    }
    const piece = map.get(key)
    piece.sessions.push(p)
    piece.totalMinutes += p.minutes
  }
  return [...map.values()].map((piece) => {
    const sessions = piece.sessions // 최신순
    const best = sessions.reduce((a, s) => (STATUS_RANK[s.status] > STATUS_RANK[a] ? s.status : a), 'started')
    return {
      ...piece,
      status: best, // 지금까지 도달한 가장 높은 진도
      firstDate: sessions[sessions.length - 1].practiced_on,
      lastDate: sessions[0].practiced_on,
      // 진도 흐름: 오래된 기록부터 상태가 바뀐 지점만 남김 (pp → mf → ff)
      journey: [...sessions].reverse().reduce((acc, s) => (acc.at(-1) === s.status ? acc : [...acc, s.status]), []),
    }
  })
}

// 오늘을 포함한 최근 7일의 날짜별 연습 시간 합계
export function lastSevenDays(practices, base = new Date()) {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(base)
    d.setDate(d.getDate() - i)
    const date = d.toLocaleDateString('sv-SE')
    days.push({
      date,
      label: ['일', '월', '화', '수', '목', '금', '토'][d.getDay()],
      minutes: practices.filter((p) => p.practiced_on === date).reduce((s, p) => s + p.minutes, 0),
    })
  }
  return days
}
