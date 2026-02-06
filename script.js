const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// Make NO button escape 😈
noBtn.addEventListener("mouseenter", () => {
  const container = document.querySelector(".button-container");
  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
});

// YES button 💖
yesBtn.addEventListener("click", () => {
  const bgm = document.getElementById("bgm");
  if (bgm) {
    bgm.currentTime = 0;
    bgm.volume = 0;
    bgm.play();

    let vol = 0;
    const fadeIn = setInterval(() => {
      if (vol < 0.7) {
        vol += 0.05;
        bgm.volume = vol;
      } else {
        clearInterval(fadeIn);
      }
    }, 200);
  }

  questionContainer.style.display = "none";
  heartLoader.style.display = "block";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "block";
    gifResult.play();
  }, 3000);
});