// Converts an ISO date (YYYY-MM-DD) into the dashboard's display format (YYYY/MM/DD)
export function formatDate(isoDate) {
  if (!isoDate) return ''
  return isoDate.split('-').join('/')
}

// Formats a number as USD currency with no decimal digits, en-US style (e.g. $1,234)
export function formatCurrency(amount) {
  if (amount === null || amount === undefined) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}
