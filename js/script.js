document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("startScreen");
  const gameScreen = document.getElementById("gameScreen");
  const playBtn = document.getElementById("playBtn");
  const backBtn = document.getElementById("backBtn");
  const howToBtn = document.getElementById("howToBtn");
  const howToModal = document.getElementById("howToModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const state = {
    running: false,
    score: 0,
    level: 1,
    elapsed: 0,
    lastTime: 0,
    rafId: null,
    width: 0,
    height: 0,
    pointer: { x: 0, y: 0, inside: false },
  };

  function resizeCanvas() {
    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    state.width = Math.max(1, rect.width);
    state.height = Math.max(1, rect.height);

    canvas.width = Math.floor(state.width * dpr);
    canvas.height = Math.floor(state.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function update(dt) {
    state.elapsed += dt;
  }

  function drawBackground(w, h) {
    // Workbench surface
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    // Anti-static mat padding
    const pad = Math.min(w, h) * 0.05;
    const matX = pad;
    const matY = pad;
    const matW = w - pad * 2;
    const matH = h - pad * 2;

    ctx.fillStyle = "#101a2e";
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(matX, matY, matW, matH, 12);
    ctx.fill();
    ctx.stroke();

    // Subtle grid on mat
    const gridSize = 36;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(matX, matY, matW, matH, 12);
    ctx.clip();

    ctx.strokeStyle = "rgba(56, 189, 248, 0.07)";
    ctx.lineWidth = 1;
    for (let x = matX; x <= matX + matW; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, matY);
      ctx.lineTo(x, matY + matH);
      ctx.stroke();
    }
    for (let y = matY; y <= matY + matH; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(matX, y);
      ctx.lineTo(matX + matW, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWorkbenchBay(w, h) {
    // Centered device tray outline
    const bayW = Math.min(w * 0.56, 520);
    const bayH = Math.min(h * 0.58, 360);
    const bayX = (w - bayW) / 2;
    const bayY = (h - bayH) / 2;

    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.roundRect(bayX, bayY, bayW, bayH, 14);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    // Pulsing corner status LED
    const pulse = 0.45 + 0.55 * Math.sin(state.elapsed * 3);
    ctx.fillStyle = `rgba(56, 189, 248, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(bayX + 20, bayY + 20, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.font = "600 13px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("REPAIR BAY READY", bayX + 34, bayY + 20);

    // Center placeholder label
    ctx.fillStyle = "rgba(148, 163, 184, 0.65)";
    ctx.font = "500 15px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Awaiting device...", w / 2, h / 2);
    ctx.restore();
  }

  function drawPointerHighlight() {
    if (!state.pointer.inside) return;

    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(state.pointer.x, state.pointer.y, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function render() {
    const { width: w, height: h } = state;
    ctx.clearRect(0, 0, w, h);

    drawBackground(w, h);
    drawWorkbenchBay(w, h);
    drawPointerHighlight();
  }

  function gameLoop(timestamp) {
    if (!state.running) return;

    const dt = state.lastTime ? (timestamp - state.lastTime) / 1000 : 0;
    state.lastTime = timestamp;

    update(dt);
    render();

    state.rafId = window.requestAnimationFrame(gameLoop);
  }

  function startLoop() {
    if (state.running) return;
    state.running = true;
    state.lastTime = 0;
    resizeCanvas();
    state.rafId = window.requestAnimationFrame(gameLoop);
  }

  function stopLoop() {
    state.running = false;
    if (state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function showGame() {
    startScreen.classList.remove("active");
    gameScreen.classList.add("active");
    startLoop();
  }

  function showMenu() {
    stopLoop();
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

  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    state.pointer.x = event.clientX - rect.left;
    state.pointer.y = event.clientY - rect.top;
    state.pointer.inside = true;
  });

  canvas.addEventListener("pointerleave", () => {
    state.pointer.inside = false;
  });

  window.addEventListener("resize", () => {
    if (state.running) {
      resizeCanvas();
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
