// ================== SABİTLER & DEPOLAMA ==================
const STATS_KEY = "turavi_v1_stats";
const CUBE_COLORS = ["red", "yellow", "blue"];
const BOARD_NAMES = ["1. Zemin", "2. Zemin", "3. Zemin", "4. Zemin (Taç)"];

const state = {
  mode: "single",
  target: 10,
  phase: "setup",
  soundEnabled: true,
  isRolling: false,
  deck: [],
  currentCard: null,
  rolledColor: null,
  players: [],
  activePlayerIndex: 0,
  questionsAsked: 0,
  streak: 0,
  bestStreak: 0
};

// ================== DOM REFERANSLARI ==================
const setupView = document.getElementById("setupView");
const gameView = document.getElementById("gameView");
const endView = document.getElementById("endView");

const bestScorePill = document.getElementById("bestScorePill");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const targetLabel = document.getElementById("targetLabel");
const targetChoices = document.getElementById("targetChoices");
const playerNamesRow = document.getElementById("playerNamesRow");
const player1Input = document.getElementById("player1Input");
const player2Input = document.getElementById("player2Input");
const startGameBtn = document.getElementById("startGameBtn");

const playersStatus = document.getElementById("playersStatus");
const roundInfo = document.getElementById("roundInfo");
const deckCounts = document.getElementById("deckCounts");
const backToMenuBtn = document.getElementById("backToMenuBtn");
const boardsWrap = document.getElementById("boardsWrap");

const cubeBox = document.getElementById("cubeBox");
const rollCubeBtn = document.getElementById("rollCubeBtn");
const cubeHint = document.getElementById("cubeHint");
const cardColorTag = document.getElementById("cardColorTag");
const turnPrompt = document.getElementById("turnPrompt");
const sentenceBox = document.getElementById("sentenceBox");
const optionsGrid = document.getElementById("optionsGrid");
const feedbackBox = document.getElementById("feedbackBox");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackNote = document.getElementById("feedbackNote");
const nextTurnBtn = document.getElementById("nextTurnBtn");

const endVisual = document.getElementById("endVisual");
const winnerTitle = document.getElementById("winnerTitle");
const winnerSubtitle = document.getElementById("winnerSubtitle");
const summaryGrid = document.getElementById("summaryGrid");
const replayBtn = document.getElementById("replayBtn");
const endMenuBtn = document.getElementById("endMenuBtn");

// ================== GÜVENLİ DEPOLAMA ==================
function safeReadStats() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { bestSingleScore: 0, soundEnabled: true };
    const parsed = JSON.parse(raw);
    return {
      bestSingleScore: Number.isFinite(parsed.bestSingleScore) ? parsed.bestSingleScore : 0,
      soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true
    };
  } catch {
    return { bestSingleScore: 0, soundEnabled: true };
  }
}

function safeSaveStats(stats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Depolama engelli veya doluysa oyunu kırma
  }
}

// ================== SES EFEKTLERİ ==================
function playTone(freq, duration = 0.14) {
  if (!state.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.value = 0.06;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ses engellenirse sessizce devam et
  }
}

// ================== YARDIMCI FONKSİYONLAR ==================
function getColorLabel(colorKey) {
  return window.TURAVI_DATA.colorLabels[colorKey] || colorKey;
}

function updateHeaderStats() {
  const stats = safeReadStats();
  bestScorePill.textContent = `Rekor: ${stats.bestSingleScore}`;
  soundToggleBtn.textContent = state.soundEnabled ? "🔊 Ses Açık" : "🔇 Sessiz";
}

function showView(viewName) {
  setupView.classList.toggle("hidden", viewName !== "setup");
  gameView.classList.toggle("hidden", viewName !== "game");
  endView.classList.toggle("hidden", viewName !== "end");
}

