const STORAGE_KEY = "forest_typing_user_v3";
let user = { classId: "", nickname: "", avatar: "cat", stars: 0 };
let currentLang = "en";
let soundOn = true;
let isComposing = false;

// 音效（無震動）
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, dur = 0.08, type = "sine", vol = 0.08) {
  if (!soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = type; osc.frequency.value = freq; gain.gain.value = vol;
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  osc.stop(audioCtx.currentTime + dur);
}
const sfx = {
  key: () => playTone(520, 0.05, "triangle", 0.05),
  err: () => playTone(190, 0.12, "sawtooth", 0.06),
  ok: () => { playTone(587, 0.09); setTimeout(() => playTone(784, 0.14), 70); },
  pop: () => { playTone(680, 0.07, "sine", 0.09); setTimeout(() => playTone(980, 0.08, "sine", 0.06), 40); },
  meow: () => { playTone(660, 0.12, "triangle", 0.08); setTimeout(() => playTone(880, 0.15, "triangle", 0.07), 90); },
  win: () => { [523,659,784,1046].forEach((f,i)=>setTimeout(()=>playTone(f,0.16), i*100)); }
};

// 初始化插圖
document.getElementById("brand-logo-svg").innerHTML = ANIMAL_SVGS.cat;
document.getElementById("hero-animals").innerHTML = ["cat","rabbit","fox","bear"].map(k => ANIMAL_SVGS[k]).join("");
document.getElementById("illust-bubble-card").innerHTML = ICON_SVGS.bubble;
document.getElementById("illust-cat-card").innerHTML = ICON_SVGS.catfish;

const picker = document.getElementById("avatar-picker");
let chosenAvatar = "cat";
Object.keys(ANIMAL_SVGS).forEach((k, idx) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "avatar-opt" + (idx === 0 ? " selected" : "");
  b.dataset.avatar = k;
  b.innerHTML = ANIMAL_SVGS[k];
  b.onclick = () => {
    document.querySelectorAll(".avatar-opt").forEach(x => x.classList.remove("selected"));
    b.classList.add("selected");
    chosenAvatar = k;
    sfx.key();
  };
  picker.appendChild(b);
});

function saveLocal() { localStorage.setItem(STORAGE_KEY, JSON.stringify(user)); updateTopBadge(); }
function loadLocal() { try { const r = localStorage.getItem(STORAGE_KEY); if (r) user = JSON.parse(r); } catch(e){} }
function updateTopBadge() {
  const badge = document.getElementById("user-badge");
  if (!user.classId) { badge.classList.add("hidden"); return; }
  badge.classList.remove("hidden");
  document.getElementById("badge-avatar").innerHTML = ANIMAL_SVGS[user.avatar] || ANIMAL_SVGS.cat;
  document.getElementById("badge-name").textContent = `${user.classId} ${user.nickname}`;
  document.getElementById("badge-star-count").textContent = user.stars;
}

// 傳送到 Google 試算表
async function uploadRecord(payload) {
  const el = document.getElementById("r-upload-status");
  if (!GOOGLE_SHEET_URL) { el.textContent = "（本機模式：未設定試算表）"; return; }
  el.textContent = "正在傳送紀錄給老師...";
  try {
    await fetch(GOOGLE_SHEET_URL, {
      method: "POST", mode: "no-cors", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toLocaleString("zh-TW"),
        classId: user.classId, nickname: user.nickname, avatar: user.avatar,
        lang: currentLang === "en" ? "英文" : "中文", ...payload
      })
    });
    el.textContent = "已成功傳送給老師！";
  } catch (e) { el.textContent = "傳送失敗，請檢查網路。"; }
}

