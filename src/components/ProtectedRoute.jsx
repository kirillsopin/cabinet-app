import { Navigate, Outlet, useLocation } from 'react-router'
import useAuth from '../hooks/useAuth'

export default function ProtectedRoute() {
  const { isAuth, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="page-loading">Перевірка сесії...</div>
  if (!isAuth) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}
