// src/store/authStore.js
let authenticated = false

export function login() {
  authenticated = true
}

export function logout() {
  authenticated = false
}

export function isAuthenticated() {
  return authenticated
}
