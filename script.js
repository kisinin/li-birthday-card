const button = document.querySelector("#wishButton");
const musicButton = document.querySelector("#musicButton");
const wishText = document.querySelector("#wishText");

const wishes = [
  "愿你一路有花、有风、有热气腾腾的生活，也有突然降临的小惊喜。",
  "愿今天所有的甜，都被你认真收下；愿新一岁，比想象里更明亮。",
  "李同学，祝你生日快乐。愿你开心不止今天，幸运不止今年。",
];

const colors = ["#e95c6f", "#ff8760", "#f8bd45", "#78c6a3", "#fff1d5"];
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioContext;
let isSongPlaying = false;

const birthdayMelody = [
  ["G4", 0.3],
  ["G4", 0.3],
  ["A4", 0.6],
  ["G4", 0.6],
  ["C5", 0.6],
  ["B4", 1],
  ["G4", 0.3],
  ["G4", 0.3],
  ["A4", 0.6],
  ["G4", 0.6],
  ["D5", 0.6],
  ["C5", 1],
  ["G4", 0.3],
  ["G4", 0.3],
  ["G5", 0.6],
  ["E5", 0.6],
  ["C5", 0.6],
  ["B4", 0.6],
  ["A4", 1],
  ["F5", 0.3],
  ["F5", 0.3],
  ["E5", 0.6],
  ["C5", 0.6],
  ["D5", 0.6],
  ["C5", 1.2],
];

const noteFrequencies = {
  G4: 392,
  A4: 440,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

function launchConfetti() {
  for (let index = 0; index < 56; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? "999px" : "3px";
    piece.style.setProperty("--x", `${Math.random() * 220 - 110}px`);
    piece.style.animationDelay = `${Math.random() * 180}ms`;
    document.body.appendChild(piece);

    window.setTimeout(() => piece.remove(), 1700);
  }
}

async function playBirthdaySong() {
  if (!AudioContext || isSongPlaying) {
    return;
  }

  audioContext = audioContext || new AudioContext();
  await audioContext.resume();

  if (audioContext.state !== "running") {
    throw new Error("Audio autoplay was blocked.");
  }

  isSongPlaying = true;
  musicButton.hidden = true;

  const masterGain = audioContext.createGain();
  masterGain.gain.setValueAtTime(0.18, audioContext.currentTime);
  masterGain.connect(audioContext.destination);

  let cursor = audioContext.currentTime + 0.08;

  birthdayMelody.forEach(([note, duration]) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(noteFrequencies[note], cursor);
    gain.gain.setValueAtTime(0, cursor);
    gain.gain.linearRampToValueAtTime(0.8, cursor + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, cursor + duration - 0.04);

    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(cursor);
    oscillator.stop(cursor + duration);
    cursor += duration + 0.06;
  });

  window.setTimeout(() => {
    isSongPlaying = false;
  }, Math.max(0, (cursor - audioContext.currentTime) * 1000));
}

function tryAutoplaySong() {
  playBirthdaySong().catch(() => {
    musicButton.hidden = false;
  });
}

button.addEventListener("click", () => {
  const nextWish = wishes[Math.floor(Math.random() * wishes.length)];
  wishText.textContent = nextWish;
  launchConfetti();
  playBirthdaySong().catch(() => {
    musicButton.hidden = false;
  });
});

musicButton.addEventListener("click", () => {
  playBirthdaySong().catch(() => {
    musicButton.hidden = false;
  });
});

document.addEventListener("click", () => {
  if (!musicButton.hidden) {
    playBirthdaySong().catch(() => {
      musicButton.hidden = false;
    });
  }
}, { once: true });

window.setTimeout(launchConfetti, 650);
window.addEventListener("DOMContentLoaded", tryAutoplaySong);
