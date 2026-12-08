const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const menuItems = [
  { category: "starter", name: "Kolorowe Caprese", price: "32 zł", description: "Pomidor malinowy, mozzarella, pesto i oliwa cytrynowa.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85", alt: "Kolorowa sałatka Caprese", tag: "Wegańskie", tagClass: "tag-green" },
  { category: "starter", name: "Carpaccio z buraka", price: "36 zł", description: "Burak, kozi ser, orzechy i miód truflowy.", image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=700&q=85", alt: "Carpaccio z buraka", tag: "Wegetariańskie", tagClass: "tag-orange" },
  { category: "main", name: "Risotto z dyni", price: "48 zł", description: "Kremowe risotto, dynia, szałwia i parmezan.", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=85", alt: "Risotto z dyni", tag: "Bestseller", tagClass: "tag-orange" },
  { category: "main", name: "Golonka w glazurze", price: "69 zł", description: "Mięso pieczone nisko, jabłko, kapusta i sos piwny.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85", alt: "Pieczone mięso z dodatkami", tag: "Szef poleca", tagClass: "tag-red" },
  { category: "pizza", name: "Pizza Leśna", price: "54 zł", description: "Grzyby, gorgonzola, tymianek i konfitura cebulowa.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=85", alt: "Pizza z grzybami", tag: "Bestseller", tagClass: "tag-orange" },
  { category: "pizza", name: "Pappardelle Rosso", price: "59 zł", description: "Domowy makaron, pomidor, chili i świeży parmezan.", image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=700&q=85", alt: "Makaron z pomidorowym sosem", tag: "Ostre", tagClass: "tag-red" },
  { category: "dessert", name: "Malinowa panna cotta", price: "29 zł", description: "Wanilia, maliny, kruszonka migdałowa i bez.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=85", alt: "Panna cotta z malinami", tag: "Wegetariańskie", tagClass: "tag-orange" },
  { category: "dessert", name: "Czekoladowy fondant", price: "31 zł", description: "Ciepłe ciasto, płynna czekolada i sorbet.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85", alt: "Czekoladowy fondant", tag: "Bestseller", tagClass: "tag-red" },
  { category: "drink", name: "Savora Spritz", price: "34 zł", description: "Pomarańcza, aperitif, wino musujące i żywe bąbelki.", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=85", alt: "Orzeźwiający koktajl pomarańczowy", tag: "Popularne", tagClass: "tag-orange" },
  { category: "drink", name: "Zielona lemoniada", price: "22 zł", description: "Cytryna, limonka, ogórek, mięta i tonic.", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85", alt: "Zielona lemoniada", tag: "Wegańskie", tagClass: "tag-green" }
];

function renderMenu() {
  const grid = $("#menu-grid");
  grid.innerHTML = menuItems.map(item => `
    <article class="menu-card reveal" data-category="${item.category}">
      <div class="menu-card-image">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <span class="tag ${item.tagClass}">${item.tag}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-title"><h3>${item.name}</h3><strong>${item.price}</strong></div>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
  observeReveal();
}

const header = $("#header");
const nav = $("#nav");
const menuToggle = $("#menu-toggle");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("active");
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

$$(".nav-link").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}));

const themeToggle = $("#theme-toggle");
const storedTheme = localStorage.getItem("savora-theme");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = storedTheme || (systemDark ? "dark" : "light");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  themeToggle.innerHTML = `<i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>`;
  themeToggle.setAttribute("aria-label", dark ? "Przełącz tryb jasny" : "Przełącz tryb ciemny");
  themeToggle.setAttribute("aria-pressed", String(dark));
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#171817" : "#f47b20");
}

applyTheme(initialTheme);
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("savora-theme", nextTheme);
  applyTheme(nextTheme);
});

function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(element => {
    if (!element.classList.contains("visible")) observer.observe(element);
  });
}

renderMenu();
observeReveal();

$$(".filter").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    $$(".menu-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const sections = $$("main section[id]");
const navLinks = $$(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

const lightbox = $("#lightbox");
const lightboxImage = $("#lightbox-image");
$$(".gallery-item").forEach(item => item.addEventListener("click", () => {
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = $("img", item).alt;
  lightbox.showModal();
}));
$(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

const reviewCards = $$(".review-card");
const dotsWrap = $(".slider-dots");
let reviewIndex = 0;

reviewCards.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Pokaż opinię ${index + 1}`);
  dot.addEventListener("click", () => showReview(index));
  dotsWrap.appendChild(dot);
});

function showReview(index) {
  reviewIndex = (index + reviewCards.length) % reviewCards.length;
  reviewCards.forEach((card, i) => card.classList.toggle("active", i === reviewIndex));
  $$(".slider-dots button").forEach((dot, i) => dot.classList.toggle("active", i === reviewIndex));
}

$(".slider-arrow.prev").addEventListener("click", () => showReview(reviewIndex - 1));
$(".slider-arrow.next").addEventListener("click", () => showReview(reviewIndex + 1));
showReview(0);

let reviewTimer = setInterval(() => showReview(reviewIndex + 1), 7000);
$(".review-slider").addEventListener("mouseenter", () => clearInterval(reviewTimer));
$(".review-slider").addEventListener("mouseleave", () => {
  reviewTimer = setInterval(() => showReview(reviewIndex + 1), 7000);
});

const dateInput = $("#date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
dateInput.min = localToday;

const reservationForm = $("#reservation-form");
reservationForm.addEventListener("submit", event => {
  event.preventDefault();
  const status = $("#form-status");
  const requiredFields = $$("[required]", reservationForm);
  let firstInvalid = null;

  requiredFields.forEach(field => {
    const group = field.closest(".form-group");
    const valid = field.checkValidity();
    group?.classList.toggle("error", !valid);
    if (!valid && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    status.textContent = "Uzupełnij wszystkie wymagane pola poprawnymi danymi.";
    status.className = "form-status error";
    firstInvalid.focus();
    return;
  }

  const name = $("#name").value.trim();
  status.textContent = `Dziękujemy, ${name}! To demonstracyjna rezerwacja — nie została wysłana do restauracji.`;
  status.className = "form-status success";
  reservationForm.reset();
  dateInput.min = localToday;
  $$(".form-group.error", reservationForm).forEach(group => group.classList.remove("error"));
});

reservationForm.addEventListener("input", event => {
  event.target.closest(".form-group")?.classList.remove("error");
  $("#form-status").textContent = "";
  $("#form-status").className = "form-status";
});

$("#newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#newsletter-email");
  if (!input.checkValidity()) {
    input.reportValidity();
    return;
  }
  input.value = "";
  input.placeholder = "Zapisano do newslettera!";
});

$("#year").textContent = new Date().getFullYear();

if (window.renderMathInElement) {
  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true }
    ],
    throwOnError: false
  });
}
