let btnMenuMob = document.querySelector('#btn-menu-mob') //# para id
let line1 = document.querySelector('.line-menumob-1') // . para classe
let line2 = document.querySelector('.line-menumob-2') // . para classe
let menuMobile = document.querySelector('#menu-mobile')
let body = document.querySelector('body')

btnMenuMob.addEventListener("click", ()=> {
    line1.classList.toggle('ativo1')
    line2.classList.toggle('ativo2')

    menuMobile.classList.toggle('abrir')

    body.classList.toggle('no-overflow')
}) //cria função ao clicar 

// ! Função para fechar menu ao clicar no link

const linksMenu = document.querySelectorAll('#menu-mobile nav a')

linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        // Remove as classes de "menu aberto"
        line1.classList.remove('ativo1')
        line2.classList.remove('ativo2')
        menuMobile.classList.remove('abrir')
        body.classList.remove('no-overflow')
    })
})