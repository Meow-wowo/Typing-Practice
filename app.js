// ===== 狀態與存檔 =====
const STORAGE_KEY = "forest_typing_user_v1";
let user = { classId: "", nickname: "", avatar: "🐱", stars: 0, records: [] };
let currentLang = "en";
let soundOn = true;

// 音效（Web Audio API，無震動）
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, dur = 0.08, type = "sine", vol = 0.08) {
  if (!soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = vol;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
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

function saveLocal() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  updateTopBadge();
}
function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) user = JSON.parse(raw);
  } catch (e) {}
}
function updateTopBadge() {
  const badge = document.getElementById("user-badge");
  if (!user.nickname) { badge.classList.add("hidden"); return; }
  badge.classList.remove("hidden");
  document.getElementById("badge-avatar").textContent = user.avatar;
  document.getElementById("badge-name").textContent = `${user.classId} ${user.nickname}`;
  document.getElementById("badge-star-count").textContent = user.stars;
}

// 傳送到 Google 試算表
async function uploadRecord(payload) {
  const statusEl = document.getElementById("r-upload-status");
  if (!GOOGLE_SHEET_URL) {
    statusEl.textContent = "（本機模式：老師尚未填入 Google 試算表網址）";
    return;
  }
  statusEl.textContent = "正在傳送紀錄給老師... ⏳";
  try {
    await fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toLocaleString("zh-TW"),
        classId: user.classId,
        nickname: user.nickname,
        avatar: user.avatar,
        lang: currentLang === "en" ? "英文" : "中文",
        ...payload
      })
    });
    statusEl.textContent = "✅ 已成功傳送給老師！";
  } catch (err) {
    statusEl.textContent = "⚠️ 傳送失敗，但進度已存在本機。";
  }
}

// 切換畫面
function showView(id) {
  stopBubbleGame();
  stopCatGame();
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===== 初始化與登入 =====
document.getElementById("btn-sound").onclick = () => {
  soundOn = !soundOn;
  document.getElementById("btn-sound").textContent = soundOn ? "🔊 音效開" : "🔇 已靜音";
};
document.getElementById("go-home").onclick = () => {
  if (user.nickname) showView("view-menu");
};
document.querySelectorAll(".back-btn").forEach(btn => {
  btn.onclick = () => showView(btn.dataset.target);
});

let chosenAvatar = "🐱";
document.querySelectorAll(".avatar-opt").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".avatar-opt").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    chosenAvatar = btn.dataset.avatar;
    sfx.key();
  };
});

document.getElementById("btn-login").onclick = () => {
  const cid = document.getElementById("input-classid").value.trim() || "000-00";
  const nick = document.getElementById("input-nickname").value.trim();
  if (!nick) { alert("請先輸入你的暱稱喔！"); return; }
  if (user.classId !== cid || user.nickname !== nick) {
    user = { classId: cid, nickname: nick, avatar: chosenAvatar, stars: 0, records: [] };
  } else {
    user.avatar = chosenAvatar;
  }
  saveLocal();
  renderMenu();
  showView("view-menu");
  sfx.win();
};

document.getElementById("btn-logout").onclick = () => {
  user.nickname = "";
  updateTopBadge();
  showView("view-login");
};

// 魔法存檔碼
function openSaveModal(isImport = false) {
  const modal = document.getElementById("modal-save");
  const ta = document.getElementById("save-code-text");
  document.getElementById("save-modal-title").textContent = isImport ? "📥 貼上魔法存檔碼" : "💾 你的魔法存檔碼";
  if (isImport) {
    ta.value = "";
    document.getElementById("btn-copy-code").classList.add("hidden");
    document.getElementById("btn-apply-code").classList.remove("hidden");
  } else {
    ta.value = btoa(unescape(encodeURIComponent(JSON.stringify(user))));
    document.getElementById("btn-copy-code").classList.remove("hidden");
    document.getElementById("btn-apply-code").classList.add("hidden");
  }
  modal.classList.remove("hidden");
}
document.getElementById("btn-save-code").onclick = () => openSaveModal(false);
document.getElementById("btn-open-import").onclick = () => openSaveModal(true);
document.getElementById("btn-close-save").onclick = () => document.getElementById("modal-save").classList.add("hidden");
document.getElementById("btn-copy-code").onclick = () => {
  const ta = document.getElementById("save-code-text");
  ta.select();
  navigator.clipboard?.writeText(ta.value);
  alert("存檔碼已複製！可以貼到 Notion 保存囉！");
};
document.getElementById("btn-apply-code").onclick = () => {
  try {
    const decoded = JSON.parse(decodeURIComponent(escape(atob(document.getElementById("save-code-text").value.trim()))));
    user = decoded;
    saveLocal();
    document.getElementById("modal-save").classList.add("hidden");
    renderMenu();
    showView("view-menu");
    sfx.win();
  } catch (e) {
    alert("代碼格式不正確，請重新貼上試試看！");
  }
};

