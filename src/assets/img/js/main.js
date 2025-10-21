// Active la validation Bootstrap
document.addEventListener("submit", (event) => {
  const form = event.target.closest("form.needs-validation");
  if (form && !form.checkValidity()) {
    event.preventDefault();
    event.stopPropagation();
    form.classList.add("was-validated");
  }
}, true);