function buildOptionButtons() {
  optionsGrid.innerHTML = "";
  window.TURAVI_DATA.wordTypes.forEach((type, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.type = type;
    btn.disabled = true;

    const keyHint = document.createElement("span");
    keyHint.className = "option-key";
    keyHint.textContent = `[${idx + 1}]`;

    const label = document.createTextNode(type);
    btn.appendChild(keyHint);
    btn.appendChild(label);
    btn.addEventListener("click", () => handleAnswer(type));
    optionsGrid.appendChild(btn);
  });
}

// ================== KURULUM ==================
function renderTargetChoices() {
  targetChoices.innerHTML = "";
  const isSingle = state.mode === "single";
  targetLabel.textContent = isSingle ? "Kart Sayısı" : "Hedef Puan (Eşit Tur)";
  const values = isSingle ? [10, 20, 60] : [6, 10, 14];
  if (!values.includes(state.target)) state.target = values[0];

  values.forEach((val) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `choice-btn${state.target === val ? " active" : ""}`;
    btn.textContent = isSingle ? `${val} Kart` : `${val} Doğru`;
    btn.addEventListener("click", () => {
      state.target = val;
      renderTargetChoices();
    });
    targetChoices.appendChild(btn);
  });

  playerNamesRow.classList.toggle("hidden", isSingle);
}

function startGame() {
  state.deck = window.TURAVI_DATA.cards.map((card) => ({ ...card }));
  state.currentCard = null;
  state.rolledColor = null;
  state.activePlayerIndex = 0;
  state.questionsAsked = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.isRolling = false;

  if (state.mode === "single") {
    state.players = [{ name: "Oyuncu", score: 0, correct: 0, wrong: 0 }];
  } else {
    const p1Name = player1Input.value.trim() || "1. Oyuncu";
    const p2Name = player2Input.value.trim() || "2. Oyuncu";
    state.players = [
      { name: p1Name, score: 0, correct: 0, wrong: 0 },
      { name: p2Name, score: 0, correct: 0, wrong: 0 }
    ];
  }

  buildOptionButtons();
  showView("game");
  enterRollPhase();
}

// ================== OYUN DURUM ÇİZİMLERİ ==================
function renderStatusAndBoards() {
  // Oyuncu kartları
  playersStatus.innerHTML = "";
  state.players.forEach((player, idx) => {
    const chip = document.createElement("div");
    chip.className = `player-chip${idx === state.activePlayerIndex ? " active" : ""}`;

    const dot = document.createElement("span");
    dot.className = `player-dot p${idx}`;

    const info = document.createElement("span");
    info.textContent = `${player.name}: ${player.score} puan`;
    chip.appendChild(dot);
    chip.appendChild(info);
    playersStatus.appendChild(chip);
  });

  // Tur / hedef bilgisi
  if (state.mode === "single") {
    const shownIndex = Math.min(state.target, state.questionsAsked + (state.phase === "answering" ? 1 : 0));
    roundInfo.textContent = `Kart ${Math.max(shownIndex, 1)} / ${state.target} • Seri: ${state.streak}`;
  } else {
    const active = state.players[state.activePlayerIndex];
    roundInfo.textContent = `Sıra: ${active.name} • Hedef: ${state.target}`;
  }

  // Renk bazlı kalan kart sayıları
  deckCounts.innerHTML = "";
  CUBE_COLORS.forEach((color) => {
    const count = state.deck.filter((c) => c.color === color).length;
    const badge = document.createElement("span");
    badge.className = `mini-dot ${color}`;
    const dot = document.createElement("i");
    badge.appendChild(dot);
    badge.appendChild(document.createTextNode(String(count)));
    deckCounts.appendChild(badge);
  });

  // 4 Adet Oyun Zemini
  boardsWrap.innerHTML = "";
  const goal = state.target;
  const boardZones = BOARD_NAMES.map((title, zoneIdx) => {
    const tile = document.createElement("div");
    tile.className = `board-tile${zoneIdx === 3 ? " final" : ""}`;

    const titleEl = document.createElement("div");
    titleEl.className = "board-title";
    titleEl.textContent = title;

    const tokensEl = document.createElement("div");
    tokensEl.className = "board-tokens";
    tile.appendChild(titleEl);
    tile.appendChild(tokensEl);
    boardsWrap.appendChild(tile);
    return tokensEl;
  });

  state.players.forEach((player, idx) => {
    const progressRatio = goal > 0 ? player.score / goal : 0;
    const zoneIndex = Math.min(3, Math.floor(progressRatio * 4));
    const token = document.createElement("span");
    token.className = `token-badge p${idx}`;
    token.textContent = player.name.slice(0, 10);
    boardZones[zoneIndex].appendChild(token);
  });
}

