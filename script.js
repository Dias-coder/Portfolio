const anoElemento = document.querySelector("#ano-atual");
if (anoElemento) {
  anoElemento.textContent = new Date().getFullYear();
}
const formulario = document.querySelector(".form-contato");
const feedback = document.querySelector("#feedback-form");
if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const mensagem = document.querySelector("#mensagem").value.trim();
    if (!nome || !email || !mensagem) {
      feedback.style.color = "#dc2626";
      feedback.textContent = "Por favor, preencha todos os campos antes de enviar.";
      return;
    }
    feedback.style.color = "#15803d";
    feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada.`;
    formulario.reset();
  });
}
const linksMenu = document.querySelectorAll(".menu a");
linksMenu.forEach((link) => {
  link.addEventListener("click", () => {
    linksMenu.forEach((item) => item.classList.remove("ativo"));
    link.classList.add("ativo");
  });
});