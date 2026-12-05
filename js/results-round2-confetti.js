(function () {
  const hero = document.querySelector(".round-two-hero");
  const confettiLayer = document.querySelector(".results-confetti-wrap");

  if (
    new URLSearchParams(window.location.search).get("round") === "1" ||
    !hero ||
    !confettiLayer ||
    typeof window.triggerResultsConfetti !== "function"
  ) return;

  confettiLayer.classList.add("round-two-confetti-hidden");

  let hideTimer;
  hero.addEventListener("click", () => {
    confettiLayer.classList.add("is-active");
    window.triggerResultsConfetti(25, 25);
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      confettiLayer.classList.remove("is-active");
    }, 6500);
  });
})();
