const MAX = 4;
const COLORS = ["red", "green", "yellow", "purple", "orange"]; // 5 warna target

let bottles = [];
let selected = null;
let gameCompleted = false;
let moveCount = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function initGame() {
  let pool = [];
  COLORS.forEach(c => {
    for (let i = 0; i < MAX; i++) pool.push(c);
  });

  shuffle(pool);
  bottles = [];
  gameCompleted = false;
  moveCount = 0;

  // Buat 5 botol utama dengan target warna di atasnya
  for (let i = 0; i < 5; i++) {
    bottles.push({
      layers: pool.splice(0, MAX),
      target: COLORS[i]
    });
  }

  // Buat 2 botol bantuan kosong (tanpa target)
  for (let i = 0; i < 2; i++) {
    bottles.push({
      layers: [],
      target: null
    });
  }

  selected = null;
  render();
  
  // Update skor display
  updateScoreDisplay();
}

function render() {
  const game = document.getElementById("game");
  game.innerHTML = "";

  bottles.forEach((bottle, i) => {
    // Kontainer Wrapper (Papan + Botol)
    const wrapper = document.createElement("div");
    wrapper.className = "bottle-wrapper";

    // --- Membuat Card Label di Atas Botol ---
    const card = document.createElement("div");
    card.className = "color-card";
    
    if (bottle.target) {
      card.innerText = bottle.target.toUpperCase();
      card.style.color = bottle.target;
      card.style.borderBottom = `3px solid ${bottle.target}`;
    } else {
      card.innerText = "BANTUAN";
      card.style.color = "#888";
      card.style.fontSize = "8px";
    }
    wrapper.appendChild(card);

    // --- Membuat Botol ---
    const div = document.createElement("div");
    div.className = "bottle";
    if (selected === i) div.classList.add("selected");

    div.onclick = () => selectBottle(i);

    // Render lapisan warna di dalam botol
    bottle.layers.forEach(color => {
      const layer = document.createElement("div");
      layer.className = "layer";
      layer.style.background = color;
      div.appendChild(layer);
    });

    wrapper.appendChild(div);
    game.appendChild(wrapper);
  });
}

function selectBottle(i) {
  if (selected === null) {
    if (bottles[i].layers.length === 0) return;
    selected = i;
  } else {
    if (selected !== i) {
      pour(selected, i);
      moveCount++;
    }
    selected = null;
  }
  render();
}

function pour(from, to) {
  const bFrom = bottles[from].layers;
  const bTo = bottles[to].layers;

  if (bFrom.length === 0) return;
  if (bTo.length >= MAX) return;

  const color = bFrom[bFrom.length - 1];
  
  // Aturan tuang: Botol tujuan harus kosong atau warna atasnya sama
  if (bTo.length > 0 && bTo[bTo.length - 1] !== color) return;

  bFrom.pop();
  bTo.push(color);

  checkWin();
}

function checkWin() {
  const isWin = bottles.every(b => {
    // Botol berlabel harus penuh dengan warna yang tepat
    if (b.target) {
      return b.layers.length === MAX && b.layers.every(c => c === b.target);
    }
    // Botol bantuan harus dikosongkan untuk menang
    return b.layers.length === 0;
  });

  if (isWin) {
    gameCompleted = true;
    setTimeout(() => {
      alert("Hebat! Semua warna tersusun sesuai kartunya! 🎉");
      // Aktifkan tombol lanjut
      enableNextButton();
    }, 300);
  }
}

// Fungsi untuk mengaktifkan tombol lanjut
function enableNextButton() {
  const scoreLink = document.getElementById('scoreLink');
  if (scoreLink) {
    scoreLink.style.opacity = "1";
    scoreLink.style.pointerEvents = "auto";
    scoreLink.style.filter = "none";
  }
}

// Fungsi untuk menghitung skor
function calculateScore() {
  if (!gameCompleted) {
    // Jika belum selesai, hitung progress
    let correctBottles = 0;
    
    // Hitung botol yang sudah benar
    for (let i = 0; i < 5; i++) {
      const bottle = bottles[i];
      if (bottle.layers.length === MAX && bottle.layers.every(c => c === bottle.target)) {
        correctBottles++;
      }
    }
    
    // Hitung botol bantuan yang kosong
    let emptyHelperBottles = 0;
    for (let i = 5; i < bottles.length; i++) {
      if (bottles[i].layers.length === 0) {
        emptyHelperBottles++;
      }
    }
    
    // Logika skor berdasarkan progress
    if (correctBottles === 5 && emptyHelperBottles === 2) {
      return 3; // Semua benar
    } else if (correctBottles >= 3 && emptyHelperBottles >= 1) {
      return 2; // Cukup baik
    } else if (correctBottles >= 1) {
      return 1; // Sedikit progress
    }
    return 0; // Belum ada progress
  }
  
  // Jika game selesai, beri skor maksimal
  return 3;
}

// Fungsi untuk update display skor
function updateScoreDisplay() {
  const scoreDisplay = document.getElementById('scoreDisplay');
  if (scoreDisplay) {
    const score = calculateScore();
    scoreDisplay.innerHTML = `Skor: ${score} bintang`;
    scoreDisplay.style.display = 'block';
  }
}

// Ekspos fungsi calculateScore ke window
window.calculateScore = calculateScore;
window.gameCompleted = gameCompleted;

document.getElementById("reset").onclick = initGame;

// Initialize game
initGame();