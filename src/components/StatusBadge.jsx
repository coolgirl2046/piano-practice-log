import { statusLabel } from '../lib/practice'

export default function StatusBadge({ status }) {
  return <span className={`badge badge--${status}`}>{statusLabel(status)}</span>
}
