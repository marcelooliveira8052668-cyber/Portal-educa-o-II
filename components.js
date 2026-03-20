/**
 * PORTAL DA EDUCAÇÃO - Components
 * Injects navbar, footer, search overlay and scroll-top into every page
 */

const NAVBAR_HTML = `
<div id="reading-progress"></div>
<nav class="navbar" id="navbar">
  <div class="navbar-inner">
    <!-- Logo -->
    <a href="index.html" class="navbar-logo">
      <div class="logo-icon">🎓</div>
      <div class="logo-text">
        <span class="logo-main">Portal da Educação</span>
        <span class="logo-sub">Aprenda Tudo, em Todo Lugar</span>
      </div>
    </a>

    <!-- Nav Menu -->
    <ul class="nav-menu" id="nav-menu">
      <li class="nav-item">
        <a href="index.html" class="nav-link" data-lang="nav.home">Início</a>
      </li>
      <li class="nav-item">
        <a href="series.html" class="nav-link has-dropdown" data-lang="nav.series">
          Séries <i class="fas fa-chevron-down arrow"></i>
        </a>
        <div class="nav-dropdown">
          <a href="series.html#fundamental1"><i class="fas fa-star"></i> Fundamental I (1º-5º)</a>
          <a href="series.html#fundamental2"><i class="fas fa-book"></i> Fundamental II (6º-9º)</a>
          <a href="series.html#medio"><i class="fas fa-graduation-cap"></i> Ensino Médio (1º-3º)</a>
          <a href="enem.html"><i class="fas fa-trophy"></i> ENEM</a>
        </div>
      </li>
      <li class="nav-item">
        <a href="materias.html" class="nav-link has-dropdown" data-lang="nav.subjects">
          Matérias <i class="fas fa-chevron-down arrow"></i>
        </a>
        <div class="nav-dropdown">
          <a href="materias.html#matematica"><i class="fas fa-calculator"></i> Matemática</a>
          <a href="materias.html#portugues"><i class="fas fa-book-open"></i> Língua Portuguesa</a>
          <a href="materias.html#historia"><i class="fas fa-landmark"></i> História</a>
          <a href="materias.html#geografia"><i class="fas fa-globe-americas"></i> Geografia</a>
          <a href="materias.html#ciencias"><i class="fas fa-flask"></i> Ciências</a>
          <a href="materias.html#fisica"><i class="fas fa-atom"></i> Física</a>
          <a href="materias.html#quimica"><i class="fas fa-vial"></i> Química</a>
          <a href="materias.html#biologia"><i class="fas fa-dna"></i> Biologia</a>
          <a href="materias.html#ingles"><i class="fas fa-language"></i> Inglês</a>
        </div>
      </li>
      <li class="nav-item">
        <a href="videoaulas.html" class="nav-link has-dropdown" data-lang="nav.videos">
          Videoaulas <i class="fas fa-chevron-down arrow"></i>
        </a>
        <div class="nav-dropdown">
          <a href="videoaulas.html?filter=serie"><i class="fas fa-list"></i> Por Série</a>
          <a href="videoaulas.html?filter=materia"><i class="fas fa-tags"></i> Por Matéria</a>
          <a href="videoaulas.html?filter=views"><i class="fas fa-fire"></i> Mais Assistidas</a>
          <a href="videoaulas.html?filter=new"><i class="fas fa-clock"></i> Recentes</a>
        </div>
      </li>
      <li class="nav-item">
        <a href="exercicios.html" class="nav-link has-dropdown" data-lang="nav.exercises">
          Exercícios <i class="fas fa-chevron-down arrow"></i>
        </a>
        <div class="nav-dropdown">
          <a href="exercicios.html?dif=facil"><i class="fas fa-smile"></i> Fácil</a>
          <a href="exercicios.html?dif=medio"><i class="fas fa-meh"></i> Médio</a>
          <a href="exercicios.html?dif=dificil"><i class="fas fa-frown"></i> Difícil</a>
          <a href="exercicios.html?tipo=simulado"><i class="fas fa-clipboard-list"></i> Simulados</a>
        </div>
      </li>
      <li class="nav-item">
        <a href="provas.html" class="nav-link has-dropdown" data-lang="nav.exams">
          Provas <i class="fas fa-chevron-down arrow"></i>
        </a>
        <div class="nav-dropdown">
          <a href="provas.html?tipo=enem"><i class="fas fa-trophy"></i> ENEM</a>
          <a href="provas.html?tipo=vestibular"><i class="fas fa-university"></i> Vestibulares</a>
          <a href="provas.html?tipo=escola"><i class="fas fa-school"></i> Provas Escolares</a>
          <a href="provas.html?tipo=simulado"><i class="fas fa-clipboard-check"></i> Simulados</a>
        </div>
      </li>
      <li class="nav-item">
        <a href="enem.html" class="nav-link" data-lang="nav.enem">ENEM</a>
      </li>
      <li class="nav-item">
        <a href="english.html" class="nav-link" data-lang="nav.english">🇺🇸 English</a>
      </li>
    </ul>

    <!-- Actions -->
    <div class="nav-actions">
      <button class="nav-btn-icon" data-search-toggle title="Buscar">
        <i class="fas fa-search"></i>
      </button>
      <button class="lang-toggle" title="Trocar idioma">
        <i class="fas fa-globe"></i>
        <span>PT</span>
      </button>
      <a href="login.html"><button class="btn-login" data-lang="nav.login">Entrar</button></a>
      <a href="login.html#cadastro"><button class="btn-register" data-lang="nav.register">Cadastrar-se</button></a>
      <button class="nav-mobile-toggle" id="mobile-toggle" aria-label="Menu">
        <i class="fas fa-bars"></i>
      </button>
    </div>
  </div>
</nav>`;

