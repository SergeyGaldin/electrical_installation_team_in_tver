/* =====================================================================
   ДАННЫЕ ПРАЙС-ЛИСТА — меняйте цены и названия прямо здесь
   ===================================================================== */
const PRICES = [
  {
    group: "Прокладка кабеля и трасс",
    items: [
      ["Прокладка кабеля до 4 мм²", "100 ₽ / п.м"],
      ["Прокладка TV-кабеля", "100 ₽ / п.м"],
      ["Прокладка слаботочного кабеля", "100 ₽ / п.м"],
      ["Прокладка гофры d16–32 мм", "50 ₽ / п.м"],
      ["Прокладка гофры d от 40 мм", "60 ₽ / п.м"],
      ["Кабель-канал до 60×40 мм", "85 ₽ / п.м"],
      ["Кабель-канал от 60×40 мм", "100 ₽ / п.м"],
      ["Труба ПВХ", "80 ₽ / п.м"],
    ],
  },
  {
    group: "Штробление",
    items: [
      ["Газосиликат", "400 ₽ / п.м"],
      ["Кирпич", "400 ₽ / п.м"],
      ["Бетон", "800 ₽ / п.м"],
      ["Пеноблок", "120 ₽ / п.м"],
    ],
  },
  {
    group: "Сверление подрозетников",
    items: [
      ["Гипсокартон", "120 ₽ / шт"],
      ["Газосиликат", "300 ₽ / шт"],
      ["Дерево", "300 ₽ / шт"],
      ["Кирпич", "400 ₽ / шт"],
      ["Бетон", "800 ₽ / шт"],
    ],
  },
  {
    group: "Установочные работы",
    items: [
      ["Установка подрозетника", "180 ₽ / шт"],
      ["Установка розетки", "450 ₽ / шт"],
      ["Установка выключателя", "400 ₽ / шт"],
    ],
  },
  {
    group: "Коммутация распаячных коробок",
    items: [
      ["На WAGO", "500 ₽ / шт"],
      ["Скрутка", "600 ₽ / шт"],
      ["Гильза", "650 ₽ / шт"],
    ],
  },
  {
    group: "Осветительные работы",
    items: [
      ["Установка светильника", "400 ₽ / шт"],
      ["Установка люстры", "от 1000 ₽ / шт"],
      ["Установка прожектора", "1000 ₽ / шт"],
      ["Установка светильника на фасаде", "1500 ₽ / шт"],
    ],
  },
  {
    group: "Электрощитовое оборудование",
    items: [
      ["Установка однополюсного автомата", "400 ₽ / шт"],
      ["Установка двухполюсного автомата", "450 ₽ / шт"],
      ["Установка трёхполюсного автомата", "500 ₽ / шт"],
      ["Установка однофазного счётчика", "1000 ₽ / шт"],
      ["Установка трёхфазного счётчика", "1500 ₽ / шт"],
      ["Установка накладного щита", "1500 ₽ / шт"],
      ["Установка внутреннего щита", "5000 ₽ / шт"],
      ["Сборка и подключение щита", "от 10 000 до 35 000 ₽"],
    ],
  },
  {
    group: "Демонтаж",
    items: [
      ["Демонтаж светильника", "100 ₽ / шт"],
      ["Демонтаж розетки", "50 ₽ / шт"],
      ["Демонтаж провода", "50 ₽ / п.м"],
      ["Демонтаж кабель-канала", "50 ₽ / п.м"],
    ],
  },
  {
    group: "Ввод в дом",
    items: [
      ["Заземление", "15 000 ₽ / шт"],
      ["Копка траншеи", "от 300 ₽ / п.м"],
    ],
  },
  {
    group: "Отверстия в перегородках",
    items: [
      ["Кирпич", "300 ₽ / шт"],
      ["Пеноблок", "300 ₽ / шт"],
      ["Газосиликат", "300 ₽ / шт"],
      ["Бетон", "600 ₽ / шт"],
      ["Отверстия по фасаду", "700 ₽ / шт"],
    ],
  },
];

/* ---------- Рендер прайс-листа ---------- */
const priceListEl = document.getElementById("priceList");

priceListEl.innerHTML = PRICES.map(
  (g) => `
  <article class="price-card reveal">
    <h3 class="price-card__title">${g.group}</h3>
    <ul class="price-list">
      ${g.items
        .map(
          ([name, price]) => `
        <li class="price-row" data-name="${name.toLowerCase()}">
          <span class="price-row__name">${name}</span>
          <span class="price-row__dots"></span>
          <span class="price-row__value">${price}</span>
        </li>`,
        )
        .join("")}
    </ul>
  </article>
`,
).join("");

/* ---------- Поиск по прайсу ---------- */
const searchInput = document.getElementById("priceSearch");
const priceEmpty = document.getElementById("priceEmpty");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  let total = 0;

  document.querySelectorAll(".price-card").forEach((card) => {
    let shown = 0;
    card.querySelectorAll(".price-row").forEach((row) => {
      const match = !q || row.dataset.name.includes(q);
      row.hidden = !match;
      if (match) shown++;
    });
    card.hidden = shown === 0;
    total += shown;
  });

  priceEmpty.hidden = total !== 0;
});

/* ---------- SVG-заглушки для картинок ---------- */
function placeholder(text) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1c2c47"/>
        <stop offset="1" stop-color="#0d1526"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <g stroke="#ffc32b" stroke-opacity="0.14" stroke-width="2">
      <path d="M0 100 H800 M0 200 H800 M0 300 H800 M0 400 H800 M0 500 H800
               M100 0 V600 M200 0 V600 M300 0 V600 M400 0 V600 M500 0 V600 M600 0 V600 M700 0 V600"/>
    </g>
    <text x="400" y="310" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
          font-size="30" fill="#9fb3cd">${text}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

document.querySelectorAll("img[data-ph]").forEach((img) => {
  const apply = () => {
    if (img.dataset.phApplied) return;
    img.dataset.phApplied = "1";
    img.src = placeholder(img.dataset.ph);
  };
  img.addEventListener("error", apply);
  if (img.complete && img.naturalWidth === 0) apply();
});

document.querySelectorAll("video[data-ph]").forEach((v) => {
  if (!v.getAttribute("poster")) v.poster = placeholder(v.dataset.ph);
});

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.classList.toggle("is-active", open);
  burger.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Лайтбокс галереи ---------- */
const galleryItems = Array.from(document.querySelectorAll(".gallery__item"));
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
let currentIdx = 0;

function openLightbox(i) {
  currentIdx = (i + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIdx];
  const img = item.querySelector("img");

  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = item.dataset.caption || "";
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.body.style.overflow = "";
}

galleryItems.forEach((item, i) =>
  item.addEventListener("click", () => openLightbox(i)),
);
lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  openLightbox(currentIdx - 1);
});
lbNext.addEventListener("click", (e) => {
  e.stopPropagation();
  openLightbox(currentIdx + 1);
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentIdx - 1);
  if (e.key === "ArrowRight") openLightbox(currentIdx + 1);
});

/* ---------- Анимация появления блоков ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Год в футере ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
