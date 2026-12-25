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

  const TOOLS = [
    { id: "screwdriver", label: "Driver", color: "#38bdf8" },
    { id: "solder", label: "Solder", color: "#f97316" },
    { id: "meter", label: "Meter", color: "#22c55e" },
    { id: "duster", label: "Duster", color: "#a78bfa" },
  ];

  const TICKETS = [
    { id: 1, device: "Phone X", issue: "Battery", active: true },
    { id: 2, device: "Laptop Pro", issue: "Thermal", active: false },
    { id: 3, device: "Tablet Mini", issue: "Port", active: false },
  ];

  const state = {
    running: false,
    score: 0,
    level: 1,
    elapsed: 0,
    lastTime: 0,
    rafId: null,
    width: 0,
    height: 0,
    selectedTool: "screwdriver",
    hoveredTool: null,
    pointer: { x: 0, y: 0, inside: false },
    layout: { toolRects: [] },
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

  function computeLayout(w, h) {
    const pad = Math.max(12, Math.min(w, h) * 0.03);
    const barH = 44;
    const contentH = h - pad * 3 - barH;
    const sideW = Math.max(130, Math.min(200, w * 0.19));

    const queue = { x: pad, y: pad, w: sideW, h: contentH };
    const tools = { x: w - pad - sideW, y: pad, w: sideW, h: contentH };
    const bay = {
      x: queue.x + queue.w + pad,
      y: pad,
      w: Math.max(120, tools.x - (queue.x + queue.w) - pad * 2),
      h: contentH,
    };
    const bar = { x: pad, y: h - pad - barH, w: w - pad * 2, h: barH };

    return { pad, queue, bay, tools, bar };
  }

  function drawPanel(rect, title) {
    ctx.save();
    ctx.fillStyle = "#101a2e";
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 10);
    ctx.fill();
    ctx.stroke();

    if (title) {
      ctx.fillStyle = "#38bdf8";
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(title, rect.x + 14, rect.y + 20);

      ctx.strokeStyle = "rgba(30, 58, 95, 0.9)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rect.x + 10, rect.y + 34);
      ctx.lineTo(rect.x + rect.w - 10, rect.y + 34);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawQueue(rect) {
    drawPanel(rect, "JOB QUEUE");

    const cardX = rect.x + 10;
    const cardW = rect.w - 20;
    const cardH = 62;
    let y = rect.y + 46;

    for (const ticket of TICKETS) {
      if (y + cardH > rect.y + rect.h - 10) break;

      ctx.save();
      ctx.fillStyle = ticket.active ? "rgba(14, 165, 233, 0.16)" : "rgba(15, 23, 42, 0.7)";
      ctx.strokeStyle = ticket.active ? "#38bdf8" : "#1e2d4a";
      ctx.lineWidth = ticket.active ? 1.5 : 1;
      ctx.beginPath();
      ctx.roundRect(cardX, y, cardW, cardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = ticket.active ? "#e2e8f0" : "#94a3b8";
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(ticket.device, cardX + 10, y + 12);

      ctx.fillStyle = ticket.active ? "#f97316" : "#64748b";
      ctx.font = "600 11px system-ui, -apple-system, sans-serif";
      ctx.fillText(`FAULT: ${ticket.issue.toUpperCase()}`, cardX + 10, y + 34);
      ctx.restore();

      y += cardH + 10;
    }
  }

  function drawRepairBay(rect) {
    drawPanel(rect, "MAIN WORKBENCH");

    // Grid inside workbench
    const innerX = rect.x + 12;
    const innerY = rect.y + 44;
    const innerW = rect.w - 24;
    const innerH = rect.h - 56;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, 8);
    ctx.fillStyle = "#0b1426";
    ctx.fill();
    ctx.clip();

    const gridSize = 32;
    ctx.strokeStyle = "rgba(56, 189, 248, 0.07)";
    ctx.lineWidth = 1;
    for (let x = innerX; x <= innerX + innerW; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, innerY);
      ctx.lineTo(x, innerY + innerH);
      ctx.stroke();
    }
    for (let y = innerY; y <= innerY + innerH; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(innerX, y);
      ctx.lineTo(innerX + innerW, y);
      ctx.stroke();
    }

    // Centered device outline
    const devW = Math.min(innerW * 0.72, 420);
    const devH = Math.min(innerH * 0.72, 260);
    const devX = innerX + (innerW - devW) / 2;
    const devY = innerY + (innerH - devH) / 2;

    // Device chassis
    ctx.fillStyle = "#16243d";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(devX, devY, devW, devH, 16);
    ctx.fill();
    ctx.stroke();

    // PCB inner board
    const boardPad = 18;
    ctx.fillStyle = "#0e3b2e";
    ctx.strokeStyle = "#1e7a5a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(
      devX + boardPad,
      devY + boardPad,
      devW - boardPad * 2,
      devH - boardPad * 2,
      8
    );
    ctx.fill();
    ctx.stroke();

    // Placeholder component slots
    const pulse = 0.55 + 0.45 * Math.sin(state.elapsed * 3.5);
    const slots = [
      { label: "CPU", x: 0.25, y: 0.35, fault: false },
      { label: "BATTERY", x: 0.7, y: 0.5, fault: true },
      { label: "PORT", x: 0.25, y: 0.72, fault: false },
    ];

    for (const slot of slots) {
      const sw = Math.max(56, devW * 0.24);
      const sh = Math.max(36, devH * 0.22);
      const sx = devX + devW * slot.x - sw / 2;
      const sy = devY + devH * slot.y - sh / 2;

      ctx.fillStyle = slot.fault ? `rgba(249, 115, 22, ${0.22 * pulse})` : "rgba(15, 23, 42, 0.75)";
      ctx.strokeStyle = slot.fault ? "#f97316" : "#34d399";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = slot.fault ? "#fdba74" : "#a7f3d0";
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(slot.label, sx + sw / 2, sy + sh / 2);
    }

    ctx.restore();
  }

  function drawToolRack(rect) {
    drawPanel(rect, "TOOL RACK");
    state.layout.toolRects = [];

    const btnX = rect.x + 12;
    const btnW = rect.w - 24;
    const btnH = 48;
    let y = rect.y + 46;

    for (const tool of TOOLS) {
      if (y + btnH > rect.y + rect.h - 10) break;

      const isSelected = state.selectedTool === tool.id;
      const isHovered = state.hoveredTool === tool.id;

      ctx.save();
      ctx.fillStyle = isSelected
        ? "rgba(56, 189, 248, 0.2)"
        : isHovered
          ? "rgba(56, 189, 248, 0.1)"
          : "rgba(15, 23, 42, 0.75)";
      ctx.strokeStyle = isSelected ? tool.color : isHovered ? "#64748b" : "#1e2d4a";
      ctx.lineWidth = isSelected ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(btnX, y, btnW, btnH, 8);
      ctx.fill();
      ctx.stroke();

      // Tool color indicator dot
      ctx.fillStyle = tool.color;
      ctx.beginPath();
      ctx.arc(btnX + 18, y + btnH / 2, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isSelected ? "#e2e8f0" : "#cbd5e1";
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(tool.label, btnX + 34, y + btnH / 2);
      ctx.restore();

      state.layout.toolRects.push({ id: tool.id, x: btnX, y, w: btnW, h: btnH });
      y += btnH + 10;
    }
  }

  function drawStatusBar(rect) {
    drawPanel(rect, null);
    const activeTool = TOOLS.find((t) => t.id === state.selectedTool);

    ctx.save();
    ctx.font = "600 13px system-ui, -apple-system, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("ACTIVE TOOL:", rect.x + 16, rect.y + rect.h / 2);

    ctx.fillStyle = activeTool ? activeTool.color : "#38bdf8";
    ctx.fillText(
      activeTool ? activeTool.label.toUpperCase() : "NONE",
      rect.x + 114,
      rect.y + rect.h / 2
    );

    ctx.textAlign = "right";
    ctx.fillStyle = "#64748b";
    ctx.fillText("STATUS: WORKSHOP READY", rect.x + rect.w - 16, rect.y + rect.h / 2);
    ctx.restore();
  }

  function update(dt) {
    state.elapsed += dt;
  }

  function render() {
    const { width: w, height: h } = state;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    const layout = computeLayout(w, h);
    drawQueue(layout.queue);
    drawRepairBay(layout.bay);
    drawToolRack(layout.tools);
    drawStatusBar(layout.bar);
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

  function hitTestTool(x, y) {
    for (const r of state.layout.toolRects) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return r.id;
      }
    }
    return null;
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
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    state.pointer.x = x;
    state.pointer.y = y;
    state.pointer.inside = true;
    state.hoveredTool = hitTestTool(x, y);
    canvas.style.cursor = state.hoveredTool ? "pointer" : "crosshair";
  });

  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const clickedTool = hitTestTool(x, y);
    if (clickedTool) {
      state.selectedTool = clickedTool;
    }
  });

  canvas.addEventListener("pointerleave", () => {
    state.pointer.inside = false;
    state.hoveredTool = null;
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
