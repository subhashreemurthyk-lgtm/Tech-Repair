document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("startScreen");
  const gameScreen = document.getElementById("gameScreen");
  const playBtn = document.getElementById("playBtn");
  const backBtn = document.getElementById("backBtn");
  const howToBtn = document.getElementById("howToBtn");
  const howToModal = document.getElementById("howToModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function showGame() {
    startScreen.classList.remove("active");
    gameScreen.classList.add("active");
  }

  function showMenu() {
    gameScreen.classList.remove("active");
    startScreen.classList.add("active");
  }

  function openModal() {
    howToModal.hidden = false;
  }

  function closeModal() {
    howToModal.hidden = true;
  }

  playBtn.addEventListener("click", showGame);
  backBtn.addEventListener("click", showMenu);
  howToBtn.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);

  howToModal.addEventListener("click", (event) => {
    if (event.target === howToModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && startScreen.classList.contains("active") && howToModal.hidden) {
      showGame();
    } else if (event.key === "Escape" && !howToModal.hidden) {
      closeModal();
    }
  });
});
