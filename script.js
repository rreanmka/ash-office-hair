
// MENU MOBILE

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {

    const menuAberto = navLinks.classList.toggle('open');

    menuToggle.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', menuAberto);

    menuToggle.setAttribute(
        'aria-label',
        menuAberto ? 'Fechar menu' : 'Abrir menu'
    );

});

// FECHAR MENU AO CLICAR EM UM LINK

const linksMenu = document.querySelectorAll('.nav-links a');

linksMenu.forEach(link => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');

    });

});

// ANIMAÇÕES AO ROLAR A PÁGINA

const elementos = document.querySelectorAll('.reveal');

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add('active');

            observador.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach(elemento => {
    observador.observe(elemento);
});
