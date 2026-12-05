(function () {
  const panels = document.querySelectorAll("[data-results-round-panel]");

  if (panels.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const requestedRound = params.get("round");
  const currentRound = requestedRound === "1" ? "1" : "2";
  const descriptions = {
    "1": "SUTRAM 2026 - Round 1 shortlist and official results PDF.",
    "2": "Congratulations to the 25 finalist teams selected for the SUTRAM 2026 final round. View the official Round 2 finalist list."
  };

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.resultsRoundPanel !== currentRound;
  });

  document.title = `SUTRAM 2026 | Round ${currentRound} Results`;
  document.querySelectorAll(
    'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'
  ).forEach((meta) => {
    meta.content = descriptions[currentRound];
  });

})();
