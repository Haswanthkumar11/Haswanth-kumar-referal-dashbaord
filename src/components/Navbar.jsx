import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

export default function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand" aria-label="Go to dashboard home">
        Go Business
      </Link>

      <div className="navbar-actions">
        <button type="button" className="trial-btn" onClick={() => navigate('/') }>
          Try for free
        </button>
        <button type="button" className="logout-btn" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </header>
  )
}
