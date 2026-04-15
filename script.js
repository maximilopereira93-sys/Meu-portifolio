const projetos = [
  {
    titulo: "Projeto Social",
    descricao: "Projeto voltado para ajudar a comunidade através da tecnologia.",
    link: "#"
  },
  {
    titulo: "Sistema de Tarefas",
    descricao: "Aplicação web para organização de tarefas do dia a dia.",
    link: "#"
  },
  {
    titulo: "Portfólio Pessoal",
    descricao: "Site pessoal desenvolvido com HTML, CSS e JavaScript.",
    link: "#"
  }
];

function renderizarProjetos() {
  const container = document.getElementById("projetos-container");

  if (!container) return;

  projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${projeto.titulo}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank" class="btn">Ver Projeto</a>
    `;

    container.appendChild(card);
  });
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

function animacaoScroll() {
  const elementos = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  elementos.forEach(el => observer.observe(el));
}

function init() {
  renderizarProjetos();
  animacaoScroll();
}

init();