function showView(id) {
  stopBubbleGame(); stopCatGame();
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

document.getElementById("btn-sound").onclick = () => {
  soundOn = !soundOn;
  document.getElementById("btn-sound").textContent = soundOn ? "音效開" : "已靜音";
};
document.getElementById("go-home").onclick = () => { if (user.classId) showView("view-menu"); };
document.querySelectorAll(".back-btn").forEach(btn => { btn.onclick = () => showView(btn.dataset.target); });

document.getElementById("btn-login").onclick = async () => {
  const cid = document.getElementById("input-classid").value.trim();
  const nick = document.getElementById("input-nickname").value.trim();
  if (!cid) { alert("請先輸入班級座號喔！（例如：301-05）"); return; }

  const btn = document.getElementById("btn-login");
  btn.disabled = true; btn.textContent = "讀取進度中...";
  user = { classId: cid, nickname: nick || cid, avatar: chosenAvatar, stars: 0 };

  if (GOOGLE_SHEET_URL) {
    try {
      const res = await fetch(`${GOOGLE_SHEET_URL}?classId=${encodeURIComponent(cid)}`);
      const info = await res.json();
      if (info.found) {
        user.stars = info.stars || 0;
        user.nickname = nick || info.nickname || cid;
        user.avatar = ANIMAL_SVGS[info.avatar] ? info.avatar : chosenAvatar;
        alert(`歡迎回來，${user.nickname}！\n已找回 ${user.stars} 顆星星（共 ${info.count} 筆紀錄）`);
      } else if (!nick) {
        alert("找不到這個座號的舊紀錄，請填寫暱稱建立新檔案！");
        btn.disabled = false; btn.textContent = "開始冒險"; return;
      }
    } catch (e) { console.warn(e); }
  }
  btn.disabled = false; btn.textContent = "開始冒險";
  saveLocal(); renderMenu(); showView("view-menu"); sfx.win();
};

document.getElementById("btn-logout").onclick = () => {
  user = { classId: "", nickname: "", avatar: "cat", stars: 0 };
  localStorage.removeItem(STORAGE_KEY);
  updateTopBadge(); showView("view-login");
};

// ===== 主選單 =====
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    renderMenu(); sfx.key();
  };
});

function renderMenu() {
  const grid = document.getElementById("practice-grid");
  grid.innerHTML = "";
  QUESTION_BANK[currentLang].levels.forEach(lvl => {
    const card = document.createElement("div");
    card.className = "mode-card";
    card.innerHTML = `<div class="card-illust">${ICON_SVGS[lvl.icon] || ICON_SVGS.scroll}</div><h3>${lvl.title}</h3><p>${lvl.desc}</p><span class="tag">${lvl.tag}</span>`;
    card.onclick = () => { lastRetryFn = () => startPractice(lvl); startPractice(lvl); };
    grid.appendChild(card);
  });
}

// ===== 虛擬鍵盤（中英文雙標示） =====
function buildKeyboard() {
  const box = document.getElementById("virtual-keyboard");
  box.innerHTML = "";
  KB_ROWS.forEach(row => {
    const rEl = document.createElement("div");
    rEl.className = "kb-row";
    row.forEach(k => {
      const kEl = document.createElement("div");
      kEl.className = `kb-key ${FINGER_MAP[k] || ""} ${k === " " ? "space" : ""}`;
      kEl.dataset.key = k;
      if (k === " ") {
        kEl.textContent = "空白鍵 SPACE";
      } else {
        kEl.innerHTML = `<span class="en-cap">${k.toUpperCase()}</span><span class="zh-cap">${ZHUYIN_MAP[k] || ""}</span>`;
      }
      rEl.appendChild(kEl);
    });
    box.appendChild(rEl);
  });
}
buildKeyboard();

function highlightKey(k) {
  const box = document.getElementById("virtual-keyboard");
  box.querySelectorAll(".kb-key").forEach(el => el.classList.remove("active"));
  if (!k) return;
  const target = box.querySelector(`.kb-key[data-key="${k.toLowerCase()}"]`);
  if (target) target.classList.add("active");
}

// ===== 基本練習 =====
let pState = null;
const pInput = document.getElementById("p-input");
const pSubmitBtn = document.getElementById("p-submit-btn");

pInput.addEventListener("compositionstart", () => { isComposing = true; });
pInput.addEventListener("compositionend", () => { isComposing = false; });

function startPractice(level) {
  // 隨機洗牌並最多抽 10 題
  const shuffled = [...level.items].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, Math.min(10, shuffled.length));
  const sessionLevel = { ...level, items: picked };

  pState = { level: sessionLevel, index: 0, startTime: Date.now(), totalTyped: 0, errors: 0 };
  showView("view-practice");
  document.getElementById("p-mode-hint").textContent =
    currentLang === "zh" ? "中文模式：輸入並選字完成後，請按 Enter 送出！" : "英文模式：打對自動跳下一題！";
  pSubmitBtn.classList.toggle("hidden", currentLang !== "zh");
  renderPracticeItem();
  pInput.value = "";
  pInput.focus();
}

