const visionTextEl = document.getElementById("visionText");
const visionFullText = visionTextEl.textContent.trim();

let vIndex = 0;
let vTyping = false;
let vInterval = null;

function typeVision() {
  if (vTyping) return;

  vTyping = true;
  vIndex = 0;
  visionTextEl.textContent = "";
  visionTextEl.classList.add("typing");

  vInterval = setInterval(() => {
    if (vIndex < visionFullText.length) {
      visionTextEl.textContent += visionFullText.charAt(vIndex);
      vIndex++;
    } else {
      clearInterval(vInterval);
      visionTextEl.classList.remove("typing");
      vTyping = false;
    }
  }, 40);
}

visionTextEl.addEventListener("click", typeVision);