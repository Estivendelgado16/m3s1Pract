// src/pages/Login.js
import { login } from '../services/authService.js'
import { router } from '../router/index.js'

export function LoginPage() {
  setTimeout(() => {
    document.getElementById('loginForm')
      .addEventListener('submit', (e) => {
        e.preventDefault()

        const user = e.target.user.value
        const pass = e.target.pass.value

        const success = login(user, pass)

        if (success) {
          history.pushState({}, '', '/todo')
          router()
        } else {
          alert('Credenciales incorrectas')
        }
      })
  })

  return `
    <h1>Login</h1>
    <form id="loginForm">
      <input name="user" placeholder="usuario" />
      <input name="pass" type="password" placeholder="password" />
      <button>Entrar</button>
    </form>
  `
}