function renderPracticeItem() {
  const item = pState.level.items[pState.index];
  document.getElementById("p-meaning").textContent = item.hint ? `提示：${item.hint}` : "";
  document.getElementById("p-progress").textContent = `${pState.index + 1}/${pState.level.items.length}`;
  updatePracticeDisplay("");
  if (item.key) highlightKey(item.key);
}

function updatePracticeDisplay(val) {
  const item = pState.level.items[pState.index];
  const text = item.text;
  let html = "";
  for (let i = 0; i < text.length; i++) {
    if (i < val.length) html += val[i] === text[i] ? `<span class="char-ok">${text[i]}</span>` : `<span class="char-err">${text[i]}</span>`;
    else if (i === val.length) html += `<span class="char-cur">${text[i]}</span>`;
    else html += text[i];
  }
  document.getElementById("p-target").innerHTML = html;
  if (!item.key) highlightKey(currentLang === "en" ? (text[val.length] || "") : "");
}

function submitChinesePractice() {
  if (!pState || isComposing) return;
  const val = pInput.value.trim();
  const target = pState.level.items[pState.index].text;
  if (!val) return;
  pState.totalTyped += Math.max(1, target.length);
  if (val === target) {
    sfx.ok();
    document.getElementById("p-feedback").textContent = "答對了！";
    pState.index++;
    pInput.value = "";
    if (pState.index >= pState.level.items.length) finishPractice();
    else renderPracticeItem();
  } else {
    pState.errors += Math.max(1, target.length);
    sfx.err();
    document.getElementById("p-feedback").textContent = "再試一次喔！請檢查字詞是否正確。";
    pInput.value = "";
  }
  updatePracticeStats();
}

function updatePracticeStats() {
  const acc = Math.max(0, Math.round((1 - pState.errors / Math.max(1, pState.totalTyped)) * 100));
  const mins = Math.max(0.05, (Date.now() - pState.startTime) / 60000);
  const cpm = Math.round(pState.totalTyped / mins);
  document.getElementById("p-acc").textContent = acc + "%";
  document.getElementById("p-wpm").textContent = cpm;
}

function finishPractice() {
  const acc = Math.max(0, Math.round((1 - pState.errors / Math.max(1, pState.totalTyped)) * 100));
  const mins = Math.max(0.05, (Date.now() - pState.startTime) / 60000);
  const cpm = Math.round(pState.totalTyped / mins);
  const stars = acc >= 92 ? 3 : acc >= 75 ? 2 : 1;
  user.stars += stars; saveLocal(); sfx.win();
  showResultModal({ mode: "基本練習", level: pState.level.title, score: acc, accuracy: acc + "%", speed: cpm + " 字/分", stars });
}

pSubmitBtn.onclick = submitChinesePractice;
pInput.addEventListener("keydown", (e) => {
  if (currentLang === "zh" && e.key === "Enter" && !isComposing) {
    e.preventDefault();
    submitChinesePractice();
  }
});
pInput.addEventListener("input", (e) => {
  if (!pState || currentLang === "zh") return;
  const val = e.target.value;
  const target = pState.level.items[pState.index].text;
  pState.totalTyped++;
  if (val.length > 0 && val[val.length - 1] !== target[val.length - 1]) {
    pState.errors++; sfx.err();
    document.getElementById("p-feedback").textContent = "再檢查看看這個字母喔～";
  } else {
    sfx.key(); document.getElementById("p-feedback").textContent = "";
  }
  updatePracticeDisplay(val);
  updatePracticeStats();
  if (val === target) {
    sfx.ok(); pState.index++; e.target.value = "";
    if (pState.index >= pState.level.items.length) finishPractice();
    else renderPracticeItem();
  }
});

// ===== 結算視窗 =====
let lastRetryFn = null;
function showResultModal(data) {
  document.getElementById("r-stars").innerHTML = Array(data.stars || 1).fill(ICON_SVGS.star).join("");
  document.getElementById("r-title").textContent = `完成：${data.level}`;
  document.getElementById("r-stats").innerHTML = `分數/表現：${data.score}<br>正確率：${data.accuracy}<br>速度/數量：${data.speed}`;
  document.getElementById("modal-result").classList.remove("hidden");
  uploadRecord(data);
}
document.getElementById("r-menu").onclick = () => { document.getElementById("modal-result").classList.add("hidden"); showView("view-menu"); };
document.getElementById("r-again").onclick = () => { document.getElementById("modal-result").classList.add("hidden"); if (lastRetryFn) lastRetryFn(); };

