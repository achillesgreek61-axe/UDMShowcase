const hymnTextEl = document.getElementById("hymnText");
const hymnFullText = hymnTextEl.textContent.trim();

let hyIndex = 0;
let hyTyping = false;
let hyInterval = null;

function typeHymn() {
  if (hyTyping) return;

  hyTyping = true;
  hyIndex = 0;
  hymnTextEl.textContent = "";
  hymnTextEl.classList.add("typing");

  hyInterval = setInterval(() => {
    if (hyIndex < hymnFullText.length) {
      hymnTextEl.textContent += hymnFullText.charAt(hyIndex);
      hyIndex++;
    } else {
      clearInterval(hyInterval);
      hymnTextEl.classList.remove("typing");
      hyTyping = false;
    }
  }, 30);
}

hymnTextEl.addEventListener("click", typeHymn);