function enterRollPhase() {
  state.phase = "rolling";
  state.currentCard = null;
  feedbackBox.classList.add("hidden");
  cardColorTag.className = "color-tag";
  cardColorTag.textContent = "Bekliyor";
  turnPrompt.textContent = `${state.players[state.activePlayerIndex].name} küp atacak`;
  sentenceBox.textContent = "Kart çekmek için Küpü At butonuna bas.";

  Array.from(optionsGrid.children).forEach((btn) => {
    btn.disabled = true;
    btn.classList.remove("correct", "wrong");
  });

  rollCubeBtn.disabled = false;
  cubeHint.textContent = `Sıra: ${state.players[state.activePlayerIndex].name}`;
  renderStatusAndBoards();
}

function drawCardByColor(rolledColor) {
  let candidates = state.deck.filter((card) => card.color === rolledColor);
  let fellBack = false;

  if (!candidates.length) {
    candidates = state.deck;
    fellBack = true;
  }
  if (!candidates.length) return { card: null, fellBack: false };

  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  const deckIdx = state.deck.indexOf(picked);
  if (deckIdx !== -1) state.deck.splice(deckIdx, 1);
  return { card: picked, fellBack };
}

function handleRollCube() {
  if (state.phase !== "rolling" || state.isRolling || !state.deck.length) return;
  state.isRolling = true;
  rollCubeBtn.disabled = true;
  cubeBox.classList.remove("rolling");
  void cubeBox.offsetWidth;
  cubeBox.classList.add("rolling");
  playTone(420, 0.08);

  const finalColor = CUBE_COLORS[Math.floor(Math.random() * CUBE_COLORS.length)];

  setTimeout(() => {
    state.isRolling = false;
    state.rolledColor = finalColor;
    cubeBox.className = `cube ${finalColor}`;
    cubeBox.textContent = getColorLabel(finalColor).toLocaleUpperCase("tr-TR");

    const { card, fellBack } = drawCardByColor(finalColor);
    if (!card) {
      finishGame();
      return;
    }

    state.currentCard = card;
    state.phase = "answering";
    renderQuestionCard(card, fellBack);
    renderStatusAndBoards();
  }, 460);
}

function renderQuestionCard(card, fellBack) {
  cardColorTag.className = `color-tag ${card.color}`;
  cardColorTag.textContent = `${getColorLabel(card.color)} Kart`;
  turnPrompt.textContent = fellBack
    ? "O renkte kart bitti, kalan desteden çekildi"
    : `${state.players[state.activePlayerIndex].name} yanıtlıyor`;

  sentenceBox.innerHTML = "";
  if (card.before) sentenceBox.appendChild(document.createTextNode(card.before));
  const targetSpan = document.createElement("span");
  targetSpan.className = "target-word";
  targetSpan.textContent = card.target;
  sentenceBox.appendChild(targetSpan);
  if (card.after) sentenceBox.appendChild(document.createTextNode(card.after));

  Array.from(optionsGrid.children).forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove("correct", "wrong");
  });
}

