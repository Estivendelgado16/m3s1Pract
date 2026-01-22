// src/services/authService.js
import { login } from '../store/authStore'

export function loginUser(username, password) {
  // Simulación de API
  if (username === 'admin' && password === '1234') {
    login()
    return true
  }
  return false
}
