import { Link, NavLink, useNavigate } from 'react-router'
import useAuth from '../hooks/useAuth'

export default function Header() {
  const { user, isAuth, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar app-navbar" role="navigation">
      <div className="navbar-brand">
        <Link className="navbar-item brand" to="/">🔐 Мій кабінет</Link>
      </div>
      <div className="navbar-menu is-active">
        <div className="navbar-start">
          <NavLink className="navbar-item" to="/">Головна</NavLink>
          {isAuth && <>
            <NavLink className="navbar-item" to="/profile">Профіль</NavLink>
            <NavLink className="navbar-item" to="/todos">Мої завдання</NavLink>
            <NavLink className="navbar-item" to="/cart">Мій кошик</NavLink>
          </>}
        </div>
        <div className="navbar-end">
          {isAuth ? (
            <div className="navbar-item user-menu">
              <img className="avatar-small" src={user?.image} alt="Аватар" />
              <span>{user?.firstName} {user?.lastName}</span>
              <button className="button is-light is-small" onClick={handleLogout}>Вийти</button>
            </div>
          ) : (
            <div className="navbar-item"><Link className="button is-link" to="/login">Вхід</Link></div>
          )}
        </div>
      </div>
    </nav>
  )
}
