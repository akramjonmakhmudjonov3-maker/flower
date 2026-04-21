document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("no");
  const yesBtn = document.getElementById("yes");
  const result = document.getElementById("result");

  function moveButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  }

  // 🔥 главное — убегает ДО клика
  noBtn.addEventListener("mouseenter", moveButton);

  // 🔥 для тачскринов (телефон)
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveButton();
  });

  // если вдруг поймали — всё равно убегает
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveButton();
  });

  yesBtn.addEventListener("click", () => {
    document.querySelector(".container").classList.add("hidden");
    result.classList.remove("hidden");
  });
});