// ===== 小遊戲 1：打字泡泡 =====
let bTimer = null, bLoop = null, bubbles = [], bScore = 0, bCombo = 0, bMiss = 0;
const bInput = document.getElementById("b-input");
bInput.addEventListener("compositionstart", () => { isComposing = true; });
bInput.addEventListener("compositionend", () => { isComposing = false; });

function stopBubbleGame() { clearInterval(bTimer); cancelAnimationFrame(bLoop); }
document.getElementById("start-bubble-game").onclick = () => { lastRetryFn = startBubbleGame; startBubbleGame(); };
document.getElementById("b-restart").onclick = startBubbleGame;

function startBubbleGame() {
  stopBubbleGame(); showView("view-bubble");
  bubbles = []; bScore = 0; bCombo = 0; bMiss = 0;
  document.getElementById("bubble-layer").innerHTML = "";
  document.getElementById("bubble-fx-layer").innerHTML = "";
  document.getElementById("b-score").textContent = 0;
  document.getElementById("b-combo").textContent = 0;
  document.getElementById("b-miss").textContent = 0;
  bInput.value = ""; bInput.focus();

  spawnBubble();
  bTimer = setInterval(spawnBubble, 2300);
  const step = () => {
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.y -= b.speed; b.el.style.top = b.y + "px";
      if (b.y < -60) {
        b.el.remove(); bubbles.splice(i, 1);
        bMiss++; bCombo = 0;
        document.getElementById("b-miss").textContent = bMiss;
        document.getElementById("b-combo").textContent = 0;
        sfx.err();
        if (bMiss >= 5) {
          stopBubbleGame();
          const stars = bScore >= 120 ? 3 : bScore >= 50 ? 2 : 1;
          user.stars += stars; saveLocal();
          showResultModal({ mode: "打字泡泡", level: "泡泡派對", score: bScore, accuracy: "-", speed: `漏掉 ${bMiss} 顆`, stars });
          return;
        }
      }
    }
    bLoop = requestAnimationFrame(step);
  };
  bLoop = requestAnimationFrame(step);
}

const BUBBLE_COLORS = [
  "radial-gradient(circle at 30% 30%, #fff, rgba(255,214,224,0.88))",
  "radial-gradient(circle at 30% 30%, #fff, rgba(199,234,255,0.88))",
  "radial-gradient(circle at 30% 30%, #fff, rgba(255,241,196,0.88))",
  "radial-gradient(circle at 30% 30%, #fff, rgba(209,247,228,0.88))"
];
function spawnBubble() {
  const pool = QUESTION_BANK[currentLang].gamePool;
  const text = pool[Math.floor(Math.random() * pool.length)];
  const layer = document.getElementById("bubble-layer");
  const el = document.createElement("div");
  el.className = "bubble-item";
  el.style.background = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
  el.textContent = text;
  const x = 30 + Math.random() * Math.max(100, layer.clientWidth - 160);
  const y = layer.clientHeight - 10;
  el.style.left = x + "px"; el.style.top = y + "px";
  layer.appendChild(el);
  bubbles.push({ text, x, y, speed: 0.45 + Math.random() * 0.4, el });
}

function tryPopBubble(val) {
  let hit = false;
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    if (b.text === val) {
      const fx = document.createElement("div");
      fx.className = "pop-text";
      fx.style.left = b.x + "px"; fx.style.top = b.y + "px";
      const pts = 10 + bCombo * 2;
      fx.textContent = bCombo >= 2 ? `+${pts} Combo x${bCombo + 1}` : `+${pts}`;
      document.getElementById("bubble-fx-layer").appendChild(fx);
      setTimeout(() => fx.remove(), 800);

      b.el.remove(); bubbles.splice(i, 1);
      bScore += pts; bCombo++;
      document.getElementById("b-score").textContent = bScore;
      document.getElementById("b-combo").textContent = bCombo;
      bInput.value = ""; sfx.pop(); hit = true; break;
    }
  }
  return hit;
}
bInput.addEventListener("keydown", (e) => {
  if (currentLang === "zh" && e.key === "Enter" && !isComposing) {
    e.preventDefault();
    if (!tryPopBubble(bInput.value.trim())) bInput.value = "";
  }
});
bInput.addEventListener("input", () => {
  if (currentLang === "zh") return;
  const val = bInput.value.trim();
  bubbles.forEach(b => b.el.classList.toggle("matched", val.length > 0 && b.text.startsWith(val)));
  tryPopBubble(val);
});

