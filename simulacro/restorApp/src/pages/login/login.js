import './login.css'
import { navigate } from "../../router/routes"

export function Login() {
  setTimeout(() => {
    const btn = document.getElementById('btnIn')
    btn.addEventListener('click', (e) => {
      e.preventDefault()

      const user = document.getElementById('user').value
      const password = document.getElementById('password').value

      console.log("user:", user)
      console.log("password:", password)

      // login real
      if (user === "admin" && password === "1234") {
        console.log("Login correcto")
        navigate("/")   // <--- esto ahora funciona
      } else {
        console.log("Login incorrecto")
      }
    })
  })

  return`
   <div class="login-container">
    <h1 class="login-title">RestorApp Login</h1>
    <form class="login-form">
      <input id="user" type="text" placeholder="Usuario" required />
      <input id="password" type="password" placeholder="Contraseña" required />
      <button id="btnIn" type="submit">Entrar</button>
    </form>
  </div>
  `
}
