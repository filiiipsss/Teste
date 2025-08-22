// Seleciona os botões e rankings
const tabButtons = document.querySelectorAll(".tab-btn");
const rankings = document.querySelectorAll(".ranking");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Remove "active" de todos
    tabButtons.forEach(btn => btn.classList.remove("active"));
    rankings.forEach(r => r.classList.remove("active"));

    // Ativa apenas o escolhido
    button.classList.add("active");
    document.getElementById(button.dataset.target).classList.add("active");
  });
});
