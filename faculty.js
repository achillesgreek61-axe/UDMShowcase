document.querySelector(".scroll-down").addEventListener("click", () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
});

document.querySelectorAll(".arrow").forEach(arrow => {
    arrow.addEventListener("mouseenter", () => {
        arrow.style.transform = "scale(1.2) translateY(-50%)";
    });

    arrow.addEventListener("mouseleave", () => {
        arrow.style.transform = "scale(1) translateY(-50%)";
    });
});