function handleAnswer(selectedType) {
  if (state.phase !== "answering" || !state.currentCard) return;
  state.phase = "feedback";
  state.questionsAsked += 1;

  const activePlayer = state.players[state.activePlayerIndex];
  const isCorrect = selectedType === state.currentCard.answer;

  Array.from(optionsGrid.children).forEach((btn) => {
    btn.disabled = true;
    const type = btn.dataset.type;
    if (type === state.currentCard.answer) btn.classList.add("correct");
    else if (type === selectedType && !isCorrect) btn.classList.add("wrong");
  });

  if (isCorrect) {
    activePlayer.score += 1;
    activePlayer.correct += 1;
    if (state.mode === "single") {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    }
    playTone(660, 0.14);
  } else {
    activePlayer.wrong += 1;
    if (state.mode === "single") state.streak = 0;
    playTone(220, 0.2);
  }

  feedbackBox.className = `feedback-box ${isCorrect ? "correct" : "wrong"}`;
  feedbackTitle.textContent = isCorrect
    ? `✅ Doğru! +1 puan (${state.currentCard.answer})`
    : `❌ Yanlış! Doğru cevap: ${state.currentCard.answer}`;
  feedbackNote.textContent = state.currentCard.note;

  const willFinish = shouldEndAfterThisTurn();
  nextTurnBtn.textContent = willFinish
    ? "Sonuçları Gör 👑"
    : state.mode === "single"
      ? "Sonraki Kart →"
      : "Sırayı Geç →";

  renderStatusAndBoards();
}

function shouldEndAfterThisTurn() {
  if (state.deck.length === 0) return true;
  if (state.mode === "single") return state.questionsAsked >= state.target;

  // 2 oyunculu modda adil bitiş: iki oyuncu da eşit tur oynadıktan sonra kontrol et
  if (state.activePlayerIndex === 1) {
    const reached = state.players.some((p) => p.score >= state.target);
    return reached;
  }
  return false;
}

function handleNextTurn() {
  if (state.phase !== "feedback") return;
  if (shouldEndAfterThisTurn()) {
    finishGame();
    return;
  }
  if (state.mode === "duo") {
    state.activePlayerIndex = state.activePlayerIndex === 0 ? 1 : 0;
  }
  enterRollPhase();
}

// ================== OYUN SONU (TAÇLI GÖRSEL) ==================
function createAvatarSvg(withCrown, fillColor) {
  const crown = withCrown
    ? `<path d="M18 28 L24 8 L40 20 L50 6 L60 20 L76 8 L82 28 Z" fill="#f4b400" stroke="#b47b00" stroke-width="2.5" stroke-linejoin="round"/>`
    : "";
  return `
    <svg width="100" height="106" viewBox="0 0 100 106" aria-hidden="true">
      ${crown}
      <circle cx="50" cy="48" r="18" fill="${fillColor}" />
      <path d="M18 100 C18 76, 82 76, 82 100 Z" fill="${fillColor}" />
    </svg>
  `;
}

