import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ListingPage from './pages/ListingPage'
import LoginPage from './pages/LoginPage'
import './styles.css'
import { useAuth } from './auth/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { user, signOut } = useAuth()

  return (
    <div className="app">
      <header className="top-bar">
        <div className="brand">
          <Link to="/">RoomWalk</Link>
          <span className="tagline">3D apartment tours</span>
        </div>
        <nav className="top-nav">
          <Link to="/">Listings</Link>
          {user ? (
            <button type="button" className="ghost" onClick={signOut}>
              Sign out
            </button>
          ) : (
            <Link className="ghost" to="/login">
              Sign in
            </Link>
          )}
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/listing/:id"
            element={
              <ProtectedRoute>
                <ListingPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
