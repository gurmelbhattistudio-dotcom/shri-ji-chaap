// Yahan apni APK ka direct download link dalein
const apkUrl = "https://github.com/gurmelbhattistudio-dotcom/shri-ji-chaap/releases/download/v1.0/app-release.apk";

let timeLeft = 15;
const totalTime = 15;

const countdownEl = document.getElementById("countdown");
const progressFill = document.getElementById("progress-fill");
const manualBtn = document.getElementById("manual-btn");
const timerText = document.getElementById("timer-text");
const fallbackNote = document.getElementById("fallback-note");

manualBtn.href = apkUrl;

const timer = setInterval(() => {
  timeLeft--;
  countdownEl.textContent = timeLeft;

  const progressPercent = ((totalTime - timeLeft) / totalTime) * 100;
  progressFill.style.width = progressPercent + "%";

  if (timeLeft <= 0) {
    clearInterval(timer);
    timerText.textContent = "Aapka download taiyaar hai!";
    manualBtn.classList.remove("hidden");
    fallbackNote.style.display = "block";

    // Auto download trigger
    window.location.href = apkUrl;
  }
}, 1000);
