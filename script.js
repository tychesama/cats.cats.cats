const cards = document.querySelectorAll(".cat-card");

function toggleCard(card) {
  const existingTitle = card.querySelector(".official-title");
  const isOpening = existingTitle?.hasAttribute("hidden");

  cards.forEach((item) => {
    item.classList.remove("is-selected");
    item.setAttribute("aria-expanded", "false");
    item.querySelector(".official-title")?.setAttribute("hidden", "");
  });

  if (!existingTitle || !isOpening) {
    return;
  }

  card.classList.add("is-selected");
  card.setAttribute("aria-expanded", "true");
  existingTitle.removeAttribute("hidden");
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    toggleCard(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    toggleCard(card);
  });
});
