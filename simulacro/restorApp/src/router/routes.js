import  Home  from "../pages/home/home.js";
import { Login } from "../pages/login/login.js";
import { Orders } from "../pages/orders/orders.js";
import { Profile } from "../pages/profile/profile.js";


const routes = {
    '/': Home,
    '/login': Login,
    '/orders': Orders,
    '/profile': Profile

}

export function router() {
    const path = window.location.pathname
    const page = routes[path] || Home 

    document.getElementById('app').innerHTML = page()
}

export function navigate(path) {
    window.history.pushState({}, '', path)
    router()
}

window.addEventListener('popstate', router)