// ===== 主選單 =====
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    renderMenu();
    sfx.key();
  };
});

function renderMenu() {
  const grid = document.getElementById("practice-grid");
  grid.innerHTML = "";
  QUESTION_BANK[currentLang].levels.forEach(lvl => {
    const card = document.createElement("div");
    card.className = "mode-card";
    card.innerHTML = `<div class="card-emoji">${lvl.emoji}</div><h3>${lvl.title}</h3><p>${lvl.desc}</p><span class="tag">${lvl.tag}</span>`;
    card.onclick = () => startPractice(lvl);
    grid.appendChild(card);
  });
}

// ===== 基本練習 =====
let pState = null;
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
      kEl.textContent = k === " " ? "空白鍵 SPACE" : k.toUpperCase();
      rEl.appendChild(kEl);
    });
    box.appendChild(rEl);
  });
}
buildKeyboard();

function highlightNextKey(ch) {
  const box = document.getElementById("virtual-keyboard");
  if (currentLang !== "en") { box.classList.add("hidden"); return; }
  box.classList.remove("hidden");
  box.querySelectorAll(".kb-key").forEach(k => k.classList.remove("active"));
  if (!ch) return;
  const target = box.querySelector(`.kb-key[data-key="${ch.toLowerCase()}"]`);
  if (target) target.classList.add("active");
}

function startPractice(level) {
  pState = {
    level, index: 0, startTime: Date.now(),
    totalTyped: 0, errors: 0, totalChars: level.items.reduce((s, x) => s + x.text.length, 0)
  };
  showView("view-practice");
  renderPracticeItem();
  const inp = document.getElementById("p-input");
  inp.value = "";
  inp.focus();
}

function renderPracticeItem() {
  const item = pState.level.items[pState.index];
  document.getElementById("p-meaning").textContent = item.hint ? `💡 ${item.hint}` : "";
  document.getElementById("p-progress").textContent = `${pState.index + 1}/${pState.level.items.length}`;
  updatePracticeDisplay("");
}

function updatePracticeDisplay(val) {
  const item = pState.level.items[pState.index].text;
  let html = "";
  for (let i = 0; i < item.length; i++) {
    if (i < val.length) {
      html += val[i] === item[i] ? `<span class="char-ok">${item[i]}</span>` : `<span class="char-err">${item[i]}</span>`;
    } else if (i === val.length) {
      html += `<span class="char-cur">${item[i]}</span>`;
    } else {
      html += item[i];
    }
  }
  document.getElementById("p-target").innerHTML = html;
  highlightNextKey(item[val.length] || "");
}

document.getElementById("p-input").addEventListener("input", (e) => {
  if (!pState) return;
  const val = e.target.value;
  const target = pState.level.items[pState.index].text;
  pState.totalTyped++;
  if (val.length > 0 && val[val.length - 1] !== target[val.length - 1]) {
    pState.errors++;
    sfx.err();
    document.getElementById("p-feedback").textContent = "再檢查看看這個字喔～";
  } else {
    sfx.key();
    document.getElementById("p-feedback").textContent = "";
  }
  updatePracticeDisplay(val);
  const acc = Math.max(0, Math.round((1 - pState.errors / Math.max(1, pState.totalTyped)) * 100));
  const mins = Math.max(0.05, (Date.now() - pState.startTime) / 60000);
  const cpm = Math.round(pState.totalTyped / mins);
  document.getElementById("p-acc").textContent = acc + "%";
  document.getElementById("p-wpm").textContent = cpm;

  if (val === target) {
    sfx.ok();
    pState.index++;
    e.target.value = "";
    if (pState.index >= pState.level.items.length) {
      const stars = acc >= 92 ? 3 : acc >= 75 ? 2 : 1;
      user.stars += stars;
      saveLocal();
      sfx.win();
      showResultModal({
        mode: "基本練習", level: pState.level.title,
        score: acc, accuracy: acc + "%", speed: cpm + " 字/分", stars
      });
    } else {
      renderPracticeItem();
    }
  }
});

