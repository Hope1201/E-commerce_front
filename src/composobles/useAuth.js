// src/composables/useAuth.js
import { reactive, readonly } from 'vue'
import { login as _login, register as _register } from '../stores/authService'

const state = reactive({
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),
})

function saveSession(token, user) {
  state.token = token
  state.user = user
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

function clearSession() {
  state.token = null
  state.user = null
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

async function login(credentials) { 
  const { data } = await _login(credentials)
  // backend only returns { token } – we’ll decode minimal info from it
  const jwtPayload = JSON.parse(atob(data.token.split('.')[1]))
  saveSession(data.token, { id: jwtPayload.userId, role: jwtPayload.role })
  console.log(jwtPayload)
}

async function register(payload) {
  // returns { message, user: { id, username, email, password, role } }
  return _register(payload)
}

export function useAuth() {
  return {
    state: readonly(state),
    login,
    register,
    logout: clearSession,
  }
}
