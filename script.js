const keys = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const timestamps = [Date.now()];
let streak = 0;
let best = 0;

const cpmEl = document.getElementById("cpm");
const streakEl = document.getElementById("streak");
const bestEl = document.getElementById("best");

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomKey() {
  return keys[getRandomNumber(0, keys.length - 1)];
}

function targetRandomKey() {
  const next = getRandomKey();
  const key = document.getElementById(next);
  if (key) key.classList.add("selected");
}

function triggerOnce(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  el.addEventListener("animationend", () => el.classList.remove(className), {
    once: true,
  });
}

document.addEventListener("keydown", (event) => {
  const keyId = event.key.length === 1 ? event.key.toUpperCase() : "";
  const keyElement = keyId ? document.getElementById(keyId) : null;
  if (keyElement) keyElement.classList.add("pressed");
});

document.addEventListener("keyup", (event) => {
  const keyId = event.key.length === 1 ? event.key.toUpperCase() : "";
  const keyElement = keyId ? document.getElementById(keyId) : null;
  const highlightedKey = document.querySelector(".selected");

  if (keyElement) keyElement.classList.remove("pressed");
  if (!keyElement || !highlightedKey) return;

  if (keyId === highlightedKey.id) {
    triggerOnce(keyElement, "hit");
    timestamps.unshift(Date.now());
    const elapsedSeconds = (timestamps[0] - timestamps[1]) / 1000;
    const cpm =
      elapsedSeconds > 0 ? Math.min(999, Math.round(60 / elapsedSeconds)) : 0;

    streak += 1;
    if (streak > best) best = streak;

    cpmEl.textContent = cpm;
    streakEl.textContent = streak;
    bestEl.textContent = best;

    highlightedKey.classList.remove("selected");
    targetRandomKey();
  } else {
    streak = 0;
    streakEl.textContent = streak;
    triggerOnce(keyElement, "miss");
  }
});

targetRandomKey();
