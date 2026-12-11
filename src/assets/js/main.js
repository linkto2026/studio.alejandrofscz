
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

/* ==================================
   VISOR DE FOTOGRAFIAS
================================== */

const lightbox = document.getElementById("photo-lightbox");

if (lightbox) {
  const photos = Array.from(
    document.querySelectorAll(".gallery-photo")
  );

  const image = document.getElementById("lightbox-image");
  const closeButton = document.getElementById("lightbox-close");
  const prevButton = document.getElementById("lightbox-prev");
  const nextButton = document.getElementById("lightbox-next");
  const counter = document.getElementById("lightbox-counter");

  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;

    image.src = photos[currentIndex].dataset.photo;
    counter.textContent =
      `${currentIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    image.src = "";
    document.body.style.overflow = "";
  }

  photos.forEach((photo, index) => {
    photo.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  prevButton.addEventListener("click", () => {
    showPhoto(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showPhoto(currentIndex + 1);
  });

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  });
}

