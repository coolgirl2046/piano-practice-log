// 등록/수정 화면이 함께 쓰는 폼. 어떤 값으로 시작할지(initialValues)와
// 제출 시 무엇을 할지(onSubmit)를 부모 페이지가 props로 정해 준다
import { useState } from 'react'
import FormField from './FormField'
import Button from './Button'
import { EMPTY_FORM, STATUS_OPTIONS, validatePractice, toPayload, formatMinutes } from '../lib/practice'

export default function PracticeForm({ initialValues = EMPTY_FORM, submitLabel = '저장', onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues) // controlled input: 입력값은 모두 이 state에
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // 사용자가 고치기 시작하면 해당 칸의 에러를 지운다
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault() // 브라우저 기본 동작(새로고침) 막기
    const nextErrors = validatePractice(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(toPayload(values))
    } catch (err) {
      setSubmitError(err.message)
      setSubmitting(false)
    }
  }

  const minutesNum = Number(values.minutes)

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <p className="form__error" role="alert">
          저장에 실패했습니다: {submitError}
        </p>
      )}
      <FormField label="곡명 *" name="title" value={values.title} onChange={handleChange} error={errors.title} placeholder="예: 샤콘느 D단조 (BWV 1004)" />
      <FormField label="작곡가 *" name="composer" value={values.composer} onChange={handleChange} error={errors.composer} placeholder="예: 바흐 (부조니 편곡)" />
      <div className="form__row">
        <FormField label="연습 시간(분) *" name="minutes" type="number" min="1" max="600" value={values.minutes} onChange={handleChange} error={errors.minutes} />
        <FormField label="날짜 *" name="practiced_on" type="date" value={values.practiced_on} onChange={handleChange} error={errors.practiced_on} />
        <FormField label="진도" name="status" as="select" options={STATUS_OPTIONS} value={values.status} onChange={handleChange} />
      </div>
      {/* 입력값 변경 → 미리보기 변경 */}
      <p className="form__preview" aria-live="polite">
        {minutesNum > 0 ? `= ${formatMinutes(minutesNum)}` : '연습 시간을 입력하면 여기에 환산돼요.'}
      </p>
      <FormField label="메모" name="memo" as="textarea" value={values.memo} onChange={handleChange} error={errors.memo} placeholder="오늘 연습한 구간, 어려웠던 점 등" />
      <div className="form__actions">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={submitting}>
            취소
          </Button>
        )}
        <Button type="submit" loading={submitting}>
          {submitting ? '저장 중…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
