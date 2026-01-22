const API_BASE = 'http://localhost:8000/api/auth'

type LoginResponse = {
  user: any
  access: string
  refresh: string
}

function saveTokens(access: string, refresh: string) {
  localStorage.setItem('access_token', access)
  localStorage.setItem('refresh_token', refresh)
}

function clearTokens() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  localStorage.removeItem('user')
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw data
  }

  const data: LoginResponse = await res.json()
  saveTokens(data.access, data.refresh)
  localStorage.setItem('user', JSON.stringify(data.user))
  return data.user
}

export async function register(payload: { email: string; username: string; password: string; password_confirm: string }) {
  const res = await fetch(`${API_BASE}/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw data
  }

  const data: LoginResponse = await res.json()
  saveTokens(data.access, data.refresh)
  localStorage.setItem('user', JSON.stringify(data.user))
  return data.user
}

export function logout() {
  clearTokens()
}

export function getStoredUser() {
  const s = localStorage.getItem('user')
  return s ? JSON.parse(s) : null
}

export function getAccessToken() {
  return localStorage.getItem('access_token')
}

export async function refreshAccessToken() {
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) return null
  try {
    const res = await fetch(`${API_BASE}/token/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    })
    if (!res.ok) return null
    const data = await res.json()
    if (data.access) {
      localStorage.setItem('access_token', data.access)
      return data.access
    }
    return null
  } catch (err) {
    return null
  }
}

// fetch wrapper that injects Authorization header and attempts refresh on 401
export async function fetchWithAuth(input: RequestInfo, init: RequestInit = {}) {
  const token = getAccessToken()
  const headers = new Headers(init.headers || {})
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const res = await fetch(input, { ...init, headers })
  if (res.status === 401) {
    // try refresh
    const newToken = await refreshAccessToken()
    if (newToken) {
      headers.set('Authorization', `Bearer ${newToken}`)
      return fetch(input, { ...init, headers })
    }
    // fallback
    logout()
  }
  return res
}

export async function fetchCurrentUser() {
  const res = await fetchWithAuth(`${API_BASE}/user/`, { method: 'GET' })
  if (!res) throw new Error('Not authenticated')
  if (!res.ok) throw await res.json()
  return res.json()
}

export default {
  login,
  register,
  logout,
  getStoredUser,
  getAccessToken,
  refreshAccessToken,
  fetchWithAuth,
  fetchCurrentUser,
}
