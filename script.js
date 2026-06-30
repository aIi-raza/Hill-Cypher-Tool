/* ---------------- Hill cipher core (unchanged math) ---------------- */

const keyMatrix = [
  [6, 24, 1],
  [13, 16, 10],
  [20, 17, 15],
];

function cleanText(text) {
  return text.toUpperCase().replace(/[^A-Z ]/g, "");
}

function modInverseMatrix(matrix) {
  const det =
    (matrix[0][0] *
      (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) -
      matrix[0][1] *
        (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
      matrix[0][2] *
        (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0])) % 26;

  const modInv = (a, m) => {
    a = ((a % m) + m) % m;
    for (let x = 1; x < m; x++) {
      if ((a * x) % m === 1) return x;
    }
    return null;
  };

  const invDet = modInv(det, 26);
  if (invDet === null) return null;

  const adj = [];
  adj[0] = [
    (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) % 26,
    -(matrix[0][1] * matrix[2][2] - matrix[0][2] * matrix[2][1]) % 26,
    (matrix[0][1] * matrix[1][2] - matrix[0][2] * matrix[1][1]) % 26,
  ];
  adj[1] = [
    -(matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) % 26,
    (matrix[0][0] * matrix[2][2] - matrix[0][2] * matrix[2][0]) % 26,
    -(matrix[0][0] * matrix[1][2] - matrix[0][2] * matrix[1][0]) % 26,
  ];
  adj[2] = [
    (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0]) % 26,
    -(matrix[0][0] * matrix[2][1] - matrix[0][1] * matrix[2][0]) % 26,
    (matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]) % 26,
  ];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      adj[i][j] = (((adj[i][j] * invDet) % 26) + 26) % 26;
    }
  }

  return adj;
}

function multiplyMatrix(mat, vec) {
  const result = [];
  for (let i = 0; i < 3; i++) {
    result[i] = 0;
    for (let j = 0; j < 3; j++) {
      result[i] += mat[i][j] * vec[j];
    }
    result[i] %= 26;
  }
  return result;
}

function insertSpaces(original, transformed) {
  let result = "";
  let i = 0;
  for (const ch of original) {
    if (ch === " ") {
      result += " ";
    } else {
      result += transformed[i++] || "";
    }
  }
  if (i < transformed.length) {
    result += transformed.slice(i);
  }
  return result;
}

function encrypt(message) {
  const clean = cleanText(message);
  const letters = clean.replace(/ /g, '').split('');
  const paddingNeeded = (3 - (letters.length % 3)) % 3;

  for (let i = 0; i < paddingNeeded; i++) {
    letters.push('X');
  }

  let cipher = '';
  for (let i = 0; i < letters.length; i += 3) {
    const nums = letters.slice(i, i + 3).map(c => c.charCodeAt(0) - 65);
    const res = multiplyMatrix(keyMatrix, nums);
    cipher += res.map(n => String.fromCharCode(n + 65)).join('');
  }
  const spaced = insertSpaces(clean, cipher);
  return spaced + paddingNeeded;
}

function decrypt(ciphertext) {
  const inverseKey = modInverseMatrix(keyMatrix);
  if (!inverseKey) return null;

  const paddingCount = parseInt(ciphertext[ciphertext.length - 1], 10);
  const textBody = ciphertext.slice(0, -1);

  const clean = cleanText(textBody);
  const letters = clean.replace(/ /g, '').split('');

  let message = '';
  for (let i = 0; i < letters.length; i += 3) {
    const nums = letters.slice(i, i + 3).map(c => c.charCodeAt(0) - 65);
    const res = multiplyMatrix(inverseKey, nums);
    message += res.map(n => String.fromCharCode(n + 65)).join('');
  }

  const spaced = insertSpaces(clean, message);
  return spaced.slice(0, spaced.length - paddingCount);
}

/* ---------------- UI wiring ---------------- */

const hero = document.getElementById("hero");
const thread = document.getElementById("thread");
const messageEl = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const modeSelect = document.querySelector(".mode-select");
const modeTrigger = document.getElementById("modeTrigger");
const modeMenu = document.getElementById("modeMenu");
const modeLabel = document.getElementById("modeLabel");

let currentMode = "encrypt";

/* Keep the thread's bottom clearance matched to the composer's real
   height, so multi-line / wrapped messages never overlap the bar. */
const composerDock = document.querySelector(".composer-dock");
const composerResizeObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const h = Math.ceil(entry.target.offsetHeight);
    document.documentElement.style.setProperty("--composer-h", h + "px");
  }
});
composerResizeObserver.observe(composerDock);

/* mode dropdown */
modeTrigger.addEventListener("click", () => {
  modeSelect.classList.toggle("open");
});
modeMenu.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  currentMode = li.dataset.value;
  modeLabel.textContent = currentMode === "encrypt" ? "Encrypt" : "Decrypt";
  [...modeMenu.children].forEach(c => c.classList.toggle("active", c === li));
  modeSelect.classList.remove("open");
});
document.addEventListener("click", (e) => {
  if (!modeSelect.contains(e.target)) modeSelect.classList.remove("open");
});

/* autosize textarea */
messageEl.addEventListener("input", () => {
  messageEl.style.height = "auto";
  messageEl.style.height = Math.min(messageEl.scrollHeight, 160) + "px";
});
messageEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    submit();
  }
});

sendBtn.addEventListener("click", submit);

function addMessage(role, contentHTML) {
  const row = document.createElement("div");
  row.className = `msg ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = contentHTML;
  row.appendChild(bubble);
  thread.appendChild(row);
  requestAnimationFrame(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  });
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function submit() {
  const raw = messageEl.value.trim();
  if (!raw) return;

  if (!hero.hidden) {
    hero.hidden = true;
    document.body.classList.add("chat-active");
    thread.hidden = false;
  }

  addMessage("user", escapeHTML(raw));

  const modeWord = currentMode === "encrypt" ? "Encrypt" : "Decrypt";
  const output = currentMode === "encrypt" ? encrypt(raw) : decrypt(raw);

  if (output === null) {
    addMessage("assistant",
      `<span class="tag">${modeWord}</span><div class="error-text">Key matrix is not invertible mod 26 — can't decrypt with this key.</div>`);
  } else {
    addMessage("assistant",
      `<span class="tag">${modeWord}ed</span><div class="result-text">${escapeHTML(output)}</div>`);
  }

  messageEl.value = "";
  messageEl.style.height = "auto";
}