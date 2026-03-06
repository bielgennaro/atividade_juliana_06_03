const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

function showMessage(text, type) {
  message.textContent = text;
  message.classList.remove("success", "error");
  message.classList.add(type);
}

function clearErrors() {
  const fields = form.querySelectorAll("input, select, textarea");
  fields.forEach((field) => field.classList.remove("input-error"));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const categoria = form.categoria.value;

  let hasError = false;

  if (nome.length < 3) {
    form.nome.classList.add("input-error");
    hasError = true;
  }

  if (!email.includes("@") || !email.includes(".")) {
    form.email.classList.add("input-error");
    hasError = true;
  }

  if (!categoria) {
    form.categoria.classList.add("input-error");
    hasError = true;
  }

  if (hasError) {
    showMessage("Corrija os campos destacados antes de enviar.", "error");
    return;
  }

  showMessage("Contato cadastrado com sucesso!", "success");
  form.reset();
});
