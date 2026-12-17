import { Link } from 'react-router'

export default function NotFoundPage() {
  return <div className="not-found"><div className="not-found-number">404</div><h1 className="title is-3">Сторінку не знайдено</h1><p className="mb-5">Можливо, адресу введено неправильно.</p><Link to="/" className="button is-link">На головну</Link></div>
}
