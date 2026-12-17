import { request } from './request'

export function getUserTodos(userId, token) {
  return request(`/todos/user/${userId}`, { token })
}

export function addTodo(todo, userId, token) {
  return request('/todos/add', {
    method: 'POST',
    token,
    body: { todo, completed: false, userId },
  })
}

export function getUserCarts(userId, token) {
  return request(`/carts/user/${userId}`, { token })
}