// ===== 小遊戲 2：小貓咪吃魚（野餐池塘） =====
let cLoop = null, catBody = [], fishes = [], cTargetFish = null, cEaten = 0, cGoal = null, animTick = 0;
const cInput = document.getElementById("c-input");
cInput.addEventListener("compositionstart", () => { isComposing = true; });
cInput.addEventListener("compositionend", () => { isComposing = false; });

function stopCatGame() { cancelAnimationFrame(cLoop); }
document.getElementById("start-cat-game").onclick = () => { lastRetryFn = startCatGame; startCatGame(); };

function startCatGame() {
  stopCatGame(); showView("view-cat");
  cEaten = 0; cTargetFish = null; cGoal = null;
  catBody = [];
  for (let i = 0; i < 4; i++) catBody.push({ x: 180 - i * 24, y: 220 });
  fishes = [];
  for (let i = 0; i < 5; i++) spawnFish();
  updateCatHUD(); cInput.value = ""; cInput.focus();
  drawCatLoop();
}

function spawnFish() {
  const pool = QUESTION_BANK[currentLang].gamePool;
  const used = fishes.map(f => f.text);
  let text = pool[Math.floor(Math.random() * pool.length)];
  for (let t = 0; t < 10 && used.includes(text); t++) text = pool[Math.floor(Math.random() * pool.length)];
  const colors = ["#ff9f68", "#55aef0", "#ffd166", "#f284b6", "#4fb89b"];
  fishes.push({
    text, x: 110 + Math.random() * 680, y: 80 + Math.random() * 280,
    color: colors[Math.floor(Math.random() * colors.length)], phase: Math.random() * 6.28
  });
  renderFishTags();
}

function renderFishTags() {
  const layer = document.getElementById("fish-layer");
  layer.innerHTML = "";
  fishes.forEach(f => {
    const tag = document.createElement("div");
    tag.className = "fish-tag" + (cTargetFish === f ? " locked" : "");
    tag.style.left = (f.x / 900 * 100) + "%";
    tag.style.top = ((f.y - 34) / 440 * 100) + "%";
    tag.textContent = f.text;
    layer.appendChild(tag);
  });
}
function updateCatHUD() {
  document.getElementById("c-eaten").textContent = cEaten;
  document.getElementById("c-length").textContent = catBody.length;
  document.getElementById("c-lock-badge").textContent = cTargetFish ? `目標：${cTargetFish.text}` : "尚未鎖定目標";
}

function eatFishByValue(val) {
  const match = fishes.find(f => f.text === val);
  if (!match) return false;
  cGoal = { x: match.x, y: match.y };
  fishes = fishes.filter(f => f !== match);
  cTargetFish = null; cInput.value = ""; cEaten++;
  const tail = catBody[catBody.length - 1];
  catBody.push({ x: tail.x, y: tail.y }, { x: tail.x, y: tail.y });
  spawnFish(); updateCatHUD(); sfx.meow();
  return true;
}

cInput.addEventListener("keydown", (e) => {
  if (currentLang === "zh" && e.key === "Enter" && !isComposing) {
    e.preventDefault();
    if (!eatFishByValue(cInput.value.trim())) cInput.value = "";
  }
});
cInput.addEventListener("input", () => {
  if (currentLang === "zh") return;
  const val = cInput.value.trim();
  cTargetFish = val ? (fishes.find(f => f.text.startsWith(val)) || null) : null;
  renderFishTags(); updateCatHUD();
  if (val) eatFishByValue(val);
});

document.getElementById("c-finish").onclick = () => {
  const stars = cEaten >= 8 ? 3 : cEaten >= 3 ? 2 : 1;
  user.stars += stars; saveLocal();
  showResultModal({
    mode: "小貓咪吃魚", level: "無壓力自由選詞",
    score: cEaten * 10, accuracy: "-", speed: `吃了 ${cEaten} 條魚（貓長 ${catBody.length} 節）`, stars
  });
};

