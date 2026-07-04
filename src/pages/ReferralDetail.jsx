import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { fetchReferrals } from '../api/referrals'
import { formatDate, formatCurrency } from '../utils/format'

export default function ReferralDetail() {
  const { id } = useParams()
  const [referral, setReferral] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setNotFound(false)
      try {
        const data = await fetchReferrals({ id })
        // The single-referral response may be the row itself, or an entry
        // nested inside a `referrals` array — support both shapes.
        const row = Array.isArray(data?.referrals)
          ? data.referrals.find((r) => String(r.id) === String(id))
          : data

        if (!cancelled) {
          if (row && String(row.id) === String(id)) {
            setReferral(row)
          } else {
            setNotFound(true)
          }
        }
      } catch {
        if (!cancelled) setNotFound(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <div className="detail-page">
      <Navbar />

      <main className="detail-content">
        {loading && <p className="loading-state">Loading referral…</p>}

        {!loading && notFound && <h1>Referral not found</h1>}

        {!loading && !notFound && referral && (
          <>
            <Link to="/" className="back-link detail-back-link">
              ← Back to dashboard
            </Link>

            <div className="detail-header">
              <h1>Referral Details</h1>
              <p className="subtitle">Full information for this referral partner.</p>
            </div>

            <section className="detail-card">
              <div className="detail-card-heading">
                <h2>{referral.name}</h2>
                <span className="detail-badge">{referral.serviceName}</span>
              </div>

              <dl className="detail-list">
                <div>
                  <dt>Referral ID</dt>
                  <dd>{referral.id}</dd>
                </div>
                <div>
                  <dt>Service Name</dt>
                  <dd>{referral.serviceName}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{formatDate(referral.date)}</dd>
                </div>
                <div>
                  <dt>Profit</dt>
                  <dd>{formatCurrency(referral.profit)}</dd>
                </div>
              </dl>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
