document.addEventListener("DOMContentLoaded", () => {
  carregarMenu();

  document.querySelectorAll("[data-href]").forEach(el => {
    el.addEventListener("click", () => window.open(el.dataset.href, "_blank", "noopener"));
  });
  
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.innerHTML = `
    <button class="lightbox-close" aria-label="Fechar relíquia">&times;</button>
    <button class="lightbox-nav lightbox-prev" aria-label="Imagem anterior">&#8249;</button>
    <img src="" alt="">
    <button class="lightbox-nav lightbox-next" aria-label="Próxima imagem">&#8250;</button>
    <span class="lightbox-contador"></span>
  `;
  document.body.appendChild(overlay);

  const lightboxImg = overlay.querySelector("img");
  const lightboxClose = overlay.querySelector(".lightbox-close");
  const btnPrev = overlay.querySelector(".lightbox-prev");
  const btnNext = overlay.querySelector(".lightbox-next");
  const contador = overlay.querySelector(".lightbox-contador");
  let galeria = [];
  let indice = 0;
  let altBase = "Relíquia";

  function mostrarImagem() {
    lightboxImg.src = galeria[indice];
    lightboxImg.alt = galeria.length > 1 ? `${altBase} (${indice + 1} de ${galeria.length})` : altBase;
    const varias = galeria.length > 1;
    btnPrev.hidden = btnNext.hidden = contador.hidden = !varias;
    contador.textContent = `${indice + 1} / ${galeria.length}`;
  }

  function abrirLightbox(imagens, alt) {
    galeria = imagens;
    indice = 0;
    altBase = alt || "Relíquia";
    mostrarImagem();
    overlay.classList.add("ativo");
    document.body.style.overflow = "hidden";
  }

  function navegar(passo) {
    if (galeria.length < 2) return;
    indice = (indice + passo + galeria.length) % galeria.length;
    mostrarImagem();
  }

  function fecharLightbox() {
    overlay.classList.remove("ativo");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".card-img-wrap img").forEach(img => {
    img.addEventListener("click", () => {
      const imagens = img.dataset.galeria ? img.dataset.galeria.split("|") : [img.getAttribute("src")];
      abrirLightbox(imagens, img.alt);
    });
  });

  btnPrev.addEventListener("click", () => navegar(-1));
  btnNext.addEventListener("click", () => navegar(1));
  lightboxClose.addEventListener("click", fecharLightbox);
  overlay.addEventListener("click", e => {
    if (e.target === overlay) fecharLightbox();
  });
  document.addEventListener("keydown", e => {
    if (!overlay.classList.contains("ativo")) return;
    if (e.key === "Escape") fecharLightbox();
    if (e.key === "ArrowLeft") navegar(-1);
    if (e.key === "ArrowRight") navegar(1);
  });

  iniciarFiltros();
});

function iniciarFiltros() {
  const botoes = document.querySelectorAll(".filtro");
  if (!botoes.length) return;
  const cards = document.querySelectorAll("[data-tipo]");
  const grupos = document.querySelectorAll(".grupo-projetos");
  const vazio = document.querySelector(".filtro-vazio");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      const filtro = botao.dataset.filtro;
      botoes.forEach(b => {
        const ativo = b === botao;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-pressed", String(ativo));
      });

      cards.forEach(card => {
        const tipos = card.dataset.tipo.split(" ");
        card.hidden = filtro !== "todos" && !tipos.includes(filtro);
      });

      let algumVisivel = false;
      grupos.forEach(grupo => {
        const visivel = [...grupo.querySelectorAll("[data-tipo]")].some(c => !c.hidden);
        grupo.hidden = !visivel;
        algumVisivel = algumVisivel || visivel;
      });
      if (vazio) vazio.hidden = algumVisivel;
    });
  });
}

function carregarMenu() {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  const menuHTML = `
  <header>
    <nav aria-label="Navegação principal">
      <a href="index.html" class="nav-logo" aria-label="Status do personagem">AC</a>
      <ul>
        <li><a href="index.html" class="${paginaAtual === "index.html" || paginaAtual === "" ? "active" : ""}">Status</a></li>
        <li><a href="Experiencias.html" class="${paginaAtual === "Experiencias.html" ? "active" : ""}">Batalhas</a></li>
        <li><a href="Atividades.html" class="${paginaAtual === "Atividades.html" ? "active" : ""}">Relíquias</a></li>
        <li><a href="Contato.html" class="${paginaAtual === "Contato.html" ? "active" : ""}">Santuário</a></li>
      </ul>
    </nav>
  </header>`;
  document.body.insertAdjacentHTML("afterbegin", menuHTML);
}
