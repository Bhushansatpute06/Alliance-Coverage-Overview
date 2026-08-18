export default function StatusBadge({ status }) {
  const map = {
    ACTIVE: { label: 'ACTIVE', cls: 'badge active' },
    PENDING: { label: 'PENDING', cls: 'badge pending' },
    CLOSED: { label: 'CLOSED', cls: 'badge closed' },
    DECLINED: { label: 'DECLINED', cls: 'badge declined' }
  }
  const cfg = map[status] || map.CLOSED
  return <span className={cfg.cls}>{cfg.label}</span>
}
