const allEmojis = ["🍕", "🌈", "🐶", "🚀", "🎈", "🍩", "🐱", "🦄", "🐸", "🍓", "🐢", "⚽", "🎮", "🍔"];
let cards = [];
let firstCard = null;
let secondCard = null;
let moves = 0;
let timer = 0;
let timerInterval = null;

function shuffle(array) {
  return [...array].sort(() => 0.5 - Math.random());
}

function startGame() {
  clearInterval(timerInterval);
  document.getElementById("bgMusic").currentTime = 0;
  document.getElementById("bgMusic").play();

  const board = document.getElementById("gameBoard");
  const difficulty = document.getElementById("difficulty").value;
  board.innerHTML = "";
  moves = 0;
  timer = 0;
  document.getElementById("moveCount").textContent = moves;
  document.getElementById("timer").textContent = timer;
  document.getElementById("startBtn").textContent = "🔄 Restart";

  let pairCount = difficulty === "easy" ? 6 : difficulty === "medium" ? 8 : 12;
  const selectedEmojis = shuffle(allEmojis).slice(0, pairCount);
  cards = shuffle([...selectedEmojis, ...selectedEmojis]);

  board.style.gridTemplateColumns = `repeat(${Math.ceil(Math.sqrt(pairCount * 2))}, 80px)`;

  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = index;
    card.dataset.emoji = emoji;
    card.innerHTML = "❓";
    card.onclick = () => flipCard(card);
    board.appendChild(card);
  });

  firstCard = null;
  secondCard = null;

  timerInterval = setInterval(() => {
    timer++;
    document.getElementById("timer").textContent = timer;
  }, 1000);
}

function flipCard(card) {
  if (card.classList.contains("matched") || card === firstCard) return;

  document.getElementById("tapSound").play();

  card.textContent = card.dataset.emoji;
  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else if (!secondCard) {
    secondCard = card;
    moves++;
    document.getElementById("moveCount").textContent = moves;

    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      resetSelection();
      checkWin();
    } else {
      setTimeout(() => {
        firstCard.textContent = "❓";
        secondCard.textContent = "❓";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetSelection();
      }, 800);
    }
  }
}

function resetSelection() {
  firstCard = null;
  secondCard = null;
}

function checkWin() {
  const matched = document.querySelectorAll(".card.matched");
  if (matched.length === cards.length) {
    clearInterval(timerInterval);
    setTimeout(() => {
      alert(`🎉 You won in ${moves} moves and ${timer} seconds!`);
    }, 300);
  }
}
