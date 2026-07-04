import Cookies from 'js-cookie'

const REFERRALS_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'

// Builds and fires a GET request against the referrals endpoint.
// params can include: search, sort, id
export async function fetchReferrals(params = {}) {
  const token = Cookies.get('jwt_token')
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value)
    }
  })

  const url = query.toString() ? `${REFERRALS_URL}?${query.toString()}` : REFERRALS_URL

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const responseJson = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message = responseJson.message || 'Failed to load referrals'
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  // The spec says the payload's fields (metrics, serviceSummary, referral,
  // referrals) may sit either under `data` or directly on the root object.
  return responseJson.data ?? responseJson
}
