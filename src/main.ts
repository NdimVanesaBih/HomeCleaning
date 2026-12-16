import './style.css'
const HamMenu = document.querySelector('#HamMenu');
const mobileNav = document.querySelector('#off-screen');
HamMenu?.addEventListener('click', () =>{
    HamMenu?.classList.toggle('active');
    mobileNav?.classList.toggle('hidden');
    mobileNav?.classList.toggle('column');
})