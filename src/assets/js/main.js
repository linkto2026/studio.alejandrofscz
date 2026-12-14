
document.addEventListener("DOMContentLoaded", () => {

  /* ==================================
     BUSCADOR Y FILTROS DE EVENTOS
  ================================== */

  const searchInput = document.getElementById("event-search");
  const filterButtons = document.querySelectorAll(".filter-button");
  const eventCards = document.querySelectorAll(".event-card");
  const emptyResults = document.getElementById("empty-results");
  const eventTotal = document.getElementById("event-total");

  let activeCategory = "todos";

  function filterEvents() {
    if (!searchInput) return;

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

    if (emptyResults) {
      emptyResults.hidden = visibleCount !== 0;
    }

    if (eventTotal) {
      eventTotal.textContent =
        `${String(visibleCount).padStart(2, "0")} GALERÍAS`;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterEvents);
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      activeCategory = button.dataset.filter;

      filterEvents();
    });
  });

  filterEvents();


  /* ==================================
     MENU MOVIL
  ================================== */

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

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


  /* ==================================
     CARRITO DE FOTOGRAFIAS
  ================================== */

  const CART_KEY = "studioAlejandroCart";

  const cartItemsElement = document.getElementById("cart-items");
  const cartCountElement = document.getElementById("cart-count");
  const cartTotalElement = document.getElementById("cart-total");
  const clearCartButton = document.getElementById("clear-cart");

  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

    if (!Array.isArray(cart)) {
      cart = [];
    }
  } catch (error) {
    cart = [];
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }

  function formatPrice(value) {
    return Number(value).toLocaleString("es-BO", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  }

  function renderCart() {
    const selectButtons = document.querySelectorAll(".photo-select");

    selectButtons.forEach(button => {
      const selected = cart.some(item =>
        item.event === button.dataset.event &&
        item.photo === button.dataset.photo
      );

      button.classList.toggle("selected", selected);
      button.textContent = selected ? "✓ Seleccionada" : "Seleccionar";
    });

    if (!cartItemsElement) return;

    cartItemsElement.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = "Todavía no seleccionaste fotografías.";
      cartItemsElement.appendChild(empty);
    }

    cart.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "cart-item";

      const information = document.createElement("div");

      const name = document.createElement("strong");
      name.textContent = item.event;

      const detail = document.createElement("span");
      detail.textContent = `Fotografía ${item.number}`;

      information.append(name, detail);

      const price = document.createElement("strong");
      price.textContent = `Bs ${formatPrice(item.price)}`;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "cart-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Eliminar fotografía");

      remove.addEventListener("click", () => {
        cart.splice(index, 1);
        saveCart();
      });

      row.append(information, price, remove);
      cartItemsElement.appendChild(row);
    });

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price),
      0
    );

    if (cartCountElement) {
      cartCountElement.textContent =
        `${cart.length} ${cart.length === 1 ? "fotografía seleccionada" : "fotografías seleccionadas"}`;
    }

    if (cartTotalElement) {
      cartTotalElement.textContent = `Bs ${formatPrice(total)}`;
    }

    const headerCount = document.getElementById("cart-count-header");

    if (headerCount) {
      headerCount.textContent = cart.length;
    }
  }

  document.querySelectorAll(".photo-select").forEach(button => {
    button.addEventListener("click", () => {

      const eventName = button.dataset.event;
      const photoPath = button.dataset.photo;

      const existingIndex = cart.findIndex(item =>
        item.event === eventName &&
        item.photo === photoPath
      );

      if (existingIndex !== -1) {
        cart.splice(existingIndex, 1);
      } else {
        cart.push({
          event: eventName,
          photo: photoPath,
          number: button.dataset.number,
          price: Number(button.dataset.price)
        });
      }

      saveCart();
    });
  });

  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      cart = [];
      saveCart();
    });
  }

  renderCart();


  /* ==================================
     VISOR DE FOTOGRAFIAS
  ================================== */

  const lightbox = document.getElementById("photo-lightbox");

  if (lightbox) {
    const photos = Array.from(
      document.querySelectorAll(".photo-view")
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
      counter.textContent = `${currentIndex + 1} / ${photos.length}`;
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
      photo.addEventListener("click", () => openLightbox(index));

      photo.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index);
        }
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
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
    });
  }

});
