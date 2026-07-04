const AUTH_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

// Signs a user in. Always resolves to { ok, token?, message? } so the
// caller doesn't need to know about fetch/HTTP details.
export async function signIn(email, password) {
  const response = await fetch(AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const responseJson = await response.json()

  if (!response.ok) {
    return { ok: false, message: responseJson.message || 'Invalid email or password' }
  }

  return { ok: true, token: responseJson.data.token }
}
