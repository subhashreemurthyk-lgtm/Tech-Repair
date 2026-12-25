document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const repairForm = document.getElementById("repairForm");
  const formMessage = document.getElementById("formMessage");

  if (repairForm && formMessage) {
    repairForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const device = document.getElementById("device").value;
      const issue = document.getElementById("issue").value.trim();

      if (!name || !email || !device || !issue) {
        formMessage.textContent = "Please fill in all fields before submitting.";
        formMessage.className = "form-message error";
        return;
      }

      formMessage.textContent = `Thanks, ${name}! Your ${device} repair request has been received.`;
      formMessage.className = "form-message success";
      repairForm.reset();
    });
  }
});
