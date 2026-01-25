// src/services/authService.js
import { authStore } from "../store/authStore.js";

export function login(username, password) {
  if (username === 'admin' && password === '1234') {
    authStore.isAuthenticated = true
    authStore.user = { name: username}
    return true
  }
  return false
}

export function logout() {
  authStore.isAuthenticated = false
  authStore.user = null
}