const SEARCH_HTML = `
<div class="search-overlay" id="search-overlay">
  <button class="search-close" id="search-close"><i class="fas fa-times"></i></button>
  <div class="search-overlay-inner">
    <h3 class="search-overlay-title">O que você quer aprender hoje?</h3>
    <div class="search-overlay-input">
      <input type="text" placeholder="Ex: equações do 2º grau, fotossíntese, Segunda Guerra..." id="main-search-input">
      <button class="btn btn-red">
        <i class="fas fa-search"></i>
      </button>
    </div>
    <div style="margin-top:1.5rem; display:flex; gap:0.5rem; flex-wrap:wrap; justify-content:center;">
      <span style="color:rgba(255,255,255,0.5); font-size:0.85rem; width:100%; text-align:center; margin-bottom:0.5rem;">Buscas populares:</span>
      <button onclick="document.getElementById('main-search-input').value=this.textContent" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0.4rem 1rem;border-radius:20px;font-size:0.82rem;cursor:pointer;">Matemática Básica</button>
      <button onclick="document.getElementById('main-search-input').value=this.textContent" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0.4rem 1rem;border-radius:20px;font-size:0.82rem;cursor:pointer;">ENEM 2024</button>
      <button onclick="document.getElementById('main-search-input').value=this.textContent" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0.4rem 1rem;border-radius:20px;font-size:0.82rem;cursor:pointer;">Redação</button>
      <button onclick="document.getElementById('main-search-input').value=this.textContent" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0.4rem 1rem;border-radius:20px;font-size:0.82rem;cursor:pointer;">Funções</button>
      <button onclick="document.getElementById('main-search-input').value=this.textContent" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0.4rem 1rem;border-radius:20px;font-size:0.82rem;cursor:pointer;">Verbos em Inglês</button>
    </div>
  </div>
</div>`;

