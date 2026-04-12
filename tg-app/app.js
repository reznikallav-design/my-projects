// ===== TELEGRAM WEB APP INIT =====
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

// ===== DATA =====
const SERVICES = [
  {
    id: 1,
    name: "ИИ-аватар для соцсетей",
    category: "ai",
    price: 3000,
    duration: "1-2 дня",
    emoji: "\uD83E\uDD16",
    description: "Создам уникальный ИИ-аватар по вашему фото. Подходит для профилей в соцсетях, мессенджерах, визиток. Стильно, современно, запоминается.",
    includes: [
      "Обработка 1 фотографии",
      "3 варианта стиля на выбор",
      "Финальная ретушь",
      "Файл в высоком разрешении"
    ],
    portfolio: ["\uD83D\uDDBC\uFE0F", "\uD83C\uDFA8", "\uD83D\uDE0E", "\uD83E\uDDD1\u200D\uD83C\uDFA8"],
    reviews: [
      { text: "Аватар огонь! Все друзья спрашивают, где делал", author: "Дмитрий" },
      { text: "Быстро, качественно и очень стильно", author: "Ольга" },
      { text: "Сделал аватары всей команде, результат супер", author: "Алексей" }
    ],
    gallery: ["\uD83E\uDD16", "\uD83C\uDFA8", "\uD83D\uDDBC\uFE0F"]
  },
  {
    id: 2,
    name: "Чат-бот для бизнеса",
    category: "bots",
    price: 15000,
    duration: "5-7 дней",
    emoji: "\uD83D\uDCAC",
    description: "Разработаю Telegram-бота для автоматизации общения с клиентами. Бот будет отвечать на вопросы, принимать заявки и отправлять уведомления.",
    includes: [
      "Анализ бизнес-процессов",
      "Разработка сценариев диалогов",
      "Интеграция с CRM",
      "Тестирование и запуск",
      "Инструкция по управлению"
    ],
    portfolio: ["\uD83E\uDD16", "\uD83D\uDCF1", "\u2699\uFE0F", "\uD83D\uDCCA"],
    reviews: [
      { text: "Бот для клиники — автоматизировал 80% записей!", author: "Виктор" },
      { text: "Сэкономил 3 часа в день на однотипных ответах", author: "Марина" },
      { text: "Клиенты довольны, а мы экономим время", author: "Сергей" }
    ],
    gallery: ["\uD83D\uDCAC", "\uD83E\uDD16", "\uD83D\uDCF1"]
  },
  {
    id: 3,
    name: "Дизайн презентации",
    category: "design",
    price: 8000,
    duration: "3-4 дня",
    emoji: "\uD83C\uDFA8",
    description: "Создам современную презентацию для бизнеса, стартапа или выступления. Структура, визуал, инфографика — всё продумано до мелочей.",
    includes: [
      "До 15 слайдов",
      "Структура и сторителлинг",
      "Кастомная инфографика",
      "2 раунда правок",
      "Исходники в Figma"
    ],
    portfolio: ["\uD83D\uDCCA", "\uD83D\uDCC8", "\uD83C\uDFA8", "\uD83D\uDDBC\uFE0F"],
    reviews: [
      { text: "Инвестор сказал: лучшая презентация, что видел", author: "Андрей" },
      { text: "Стильно и понятно, рекомендую!", author: "Елена" }
    ],
    gallery: ["\uD83C\uDFA8", "\uD83D\uDCCA", "\uD83D\uDCC8"]
  },
  {
    id: 4,
    name: "Автоматизация процессов",
    category: "auto",
    price: 20000,
    duration: "7-10 дней",
    emoji: "\uD83D\uDCCA",
    description: "Настрою автоматизацию рутинных задач: сбор данных, отчёты, уведомления, интеграции между сервисами. Экономия от 10 часов в неделю.",
    includes: [
      "Аудит текущих процессов",
      "Проектирование автоматизации",
      "Настройка интеграций",
      "Тестирование",
      "Документация и обучение"
    ],
    portfolio: ["\u2699\uFE0F", "\uD83D\uDD04", "\uD83D\uDCCA", "\uD83D\uDE80"],
    reviews: [
      { text: "Автоматизировал отчёты — теперь всё за 5 минут", author: "Павел" },
      { text: "Наконец-то не нужно вручную переносить данные!", author: "Анна" },
      { text: "ROI окупился за первую неделю", author: "Михаил" }
    ],
    gallery: ["\uD83D\uDCCA", "\u2699\uFE0F", "\uD83D\uDD04"]
  },
  {
    id: 5,
    name: "Бесплатная консультация",
    category: "ai",
    price: 0,
    duration: "15 мин",
    emoji: "\u260E\uFE0F",
    description: "Познакомимся, обсудим вашу задачу и подберём оптимальное решение. Без обязательств — просто разговор.",
    includes: [
      "Анализ вашей задачи",
      "Рекомендации по решению",
      "Оценка сроков и бюджета",
      "Ответы на вопросы"
    ],
    portfolio: [],
    reviews: [
      { text: "Помог разобраться, что мне действительно нужно", author: "Ирина" },
      { text: "Чётко и по делу, без воды", author: "Константин" }
    ],
    gallery: ["\u260E\uFE0F"]
  }
];

const CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "ai", label: "\uD83E\uDD16 ИИ" },
  { id: "design", label: "\uD83C\uDFA8 Дизайн" },
  { id: "bots", label: "\uD83D\uDCAC Боты" },
  { id: "auto", label: "\uD83D\uDCCA Автоматизация" }
];

const DAY_NAMES = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const MONTH_NAMES = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"
];

const TIME_SLOTS = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

// ===== STATE =====
const state = {
  currentScreen: "home",
  history: [],
  selectedCategory: "all",
  selectedService: null,
  selectedDate: null,
  selectedSlot: null,
  galleryIndex: 0,
  bookingNumber: Math.floor(Math.random() * 900) + 100
};

// ===== USER DATA =====
function getUserName() {
  try {
    const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (user && user.first_name) return user.first_name;
  } catch (e) { /* fallback */ }
  return "друг";
}

function getUserUsername() {
  try {
    const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (user && user.username) return "@" + user.username;
  } catch (e) { /* fallback */ }
  return "Telegram";
}

// ===== HAPTIC FEEDBACK =====
function haptic(type) {
  try {
    if (type === "light") tg.HapticFeedback.impactOccurred("light");
    else if (type === "medium") tg.HapticFeedback.impactOccurred("medium");
    else if (type === "selection") tg.HapticFeedback.selectionChanged();
    else if (type === "success") tg.HapticFeedback.notificationOccurred("success");
    else if (type === "error") tg.HapticFeedback.notificationOccurred("error");
  } catch (e) { /* not available outside Telegram */ }
}

// ===== FORMAT PRICE =====
function formatPrice(price) {
  if (price === 0) return "Бесплатно";
  return price.toLocaleString("ru-RU") + " \u20BD";
}

