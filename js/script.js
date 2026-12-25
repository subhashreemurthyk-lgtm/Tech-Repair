document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("startScreen");
  const gameScreen = document.getElementById("gameScreen");
  const victoryScreen = document.getElementById("victoryScreen");
  const finalScoreValue = document.getElementById("finalScoreValue");
  const highScoreValue = document.getElementById("highScoreValue");
  const levelsClearedValue = document.getElementById("levelsClearedValue");
  const bestComboValue = document.getElementById("bestComboValue");
  const victoryRestartBtn = document.getElementById("victoryRestartBtn");
  const victoryMenuBtn = document.getElementById("victoryMenuBtn");
  const playBtn = document.getElementById("playBtn");
  const backBtn = document.getElementById("backBtn");
  const howToBtn = document.getElementById("howToBtn");
  const howToModal = document.getElementById("howToModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const scoreDisplay = document.getElementById("scoreDisplay");
  const levelDisplay = document.getElementById("levelDisplay");
  const comboDisplay = document.getElementById("comboDisplay");
  const timerDisplay = document.getElementById("timerDisplay");
  const progressFill = document.getElementById("progressFill");
  const progressTrack = document.getElementById("progressTrack");
  const resultModal = document.getElementById("resultModal");
  const resultTitle = document.getElementById("resultTitle");
  const resultSummary = document.getElementById("resultSummary");
  const resultActionBtn = document.getElementById("resultActionBtn");
  const resultMenuBtn = document.getElementById("resultMenuBtn");

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const TOOLS = [
    { id: "screwdriver", label: "Driver", key: "1", color: "#38bdf8" },
    { id: "solder", label: "Solder", key: "2", color: "#f97316" },
    { id: "meter", label: "Meter", key: "3", color: "#22c55e" },
    { id: "duster", label: "Duster", key: "4", color: "#a78bfa" },
  ];

  const MACHINES = [
    {
      device: "Phone X",
      issue: "Battery",
      isTutorial: true,
      components: [
        { id: "cpu", label: "CPU", x: 0.24, y: 0.34, w: 0.22, h: 0.24, damaged: false, tool: "meter" },
        { id: "bat", label: "BATTERY", x: 0.72, y: 0.50, w: 0.26, h: 0.32, damaged: true, tool: "screwdriver" },
        { id: "port", label: "PORT", x: 0.24, y: 0.72, w: 0.22, h: 0.20, damaged: true, tool: "solder" },
      ],
      connections: [
        { from: "port", to: "bat", connected: false },
        { from: "bat", to: "cpu", connected: false },
      ],
    },
    {
      device: "Laptop Pro",
      issue: "Thermal",
      theme: "level2",
      timeLimit: 40,
      components: [
        { id: "cpu", label: "CPU", x: 0.24, y: 0.30, w: 0.22, h: 0.22, damaged: true, tool: "duster" },
        { id: "fan", label: "COOLER", x: 0.74, y: 0.30, w: 0.22, h: 0.22, damaged: true, tool: "duster" },
        { id: "ram", label: "RAM", x: 0.24, y: 0.72, w: 0.22, h: 0.20, damaged: true, tool: "meter" },
        { id: "pwr", label: "POWER", x: 0.74, y: 0.72, w: 0.24, h: 0.20, damaged: true, tool: "solder" },
      ],
      connections: [
        { from: "pwr", to: "cpu", connected: false },
        { from: "cpu", to: "fan", connected: false },
        { from: "ram", to: "cpu", connected: false },
      ],
      blockers: [
        { x: 0.50, y: 0.52, w: 0.28, h: 0.10, axis: "x", min: 0.20, max: 0.80, speed: 0.38, dir: 1 },
      ],
    },
    {
      device: "Tablet Mini",
      issue: "Circuit",
      theme: "circuit",
      timeLimit: 45,
      components: [
        { id: "port", label: "USB PORT", x: 0.18, y: 0.28, w: 0.20, h: 0.20, damaged: true, tool: "solder" },
        { id: "ic", label: "POWER IC", x: 0.50, y: 0.26, w: 0.20, h: 0.20, damaged: true, tool: "meter" },
        { id: "cap", label: "CAPACITOR", x: 0.82, y: 0.28, w: 0.20, h: 0.20, damaged: true, tool: "solder" },
        { id: "reg", label: "REGULATOR", x: 0.30, y: 0.72, w: 0.22, h: 0.20, damaged: true, tool: "duster" },
        { id: "bat", label: "BATTERY", x: 0.72, y: 0.72, w: 0.22, h: 0.20, damaged: true, tool: "screwdriver" },
      ],
      connections: [
        { from: "port", to: "ic", connected: false },
        { from: "ic", to: "cap", connected: false },
        { from: "reg", to: "ic", connected: false },
        { from: "cap", to: "bat", connected: false },
      ],
      blockers: [
        { x: 0.38, y: 0.32, w: 0.10, h: 0.26, axis: "y", min: 0.18, max: 0.80, speed: 0.44, dir: 1 },
        { x: 0.64, y: 0.68, w: 0.10, h: 0.24, axis: "y", min: 0.20, max: 0.80, speed: 0.48, dir: -1 },
        { x: 0.50, y: 0.54, w: 0.22, h: 0.08, axis: "x", min: 0.24, max: 0.76, speed: 0.34, dir: 1 },
      ],
    },
    {
      device: "Quantum Core",
      issue: "Overload",
      theme: "cyber",
      timeLimit: 40,
      components: [
        { id: "core", label: "CORE", x: 0.50, y: 0.48, w: 0.22, h: 0.24, damaged: true, tool: "meter" },
        { id: "coil1", label: "COIL A", x: 0.20, y: 0.28, w: 0.20, h: 0.20, damaged: true, tool: "solder" },
        { id: "coil2", label: "COIL B", x: 0.80, y: 0.28, w: 0.20, h: 0.20, damaged: true, tool: "duster" },
        { id: "psu", label: "PSU", x: 0.20, y: 0.74, w: 0.20, h: 0.20, damaged: true, tool: "screwdriver" },
        { id: "sync", label: "SYNC", x: 0.80, y: 0.74, w: 0.20, h: 0.20, damaged: true, tool: "meter" },
      ],
      connections: [
        { from: "psu", to: "core", connected: false },
        { from: "coil1", to: "core", connected: false },
        { from: "coil2", to: "core", connected: false },
        { from: "core", to: "sync", connected: false },
      ],
      blockers: [
        { x: 0.50, y: 0.48, w: 0.11, h: 0.12, orbit: true, cx: 0.50, cy: 0.48, radius: 0.24, angle: 0, speed: 1.5 },
        { x: 0.50, y: 0.48, w: 0.11, h: 0.12, orbit: true, cx: 0.50, cy: 0.48, radius: 0.24, angle: Math.PI, speed: 1.5 },
        { x: 0.50, y: 0.28, w: 0.24, h: 0.08, axis: "x", min: 0.20, max: 0.80, speed: 0.48, dir: 1 },
      ],
    },
    {
      device: "Mainframe Omega",
      issue: "Final Sync",
      theme: "omega",
      timeLimit: 60,
      components: [
        { id: "cpu", label: "OMEGA CPU", x: 0.50, y: 0.24, w: 0.24, h: 0.18, damaged: true, tool: "meter" },
        { id: "mem", label: "NEURAL RAM", x: 0.20, y: 0.46, w: 0.20, h: 0.18, damaged: true, tool: "duster" },
        { id: "bus", label: "DATA BUS", x: 0.50, y: 0.50, w: 0.20, h: 0.18, damaged: true, tool: "solder" },
        { id: "clk", label: "SYNC CLK", x: 0.80, y: 0.46, w: 0.20, h: 0.18, damaged: true, tool: "meter" },
        { id: "psu", label: "REACTOR", x: 0.26, y: 0.78, w: 0.22, h: 0.18, damaged: true, tool: "screwdriver" },
        { id: "io", label: "UPLINK", x: 0.74, y: 0.78, w: 0.22, h: 0.18, damaged: true, tool: "solder" },
      ],
      connections: [
        { from: "psu", to: "bus", connected: false },
        { from: "mem", to: "bus", connected: false },
        { from: "bus", to: "cpu", connected: false },
        { from: "bus", to: "clk", connected: false },
        { from: "clk", to: "io", connected: false },
        { from: "cpu", to: "mem", connected: false },
        { from: "cpu", to: "clk", connected: false },
        { from: "psu", to: "io", connected: false },
      ],
      blockers: [
        { x: 0.50, y: 0.50, w: 0.10, h: 0.10, orbit: true, cx: 0.50, cy: 0.50, radius: 0.26, angle: 0, speed: 1.75 },
        { x: 0.50, y: 0.50, w: 0.10, h: 0.10, orbit: true, cx: 0.50, cy: 0.50, radius: 0.26, angle: Math.PI, speed: 1.75 },
        { x: 0.50, y: 0.64, w: 0.26, h: 0.08, axis: "x", min: 0.20, max: 0.80, speed: 0.54, dir: -1 },
        { x: 0.35, y: 0.50, w: 0.08, h: 0.24, axis: "y", min: 0.20, max: 0.80, speed: 0.46, dir: 1 },
      ],
    },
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
    hoveredComponent: null,
    hoveredNode: null,
    draggingWire: null,
    activeJobIndex: 0,
    unlockedLevel: Math.max(1, Number(localStorage.getItem("techRepairUnlocked")) || 1),
    machine: null,
    statusText: "SELECT TOOL & CLICK DAMAGED COMPONENT",
    statusColor: "#94a3b8",
    combo: 0,
    bestCombo: 1,
    highScore: Number(localStorage.getItem("techRepairHighScore")) || 0,
    timeRemaining: 0,
    advanceTimer: 0,
    retryTimer: 0,
    particles: [],
    shockwaves: [],
    pointer: { x: 0, y: 0, inside: false },
    layout: {
      toolRects: [],
      componentRects: [],
      nodeCircles: [],
      blockerRects: [],
    },
  };

  function getToolById(id) {
    return TOOLS.find((t) => t.id === id);
  }

  function updateHud() {
    if (scoreDisplay) scoreDisplay.textContent = String(state.score);
    if (levelDisplay) levelDisplay.textContent = String(state.level);
    if (comboDisplay) {
      comboDisplay.textContent = `x${Math.max(1, state.combo)}`;
      comboDisplay.style.color = state.combo > 1 ? "#facc15" : "#38bdf8";
    }
    if (timerDisplay) {
      if (!state.machine || state.machine.isTutorial || state.machine.timeLimit <= 0) {
        timerDisplay.textContent = "∞";
        timerDisplay.style.color = "#38bdf8";
      } else {
        const secs = Math.max(0, Math.ceil(state.timeRemaining));
        timerDisplay.textContent = `${secs}s`;
        timerDisplay.style.color = secs <= 8 ? "#ef4444" : secs <= 15 ? "#f59e0b" : "#38bdf8";
      }
    }
    if (progressFill && state.machine) {
      const total = state.machine.components.length + state.machine.connections.length;
      const done =
        state.machine.components.filter((c) => !c.damaged).length +
        state.machine.connections.filter((c) => c.connected).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      progressFill.style.width = `${pct}%`;
      if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(pct));
    }
  }

  function setStatus(text, color = "#94a3b8") {
    state.statusText = text;
    state.statusColor = color;
  }

  function loadJob(index) {
    state.activeJobIndex = index % MACHINES.length;
    const template = MACHINES[state.activeJobIndex];
    const speedScale = 1 + Math.max(0, Math.floor((state.level - 1) / MACHINES.length)) * 0.2;
    state.machine = {
      device: template.device,
      issue: template.issue,
      theme: template.theme || "default",
      timeLimit: template.timeLimit ? Math.max(18, Math.round(template.timeLimit / speedScale)) : 0,
      isTutorial: Boolean(template.isTutorial),
      completed: false,
      failed: false,
      components: template.components.map((c) => ({ ...c })),
      connections: template.connections.map((conn) => ({ ...conn })),
      blockers: (template.blockers || []).map((b) => ({ ...b, speed: b.speed * speedScale })),
    };
    state.timeRemaining = state.machine.timeLimit;
    state.draggingWire = null;
    state.advanceTimer = 0;
    state.retryTimer = 0;
    state.particles = [];
    state.shockwaves = [];
    if (resultModal) resultModal.hidden = true;
    updateHud();
    if (state.machine.isTutorial) {
      setStatus("TUTORIAL (NO TIMER) — FOLLOW THE BENCH GUIDE", "#38bdf8");
    } else {
      setStatus(`REPAIRING ${template.device.toUpperCase()} — FIX DAMAGED PARTS & WIRE NODES`, "#38bdf8");
    }
  }

  function showVictoryScreen() {
    if (!victoryScreen) return;
    if (state.score > state.highScore) {
      state.highScore = state.score;
      localStorage.setItem("techRepairHighScore", String(state.highScore));
    }
    if (finalScoreValue) finalScoreValue.textContent = String(state.score);
    if (highScoreValue) highScoreValue.textContent = String(state.highScore);
    if (levelsClearedValue) levelsClearedValue.textContent = `${MACHINES.length} / ${MACHINES.length}`;
    if (bestComboValue) bestComboValue.textContent = `x${state.bestCombo}`;
    if (resultModal) resultModal.hidden = true;
    stopLoop();
    gameScreen.classList.remove("active");
    victoryScreen.classList.add("active");
  }

  function showResultModal(won, summary, isFinal = false) {
    if (isFinal && victoryScreen) {
      showVictoryScreen();
      return;
    }
    if (!resultModal) return;
    resultTitle.textContent = isFinal ? "ALL SYSTEMS RESTORED!" : won ? "LEVEL CLEAR!" : "REPAIR FAILED";
    resultTitle.style.color = isFinal ? "#a855f7" : won ? "#22c55e" : "#ef4444";
    resultSummary.textContent = summary;
    resultActionBtn.textContent = isFinal ? "PLAY AGAIN" : won ? "NEXT LEVEL" : "RETRY";
    resultActionBtn.dataset.mode = isFinal ? "restart" : won ? "next" : "retry";
    resultModal.hidden = false;
  }

  function spawnShockwave(x, y, color = "#22c55e", maxRadius = 220) {
    state.shockwaves.push({ x, y, radius: 12, maxRadius, color, life: 0.75, maxLife: 0.75 });
  }

  function checkMachineComplete() {
    if (!state.machine || state.machine.completed || state.machine.failed) return;
    const allRepaired = state.machine.components.every((c) => !c.damaged);
    const allConnected = state.machine.connections.every((c) => c.connected);

    if (allRepaired && allConnected) {
      state.machine.completed = true;
      const timeBonus = state.machine.timeLimit > 0 ? Math.round(state.timeRemaining * 5) : 0;
      const totalAward = 100 + timeBonus;
      state.score += totalAward;
      state.level += 1;
      const nextIndex = state.activeJobIndex + 1;
      const isFinal = nextIndex >= MACHINES.length;
      spawnShockwave(state.width / 2, state.height / 2, isFinal ? "#facc15" : "#22c55e", isFinal ? 320 : 200);
      spawnSparks(state.width / 2, state.height / 2, isFinal ? "#facc15" : "#38bdf8", isFinal ? 36 : 20);
      if (isFinal) {
        spawnSparks(state.width * 0.38, state.height * 0.45, "#a855f7", 20);
        spawnSparks(state.width * 0.62, state.height * 0.45, "#38bdf8", 20);
      }
      let unlockedMsg = "";
      if (!isFinal && nextIndex + 1 > state.unlockedLevel) {
        state.unlockedLevel = nextIndex + 1;
        localStorage.setItem("techRepairUnlocked", String(state.unlockedLevel));
        unlockedMsg = ` Unlocked ${MACHINES[nextIndex].device}!`;
      }
      updateHud();
      setStatus(
        isFinal
          ? `CAMPAIGN COMPLETE! FINAL SCORE: ${state.score}`
          : timeBonus > 0
            ? `${state.machine.device.toUpperCase()} POWERED UP! +100 (+${timeBonus} TIME BONUS)`
            : `${state.machine.device.toUpperCase()} POWERED UP! +100 PTS`,
        isFinal ? "#a855f7" : "#22c55e"
      );
      showResultModal(
        true,
        isFinal
          ? `You mastered all 5 repair benches including ${state.machine.device}! Final score: ${state.score}`
          : timeBonus > 0
            ? `${state.machine.device} repaired! +100 pts (+${timeBonus} time bonus).${unlockedMsg} Total score: ${state.score}`
            : `${state.machine.device} repaired! +100 pts.${unlockedMsg} Total score: ${state.score}`,
        isFinal
      );
    }
  }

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

    MACHINES.forEach((ticket, idx) => {
      if (y + cardH > rect.y + rect.h - 10) return;
      const isActive = idx === state.activeJobIndex;
      const isLocked = idx + 1 > state.unlockedLevel;

      ctx.save();
      ctx.fillStyle = isActive
        ? "rgba(14, 165, 233, 0.16)"
        : isLocked
          ? "rgba(15, 23, 42, 0.4)"
          : "rgba(15, 23, 42, 0.7)";
      ctx.strokeStyle = isActive ? "#38bdf8" : "#1e2d4a";
      ctx.lineWidth = isActive ? 1.5 : 1;
      ctx.beginPath();
      ctx.roundRect(cardX, y, cardW, cardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isActive ? "#e2e8f0" : isLocked ? "#475569" : "#94a3b8";
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(isLocked ? `LOCKED (LVL ${idx + 1})` : ticket.device, cardX + 10, y + 12);

      ctx.fillStyle = isActive ? "#f97316" : isLocked ? "#475569" : "#64748b";
      ctx.font = "600 11px system-ui, -apple-system, sans-serif";
      ctx.fillText(isLocked ? "COMPLETE PREV" : `FAULT: ${ticket.issue.toUpperCase()}`, cardX + 10, y + 34);
      ctx.restore();

      y += cardH + 10;
    });

    // Active machine repair task checklist
    if (state.machine && y + 84 <= rect.y + rect.h) {
      const fixedCount = state.machine.components.filter((c) => !c.damaged).length;
      const totalParts = state.machine.components.length;
      const wiredCount = state.machine.connections.filter((c) => c.connected).length;
      const totalWires = state.machine.connections.length;

      ctx.save();
      ctx.strokeStyle = "rgba(30, 58, 95, 0.9)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cardX, y + 4);
      ctx.lineTo(cardX + cardW, y + 4);
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("ACTIVE TASKS", cardX + 2, y + 14);

      ctx.fillStyle = fixedCount === totalParts ? "#22c55e" : "#cbd5e1";
      ctx.font = "600 11px system-ui, -apple-system, sans-serif";
      ctx.fillText(`PARTS: ${fixedCount}/${totalParts}`, cardX + 2, y + 34);

      ctx.fillStyle = wiredCount === totalWires ? "#22c55e" : "#cbd5e1";
      ctx.fillText(`WIRES: ${wiredCount}/${totalWires}`, cardX + 2, y + 52);

      if (state.combo > 1) {
        ctx.fillStyle = "#facc15";
        ctx.fillText(`COMBO: x${state.combo}`, cardX + 2, y + 70);
      }
      ctx.restore();
    }
  }

  function spawnSparks(x, y, color = "#38bdf8", count = 12) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 55 + Math.random() * 95;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.45 + Math.random() * 0.2,
        maxLife: 0.65,
        color,
      });
    }
  }

  function bezierPoint(t, x1, y1, cx1, cy1, cx2, cy2, x2, y2) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return {
      x: uuu * x1 + 3 * uu * t * cx1 + 3 * u * tt * cx2 + ttt * x2,
      y: uuu * y1 + 3 * uu * t * cy1 + 3 * u * tt * cy2 + ttt * y2,
    };
  }

  function drawWire(x1, y1, x2, y2, color, dashed = false, energized = false) {
    const midX = (x1 + x2) / 2;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 2 : 3.5;
    if (dashed) ctx.setLineDash([6, 6]);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(midX, y1, midX, y2, x2, y2);
    ctx.stroke();

    if (energized) {
      for (let i = 0; i < 2; i++) {
        const t = (state.elapsed * 0.9 + i * 0.5) % 1;
        const p = bezierPoint(t, x1, y1, midX, y1, midX, y2, x2, y2);
        ctx.fillStyle = "#e0f2fe";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawRepairBay(rect) {
    const theme = state.machine ? state.machine.theme : "default";
    const isL2 = theme === "level2";
    const isCircuit = theme === "circuit";
    const isCyber = theme === "cyber";
    const isOmega = theme === "omega";
    const bayTitle = state.machine
      ? isL2
        ? `ADVANCED BENCH — ${state.machine.device.toUpperCase()}`
        : isCircuit
          ? `CIRCUIT LAB — ${state.machine.device.toUpperCase()}`
          : isCyber
            ? `CYBER-TECH LAB — ${state.machine.device.toUpperCase()}`
            : isOmega
              ? `OMEGA RESTORATION — ${state.machine.device.toUpperCase()}`
              : `WORKBENCH — ${state.machine.device.toUpperCase()}`
      : "MAIN WORKBENCH";
    drawPanel(rect, bayTitle);

    const innerX = rect.x + 12;
    const innerY = rect.y + 44;
    const innerW = rect.w - 24;
    const innerH = rect.h - 56;

    state.layout.componentRects = [];
    state.layout.nodeCircles = [];
    state.layout.blockerRects = [];

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, 8);
    ctx.fillStyle = isL2
      ? "#181411"
      : isCircuit
        ? "#05261e"
        : isCyber
          ? "#120b24"
          : isOmega
            ? "#16120a"
            : "#0b1426";
    ctx.fill();
    ctx.clip();

    // Anti-static mat grid
    const gridSize = isL2 ? 26 : isCircuit ? 24 : isCyber ? 22 : isOmega ? 20 : 32;
    ctx.strokeStyle = isL2
      ? "rgba(245, 158, 11, 0.09)"
      : isCircuit
        ? "rgba(45, 212, 191, 0.14)"
        : isCyber
          ? "rgba(168, 85, 247, 0.14)"
          : isOmega
            ? "rgba(250, 204, 21, 0.14)"
            : "rgba(56, 189, 248, 0.07)";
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

    if (!state.machine) {
      ctx.restore();
      return;
    }

    // Centered device chassis
    const devW = Math.min(innerW * 0.78, 480);
    const devH = Math.min(innerH * 0.78, 300);
    const devX = innerX + (innerW - devW) / 2;
    const devY = innerY + (innerH - devH) / 2;

    ctx.fillStyle = "#16243d";
    ctx.strokeStyle = state.machine.completed ? "#22c55e" : "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(devX, devY, devW, devH, 16);
    ctx.fill();
    ctx.stroke();

    // PCB board
    const boardPad = 18;
    const boardX = devX + boardPad;
    const boardY = devY + boardPad;
    const boardW = devW - boardPad * 2;
    const boardH = devH - boardPad * 2;

    ctx.fillStyle = "#0e3b2e";
    ctx.strokeStyle = state.machine.completed ? "#34d399" : "#1e7a5a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(boardX, boardY, boardW, boardH, 8);
    ctx.fill();
    ctx.stroke();

    // Compute component rects & node positions
    const compMap = {};
    for (const comp of state.machine.components) {
      const sw = Math.max(66, boardW * comp.w);
      const sh = Math.max(44, boardH * comp.h);
      const sx = boardX + boardW * comp.x - sw / 2;
      const sy = boardY + boardH * comp.y - sh / 2;
      const entry = { comp, x: sx, y: sy, w: sw, h: sh, cx: sx + sw / 2, cy: sy + sh / 2 };
      compMap[comp.id] = entry;
      state.layout.componentRects.push(entry);
      state.layout.nodeCircles.push({ id: comp.id, x: entry.cx, y: sy + sh, r: 9 });
    }

    // Draw required connection traces (dashed if disconnected, glowing solid if connected)
    for (const conn of state.machine.connections) {
      const from = compMap[conn.from];
      const to = compMap[conn.to];
      if (!from || !to) continue;
      if (conn.connected) {
        drawWire(from.cx, from.y + from.h, to.cx, to.y + to.h, "#38bdf8", false, true);
      } else {
        drawWire(from.cx, from.y + from.h, to.cx, to.y + to.h, "rgba(248, 113, 113, 0.55)", true, false);
      }
    }

    // Draw live dragged wire
    if (state.draggingWire) {
      const origin = compMap[state.draggingWire];
      if (origin) {
        drawWire(origin.cx, origin.y + origin.h, state.pointer.x, state.pointer.y, "#facc15", false);
      }
    }

    // Draw components
    const pulse = 0.55 + 0.45 * Math.sin(state.elapsed * 4);
    for (const item of state.layout.componentRects) {
      const { comp, x, y, w, h, cx, cy } = item;
      const toolInfo = getToolById(comp.tool);
      const isHovered = state.hoveredComponent === comp.id;

      ctx.save();
      if (comp.damaged) {
        ctx.fillStyle = `rgba(249, 115, 22, ${0.18 + 0.14 * pulse})`;
        ctx.strokeStyle = isHovered ? "#fde047" : "#f97316";
      } else {
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.strokeStyle = isHovered ? "#7dd3fc" : "#34d399";
      }
      ctx.lineWidth = isHovered ? 2.5 : 1.75;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();
      ctx.stroke();

      // Label
      ctx.fillStyle = comp.damaged ? "#fed7aa" : "#a7f3d0";
      ctx.font = "700 12px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(comp.label, cx, comp.damaged ? cy - 8 : cy);

      // Required tool badge for damaged components
      if (comp.damaged && toolInfo) {
        ctx.fillStyle = toolInfo.color;
        ctx.font = "700 10px system-ui, -apple-system, sans-serif";
        ctx.fillText(`FIX: ${toolInfo.label.toUpperCase()}`, cx, cy + 10);
      }

      // Connection terminal node at bottom edge
      const isNodeHover = state.hoveredNode === comp.id;
      const isDraggingFrom = state.draggingWire === comp.id;
      const isMatchTarget =
        state.draggingWire &&
        state.draggingWire !== comp.id &&
        state.machine.connections.some(
          (c) =>
            !c.connected &&
            ((c.from === state.draggingWire && c.to === comp.id) ||
              (c.to === state.draggingWire && c.from === comp.id))
        );

      if (isMatchTarget) {
        ctx.strokeStyle = comp.damaged ? "rgba(249, 115, 22, 0.8)" : "#38bdf8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, y + h, 12 + pulse * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = isDraggingFrom
        ? "#facc15"
        : isMatchTarget
          ? "#38bdf8"
          : comp.damaged
            ? "#64748b"
            : isNodeHover
              ? "#38bdf8"
              : "#22c55e";
      ctx.strokeStyle = "#0b1120";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, y + h, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Draw moving hazard blockers / obstacles
    for (const blocker of state.machine.blockers || []) {
      const bw = Math.max(24, boardW * blocker.w);
      const bh = Math.max(20, boardH * blocker.h);
      const bx = boardX + boardW * blocker.x - bw / 2;
      const by = boardY + boardH * blocker.y - bh / 2;
      state.layout.blockerRects.push({ x: bx, y: by, w: bw, h: bh });

      ctx.save();
      ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fecaca";
      ctx.font = "800 9px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("HAZARD", bx + bw / 2, by + bh / 2);
      ctx.restore();
    }

    // Draw expanding restoration shockwave rings
    for (const sw of state.shockwaves) {
      const alpha = Math.max(0, sw.life / sw.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw electrical spark particles
    for (const p of state.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Tutorial step-by-step banner (no time pressure)
    if (state.machine.isTutorial && !state.machine.completed) {
      const nextDamaged = state.machine.components.find((c) => c.damaged);
      const nextConn = state.machine.connections.find((c) => !c.connected);
      let hint = "";
      if (nextDamaged) {
        const needed = getToolById(nextDamaged.tool);
        hint = `TUTORIAL: Select ${needed ? needed.label.toUpperCase() : "TOOL"} (${needed ? needed.key : ""}) and click ${nextDamaged.label}`;
      } else if (nextConn) {
        const fromC = state.machine.components.find((c) => c.id === nextConn.from);
        const toC = state.machine.components.find((c) => c.id === nextConn.to);
        hint = `TUTORIAL: Drag node from ${fromC ? fromC.label : nextConn.from} to ${toC ? toC.label : nextConn.to}`;
      }

      if (hint) {
        ctx.save();
        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
        const tw = Math.min(innerW - 24, ctx.measureText(hint).width + 28);
        const bx = innerX + (innerW - tw) / 2;
        const by = innerY + 12;
        ctx.fillStyle = "rgba(14, 165, 233, 0.2)";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 28, 14);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#e0f2fe";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(hint, innerX + innerW / 2, by + 14);
        ctx.restore();
      }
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

      ctx.fillStyle = tool.color;
      ctx.beginPath();
      ctx.arc(btnX + 18, y + btnH / 2, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isSelected ? "#e2e8f0" : "#cbd5e1";
      ctx.font = "700 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(tool.label, btnX + 34, y + btnH / 2);

      ctx.fillStyle = "#64748b";
      ctx.font = "700 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(tool.key, btnX + btnW - 10, y + btnH / 2);
      ctx.restore();

      state.layout.toolRects.push({ id: tool.id, x: btnX, y, w: btnW, h: btnH });
      y += btnH + 10;
    }
  }

  function drawStatusBar(rect) {
    drawPanel(rect, null);
    const activeTool = getToolById(state.selectedTool);

    ctx.save();
    ctx.font = "600 13px system-ui, -apple-system, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("TOOL:", rect.x + 16, rect.y + rect.h / 2);

    ctx.fillStyle = activeTool ? activeTool.color : "#38bdf8";
    ctx.fillText(
      activeTool ? activeTool.label.toUpperCase() : "NONE",
      rect.x + 62,
      rect.y + rect.h / 2
    );

    ctx.textAlign = "right";
    ctx.fillStyle = state.statusColor;
    ctx.font = "600 12px system-ui, -apple-system, sans-serif";
    ctx.fillText(state.statusText, rect.x + rect.w - 16, rect.y + rect.h / 2);
    ctx.restore();
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function circleRectOverlap(cx, cy, r, rect) {
    const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy <= r * r;
  }

  function hitTestBlocker(x, y, radius = 0) {
    for (const b of state.layout.blockerRects) {
      if (radius > 0 ? circleRectOverlap(x, y, radius, b) : x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        return true;
      }
    }
    return false;
  }

  function awardComboPoints(base) {
    state.combo += 1;
    if (state.combo > state.bestCombo) state.bestCombo = state.combo;
    const bonus = state.combo > 1 ? (state.combo - 1) * 15 : 0;
    state.score += base + bonus;
    updateHud();
    return { total: base + bonus, bonus };
  }

  function resetCombo() {
    state.combo = 0;
  }

  function applyTimePenalty(seconds) {
    resetCombo();
    if (state.machine && state.machine.timeLimit > 0 && !state.machine.completed) {
      state.timeRemaining = Math.max(0, state.timeRemaining - seconds);
      updateHud();
    }
  }

  function wireHitsBlocker(x1, y1, x2, y2) {
    const midX = (x1 + x2) / 2;
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const p = bezierPoint(i / steps, x1, y1, midX, y1, midX, y2, x2, y2);
      if (hitTestBlocker(p.x, p.y, 4)) {
        return p;
      }
    }
    return null;
  }

  function update(dt) {
    state.elapsed += dt;
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life -= dt;
      const progress = 1 - Math.max(0, sw.life / sw.maxLife);
      sw.radius = 12 + (sw.maxRadius - 12) * progress;
      if (sw.life <= 0) state.shockwaves.splice(i, 1);
    }
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }
    if (state.machine && state.machine.blockers && !state.machine.completed) {
      for (const b of state.machine.blockers) {
        if (b.orbit) {
          b.angle += b.speed * dt;
          b.x = b.cx + Math.cos(b.angle) * b.radius;
          b.y = b.cy + Math.sin(b.angle) * b.radius;
        } else {
          b[b.axis] += b.speed * b.dir * dt;
          if (b[b.axis] >= b.max) {
            b[b.axis] = b.max;
            b.dir = -1;
          } else if (b[b.axis] <= b.min) {
            b[b.axis] = b.min;
            b.dir = 1;
          }
        }
      }
      if (state.draggingWire) {
        const originNode = state.layout.nodeCircles.find((n) => n.id === state.draggingWire);
        const hitPoint = originNode
          ? wireHitsBlocker(originNode.x, originNode.y, state.pointer.x, state.pointer.y)
          : hitTestBlocker(state.pointer.x, state.pointer.y, 4)
            ? state.pointer
            : null;
        if (hitPoint) {
          spawnSparks(hitPoint.x, hitPoint.y, "#ef4444", 14);
          state.draggingWire = null;
          applyTimePenalty(3);
          setStatus("HAZARD HIT! -3s PENALTY", "#ef4444");
        }
      }
    }
    if (state.machine && state.machine.timeLimit > 0 && !state.machine.completed && !state.machine.failed) {
      state.timeRemaining -= dt;
      if (state.timeRemaining <= 0) {
        state.timeRemaining = 0;
        state.machine.failed = true;
        state.draggingWire = null;
        setStatus("TIME UP! REPAIR FAILED", "#ef4444");
        showResultModal(false, `Time ran out on ${state.machine.device}. Score: ${state.score}`);
      }
      updateHud();
    }
    if (state.advanceTimer > 0) {
      state.advanceTimer -= dt;
      if (state.advanceTimer <= 0) {
        loadJob(state.activeJobIndex + 1);
      }
    }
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

    const dt = state.lastTime ? Math.min(0.05, (timestamp - state.lastTime) / 1000) : 0;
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
    if (!state.machine) {
      loadJob(0);
    }
    updateHud();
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
    if (victoryScreen) victoryScreen.classList.remove("active");
    gameScreen.classList.add("active");
    startLoop();
  }

  function showMenu() {
    stopLoop();
    gameScreen.classList.remove("active");
    if (victoryScreen) victoryScreen.classList.remove("active");
    startScreen.classList.add("active");
  }

  function restartGame() {
    state.score = 0;
    state.level = 1;
    state.combo = 0;
    state.bestCombo = 1;
    loadJob(0);
    showGame();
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

  function hitTestNode(x, y) {
    for (const n of state.layout.nodeCircles) {
      const dx = x - n.x;
      const dy = y - n.y;
      if (dx * dx + dy * dy <= (n.r + 6) * (n.r + 6)) {
        return n.id;
      }
    }
    return null;
  }

  function hitTestComponent(x, y) {
    for (const item of state.layout.componentRects) {
      if (x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + item.h) {
        return item.comp;
      }
    }
    return null;
  }

  function tryConnect(fromId, toId) {
    if (!state.machine || fromId === toId) return;
    const fromComp = state.machine.components.find((c) => c.id === fromId);
    const toComp = state.machine.components.find((c) => c.id === toId);
    if (!fromComp || !toComp) return;

    if (fromComp.damaged || toComp.damaged) {
      setStatus("REPAIR BOTH COMPONENTS BEFORE CONNECTING", "#f97316");
      return;
    }

    const conn = state.machine.connections.find(
      (c) =>
        (c.from === fromId && c.to === toId) ||
        (c.from === toId && c.to === fromId)
    );

    if (!conn) {
      applyTimePenalty(3);
      setStatus(
        state.machine.timeLimit > 0
          ? `MISMATCH (-3s)! ${fromComp.label} ≠ ${toComp.label}`
          : `MISMATCH! ${fromComp.label} ≠ ${toComp.label}`,
        "#f87171"
      );
      return;
    }

    if (conn.connected) {
      setStatus("ALREADY CONNECTED", "#94a3b8");
      return;
    }

    conn.connected = true;
    const { total, bonus } = awardComboPoints(75);
    spawnSparks(state.pointer.x, state.pointer.y, "#38bdf8", 16);
    setStatus(
      bonus > 0
        ? `CONNECTED ${fromComp.label} ↔ ${toComp.label}! +${total} (COMBO x${state.combo})`
        : `CONNECTED ${fromComp.label} ↔ ${toComp.label}! +75 PTS`,
      "#22c55e"
    );
    checkMachineComplete();
  }

  playBtn.addEventListener("click", showGame);
  backBtn.addEventListener("click", showMenu);
  if (victoryRestartBtn) victoryRestartBtn.addEventListener("click", restartGame);
  if (victoryMenuBtn) victoryMenuBtn.addEventListener("click", showMenu);
  howToBtn.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  if (resultActionBtn) {
    resultActionBtn.addEventListener("click", () => {
      if (resultActionBtn.dataset.mode === "restart") {
        state.score = 0;
        state.level = 1;
        state.combo = 0;
        loadJob(0);
      } else if (resultActionBtn.dataset.mode === "next") {
        loadJob(state.activeJobIndex + 1);
      } else {
        loadJob(state.activeJobIndex);
      }
    });
  }
  if (resultMenuBtn) {
    resultMenuBtn.addEventListener("click", () => {
      if (resultModal) resultModal.hidden = true;
      showMenu();
    });
  }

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
    state.hoveredNode = hitTestNode(x, y);
    const comp = hitTestComponent(x, y);
    state.hoveredComponent = comp ? comp.id : null;
    canvas.style.cursor =
      state.hoveredTool || state.hoveredNode || state.hoveredComponent
        ? "pointer"
        : "crosshair";
  });

  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    state.pointer.x = x;
    state.pointer.y = y;

    const clickedTool = hitTestTool(x, y);
    if (clickedTool) {
      state.selectedTool = clickedTool;
      const t = getToolById(clickedTool);
      setStatus(`SELECTED ${t ? t.label.toUpperCase() : ""}`, t ? t.color : "#38bdf8");
      return;
    }

    const clickedNode = hitTestNode(x, y);
    if (clickedNode && state.machine) {
      if (hitTestBlocker(x, y, 6)) {
        setStatus("COLLISION! WAIT FOR HAZARD TO PASS", "#ef4444");
        return;
      }
      const comp = state.machine.components.find((c) => c.id === clickedNode);
      if (comp && comp.damaged) {
        const needed = getToolById(comp.tool);
        setStatus(`FIX ${comp.label} FIRST WITH ${needed ? needed.label.toUpperCase() : "TOOL"}`, "#f97316");
      } else {
        state.draggingWire = clickedNode;
        setStatus(`DRAG TO MATCHING TERMINAL NODE`, "#facc15");
      }
      return;
    }

    const clickedComp = hitTestComponent(x, y);
    if (clickedComp) {
      if (hitTestBlocker(x, y, 6)) {
        setStatus("COLLISION! WAIT FOR HAZARD TO PASS", "#ef4444");
        return;
      }
      if (!clickedComp.damaged) {
        setStatus(`${clickedComp.label} OK — DRAG ITS NODE TO CONNECT`, "#34d399");
        return;
      }
      if (state.selectedTool === clickedComp.tool) {
        clickedComp.damaged = false;
        const { total, bonus } = awardComboPoints(50);
        spawnSparks(x, y, "#22c55e", 14);
        setStatus(
          bonus > 0
            ? `REPAIRED ${clickedComp.label}! +${total} (COMBO x${state.combo})`
            : `REPAIRED ${clickedComp.label}! +50 PTS`,
          "#22c55e"
        );
        checkMachineComplete();
      } else {
        const needed = getToolById(clickedComp.tool);
        applyTimePenalty(3);
        setStatus(
          state.machine.timeLimit > 0
            ? `WRONG TOOL (-3s)! USE ${needed ? needed.label.toUpperCase() : ""}`
            : `WRONG TOOL! USE ${needed ? needed.label.toUpperCase() : ""}`,
          "#f87171"
        );
      }
    }
  });

  window.addEventListener("pointerup", (event) => {
    if (!state.draggingWire) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const targetNode = hitTestNode(x, y);
    if (targetNode) {
      tryConnect(state.draggingWire, targetNode);
    }
    state.draggingWire = null;
  });

  canvas.addEventListener("pointerleave", () => {
    state.pointer.inside = false;
    state.hoveredTool = null;
    state.hoveredNode = null;
    state.hoveredComponent = null;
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
    } else if (state.running) {
      const tool = TOOLS.find((t) => t.key === event.key);
      if (tool) {
        state.selectedTool = tool.id;
        setStatus(`SELECTED ${tool.label.toUpperCase()}`, tool.color);
      }
    }
  });
});
