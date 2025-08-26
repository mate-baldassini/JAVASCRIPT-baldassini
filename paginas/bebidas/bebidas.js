document.querySelectorAll(".acordeon-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const content = item.querySelector(".acordeon-content");

    // Cerrar todos los demás
    document.querySelectorAll(".acordeon-content").forEach(c => {
      if (c !== content) {
        c.classList.remove("abierto");
      }
    });

    // Abrir/cerrar el actual
    content.classList.toggle("abierto");
  });
});