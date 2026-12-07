const title = document.getElementById("page-title");
const labels = { overview: "Vue d’ensemble", communication: "Communication", intelligence: "Intelligence", platform: "Plateforme" };

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.toggle("active", item === button));
    const view = button.dataset.view;
    title.textContent = labels[view] || labels.overview;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = view !== "overview" && !card.dataset.groups.split(" ").includes(view);
    });
  });
});

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", async () => {
    const result = await window.quanticHub.open(button.dataset.open);
    if (!result.ok) window.alert(result.error || "Impossible d’ouvrir cette destination.");
  });
});