import { useEffect, useMemo, useState } from 'react'
import useAuth from '../hooks/useAuth'

export default function TodosPage() {
  const { user, authRequest } = useAuth()
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      if (!user?.id) return
      setLoading(true)
      try {
        const data = await authRequest(`/todos/user/${user.id}`)
        if (active) setTodos(data.todos || [])
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [user?.id, authRequest])

  const completedCount = todos.filter(todo => todo.completed).length
  const filteredTodos = useMemo(() => todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'done') return todo.completed
    return true
  }), [todos, filter])

  function toggleTodo(id) {
    setTodos(previous => previous.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  async function handleAdd(event) {
    event.preventDefault()
    if (!newTodo.trim() || !user?.id) return
    setAdding(true)
    setError('')
    try {
      const created = await authRequest('/todos/add', {
        method: 'POST',
        body: { todo: newTodo.trim(), completed: false, userId: user.id },
      })
      setTodos(previous => [{ ...created, id: Date.now() }, ...previous])
      setNewTodo('')
    } catch (err) {
      setError(err.message)
    } finally {
      setAdding(false)
    }
  }

  if (loading) return <div className="page-loading">Завантаження завдань...</div>

  return (
    <section className="page-container">
      <div className="page-heading"><span className="eyebrow">MY TASKS</span><h1 className="title is-2">Мої завдання</h1><p className="subtitle">Плануйте справи та відстежуйте виконання.</p></div>
      <div className="stats-row">
        <div className="stat-card"><span>Усього завдань</span><strong>{todos.length}</strong></div>
        <div className="stat-card"><span>Виконано</span><strong>{completedCount}</strong></div>
        <div className="stat-card"><span>Залишилось</span><strong>{todos.length - completedCount}</strong></div>
      </div>
      <div className="box">
        <form className="add-todo" onSubmit={handleAdd}>
          <input className="input" value={newTodo} onChange={e => setNewTodo(e.target.value)} placeholder="Нове завдання..." />
          <button className={`button is-link ${adding ? 'is-loading' : ''}`} disabled={adding || !newTodo.trim()}>Додати</button>
        </form>
        <div className="filter-row">
          <button className={`button is-small ${filter === 'all' ? 'is-link' : 'is-light'}`} onClick={() => setFilter('all')}>Усі</button>
          <button className={`button is-small ${filter === 'active' ? 'is-link' : 'is-light'}`} onClick={() => setFilter('active')}>Активні</button>
          <button className={`button is-small ${filter === 'done' ? 'is-link' : 'is-light'}`} onClick={() => setFilter('done')}>Виконані</button>
          <span className="has-text-grey ml-auto">Виконано {completedCount} з {todos.length}</span>
        </div>
        {error && <div className="notification is-danger is-light">{error}</div>}
        {filteredTodos.length === 0 ? <p className="empty-state">Завдань у цій категорії немає.</p> : (
          <div className="todo-list">
            {filteredTodos.map(todo => (
              <label className={`todo-item ${todo.completed ? 'is-completed' : ''}`} key={todo.id}>
                <input type="checkbox" checked={Boolean(todo.completed)} onChange={() => toggleTodo(todo.id)} />
                <span>{todo.todo}</span>
                <small>{todo.completed ? 'Виконано' : 'Активне'}</small>
              </label>
            ))}
          </div>
        )}
      </div>
      <p className="help">DummyJSON демонструє створення завдань, але не зберігає зміни на сервері. Стан оновлюється в застосунку.</p>
    </section>
  )
}
