import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout/MainLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import TodosPage from './pages/TodosPage'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './components/ProtectedRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'profile', element: <ProfilePage /> },
          { path: 'todos', element: <TodosPage /> },
          { path: 'cart', element: <CartPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
