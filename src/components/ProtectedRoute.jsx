import { Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'

// Guards a route: renders its children only when a jwt_token cookie exists,
// otherwise bounces the visitor to /login.
export default function ProtectedRoute({ children }) {
  const token = Cookies.get('jwt_token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}
