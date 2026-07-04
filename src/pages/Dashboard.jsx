import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { fetchReferrals } from '../api/referrals'
import { formatDate, formatCurrency } from '../utils/format'

const ROWS_PER_PAGE = 10

export default function Dashboard() {
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [page, setPage] = useState(1)

  const [copiedField, setCopiedField] = useState('')

  const navigate = useNavigate()

  const loadReferrals = useCallback(async (searchTerm, sortOrder) => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchReferrals({ search: searchTerm, sort: sortOrder })
      setOverview(data)
      setPage(1)
    } catch (err) {
      setError(err.status ? `${err.message} (${err.status})` : err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Initial load
  useEffect(() => {
    loadReferrals('', 'desc')
  }, [loadReferrals])

  // Re-fetch whenever search or sort changes (debounce search a little)
  useEffect(() => {
    const timeout = setTimeout(() => {
      loadReferrals(search, sort)
    }, 300)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, sort])

  async function copyToClipboard(text, field) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(''), 1500)
    } catch {
      // Clipboard permissions can fail silently in some browsers; no-op.
    }
  }

  const referrals = overview?.referrals ?? []
  const metrics = overview?.metrics ?? []
  const serviceSummary = overview?.serviceSummary
  const referral = overview?.referral

  const totalEntries = referrals.length
  const totalPages = Math.max(1, Math.ceil(totalEntries / ROWS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE
  const pageRows = referrals.slice(startIndex, startIndex + ROWS_PER_PAGE)
  const from = totalEntries === 0 ? 0 : startIndex + 1
  const to = Math.min(startIndex + ROWS_PER_PAGE, totalEntries)

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-content">
        <h1>Referral Dashboard</h1>
        <p className="subtitle">Track your referrals, earnings, and partner activity in one<br/>place.</p>

        {loading && <p className="loading-state">Loading dashboard…</p>}
        {error && (
          <p className="error-state" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && overview && (
          <>
            <section className="overview" role="region" aria-label="Overview metrics">
              <h2>Overview</h2>
              <div className="overview-grid">
                {metrics.map((metric) => {
                  const icons = {
                    'Total Balance': '💰',
                    'Discount Percentage': '%',
                    'Total Referral': '🔗',
                    'Discount Amount': '💸',
                    'Commission Amount': '💵',
                    'Total Earning': '🪙',
                    'Commission Discount': '📉',
                    'Total Bank Transfer': '🔁',
                  }

                  return (
                    <div className="overview-card" key={metric.id}>
                      <span className="overview-icon" aria-hidden="true">
                        {icons[metric.label] || 'ℹ️'}
                      </span>
                      <span className="overview-value">{metric.value}</span>
                      <p className="overview-label">{metric.label}</p>
                    </div>
                  )
                })}
              </div>
            </section>

            {serviceSummary && (
              <section className="service-summary" aria-label="Service summary">
                <h2>Service summary</h2>
                <dl className="summary-grid">
                  <div>
                    <dt>Service</dt>
                    <dd>{serviceSummary.service}</dd>
                  </div>
                  <div>
                    <dt>Your Referrals</dt>
                    <dd>{serviceSummary.yourReferrals}</dd>
                  </div>
                  <div>
                    <dt>Active Referrals</dt>
                    <dd>{serviceSummary.activeReferrals}</dd>
                  </div>
                  <div>
                    <dt>Total Ref. Earnings</dt>
                    <dd>{serviceSummary.totalRefEarnings}</dd>
                  </div>
                </dl>
              </section>
            )}

            {referral && (
              <section className="share-referral" aria-label="Share referral">
                <h2>Refer friends and earn more</h2>
                <div className="share-field">
                  <label htmlFor="referral-link">Your Referral Link</label>
                  <div className="share-input-row">
                    <input id="referral-link" readOnly value={referral.link} />
                    <button type="button" onClick={() => copyToClipboard(referral.link, 'link')}>
                      Copy
                    </button>
                  </div>
                  {copiedField === 'link' && <span className="copied-hint">Copied!</span>}
                </div>
                <div className="share-field">
                  <label htmlFor="referral-code">Your Referral Code</label>
                  <div className="share-input-row">
                    <input id="referral-code" readOnly value={referral.code} />
                    <button type="button" onClick={() => copyToClipboard(referral.code, 'code')}>
                      Copy
                    </button>
                  </div>
                  {copiedField === 'code' && <span className="copied-hint">Copied!</span>}
                </div>
              </section>
            )}

            <section className="referrals-table-section">
              <div className="table-header">
                <h2>All referrals</h2>
              </div>
              <div className="table-controls">
                <div className="table-controls-left">
                  <label>
                    <span>Search</span>
                    <input
                      type="search"
                      placeholder="Name or service…"
                      aria-label="Search referrals"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </label>
                </div>
                <div className="table-controls-right">
                  <label>
                    Sort by date
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                      <option value="desc">Newest first</option>
                      <option value="asc">Oldest first</option>
                    </select>
                  </label>
                </div>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="empty-row">
                        No matching entries
                      </td>
                    </tr>
                  ) : (
                    pageRows.map((row) => (
                      <tr
                        key={row.id}
                        tabIndex={0}
                        className="referral-row"
                        onClick={() => navigate(`/referral/${row.id}`)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') navigate(`/referral/${row.id}`)
                        }}
                      >
                        <td>{row.name}</td>
                        <td>{row.serviceName}</td>
                        <td>{formatDate(row.date)}</td>
                        <td className="profit-value">{formatCurrency(row.profit)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="table-footer">
                <p>
                  Showing {from}–{to} of {totalEntries} entries
                </p>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => setPage((p) => p - 1)}
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={num === currentPage ? 'page-btn active' : 'page-btn'}
                        onClick={() => setPage(num)}
                      >
                        {num}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => setPage((p) => p + 1)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
