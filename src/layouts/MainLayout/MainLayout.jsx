import { Outlet } from 'react-router'
import Header from '../../components/Header'

export default function MainLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content"><Outlet /></main>
      <footer className="footer app-footer">
        <div className="content has-text-centered">Особистий кабінет · React · DummyJSON</div>
      </footer>
    </div>
  )
}
