import { STATUS_OPTIONS } from '../lib/practice'

// 부모가 가진 상태(value)를 보여주고, 클릭하면 onChange로 부모에게 알린다 (상태 끌어올리기)
export default function StatusFilter({ value, onChange }) {
  const options = [{ value: 'all', label: '전체' }, ...STATUS_OPTIONS]
  return (
    <div className="filter" role="group" aria-label="진도 상태 필터">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={`filter__btn${value === o.value ? ' is-active' : ''}`}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