function finishGame() {
  state.phase = "finished";
  showView("end");
  summaryGrid.innerHTML = "";
  endVisual.innerHTML = "";

  if (state.mode === "single") {
    const p = state.players[0];
    const total = p.correct + p.wrong;
    const accuracy = total > 0 ? Math.round((p.correct / total) * 100) : 0;

    const stats = safeReadStats();
    if (p.score > stats.bestSingleScore) {
      stats.bestSingleScore = p.score;
      safeSaveStats(stats);
    }
    updateHeaderStats();

    endVisual.innerHTML = createAvatarSvg(accuracy >= 50, "#1e293b");
    winnerTitle.textContent = accuracy >= 70 ? "Tebrikler!" : "Güzel Deneme!";
    winnerSubtitle.textContent = `${total} kartta ${p.correct} doğru yaptın.`;

    [
      { label: "Toplam Puan", value: `${p.score}` },
      { label: "Başarı Oranı", value: `%${accuracy}` },
      { label: "En Uzun Seri", value: `${state.bestStreak}` }
    ].forEach((item) => {
      const card = document.createElement("div");
      card.className = "summary-card";
      const valEl = document.createElement("strong");
      valEl.textContent = item.value;
      const lblEl = document.createElement("span");
      lblEl.textContent = item.label;
      card.appendChild(valEl);
      card.appendChild(lblEl);
      summaryGrid.appendChild(card);
    });
    return;
  }

  // 2 oyunculu sonuç
  const [p0, p1] = state.players;
  const isTie = p0.score === p1.score;
  const p0Wins = p0.score > p1.score;

  [
    { player: p0, color: "#1e293b", crown: isTie || p0Wins },
    { player: p1, color: "#1e88e5", crown: isTie || !p0Wins }
  ].forEach(({ player, color, crown }) => {
    const wrap = document.createElement("div");
    wrap.className = "avatar-wrap";
    wrap.innerHTML = createAvatarSvg(crown, color);
    const label = document.createElement("span");
    label.className = "avatar-label";
    label.textContent = `${player.name} (${player.score})`;
    wrap.appendChild(label);
    endVisual.appendChild(wrap);
  });

  if (isTie) {
    winnerTitle.textContent = "Berabere! İkiniz de Kazandınız 👑";
    winnerSubtitle.textContent = `İki oyuncu da ${p0.score} doğruya ulaştı.`;
  } else {
    const winner = p0Wins ? p0 : p1;
    winnerTitle.textContent = `Kazanan: ${winner.name} 👑`;
    winnerSubtitle.textContent = `${p0.name} ${p0.score} — ${p1.score} ${p1.name}`;
  }

  state.players.forEach((player) => {
    const total = player.correct + player.wrong;
    const accuracy = total > 0 ? Math.round((player.correct / total) * 100) : 0;
    const card = document.createElement("div");
    card.className = "summary-card";
    const valEl = document.createElement("strong");
    valEl.textContent = `${player.score} Doğru`;
    const lblEl = document.createElement("span");
    lblEl.textContent = `${player.name} • %${accuracy} başarı`;
    card.appendChild(valEl);
    card.appendChild(lblEl);
    summaryGrid.appendChild(card);
  });
}

// ================== OLAY BAĞLANTILARI ==================
function init() {
  if (!window.TURAVI_DATA || !Array.isArray(window.TURAVI_DATA.cards)) {
    setupView.innerHTML = "<h2>Veri Yüklenemedi</h2><p>questions.js dosyası bulunamadı veya bozuk.</p>";
    return;
  }

  const stats = safeReadStats();
  state.soundEnabled = stats.soundEnabled;
  updateHeaderStats();
  renderTargetChoices();

  document.querySelectorAll(".choice-btn[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".choice-btn[data-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      renderTargetChoices();
    });
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    const current = safeReadStats();
    current.soundEnabled = state.soundEnabled;
    safeSaveStats(current);
    updateHeaderStats();
  });

  startGameBtn.addEventListener("click", startGame);
  rollCubeBtn.addEventListener("click", handleRollCube);
  nextTurnBtn.addEventListener("click", handleNextTurn);
  backToMenuBtn.addEventListener("click", () => showView("setup"));
  replayBtn.addEventListener("click", startGame);
  endMenuBtn.addEventListener("click", () => showView("setup"));

  // Klavye kısayolları: Enter (küp at / sonraki kart) ve 1-8 (seçenekler)
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (gameView.classList.contains("hidden")) return;

    if (e.key === "Enter" || e.key === " ") {
      if (state.phase === "rolling") {
        e.preventDefault();
        handleRollCube();
      } else if (state.phase === "feedback") {
        e.preventDefault();
        handleNextTurn();
      }
      return;
    }

    if (state.phase === "answering" && /^[1-8]$/.test(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const type = window.TURAVI_DATA.wordTypes[idx];
      if (type) handleAnswer(type);
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
