// src/App.js
import { renderRoute } from './router/router'
import { Navbar } from './components/navbar'

export function App() {
  const container = document.createElement('div')

  container.appendChild(Navbar())
  container.appendChild(renderRoute())

  return container
}
