
document.addEventListener("DOMContentLoaded", function () {

  const home = document.getElementById("home");
  const letter = document.getElementById("letter");
  const finalScreen = document.getElementById("final");

  const startBtn = document.getElementById("startBtn");
  const envelope = document.getElementById("envelope");
  const envelopeHint = document.getElementById("envelopeHint");
  const letterCard = document.getElementById("letterCard");
  const continueBtn = document.getElementById("continueBtn");
  const forgiveBtn = document.getElementById("forgiveBtn");
  const finalMessage = document.getElementById("finalMessage");

  const heartContainer = document.getElementById("heart-container");

  let letterOpened = false;

  // SCREEN NAVIGATION
  function showScreen(target) {
    [home, letter, finalScreen].forEach(function (screen) {
      screen.classList.remove("active");
    });

    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // SCREEN 1 TO SCREEN 2
  startBtn.addEventListener("click", function () {
    showScreen(letter);
  });

  // OPEN ENVELOPE AND SHOW LETTER
  envelope.addEventListener("click", function () {

    if (letterOpened) return;

    letterOpened = true;

    envelope.classList.add("open");

    envelopeHint.textContent = "A little message from my heart ❤️";

    setTimeout(function () {
      letterCard.classList.add("visible");
      letterCard.setAttribute("aria-hidden", "false");
    }, 650);

  });

  // SCREEN 2 TO SCREEN 3
  continueBtn.addEventListener("click", function () {
    showScreen(finalScreen);
  });

  // FINAL BUTTON
  forgiveBtn.addEventListener("click", function () {

    finalMessage.textContent =
      "Thank you for reading my letter, Shrejal. I love you ❤️🥺";

    forgiveBtn.textContent = "Sending lots of love 💗";

    createCelebration();

  });

  // FLOATING HEARTS
  function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const emojis = ["❤️", "💕", "💗", "💖", "🩷"];

    heart.textContent = emojis[
      Math.floor(Math.random() * emojis.length)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 17) + "px";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";

    heartContainer.appendChild(heart);

    setTimeout(function () {
      heart.remove();
    }, 7500);
  }

  // HEARTS APPEAR PERIODICALLY
  setInterval(createHeart, 1400);

  // FINAL CELEBRATION
  function createCelebration() {
    for (let i = 0; i < 18; i++) {
      setTimeout(createHeart, i * 130);
    }
  }

});
