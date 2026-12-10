
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("event-search");
  const filterButtons = document.querySelectorAll(".filter-button");
  const eventCards = document.querySelectorAll(".event-card");
  const emptyResults = document.getElementById("empty-results");
  const eventTotal = document.getElementById("event-total");

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  let activeCategory = "todos";

  function filterEvents() {
    const search = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    eventCards.forEach(card => {
      const category = card.dataset.category;
      const searchableText = (
        card.dataset.search + " " + card.innerText
      ).toLowerCase();

      const matchesCategory =
        activeCategory === "todos" || category === activeCategory;

      const matchesSearch = searchableText.includes(search);

      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    emptyResults.hidden = visibleCount !== 0;

    eventTotal.textContent =
      `${String(visibleCount).padStart(2, "0")} GALERÍAS`;
  }

  searchInput.addEventListener("input", filterEvents);

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      activeCategory = button.dataset.filter;

      filterEvents();
    });
  });

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  filterEvents();
});