// ===== NAVIGATION =====
function navigateTo(screenId) {
  const currentEl = document.querySelector(".screen.active");
  if (currentEl) {
    currentEl.classList.remove("active");
  }

  const nextEl = document.getElementById("screen-" + screenId);
  if (nextEl) {
    nextEl.classList.add("active");
    nextEl.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  state.currentScreen = screenId;
  updateBackButton();
  updateMainButton();
}

function pushScreen(screenId) {
  state.history.push(state.currentScreen);
  navigateTo(screenId);
}

function popScreen() {
  if (state.history.length > 0) {
    const prev = state.history.pop();
    navigateTo(prev);
  } else {
    navigateTo("home");
  }
}

// ===== BACK BUTTON =====
function updateBackButton() {
  if (state.currentScreen === "home" || state.currentScreen === "success") {
    tg.BackButton.hide();
  } else {
    tg.BackButton.show();
  }
}

tg.BackButton.onClick(function () {
  haptic("light");
  if (state.currentScreen === "booking") {
    tg.enableClosingConfirmation();
    popScreen();
    tg.disableClosingConfirmation();
  } else {
    popScreen();
  }
});

// ===== MAIN BUTTON =====
function updateMainButton() {
  const mb = tg.MainButton;
  switch (state.currentScreen) {
    case "home":
      mb.setText("Смотреть все услуги");
      mb.show();
      mb.onClick(onMainButtonClick);
      break;
    case "catalog":
      mb.hide();
      break;
    case "detail":
      if (state.selectedService) {
        var priceText = state.selectedService.price === 0
          ? "Записаться — Бесплатно"
          : "Записаться — " + formatPrice(state.selectedService.price);
        mb.setText(priceText);
        mb.show();
      }
      break;
    case "booking":
      mb.setText("Подтвердить запись");
      mb.show();
      break;
    case "success":
      mb.setText("На главную");
      mb.show();
      break;
    default:
      mb.hide();
  }
}

// Single handler to avoid duplicates
tg.MainButton.offClick(onMainButtonClick);
tg.MainButton.onClick(onMainButtonClick);

function onMainButtonClick() {
  haptic("medium");
  switch (state.currentScreen) {
    case "home":
      App.goToCatalog("all");
      break;
    case "detail":
      App.goToBooking();
      break;
    case "booking":
      App.confirmBooking();
      break;
    case "success":
      state.history = [];
      navigateTo("home");
      renderHome();
      break;
  }
}

// ===== RENDER: HOME =====
function renderHome() {
  // Greeting
  document.getElementById("greeting").textContent = "Привет, " + getUserName() + "!";

  // Featured service (first one)
  var featured = SERVICES[1]; // chatbot as featured
  var el = document.getElementById("featured-service");
  el.innerHTML = renderServiceCard(featured);
  el.querySelector(".service-card").addEventListener("click", function () {
    haptic("light");
    App.goToDetail(featured.id);
  });

  updateMainButton();
}

// ===== RENDER: SERVICE CARD =====
function renderServiceCard(service) {
  var reviewHtml = "";
  if (service.reviews.length > 0) {
    var r = service.reviews[0];
    reviewHtml = '<p class="service-card-review">&laquo;' + r.text + '&raquo; &mdash; ' + r.author + '</p>';
  }

  return '<div class="service-card" data-id="' + service.id + '">' +
    '<div class="service-card-image">' + service.emoji + '</div>' +
    '<div class="service-card-body">' +
      '<p class="service-card-name">' + service.name + '</p>' +
      '<p class="service-card-price">' + formatPrice(service.price) +
        (service.price === 0 ? ' &middot; ' + service.duration : '') + '</p>' +
      reviewHtml +
    '</div>' +
  '</div>';
}

// ===== RENDER: CATALOG =====
function renderCatalog(categoryFilter) {
  state.selectedCategory = categoryFilter || "all";

  // Filter chips
  var chipsEl = document.getElementById("filter-chips");
  chipsEl.innerHTML = CATEGORIES.map(function (cat) {
    var activeClass = cat.id === state.selectedCategory ? " active" : "";
    return '<button class="chip' + activeClass + '" data-category="' + cat.id + '">' + cat.label + '</button>';
  }).join("");

  chipsEl.querySelectorAll(".chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      haptic("selection");
      renderCatalog(btn.getAttribute("data-category"));
    });
  });

  // Services list
  var filtered = state.selectedCategory === "all"
    ? SERVICES
    : SERVICES.filter(function (s) { return s.category === state.selectedCategory; });

  var listEl = document.getElementById("services-list");
  listEl.innerHTML = filtered.map(renderServiceCard).join("");

  listEl.querySelectorAll(".service-card").forEach(function (card) {
    card.addEventListener("click", function () {
      haptic("light");
      App.goToDetail(parseInt(card.getAttribute("data-id")));
    });
  });
}

