const historyTextEl = document.getElementById("historyText");
const historyFullText = historyTextEl.textContent.trim();

let hIndex = 0;
let hTyping = false;
let hInterval = null;

function typeHistory() {
  if (hTyping) return;

  hTyping = true;
  hIndex = 0;
  historyTextEl.textContent = "";
  historyTextEl.classList.add("typing");

  hInterval = setInterval(() => {
    if (hIndex < historyFullText.length) {
      historyTextEl.textContent += historyFullText.charAt(hIndex);
      hIndex++;
    } else {
      clearInterval(hInterval);
      historyTextEl.classList.remove("typing");
      hTyping = false;
    }
  }, 25);
}

historyTextEl.addEventListener("click", typeHistory);