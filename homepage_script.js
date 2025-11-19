const cards = document.querySelector(".cards");
const leftBtn = document.querySelector(".nav-btn.left");
const rightBtn = document.querySelector(".nav-btn.right");

leftBtn.addEventListener("click", () => {
  cards.scrollBy({ left: -300, behavior: "smooth"});
});

rightBtn.addEventListener("click", () => {
  cards.scrollBy({ left: 300, behavior: "smooth"});
});
