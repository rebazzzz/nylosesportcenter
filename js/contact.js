document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("active");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
});
