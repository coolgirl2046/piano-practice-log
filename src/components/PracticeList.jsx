import PracticeCard from './PracticeCard'

export default function PracticeList({ practices }) {
  return (
    <ul className="grid">
      {practices.map((p) => (
        <li key={p.id}>
          <PracticeCard practice={p} />
        </li>
      ))}
    </ul>
  )
}