// ===== RENDER: DETAIL =====
function renderDetail(serviceId) {
  var service = SERVICES.find(function (s) { return s.id === serviceId; });
  if (!service) return;
  state.selectedService = service;
  state.galleryIndex = 0;

  // Gallery
  var galleryEl = document.getElementById("detail-gallery");
  galleryEl.innerHTML = '<div class="gallery-track" id="gallery-track">' +
    service.gallery.map(function (emoji) {
      return '<div class="gallery-slide">' + emoji + '</div>';
    }).join("") + '</div>';

  // Gallery dots
  var dotsEl = document.getElementById("gallery-dots");
  dotsEl.innerHTML = service.gallery.map(function (_, i) {
    return '<div class="gallery-dot' + (i === 0 ? ' active' : '') + '"></div>';
  }).join("");

  // Swipe support
  setupGallerySwipe(service.gallery.length);

  // Content
  var html = '<h1 class="detail-title">' + service.name + '</h1>' +
    '<p class="detail-meta">' +
      '<span class="detail-price">' + formatPrice(service.price) + '</span>' +
      ' <span class="detail-duration">&middot; ' + service.duration + '</span>' +
    '</p>' +
    '<p class="detail-desc">' + service.description + '</p>';

  // Checklist
  if (service.includes.length > 0) {
    html += '<div class="section"><h2 class="section-title">Что входит</h2>' +
      '<ul class="checklist">' +
      service.includes.map(function (item) {
        return '<li>' + item + '</li>';
      }).join("") +
      '</ul></div>';
  }

  // Portfolio
  if (service.portfolio.length > 0) {
    html += '<div class="portfolio-section"><h2 class="section-title">Примеры работ</h2>' +
      '<div class="portfolio-scroll">' +
      service.portfolio.map(function (emoji) {
        return '<div class="portfolio-thumb">' + emoji + '</div>';
      }).join("") +
      '</div></div>';
  }

  // Reviews
  if (service.reviews.length > 0) {
    html += '<div class="reviews-section">' +
      '<div class="reviews-header">\u2B50 Отзывы <span class="count">(' + service.reviews.length + ')</span></div>';
    service.reviews.forEach(function (r) {
      html += '<div class="review-card">' +
        '<p class="review-text">&laquo;' + r.text + '&raquo;</p>' +
        '<p class="review-author">&mdash; ' + r.author + '</p>' +
      '</div>';
    });
    html += '</div>';
  }

  document.getElementById("detail-content").innerHTML = html;
  updateMainButton();
}

// ===== GALLERY SWIPE =====
function setupGallerySwipe(totalSlides) {
  var gallery = document.getElementById("detail-gallery");
  var track = document.getElementById("gallery-track");
  var startX = 0;
  var currentX = 0;
  var isDragging = false;

  gallery.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
    isDragging = true;
    track.style.transition = "none";
  }, { passive: true });

  gallery.addEventListener("touchmove", function (e) {
    if (!isDragging) return;
    currentX = e.touches[0].clientX;
    var diff = currentX - startX;
    var offset = -state.galleryIndex * gallery.offsetWidth + diff;
    track.style.transform = "translateX(" + offset + "px)";
  }, { passive: true });

  gallery.addEventListener("touchend", function () {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = "transform 300ms ease-out";
    var diff = currentX - startX;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && state.galleryIndex < totalSlides - 1) {
        state.galleryIndex++;
      } else if (diff > 0 && state.galleryIndex > 0) {
        state.galleryIndex--;
      }
    }
    var offset = -state.galleryIndex * gallery.offsetWidth;
    track.style.transform = "translateX(" + offset + "px)";
    updateGalleryDots();
  });
}

function updateGalleryDots() {
  var dots = document.querySelectorAll(".gallery-dot");
  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === state.galleryIndex);
  });
}

// ===== RENDER: BOOKING =====
function renderBooking() {
  var service = state.selectedService;
  if (!service) return;

  state.selectedDate = null;
  state.selectedSlot = null;

  // Summary
  document.getElementById("booking-summary").innerHTML =
    '<p class="booking-service-name">' + service.name + '</p>' +
    '<p class="booking-service-price">' + formatPrice(service.price) + '</p>';

  // Dates (next 14 days, skip sundays)
  var datesHtml = "";
  var today = new Date();
  var count = 0;
  for (var i = 1; i <= 21 && count < 14; i++) {
    var d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() === 0) continue; // skip sunday
    count++;
    var dayName = DAY_NAMES[d.getDay()];
    var dayNum = d.getDate();
    var dateStr = d.toISOString().split("T")[0];
    datesHtml += '<button class="date-btn" data-date="' + dateStr + '">' +
      '<span class="date-btn-day">' + dayName + '</span>' +
      '<span class="date-btn-num">' + dayNum + '</span>' +
    '</button>';
  }
  document.getElementById("dates-scroll").innerHTML = datesHtml;

  document.querySelectorAll(".date-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      haptic("selection");
      selectDate(btn.getAttribute("data-date"));
    });
  });

  // Hide slots until date selected
  document.getElementById("slots-section").style.display = "none";

  // User data
  document.getElementById("user-data").innerHTML =
    '<div class="user-data-row">' +
      '<span class="user-data-label">Имя</span>' +
      '<span class="user-data-value">' + getUserName() + '</span>' +
    '</div>' +
    '<div class="user-data-row">' +
      '<span class="user-data-label">Контакт</span>' +
      '<span class="user-data-value">' + getUserUsername() + '</span>' +
    '</div>';

  // Clear comment
  document.getElementById("comment-input").value = "";

  // Enable closing confirmation
  try { tg.enableClosingConfirmation(); } catch (e) {}

  updateMainButton();
}

