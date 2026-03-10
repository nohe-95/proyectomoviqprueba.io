const cards = document.querySelectorAll(".card");
const heroBg = document.getElementById("heroBg");
const title = document.getElementById("movieTitle");
const desc = document.getElementById("movieDesc");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    // quitar active de todos
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    // cambiar texto
    title.innerHTML = card.dataset.title.replace(" ", "<br>");
    desc.textContent = card.dataset.desc;

    // cambiar fondo
    heroBg.style.backgroundImage = `url("${card.dataset.bg}")`;
  });
});// JavaScript Document