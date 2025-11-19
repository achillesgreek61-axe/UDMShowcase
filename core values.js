const coreValuesEl = document.getElementById("coreValues");

const originalCoreItems = Array.from(coreValuesEl.querySelectorAll("p")).map(
  (p) => p.textContent
);

let cIndex = 0;
let cShowing = false;

function showCoreValues() {
  if (cShowing) return;

  cShowing = true;
  cIndex = 0;
  coreValuesEl.innerHTML = "";
  coreValuesEl.classList.add("typing");

  const interval = setInterval(() => {
    if (cIndex < originalCoreItems.length) {
      const p = document.createElement("p");
      p.textContent = originalCoreItems[cIndex];
      p.classList.add("fade-item");
      coreValuesEl.appendChild(p);
      cIndex++;
    } else {
      clearInterval(interval);
      coreValuesEl.classList.remove("typing");
      cShowing = false;
    }
  }, 400);
}
coreValuesEl.addEventListener("click", showCoreValues);