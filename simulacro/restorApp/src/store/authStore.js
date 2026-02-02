export const store = {
  user: null,
  orders: []
}

export function setUser(user) {
  store.user = user
}

export function isLogged() {
  return !!store.user
}