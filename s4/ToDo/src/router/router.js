// src/router/router.js
import { Login } from '../pages/login'
import { Home } from '../pages/home'

import { isAuthenticated } from '../store/authStore'

export function renderRoute() {
  const path = window.location.pathname
  const container = document.createElement('div')

  if (path === '/' && isAuthenticated()) {
    container.appendChild(Home())
  } else if (path === '/login') {
    container.appendChild(Login())
  }

  return container
}
