import './header.css'
import { navigate } from "../../router/routes";

export default function Header() {
    document.addEventListener('DOMContentLoaded', ()=>{
        document.getElementById('home').onclick = () => navigate('/')
        document.getElementById('orders').onclick = () => navigate('/orders')
        document.getElementById('profile').onclick = () => navigate('/profile')

    })



    return`
    <header class="contHeader">
        <div><h1>restorApp</h1></div>
        <div class="contLinks">
            <nav>
                <ul><a id="home" hrf="/" data-link>Home</a></ul>
                <ul><a id="orders"  hrf="/orders" data-link>Orders</a></ul>
                <ul><a id="profile" hrf="/profile" data-link>Profile</a></ul>
            </nav>
        </div>
    </header>
    `
}