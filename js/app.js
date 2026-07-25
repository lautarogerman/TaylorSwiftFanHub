// Navegación entre secciones e inicialización general del sitio.

function initNav() {
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.section;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".page").forEach((page) => {
        page.classList.toggle("active", page.id === target);
      });
    });
  });
}

function renderNews() {
  const grid = document.getElementById("newsGrid");
  const sorted = [...NEWS].sort((a, b) => new Date(b.date) - new Date(a.date));

  sorted.forEach((item) => {
    const card = document.createElement("div");
    card.className = "news-card";
    const date = new Date(item.date);
    card.innerHTML = `
      <span class="news-date">${date.toLocaleDateString()}</span>
      <h3></h3>
      <p></p>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer">Leer más &#8599;</a>
    `;
    card.querySelector("h3").textContent = item.title;
    card.querySelector("p").textContent = item.excerpt;
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initCarousel();
  initDiscography();
  initForum();
  initAuth();
  renderNews();
});
