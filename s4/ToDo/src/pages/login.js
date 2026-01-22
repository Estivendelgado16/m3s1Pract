// src/pages/Login.js
import { loginUser } from '../services/authService'

export function Login() {
  const div = document.createElement('div')

  div.innerHTML = `
    <h1>Login</h1>
    <input id="user" placeholder="Usuario" />
    <input id="pass" type="password" placeholder="Contraseña" />
    <button>Entrar</button>
  `

  div.querySelector('button').addEventListener('click', () => {
    const user = div.querySelector('#user').value
    const pass = div.querySelector('#pass').value

    if (loginUser(user, pass)) {
      window.history.pushState({}, '', '/')
      window.location.reload()
    } else {
      alert('Credenciales incorrectas')
    }
  })

  return div
}
