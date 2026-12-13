export default function SearchInput({ value, onChange, placeholder = '곡명 또는 작곡가 검색' }) {
  return (
    <input
      type="search"
      className="search"
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
