import { useEffect, useState, useCallback } from 'react'
import { getCoverageOverview } from '../api/coverageApi'
import StatusBadge from '../components/StatusBadge.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'

const TYPE_ICON = { AUTO: '🚗', HOME: '🏠', HEALTH: '❤️', LIFE: '🌿' }

export default function CoverageOverview({ userId }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedId, setExpandedId] = useState(null)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    getCoverageOverview(userId)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [userId])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader label="Fetching your coverage…" />
  if (error) return <ErrorState message={error} onRetry={load} />
  if (!data) return null

  return (
    <div className="scroll-page">
      <div className="page-title">Coverage Overview</div>

      <div className="hero-card">
        <div className="hero-blob" />
        <div className="hero-eyebrow">YOU'RE COVERED</div>
        <div className="hero-headline">{data.totalActivePolicies} active policies</div>
        <div className="hero-sub">
          ₹{Number(data.totalMonthlyPremium).toLocaleString('en-IN')} / month total premium
        </div>
      </div>

      <div className="section-head">
        <span>Your Policies</span>
      </div>

      <div className="policy-list">
        {data.policies.map((policy) => {
          const isOpen = expandedId === policy.id
          return (
            <div className="policy-card" key={policy.id}>
              <button
                className="policy-row"
                onClick={() => setExpandedId(isOpen ? null : policy.id)}
              >
                <div className="policy-left">
                  <div className={`policy-icon icon-${policy.type.toLowerCase()}`}>
                    {TYPE_ICON[policy.type] || '📄'}
                  </div>
                  <div>
                    <div className="policy-title">{policy.title}</div>
                    <div className="policy-number">{policy.policyNumber}</div>
                  </div>
                </div>
                <div className="policy-right">
                  <StatusBadge status={policy.status} />
                  <span className="chevron">{isOpen ? '︿' : '﹀'}</span>
                </div>
              </button>

              {isOpen && (
                <div className="policy-detail">
                  <div className="detail-grid">
                    {policy.coverageItems.map((item, idx) => (
                      <div className="detail-row" key={idx}>
                        <span className="detail-label">{item.label}</span>
                        <span className="detail-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="detail-footer">
                    <span>Premium: ₹{Number(policy.premiumAmount).toLocaleString('en-IN')}/mo</span>
                    <span>Renews {policy.renewalDate}</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
