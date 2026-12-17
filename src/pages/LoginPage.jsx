import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import useAuth from '../hooks/useAuth'

export default function LoginPage() {
  const { login, isAuth, loading, sessionMessage, setSessionMessage } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('emilys')
  const [password, setPassword] = useState('emilyspass')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuth && !loading) return <Navigate to="/profile" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Заповніть логін і пароль.')
      return
    }

    setSubmitting(true)
    try {
      await login(username.trim(), password)
      setSessionMessage('')
      const destination = location.state?.from?.pathname || '/profile'
      navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message || 'Не вдалося увійти.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-wrap">
      <form className="box login-box" onSubmit={handleSubmit}>
        <div className="login-icon">🔐</div>
        <h1 className="title is-3 has-text-centered">Вхід до кабінету</h1>
        <p className="has-text-grey has-text-centered mb-5">Введіть дані облікового запису DummyJSON</p>
        {sessionMessage && <div className="notification is-warning is-light">{sessionMessage}</div>}
        {error && <div className="notification is-danger is-light">{error}</div>}
        <div className="field">
          <label className="label">Логін</label>
          <div className="control"><input className="input" value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" /></div>
        </div>
        <div className="field">
          <label className="label">Пароль</label>
          <div className="control"><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" /></div>
        </div>
        <button className={`button is-link is-fullwidth is-medium ${submitting ? 'is-loading' : ''}`} disabled={submitting}>
          Увійти
        </button>
        <p className="help has-text-centered mt-4">Тест: emilys / emilyspass</p>
      </form>
    </div>
  )
}
