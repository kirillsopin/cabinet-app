import { Link } from 'react-router'
import useAuth from '../hooks/useAuth'

export default function HomePage() {
  const { isAuth, user } = useAuth()
  return (
    <section className="hero-card">
      <div className="hero-copy">
        <span className="eyebrow">DUMMYJSON PERSONAL AREA</span>
        <h1 className="title is-2">Ваш особистий кабінет</h1>
        <p className="subtitle">Увійдіть до системи, переглядайте профіль, керуйте завданнями та перевіряйте свій кошик.</p>
        {isAuth
          ? <><p className="welcome">Вітаємо, {user?.firstName}!</p><Link className="button is-link is-medium" to="/profile">Відкрити профіль</Link></>
          : <Link className="button is-link is-medium" to="/login">Увійти в кабінет</Link>}
      </div>
      <div className="hero-art">👤</div>
    </section>
  )
}
