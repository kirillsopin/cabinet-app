import { request } from './request'

export function loginRequest(username, password) {
  return request('/auth/login', {
    method: 'POST',
    body: { username, password, expiresInMins: 1 },
  })
}

export function getMe(token) {
  return request('/auth/me', { token })
}

export function refreshRequest(refreshToken) {
  return request('/auth/refresh', {
    method: 'POST',
    body: { refreshToken, expiresInMins: 1 },
  })
}
