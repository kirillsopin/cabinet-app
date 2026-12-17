import useAuth from '../hooks/useAuth'

export default function ProfilePage() {
  const { user } = useAuth()
  if (!user) return <div className="page-loading">Завантаження профілю...</div>

  const fields = [
    ['Ім’я', user.firstName], ['Прізвище', user.lastName], ['Email', user.email],
    ['Телефон', user.phone], ['Вік', user.age], ['Стать', user.gender],
    ['Логін', user.username], ['Університет', user.university || '—'],
  ]

  return (
    <section className="page-container">
      <div className="page-heading"><span className="eyebrow">ACCOUNT</span><h1 className="title is-2">Мій профіль</h1><p className="subtitle">Особиста інформація з DummyJSON</p></div>
      <div className="box profile-card">
        <div className="profile-top">
          <img className="profile-avatar" src={user.image} alt="Фото користувача" />
          <div><h2 className="title is-4">{user.firstName} {user.lastName}</h2><p className="has-text-grey">{user.email}</p><span className="tag is-success is-light mt-2">Авторизований користувач</span></div>
        </div>
        <div className="profile-grid">
          {fields.map(([label, value]) => <div className="profile-field" key={label}><span>{label}</span><strong>{value ?? '—'}</strong></div>)}
        </div>
      </div>
    </section>
  )
}