function selectDate(dateStr) {
  state.selectedDate = dateStr;

  // Highlight selected date
  document.querySelectorAll(".date-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-date") === dateStr);
  });

  // Show time slots
  var slotsSection = document.getElementById("slots-section");
  slotsSection.style.display = "block";

  // Generate random available slots (simulate real data)
  var seed = dateStr.split("-").reduce(function (a, b) { return a + parseInt(b); }, 0);
  var availableSlots = TIME_SLOTS.filter(function (_, i) {
    return (seed + i) % 3 !== 0; // pseudo-random availability
  });

  var slotsHtml = availableSlots.map(function (slot) {
    return '<button class="slot-btn" data-slot="' + slot + '">' + slot + '</button>';
  }).join("");
  document.getElementById("slots-grid").innerHTML = slotsHtml;

  var totalAvailable = availableSlots.length;
  document.getElementById("slots-hint").textContent =
    "Осталось " + totalAvailable + " " + pluralSlots(totalAvailable) + " на этот день";

  document.querySelectorAll(".slot-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      haptic("selection");
      selectSlot(btn.getAttribute("data-slot"));
    });
  });

  state.selectedSlot = null;
}

function selectSlot(slot) {
  state.selectedSlot = slot;
  document.querySelectorAll(".slot-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-slot") === slot);
  });
}

function pluralSlots(n) {
  var mod10 = n % 10;
  var mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "слот";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "слота";
  return "слотов";
}

// ===== RENDER: SUCCESS =====
function renderSuccess() {
  var service = state.selectedService;
  var dateObj = new Date(state.selectedDate + "T00:00:00");
  var dateFormatted = dateObj.getDate() + " " + MONTH_NAMES[dateObj.getMonth()] + ", " + state.selectedSlot;

  state.bookingNumber++;

  document.getElementById("success-card").innerHTML =
    '<div class="success-row">' +
      '<span class="success-label">Услуга</span>' +
      '<span class="success-value">' + service.name + '</span>' +
    '</div>' +
    '<div class="success-row">' +
      '<span class="success-label">Дата</span>' +
      '<span class="success-value">' + dateFormatted + '</span>' +
    '</div>' +
    '<div class="success-row">' +
      '<span class="success-label">Цена</span>' +
      '<span class="success-value">' + formatPrice(service.price) + '</span>' +
    '</div>' +
    '<div class="success-row">' +
      '<span class="success-label">Заявка</span>' +
      '<span class="success-value">#' + state.bookingNumber + '</span>' +
    '</div>';

  haptic("success");
  try { tg.disableClosingConfirmation(); } catch (e) {}
}

// ===== APP PUBLIC API =====
var App = {
  goToCatalog: function (category) {
    pushScreen("catalog");
    renderCatalog(category);
  },

  goToDetail: function (serviceId) {
    pushScreen("detail");
    renderDetail(serviceId);
  },

  goToBooking: function () {
    pushScreen("booking");
    renderBooking();
  },

  confirmBooking: function () {
    if (!state.selectedDate) {
      tg.showAlert("Выберите дату");
      haptic("error");
      return;
    }
    if (!state.selectedSlot) {
      tg.showAlert("Выберите время");
      haptic("error");
      return;
    }

    tg.MainButton.showProgress();

    // Simulate server request
    setTimeout(function () {
      tg.MainButton.hideProgress();
      state.history = [];
      navigateTo("success");
      renderSuccess();
    }, 800);
  },

  share: function () {
    haptic("light");
    try {
      var service = state.selectedService;
      tg.switchInlineQuery(
        service ? service.name : "Каталог услуг ИИ-специалиста",
        ["users", "groups", "channels"]
      );
    } catch (e) {
      tg.showAlert("Поделиться можно из Telegram");
    }
  }
};

// Make App global
window.App = App;

// ===== VIEWPORT CHANGED (keyboard) =====
tg.onEvent("viewportChanged", function (e) {
  if (!e.isStateStable) return;
  var focused = document.activeElement;
  if (focused && focused.tagName === "TEXTAREA") {
    setTimeout(function () {
      focused.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }
});

// ===== INIT =====
renderHome();
