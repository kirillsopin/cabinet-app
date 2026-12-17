import { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'

export default function CartPage() {
  const { user, authRequest } = useAuth()
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function loadCart() {
      if (!user?.id) return
      try {
        const data = await authRequest(`/carts/user/${user.id}`)
        if (active) setCart(data.carts?.[0] || null)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    loadCart()
    return () => { active = false }
  }, [user?.id, authRequest])

  if (loading) return <div className="page-loading">Завантаження кошика...</div>

  return (
    <section className="page-container">
      <div className="page-heading"><span className="eyebrow">SHOPPING</span><h1 className="title is-2">Мій кошик</h1><p className="subtitle">Товари вашого облікового запису.</p></div>
      {error && <div className="notification is-danger is-light">{error}</div>}
      {!cart || !cart.products?.length ? <div className="box empty-state">🛒 Кошик порожній</div> : (
        <div className="box">
          <div className="table-container">
            <table className="table is-fullwidth is-hoverable">
              <thead><tr><th>Товар</th><th>Кількість</th><th>Ціна</th><th>Сума</th></tr></thead>
              <tbody>
                {cart.products.map(product => <tr key={product.id}>
                  <td><div className="cart-product"><img src={product.thumbnail} alt="" /><span>{product.title}</span></div></td>
                  <td>{product.quantity}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>${(product.total ?? product.price * product.quantity).toFixed(2)}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
          <div className="cart-total"><p>Разом: <strong>${Number(cart.total).toFixed(2)}</strong></p><p>Зі знижкою: <strong className="discount">${Number(cart.discountedTotal).toFixed(2)}</strong></p></div>
        </div>
      )}
    </section>
  )
}
