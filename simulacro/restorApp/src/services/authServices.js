import { api } from '../services/api'

export function login(user, password) {
  return api(`/users?email=${user}&password=${password}`)
}