function drawCatLoop() {
  animTick += 0.06;
  const canvas = document.getElementById("cat-canvas");
  const ctx = canvas.getContext("2d");

  // 池塘漸層背景
  const bg = ctx.createLinearGradient(0, 0, 0, 440);
  bg.addColorStop(0, "#cdeede"); bg.addColorStop(1, "#a7dec6");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 900, 440);

  // 荷葉裝飾
  [[90, 80, 34], [810, 95, 38], [130, 370, 30], [780, 355, 32]].forEach(([x,y,r]) => {
    ctx.fillStyle = "#5fb88e";
    ctx.beginPath(); ctx.arc(x, y, r, 0.25, Math.PI * 2 - 0.25); ctx.lineTo(x, y); ctx.fill();
  });

  // 瞄準虛線
  if (cTargetFish) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,138,91,0.7)";
    ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(catBody[0].x, catBody[0].y); ctx.lineTo(cTargetFish.x, cTargetFish.y); ctx.stroke();
    ctx.restore();
  }

  // 移動貓咪
  if (cGoal) {
    const head = catBody[0], dx = cGoal.x - head.x, dy = cGoal.y - head.y;
    if (Math.hypot(dx, dy) > 6) { head.x += dx * 0.14; head.y += dy * 0.14; }
    else cGoal = null;
  }
  for (let i = 1; i < catBody.length; i++) {
    const prev = catBody[i - 1], cur = catBody[i];
    const dx = prev.x - cur.x, dy = prev.y - cur.y, d = Math.hypot(dx, dy);
    if (d > 22) { cur.x += (dx / d) * (d - 22); cur.y += (dy / d) * (d - 22); }
  }

  // 畫小魚（會輕輕擺尾）
  fishes.forEach(f => {
    const wag = Math.sin(animTick * 2 + f.phase) * 4;
    ctx.save(); ctx.translate(f.x, f.y + Math.sin(animTick + f.phase) * 2);
    ctx.fillStyle = f.color;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(32, -10 + wag); ctx.lineTo(32, 10 + wag); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-9, -3, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3c342e"; ctx.beginPath(); ctx.arc(-10, -3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // 畫長長橘貓身體
  for (let i = catBody.length - 1; i >= 1; i--) {
    const seg = catBody[i];
    ctx.fillStyle = i % 2 === 0 ? "#ffb36b" : "#ffa14d";
    ctx.beginPath(); ctx.arc(seg.x, seg.y, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e67e22";
    ctx.beginPath(); ctx.ellipse(seg.x, seg.y - 9, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  // 畫可愛橘貓頭
  const head = catBody[0];
  ctx.save(); ctx.translate(head.x, head.y);
  ctx.fillStyle = "#ffa048";
  ctx.beginPath(); ctx.moveTo(-16,-8); ctx.lineTo(-12,-27); ctx.lineTo(-2,-14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16,-8); ctx.lineTo(12,-27); ctx.lineTo(2,-14); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ff9eb5";
  ctx.beginPath(); ctx.arc(-12, 5, 4, 0, Math.PI * 2); ctx.arc(12, 5, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3c342e";
  ctx.beginPath(); ctx.arc(-7, -3, 3, 0, Math.PI * 2); ctx.arc(7, -3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ff7675";
  ctx.beginPath(); ctx.arc(0, 3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  cLoop = requestAnimationFrame(drawCatLoop);
}

// ===== 自動從 Google 試算表讀取額外題庫 =====
async function loadSheetBank() {
  if (!GOOGLE_SHEET_URL) return;
  try {
    const res = await fetch(`${GOOGLE_SHEET_URL}?action=getBank`);
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.items)) return;
    data.items.forEach(row => {
      const bank = QUESTION_BANK[row.lang];
      if (!bank) return;
      if (row.levelId === "en_game" || row.levelId === "zh_game") {
        if (!bank.gamePool.includes(row.text)) bank.gamePool.push(row.text);
      } else {
        const lvl = bank.levels.find(l => l.id === row.levelId);
        if (lvl && !lvl.items.some(it => it.text === row.text)) {
          lvl.items.push({ text: row.text, hint: row.hint });
        }
      }
    });
  } catch (e) {
    console.warn("未載入試算表題庫，改用內建題庫", e);
  }
}
loadSheetBank();

loadLocal();
if (user.classId) { updateTopBadge(); renderMenu(); showView("view-menu"); }
