import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    signIn(email.trim())
    navigate('/')
  }

  return (
    <section className="page auth-page">
      <Link to="/" className="text-link">
        ← Back to listings
      </Link>
      <div className="auth-card">
        <div>
          <h1>Welcome back</h1>
          <p className="muted">Sign in to save favorites and start tours.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="button primary">
            Sign in
          </button>
        </form>
        <p className="muted small">
          Demo only — no real account required.
        </p>
      </div>
    </section>
  )
}
