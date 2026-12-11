const categories = [
  {
    id: "morning",
    title: "أذكار الصباح",
    subtitle: "ابدأ يومك بالطمأنينة",
    icon: "☀",
    items: [
      { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, note: "من أذكار الصباح" },
      { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", count: 1, note: "من أذكار الصباح" },
      { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", count: 1, note: "من أذكار الصباح" },
      { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", count: 100, note: "من قالها مائة مرة حُطَّت خطاياه" },
      { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 100, note: "فضلها عظيم" }
    ]
  },
  {
    id: "evening",
    title: "أذكار المساء",
    subtitle: "ختام مطمئن ليومك",
    icon: "☾",
    items: [
      { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: 1, note: "من أذكار المساء" },
      { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: 1, note: "من أذكار المساء" },
      { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ.", count: 1, note: "من أذكار المساء" },
      { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3, note: "تُقال ثلاث مرات" }
    ]
  },
  {
    id: "sleep",
    title: "أذكار النوم",
    subtitle: "بِاسمك ربّي أضع جنبي",
    icon: "⌂",
    items: [
      { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1, note: "من أذكار النوم" },
      { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3, note: "تُقال ثلاث مرات" },
      { text: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ.", count: 33, note: "تُقال ثلاثًا وثلاثين مرة" }
    ]
  },
  {
    id: "prayer",
    title: "الصلاة على النبي",
    subtitle: "كثروا من الصلاة عليه",
    icon: "ﷺ",
    items: [
      { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 100, note: "ورد الأمر بكثرة الصلاة والسلام عليه" },
      { text: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.", count: 10, note: "الصلاة الإبراهيمية" },
      { text: "اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ.", count: 10, note: "من التسبيح والصلاة على النبي ﷺ" }
    ]
  }
];

const $ = (selector) => document.querySelector(selector);
const categoryGrid = $("#categoryGrid");
const favoritesList = $("#favoritesList");
const dhikrList = $("#dhikrList");
const sheet = $("#contentSheet");
const backdrop = $("#sheetBackdrop");
const settingsDialog = $("#settingsDialog");
let deferredPrompt = null;
let activeCategory = null;

const storedFavorites = JSON.parse(localStorage.getItem("athkar-favorites") || "[]");
const favorites = new Set(storedFavorites);
const counts = JSON.parse(localStorage.getItem("athkar-counts") || "{}");
const dailyLog = JSON.parse(localStorage.getItem("athkar-daily-log") || "{}");

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function saveFavorites() {
  localStorage.setItem("athkar-favorites", JSON.stringify([...favorites]));
}

function saveCounts() {
  localStorage.setItem("athkar-counts", JSON.stringify(counts));
}

function updateProgress() {
  let completed = 0;
  let total = 0;
  categories.forEach((category) => {
    category.items.forEach((item, index) => {
      total += item.count;
      completed += Math.min(counts[itemKey(category.id, index)] || 0, item.count);
    });
  });
  const percent = total ? Math.round((completed / total) * 100) : 0;
  $("#progressRing").style.setProperty("--progress", percent);
  $("#progressPercent").textContent = `${percent}%`;
  $("#progressText").textContent = percent === 100 ? "أتممت وردك اليومي" : `${completed} من ${total} عدّة مكتملة`;
  dailyLog[todayKey()] = percent;
  localStorage.setItem("athkar-daily-log", JSON.stringify(dailyLog));

  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
    if ((dailyLog[key] || 0) >= 80) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (key === todayKey()) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  $("#streakCount").textContent = streak;
}

function renderCategories() {
  categoryGrid.innerHTML = categories.map((category) => `
    <button class="category-card" type="button" data-category="${category.id}">
      <div>
        <h3>${category.title}</h3>
        <p>${category.subtitle}</p>
      </div>
      <span class="category-icon">${category.icon}</span>
    </button>
  `).join("");
}

function itemKey(categoryId, index) {
  return `${categoryId}:${index}`;
}

function renderFavorites() {
  const items = [];
  categories.forEach((category) => {
    category.items.forEach((item, index) => {
      if (favorites.has(itemKey(category.id, index))) {
        items.push({ category, item, index });
      }
    });
  });

  if (!items.length) {
    favoritesList.innerHTML = `<div class="favorite-empty">لم تضف أي ذكر إلى المفضلة بعد</div>`;
    return;
  }
  favoritesList.innerHTML = items.map(({ category, item, index }) => `
    <button class="favorite-item" type="button" data-category="${category.id}" data-index="${index}">
      <span class="favorite-star">★</span>
      <span>${item.text}</span>
    </button>
  `).join("");
}

function openCategory(categoryId) {
  activeCategory = categories.find((category) => category.id === categoryId);
  if (!activeCategory) return;
  $("#sheetTitle").textContent = activeCategory.title;
  $("#sheetCount").textContent = `${activeCategory.items.length} أذكار`;
  dhikrList.innerHTML = activeCategory.items.map((item, index) => {
    const key = itemKey(categoryId, index);
    const current = counts[key] || 0;
    const completed = current >= item.count;
    const isFavorite = favorites.has(key);
    return `
      <article class="dhikr-card">
        <p class="dhikr-text">${item.text}</p>
        ${item.note ? `<p class="dhikr-note">${item.note}</p>` : ""}
        <div class="dhikr-footer">
          <button class="favorite-button ${isFavorite ? "active" : ""}" type="button" data-favorite="${key}" aria-label="${isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}">★</button>
          <button class="counter-button ${completed ? "completed" : ""}" type="button" data-counter="${key}" data-count="${item.count}">
            ${completed ? "تم" : `${current}/${item.count}`}
          </button>
        </div>
      </article>
    `;
  }).join("");
  backdrop.hidden = false;
  sheet.classList.add("open");
  sheet.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  sheet.classList.remove("open");
  sheet.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 1800);
}

categoryGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-category]");
  if (card) openCategory(card.dataset.category);
});

favoritesList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-category]");
  if (item) openCategory(item.dataset.category);
});

