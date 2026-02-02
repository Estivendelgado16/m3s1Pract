import { authStore } from '../store/authStore.js'
import { LoginPage } from '../pages/Login.js'
import { TodoPage } from '../pages/Todo.js'


const routes = {
  '/': LoginPage,
  '/todo': TodoPage
}

export function router() {
  const path = window.location.pathname
  const app = document.getElementById('app')

  if (path === '/todo' && !authStore.isAuthenticated) {
    history.pushState({}, '', '/')
    app.innerHTML = LoginPage()
    return
  }

  const page = routes[path] || LoginPage
  app.innerHTML = page()
}