const SCROLL_TOP_HTML = `<button id="scroll-top" aria-label="Voltar ao topo"><i class="fas fa-chevron-up"></i></button>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <!-- Brand -->
      <div class="footer-brand">
        <div class="footer-logo">
          <div class="logo-icon">🎓</div>
          <span class="logo-text">Portal da Educação</span>
        </div>
        <p>A maior plataforma educacional gratuita do Brasil. Videoaulas, exercícios e provas para todas as séries do Ensino Fundamental ao ENEM.</p>
        <div class="footer-social">
          <a href="#" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" title="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" title="Facebook"><i class="fab fa-facebook"></i></a>
          <a href="#" title="Twitter/X"><i class="fab fa-x-twitter"></i></a>
          <a href="#" title="TikTok"><i class="fab fa-tiktok"></i></a>
        </div>
      </div>

      <!-- Links Rápidos -->
      <div class="footer-col">
        <h4>Links Rápidos</h4>
        <ul>
          <li><a href="index.html"><i class="fas fa-chevron-right"></i> Início</a></li>
          <li><a href="series.html"><i class="fas fa-chevron-right"></i> Séries</a></li>
          <li><a href="materias.html"><i class="fas fa-chevron-right"></i> Matérias</a></li>
          <li><a href="videoaulas.html"><i class="fas fa-chevron-right"></i> Videoaulas</a></li>
          <li><a href="exercicios.html"><i class="fas fa-chevron-right"></i> Exercícios</a></li>
          <li><a href="provas.html"><i class="fas fa-chevron-right"></i> Provas</a></li>
          <li><a href="enem.html"><i class="fas fa-chevron-right"></i> ENEM</a></li>
          <li><a href="english.html"><i class="fas fa-chevron-right"></i> English</a></li>
        </ul>
      </div>

      <!-- Matérias -->
      <div class="footer-col">
        <h4>Matérias</h4>
        <ul>
          <li><a href="materias.html#matematica"><i class="fas fa-chevron-right"></i> Matemática</a></li>
          <li><a href="materias.html#portugues"><i class="fas fa-chevron-right"></i> Língua Portuguesa</a></li>
          <li><a href="materias.html#historia"><i class="fas fa-chevron-right"></i> História</a></li>
          <li><a href="materias.html#fisica"><i class="fas fa-chevron-right"></i> Física</a></li>
          <li><a href="materias.html#quimica"><i class="fas fa-chevron-right"></i> Química</a></li>
          <li><a href="materias.html#biologia"><i class="fas fa-chevron-right"></i> Biologia</a></li>
          <li><a href="materias.html#ingles"><i class="fas fa-chevron-right"></i> Inglês</a></li>
          <li><a href="materias.html"><i class="fas fa-chevron-right"></i> Ver todas →</a></li>
        </ul>
      </div>

      <!-- Contato -->
      <div class="footer-col">
        <h4>Contato</h4>
        <div class="footer-contact-item">
          <i class="fas fa-envelope"></i>
          <span>contato@portaldaeducacao.com.br</span>
        </div>
        <div class="footer-contact-item">
          <i class="fas fa-phone"></i>
          <span>(11) 9 8765-4321</span>
        </div>
        <div class="footer-contact-item">
          <i class="fas fa-map-marker-alt"></i>
          <span>São Paulo, SP – Brasil</span>
        </div>
        <div class="footer-contact-item" style="margin-top:1rem;">
          <i class="fas fa-clock"></i>
          <span>Seg–Sex: 8h–20h<br>Sáb: 9h–15h</span>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2025 Portal da Educação. Todos os direitos reservados.</p>
      <div class="footer-bottom-links">
        <a href="#">Termos de Uso</a>
        <a href="#">Privacidade</a>
        <a href="#">Cookies</a>
        <a href="#">Acessibilidade</a>
      </div>
    </div>
  </div>
</footer>`;

// Inject components on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Inject navbar before first element
  const body = document.body;
  const firstChild = body.firstChild;

  const navbarDiv = document.createElement('div');
  navbarDiv.innerHTML = NAVBAR_HTML;
  body.insertBefore(navbarDiv.firstElementChild, firstChild);
  body.insertBefore(navbarDiv.firstElementChild || navbarDiv, firstChild);

  // Reading progress
  const progressBar = document.createElement('div');
  progressBar.innerHTML = '<div id="reading-progress"></div>';
  body.insertBefore(progressBar.firstElementChild, body.firstChild);

  // Inject search
  const searchDiv = document.createElement('div');
  searchDiv.innerHTML = SEARCH_HTML;
  body.appendChild(searchDiv.firstElementChild);

  // Inject scroll-top
  const scrollDiv = document.createElement('div');
  scrollDiv.innerHTML = SCROLL_TOP_HTML;
  body.appendChild(scrollDiv.firstElementChild);

  // Inject footer (before end of body)
  const footerDiv = document.createElement('div');
  footerDiv.innerHTML = FOOTER_HTML;
  body.appendChild(footerDiv.firstElementChild);
});