// ===== 結算視窗 =====
let lastRetryFn = null;
function showResultModal(data) {
  document.getElementById("r-stars").textContent = "⭐".repeat(data.stars || 1);
  document.getElementById("r-title").textContent = `完成：${data.level}`;
  document.getElementById("r-stats").innerHTML = `分數/表現：${data.score}<br>正確率：${data.accuracy}<br>速度/數量：${data.speed}`;
  document.getElementById("modal-result").classList.remove("hidden");
  uploadRecord(data);
}
document.getElementById("r-menu").onclick = () => {
  document.getElementById("modal-result").classList.add("hidden");
  showView("view-menu");
};
document.getElementById("r-again").onclick = () => {
  document.getElementById("modal-result").classList.add("hidden");
  if (lastRetryFn) lastRetryFn();
};

// ===== 小遊戲 1：打字泡泡 =====
let bTimer = null, bLoop = null, bubbles = [], bScore = 0, bCombo = 0, bMiss = 0;
function stopBubbleGame() {
  clearInterval(bTimer); cancelAnimationFrame(bLoop);
}
document.getElementById("start-bubble-game").onclick = () => { lastRetryFn = startBubbleGame; startBubbleGame(); };
document.getElementById("b-restart").onclick = startBubbleGame;

function startBubbleGame() {
  stopBubbleGame();
  showView("view-bubble");
  bubbles = []; bScore = 0; bCombo = 0; bMiss = 0;
  document.getElementById("bubble-arena").innerHTML = "";
  document.getElementById("b-score").textContent = 0;
  document.getElementById("b-combo").textContent = 0;
  document.getElementById("b-miss").textContent = 0;
  document.getElementById("b-input").value = "";
  document.getElementById("b-input").focus();

  spawnBubble();
  bTimer = setInterval(spawnBubble, 2200);
  const step = () => {
    const arena = document.getElementById("bubble-arena");
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.y -= b.speed;
      b.el.style.top = b.y + "px";
      if (b.y < -60) {
        b.el.remove();
        bubbles.splice(i, 1);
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

function spawnBubble() {
  const pool = QUESTION_BANK[currentLang].gamePool;
  const text = pool[Math.floor(Math.random() * pool.length)];
  const arena = document.getElementById("bubble-arena");
  const el = document.createElement("div");
  el.className = "bubble-item";
  el.textContent = text;
  const x = 20 + Math.random() * Math.max(100, arena.clientWidth - 150);
  const y = arena.clientHeight - 10;
  el.style.left = x + "px";
  el.style.top = y + "px";
  arena.appendChild(el);
  bubbles.push({ text, x, y, speed: 0.45 + Math.random() * 0.45, el });
}

document.getElementById("b-input").addEventListener("input", (e) => {
  const val = e.target.value.trim();
  let matched = false;
  bubbles.forEach((b, idx) => {
    if (b.text.startsWith(val) && val.length > 0) b.el.classList.add("matched");
    else b.el.classList.remove("matched");
    if (b.text === val) {
      b.el.remove();
      bubbles.splice(idx, 1);
      bScore += 10 + bCombo * 2;
      bCombo++;
      document.getElementById("b-score").textContent = bScore;
      document.getElementById("b-combo").textContent = bCombo;
      e.target.value = "";
      sfx.pop();
      matched = true;
    }
  });
  if (!matched && val.length > 0) sfx.key();
});

// ===== 小遊戲 2：小貓咪吃魚（無時間限制・身體變長） =====
let cLoop = null, catBody = [], fishes = [], cTargetFish = null, cEaten = 0, cGoal = null;
function stopCatGame() { cancelAnimationFrame(cLoop); }
document.getElementById("start-cat-game").onclick = () => { lastRetryFn = startCatGame; startCatGame(); };

function startCatGame() {
  stopCatGame();
  showView("view-cat");
  cEaten = 0; cTargetFish = null; cGoal = null;
  catBody = [];
  for (let i = 0; i < 4; i++) catBody.push({ x: 180 - i * 24, y: 220 });
  fishes = [];
  for (let i = 0; i < 5; i++) spawnFish();
  updateCatHUD();
  document.getElementById("c-input").value = "";
  document.getElementById("c-input").focus();
  drawCatLoop();
}

function spawnFish() {
  const pool = QUESTION_BANK[currentLang].gamePool;
  const used = fishes.map(f => f.text);
  let text = pool[Math.floor(Math.random() * pool.length)];
  for (let tries = 0; tries < 10 && used.includes(text); tries++) {
    text = pool[Math.floor(Math.random() * pool.length)];
  }
  const x = 110 + Math.random() * 680;
  const y = 70 + Math.random() * 300;
  const colors = ["#ff9f68", "#6db8f7", "#ffd166", "#f284b6", "#5ec2a6"];
  fishes.push({ text, x, y, color: colors[Math.floor(Math.random() * colors.length)] });
  renderFishTags();
}

function renderFishTags() {
  const layer = document.getElementById("fish-layer");
  layer.innerHTML = "";
  fishes.forEach(f => {
    const tag = document.createElement("div");
    tag.className = "fish-tag" + (cTargetFish === f ? " locked" : "");
    tag.style.left = (f.x / 900 * 100) + "%";
    tag.style.top = ((f.y - 30) / 440 * 100) + "%";
    tag.textContent = f.text;
    layer.appendChild(tag);
  });
}

function updateCatHUD() {
  document.getElementById("c-eaten").textContent = cEaten;
  document.getElementById("c-length").textContent = catBody.length;
  document.getElementById("c-lock-badge").textContent = cTargetFish ? `🎯 目標：${cTargetFish.text}` : "尚未鎖定魚兒";
}

document.getElementById("c-input").addEventListener("input", (e) => {
  const val = e.target.value.trim();
  if (!val) { cTargetFish = null; renderFishTags(); updateCatHUD(); return; }
  // 智慧鎖定任一條開頭相符的魚
  if (!cTargetFish || !cTargetFish.text.startsWith(val)) {
    cTargetFish = fishes.find(f => f.text.startsWith(val)) || null;
  }
  renderFishTags();
  updateCatHUD();
  if (cTargetFish && cTargetFish.text === val) {
    // 遊過去吃掉並長高一節！
    const eatenFish = cTargetFish;
    cGoal = { x: eatenFish.x, y: eatenFish.y };
    fishes = fishes.filter(f => f !== eatenFish);
    cTargetFish = null;
    e.target.value = "";
    cEaten++;
    // 增加貓咪身體長度（尾巴長長兩節更有成就感！）
    const tail = catBody[catBody.length - 1];
    catBody.push({ x: tail.x, y: tail.y }, { x: tail.x, y: tail.y });
    spawnFish();
    updateCatHUD();
    sfx.meow();
  }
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
  const canvas = document.getElementById("cat-canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 可愛草地點綴
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(80 + i * 150, 90 + (i % 2) * 240, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  // 讓貓咪滑向最新吃掉的魚
  if (cGoal) {
    const head = catBody[0];
    const dx = cGoal.x - head.x;
    const dy = cGoal.y - head.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 6) {
      head.x += dx * 0.14;
      head.y += dy * 0.14;
    } else {
      cGoal = null;
    }
  }
  // 身體一節一節跟隨（長長貓咪）
  for (let i = 1; i < catBody.length; i++) {
    const prev = catBody[i - 1], cur = catBody[i];
    const dx = prev.x - cur.x, dy = prev.y - cur.y;
    const d = Math.hypot(dx, dy);
    if (d > 22) {
      cur.x += (dx / d) * (d - 22);
      cur.y += (dy / d) * (d - 22);
    }
  }

  // 畫小魚
  fishes.forEach(f => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(18, 0); ctx.lineTo(30, -10); ctx.lineTo(30, 10); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#333";
    ctx.beginPath(); ctx.arc(-10, -3, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // 畫貓咪身體（從尾巴畫到頭）
  for (let i = catBody.length - 1; i >= 1; i--) {
    const seg = catBody[i];
    ctx.fillStyle = i % 2 === 0 ? "#ffb36b" : "#ffa14d";
    ctx.beginPath();
    ctx.arc(seg.x, seg.y, 17, 0, Math.PI * 2);
    ctx.fill();
  }
  // 畫可愛貓咪頭
  const head = catBody[0];
  ctx.save();
  ctx.translate(head.x, head.y);
  ctx.fillStyle = "#ff9d42";
  // 耳朵
  ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(-12, -26); ctx.lineTo(-2, -14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16, -8); ctx.lineTo(12, -26); ctx.lineTo(2, -14); ctx.fill();
  // 臉
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3c342e";
  ctx.beginPath(); ctx.arc(-7, -3, 3, 0, Math.PI * 2); ctx.arc(7, -3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ff6b6b";
  ctx.beginPath(); ctx.arc(0, 3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  cLoop = requestAnimationFrame(drawCatLoop);
}

// 啟動
loadLocal();
if (user.nickname) {
  updateTopBadge();
  renderMenu();
  showView("view-menu");
}