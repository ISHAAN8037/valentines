const yesButton = document.getElementById("yesButton");
const definitelyYesButton = document.getElementById("definitelyYesButton");
const answerSection = document.getElementById("answerSection");
const answerTitle = document.getElementById("answerTitle");
const answerText = document.getElementById("answerText");
const answerSticker = document.getElementById("answerSticker");
const heartsContainer = document.querySelector(".floating-hearts");
const heartTemplate = document.getElementById("heart-template");
const dateElement = document.querySelector(".date");

function formatToday() {
  try {
    const today = new Date();
    const formatter = new Intl.DateTimeFormat("en", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return formatter.format(today);
  } catch {
    return "";
  }
}

if (dateElement) {
  const text = formatToday();
  if (text) {
    dateElement.textContent = text;
  }
}

function createFloatingHearts() {
  if (!heartsContainer || !heartTemplate) return;

  const createHeart = () => {
    const clone = heartTemplate.content.firstElementChild.cloneNode(true);
    const sizeClass = Math.random() > 0.7 ? "large" : Math.random() < 0.3 ? "small" : "";
    if (sizeClass) clone.classList.add(sizeClass);

    const startLeft = Math.random() * 100;
    clone.style.left = `${startLeft}vw`;
    clone.style.bottom = "-40px";

    const duration = 6 + Math.random() * 4;
    clone.style.animationDuration = `${duration}s`;

    heartsContainer.appendChild(clone);

    setTimeout(() => {
      clone.remove();
    }, duration * 1000);
  };

  Array.from({ length: 14 }).forEach(() => {
    setTimeout(createHeart, Math.random() * 3500);
  });

  setInterval(createHeart, 900);
}

createFloatingHearts();

function launchConfettiHearts() {
  const count = 22;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.textContent = "❤";
      heart.className = "confetti-heart";

      const x = Math.random() * window.innerWidth;
      const y = window.innerHeight - 40;
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;

      const hue = 330 + Math.random() * 30;
      heart.style.color = `hsl(${hue}, 90%, 64%)`;

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 2600);
    }, i * 45);
  }
}

function handleYesClick(message) {
  answerSection.classList.remove("hidden");
  answerTitle.textContent = "Yay! You just made my whole day. 💕";
  answerText.textContent = message;
  answerSticker?.classList.remove("hidden");
  launchConfettiHearts();
}

yesButton?.addEventListener("click", () => {
  handleYesClick(
    "Thank you for saying yes. I love you more than words can say, and I can’t wait to keep making tiny, magical moments with you forever."
  );
});

definitelyYesButton?.addEventListener("click", () => {
  handleYesClick(
    "You didn’t just say yes, you said definitely yes – my heart is doing a happy little dance. I feel so, so lucky that I get to love you and be loved by you."
  );
});