dhikrList.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const key = favoriteButton.dataset.favorite;
    if (favorites.has(key)) {
      favorites.delete(key);
      favoriteButton.classList.remove("active");
      showToast("أزيل من المفضلة");
    } else {
      favorites.add(key);
      favoriteButton.classList.add("active");
      showToast("أضيف إلى المفضلة");
    }
    saveFavorites();
    renderFavorites();
    return;
  }

  const counterButton = event.target.closest("[data-counter]");
  if (counterButton) {
    const key = counterButton.dataset.counter;
    const target = Number(counterButton.dataset.count);
    const current = counts[key] || 0;
    if (current >= target) {
      counts[key] = 0;
    } else {
      counts[key] = current + 1;
      if (counts[key] >= target) {
        counterButton.textContent = "تم";
        counterButton.classList.add("completed");
        if ($("#vibrationToggle").checked && navigator.vibrate) navigator.vibrate([60, 40, 60]);
      }
    }
    if (counts[key] < target) counterButton.textContent = `${counts[key]}/${target}`;
    saveCounts();
    updateProgress();
  }
});

$("#continueButton").addEventListener("click", () => openCategory("morning"));
$("#showAllButton").addEventListener("click", () => openCategory("morning"));
$("#closeSheet").addEventListener("click", closeSheet);
backdrop.addEventListener("click", closeSheet);

$("#settingsButton").addEventListener("click", () => settingsDialog.showModal());
$("#themeToggle").addEventListener("change", (event) => {
  document.body.classList.toggle("dark", event.target.checked);
  localStorage.setItem("athkar-theme", event.target.checked ? "dark" : "light");
});
$("#vibrationToggle").addEventListener("change", (event) => {
  localStorage.setItem("athkar-vibration", event.target.checked ? "1" : "0");
});
$("#notificationToggle").addEventListener("change", async (event) => {
  if (!event.target.checked) {
    localStorage.setItem("athkar-notifications", "0");
    showToast("تم إيقاف التذكير");
    return;
  }
  if (!("Notification" in window)) {
    event.target.checked = false;
    showToast("الإشعارات غير مدعومة في هذا المتصفح");
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission === "granted") {
    localStorage.setItem("athkar-notifications", "1");
    showNotification("حان وقت الأذكار", "ابدأ صباحك بذكر الله وطمأنينة القلب.");
    showToast("تم تفعيل التذكير");
  } else {
    event.target.checked = false;
    showToast("لم يتم السماح بالإشعارات");
  }
});

$("#resetButton").addEventListener("click", () => {
  Object.keys(counts).forEach((key) => delete counts[key]);
  saveCounts();
  updateProgress();
  if (activeCategory) openCategory(activeCategory.id);
  showToast("تمت إعادة تعيين العدّادات");
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const view = button.dataset.view;
    if (view === "favorites") document.querySelector("#favoritesTitle").scrollIntoView({ behavior: "smooth" });
    if (view === "progress") document.querySelector("#progressCard").scrollIntoView({ behavior: "smooth", block: "center" });
    if (view === "home") window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  $("#installButton").hidden = false;
});

$("#installButton").addEventListener("click", async () => {
  if (!deferredPrompt) {
    showToast("يمكنك التثبيت من قائمة المتصفح");
    return;
  }
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $("#installButton").hidden = true;
});

function setHijriDate() {
  const now = new Date();
  try {
    const hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(now);
    $("#hijriDate").textContent = hijri;
  } catch {
    $("#hijriDate").textContent = new Intl.DateTimeFormat("ar-SA").format(now);
  }
}

const savedTheme = localStorage.getItem("athkar-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  $("#themeToggle").checked = true;
}
$("#vibrationToggle").checked = localStorage.getItem("athkar-vibration") === "1";
$("#notificationToggle").checked = localStorage.getItem("athkar-notifications") === "1";

setHijriDate();
renderCategories();
renderFavorites();
updateProgress();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}

function showNotification(title, body) {
  if ("Notification" in window && Notification.permission === "granted") {
    navigator.serviceWorker.ready.then((registration) => {
      registration.showNotification(title, {
        body,
        icon: "./icons/icon.svg",
        badge: "./icons/icon.svg",
        dir: "rtl",
        lang: "ar",
        tag: "athkar-daily"
      });
    }).catch(() => new Notification(title, { body, icon: "./icons/icon.svg" }));
  }
}

$("#searchButton").addEventListener("click", () => {
  $("#searchDialog").showModal();
  setTimeout(() => $("#searchInput").focus(), 50);
});

$("#searchInput").addEventListener("input", (event) => {
  const query = event.target.value.trim();
  const results = $("#searchResults");
  if (!query) {
    results.innerHTML = "";
    return;
  }
  const matches = [];
  categories.forEach((category) => {
    category.items.forEach((item, index) => {
      if (item.text.includes(query) || item.note.includes(query)) matches.push({ category, item, index });
    });
  });
  results.innerHTML = matches.length ? matches.map(({ category, item, index }) => `
    <button class="search-result" type="button" data-category="${category.id}" data-index="${index}">
      <small>${category.title}</small>
      ${item.text}
    </button>
  `).join("") : `<div class="favorite-empty">لا توجد نتائج مطابقة</div>`;
});

$("#searchResults").addEventListener("click", (event) => {
  const result = event.target.closest("[data-category]");
  if (!result) return;
  $("#searchDialog").close();
  openCategory(result.dataset.category);
});
