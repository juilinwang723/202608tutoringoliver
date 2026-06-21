const filterButtons = document.querySelectorAll(".filter-button");
const lessonCards = document.querySelectorAll(".lesson-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    lessonCards.forEach((card) => {
      const topics = card.dataset.topics.split(" ");
      const visible = filter === "all" || topics.includes(filter);
      card.classList.toggle("hidden", !visible);
    });
  });
});
