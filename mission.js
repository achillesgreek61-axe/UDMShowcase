const missionTextEl = document.getElementById("missionText");
const missionFullText = missionTextEl.textContent.trim();

let mIndex = 0;
let mTyping = false;
let mInterval = null;

function typeMission() {
  if (mTyping) return; 

  mTyping = true;
  mIndex = 0;
  missionTextEl.textContent = "";
  missionTextEl.classList.add("typing");

  mInterval = setInterval(() => {
    if (mIndex < missionFullText.length) {
      missionTextEl.textContent += missionFullText.charAt(mIndex);
      mIndex++;
    } else {
      clearInterval(mInterval);
      missionTextEl.classList.remove("typing");
      mTyping = false;
    }
  }, 40); 
}

missionTextEl.addEventListener("click", typeMission);