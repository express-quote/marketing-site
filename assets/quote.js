// The sample quote on the home page: pick a package, switch add-ons on and
// off, and the price updates the way it does on a homeowner's real quote.
document.addEventListener("DOMContentLoaded", () => {
  const tiers = [...document.querySelectorAll(".tier")];
  const addons = [...document.querySelectorAll(".addon")];
  const total = document.querySelector("[data-total]");
  if (!tiers.length || !total) return;

  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

  const update = () => {
    const tier = tiers.find((t) => t.getAttribute("aria-pressed") === "true");
    let sum = Number(tier.dataset.price);
    for (const a of addons) {
      if (a.getAttribute("aria-checked") === "true") sum += Number(a.dataset.price);
    }
    total.textContent = money(sum);
  };

  for (const t of tiers) {
    t.addEventListener("click", () => {
      for (const other of tiers) other.setAttribute("aria-pressed", String(other === t));
      update();
    });
  }
  for (const a of addons) {
    a.addEventListener("click", () => {
      a.setAttribute("aria-checked", String(a.getAttribute("aria-checked") !== "true"));
      update();
    });
  }
  update();
});
