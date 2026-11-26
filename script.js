
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
    --preto: #101010;
    --cinza: #1b1b1b;
    --branco: #ffffff;
    --rosa: #F2E4E5;
    --rosa-suave: #D8BFC2;
    --cinza-claro: #b5b5b5;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    background: var(--preto);
    color: var(--branco);
    font-family: 'DM Sans', sans-serif;
}

/* CABEÇALHO */

header {
    width: 100%;
    padding: 22px 8%;
    background: rgba(16, 16, 16, 0.96);
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    border-bottom: 1px solid rgba(242,228,229,0.12);
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    color: var(--rosa);
    text-decoration: none;
    letter-spacing: 3px;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 35px;
}

nav ul li a {
    color: var(--branco);
    text-decoration: none;
    font-size: 14px;
    transition: 0.3s;
}

nav ul li a:hover {
    color: var(--rosa);
}

.btn-agendar {
    background: var(--rosa);
    color: var(--preto);
    text-decoration: none;
    padding: 13px 23px;
    border-radius: 4px;
    font-weight: 700;
    font-size: 13px;
    transition: 0.3s;
}

.btn-agendar:hover {
    background: var(--rosa-suave);
    transform: translateY(-3px);
}

/* BOTÃO MENU MOBILE */

.menu-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
}

.menu-toggle span {
    display: block;
    width: 25px;
    height: 2px;
    background: var(--rosa);
    margin: 6px 0;
    transition: 0.3s;
}

/* INÍCIO */

#inicio {
    min-height: 100vh;
    padding: 180px 8% 100px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;

    background:
        linear-gradient(
            90deg,
            rgba(0,0,0,0.90),
            rgba(0,0,0,0.35)
        ),
        url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600')
        center/cover no-repeat;
}

.subtitulo {
    color: var(--rosa);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 4px;
    margin-bottom: 20px;
    display: block;
}

#inicio h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(45px, 7vw, 85px);
    max-width: 750px;
    line-height: 1.1;
    margin-bottom: 25px;
}

#inicio p {
    color: var(--cinza-claro);
    font-size: 18px;
    line-height: 1.7;
    max-width: 500px;
    margin-bottom: 35px;
}

.btn-principal {
    display: inline-block;
    background: var(--rosa);
    color: var(--preto);
    text-decoration: none;
    padding: 16px 30px;
    font-weight: 700;
    border-radius: 4px;
    transition: 0.3s;
}

.btn-principal:hover {
    background: var(--rosa-suave);
    transform: translateY(-4px);
}

/* SOBRE */

#sobre {
    background: var(--cinza);
    padding: 110px 8%;
    scroll-margin-top: 85px;
}

.sobre-conteudo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 70px;
}

.sobre-texto {
    flex: 1;
}

.sobre-texto h2 {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    line-height: 1.2;
    color: var(--rosa);
    margin-bottom: 25px;
}

.sobre-texto p {
    color: var(--cinza-claro);
    font-size: 16px;
    line-height: 1.9;
    margin-bottom: 25px;
}

.btn-secundario {
    color: var(--rosa);
    text-decoration: none;
    border: 1px solid var(--rosa);
    padding: 14px 25px;
    display: inline-block;
    transition: 0.3s;
}

.btn-secundario:hover {
    background: var(--rosa);
    color: var(--preto);
}

.sobre-imagem {
    flex: 1;
}

.sobre-imagem img {
    width: 100%;
    height: 470px;
    object-fit: cover;
    border-radius: 5px;
}

/* SERVIÇOS */

#servicos {
    padding: 110px 8%;
    text-align: center;
    scroll-margin-top: 85px;
}

#servicos h2,
#contato h2 {
    font-family: 'Playfair Display', serif;
    font-size: 45px;
    color: var(--rosa);
    margin-bottom: 20px;
}

.servicos-descricao {
    color: var(--cinza-claro);
    margin-bottom: 50px;
}

.servicos-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    text-align: left;
}

.servico-card {
    background: var(--cinza);
    border: 1px solid rgba(242, 228, 229, 0.10);
    overflow: hidden;
    border-radius: 6px;
    transition: 0.3s ease;
    min-height: 175px;
    display: flex;
    align-items: center;
}

.servico-card:hover {
    transform: translateY(-8px);
    border-color: var(--rosa-suave);
    background: #222020;
}

.servico-info {
    padding: 30px;
    position: relative;
}

.servico-info::before {
    content: "";
    display: block;
    width: 35px;
    height: 2px;
    background: var(--rosa-suave);
    margin-bottom: 18px;
}

.servico-info h3 {
    color: var(--rosa);
    font-family: 'Playfair Display', serif;
    font-size: 25px;
    margin-bottom: 12px;
}

.servico-info p {
    color: var(--cinza-claro);
    font-size: 14px;
    line-height: 1.7;
}

/* CONTATO */

#contato {
    padding: 110px 8%;
    background: var(--cinza);
    text-align: center;
    scroll-margin-top: 85px;
}

#contato h2 {
    max-width: 700px;
    margin: 0 auto 25px;
}

#contato p {
    color: var(--cinza-claro);
    margin: 0 auto 25px;
    line-height: 1.7;
}

#contato .btn-principal {
    margin-bottom: 35px;
}

#contato .btn-secundario {
    margin-top: 10px;
}

/* RODAPÉ */

footer {
    background: #080808;
    padding: 35px 8%;
    text-align: center;
}

footer .logo {
    display: inline-block;
    margin-bottom: 15px;
}

footer p {
    color: var(--cinza-claro);
    font-size: 13px;
}

/* ANIMAÇÕES */

.reveal {
    opacity: 0;
    transform: translateY(35px);
    transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.active {
    opacity: 1;
    transform: translateY(0);
}

/* RESPONSIVIDADE */

@media (max-width: 900px) {
    .servicos-container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {

    header {
        padding: 18px 5%;
    }

    nav {
        position: relative;
    }

    .menu-toggle {
        display: block;
        order: 3;
    }

    .btn-agendar {
        margin-left: auto;
        margin-right: 12px;
        padding: 11px 15px;
        font-size: 12px;
    }

    nav ul {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 25px;

        position: absolute;
        top: calc(100% + 19px);
        left: -5.56%;
        width: 111.12%;

        background: var(--cinza);
        padding: 30px 20px;

        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: 0.3s;
    }

    nav ul.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    nav ul li a {
        font-size: 16px;
    }

    .menu-toggle.open span:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }

    .menu-toggle.open span:nth-child(2) {
        opacity: 0;
    }

    .menu-toggle.open span:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }

    #inicio {
        padding: 150px 7% 80px;
        background-position: center;
    }

    #inicio h1 {
        font-size: 48px;
    }

    #sobre {
        padding: 75px 7%;
    }

    .sobre-conteudo {
        flex-direction: column;
        gap: 35px;
    }

    .sobre-texto h2 {
        font-size: 36px;
    }

    .sobre-imagem img {
        height: 350px;
    }

    #servicos {
        padding: 75px 7%;
    }

    #servicos h2,
    #contato h2 {
        font-size: 35px;
    }

    .servicos-container {
        grid-template-columns: 1fr;
    }

    .servico-card {
        min-height: 150px;
    }

    .servico-info {
        padding: 25px;
    }

    #contato {
        padding: 75px 7%;
    }
}

/* ACESSIBILIDADE: REDUZIR MOVIMENTO */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
    }

    .reveal {
        opacity: 1;
        transform: none;
    }
}
