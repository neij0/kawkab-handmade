/* =========================================================
   بيانات المنتجات — من قائمة الأسعار الرسمية.
   كل منتج: الاسم، الفئة، السعر (بالأحجام المتوفرة)، والصورة.
   ملاحظة: صورة كل منتج حالياً "placeholder" (مربع فاضي) —
   لما تجهز الصور الحقيقية، بدّل imageUrl بمسار الصورة.
   ========================================================= */

// ===== عطور (خمر) — 15مل / 30مل / 50مل =====
const perfumes = [
  {
    name: "خمرة التفاح",
    category: "عطور",
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/apple.webp",
  },
  {
    name: "خمرة المسك",
    category: "عطور",
    price: "15مل: 25ر.س · 30مل: 60ر.س · 50مل: 100ر.س",
    imageUrl: "images/khumra/musk.webp",
  },
  {
    name: "خمرة ذهب",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/dhahab.webp",
  },
  {
    name: "خمرة العنفر",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/anfar.webp",
  },
  {
    name: "خمرة الكهرمان",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/kahraman.webp",
  },
  {
    name: "خمرة المارون",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/maroon.webp",
  },
  {
    name: "خمرة الظفرة",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/dufra.webp",
  },
  {
    name: "خمرة فيرزاتشي",
    category: "عطور",
    price: "15مل: 20ر.س · 30مل: 55ر.س · 50مل: 90ر.س",
    imageUrl: "images/khumra/versace.webp",
  },
  {
    name: "خمرة المحلب",
    category: "عطور",
    price: "15مل: 30ر.س · 30مل: 70ر.س · 50مل: 120ر.س",
    imageUrl: "images/khumra/mahlab.webp",
  },
  {
    name: "خمرة الصندل",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/sandalwood.webp",
  },
  {
    name: "خمرة اللافندر",
    category: "عطور",
    price: "15مل: 25ر.س · 30مل: 60ر.س · 50مل: 100ر.س",
    imageUrl: "images/khumra/lavender.webp",
  },
  {
    name: "خمرة الهيل",
    category: "عطور",
    price: "15مل: 30ر.س · 30مل: 70ر.س · 50مل: 120ر.س",
    imageUrl: "images/khumra/cardamom.webp",
  },
  {
    name: "خمرة مشكّلة",
    category: "عطور",
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/mushakkala.webp",
  },
  {
    name: "خمرة الليمون",
    category: "عطور",
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/lemon.webp",
  },
  {
    name: "خمرة الريل",
    category: "عطور",
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/rail.webp",
  },
  {
    name: "خمرة العود",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/oud.webp",
  },
  {
    name: "خمرة آرام",
    category: "عطور",
    price: "15مل: 40ر.س · 30مل: 90ر.س · 50مل: 150ر.س",
    imageUrl: "images/khumra/aram.webp",
  },
  {
    name: "خمرة سُكّره",
    category: "عطور",
    price: "15مل: 20ر.س · 30مل: 55ر.س · 50مل: 90ر.س",
    imageUrl: "images/khumra/sukkara.webp",
  },
  {
    name: "خمرة البرتقال",
    category: "عطور",
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/orange.webp",
  },
  {
    name: "خمرة الريحان",
    category: "عطور",
    price: "15مل: 30ر.س · 30مل: 70ر.س · 50مل: 120ر.س",
    imageUrl: "images/khumra/basil.webp",
  },
  {
    name: "خمرة شغف",
    category: "عطور",
    // ⚠️ سعر مؤقت (نفس فئة خمرة التفاح) — بدّله بالسعر الأصلي لما يتحدد
    price: "15مل: 35ر.س · 30مل: 75ر.س · 50مل: 130ر.س",
    imageUrl: "images/khumra/shaghaf.webp",
  },
  {
    name: "مجموعة عينات كوكب",
    category: "عطور",
    // ⚠️ سعر مؤقت — بدّله بالسعر الأصلي لما يتحدد
    price: "المجموعة: 30ر.س",
    imageUrl: null,
  },
];

// ===== بخور — بعضها متوفر بمقاسات كبيرة برضو =====
const incense = [
  {
    name: "بخور الصندل",
    category: "بخور",
    price: "50غ: 80ر.س · 250غ: 380ر.س · 500غ: 700ر.س",
    imageUrl: null,
  },
  {
    name: "بخور كرات الصندل",
    category: "بخور",
    price: "110غ: 60ر.س",
    imageUrl: null,
  },
  {
    name: "بخور العنفر",
    category: "بخور",
    price: "50غ: 25ر.س · 250غ: 120ر.س · 500غ: 200ر.س",
    imageUrl: null,
  },
  {
    name: "بخور كرات العنفر",
    category: "بخور",
    price: "60غ: 35ر.س",
    imageUrl: null,
  },
  {
    name: "بخور الشاف",
    category: "بخور",
    price: "180غ: 60ر.س · 250غ: 80ر.س · 500غ: 150ر.س · 750غ: 190ر.س",
    imageUrl: null,
  },
  {
    name: "بخور الكبريت",
    category: "بخور",
    price: "110غ: 60ر.س · 250غ: 130ر.س · 500غ: 260ر.س",
    imageUrl: null,
  },
  {
    name: "بخور مبثوث فرنسي",
    category: "بخور",
    price: "60غ: 60ر.س",
    imageUrl: null,
  },
  {
    name: "بخور مبثوث عود",
    category: "بخور",
    price: "60غ: 60ر.س",
    imageUrl: null,
  },
  {
    name: "بخور المبثوث السوداني",
    category: "بخور",
    price: "60غ: 60ر.س",
    imageUrl: null,
  },
  {
    name: "بخور اللبان بالعود",
    category: "بخور",
    price: "50غ: 45ر.س",
    imageUrl: null,
  },
  {
    name: "بخور اللبان بالورد الطائفي",
    category: "بخور",
    price: "60غ: 50ر.س",
    imageUrl: null,
  },
  {
    name: "بخور الجبنة (القهوة)",
    category: "بخور",
    price: "90غ: 30ر.س",
    imageUrl: null,
  },
  {
    name: "بخور المستكة",
    category: "بخور",
    price: "70غ: 20ر.س",
    imageUrl: null,
  },
];

// ===== منتجات الجسم والشعر (تشمل الدلكة والزيوت) =====
const bodyAndHair = [
  {
    name: "دلكة حلوة",
    category: "منتجات الجسم والشعر",
    price: "260غ: 50ر.س · 2000غ: 240ر.س",
    imageUrl: null,
  },
  {
    name: "دلكة المحلب",
    category: "منتجات الجسم والشعر",
    price: "120غ: 50ر.س · 500غ: 190ر.س",
    imageUrl: null,
  },
  {
    name: "عجنة محلب",
    category: "منتجات الجسم والشعر",
    price: "40غ: 40ر.س",
    imageUrl: null,
  },
  {
    name: "عجنة الصندل",
    category: "منتجات الجسم والشعر",
    price: "35غ: 50ر.س",
    imageUrl: null,
  },
  {
    name: "مخمرية الظفرة",
    category: "منتجات الجسم والشعر",
    price: "35غ: 50ر.س",
    imageUrl: null,
  },
  {
    name: "مخمرية المسك",
    category: "منتجات الجسم والشعر",
    price: "35غ: 40ر.س",
    imageUrl: null,
  },
  {
    name: "خمرة الزيت",
    category: "منتجات الجسم والشعر",
    price: "200مل: 35ر.س",
    imageUrl: null,
  },
  {
    name: "زيت وشوشة",
    category: "منتجات الجسم والشعر",
    price: "50مل: 30ر.س",
    imageUrl: null,
  },
  {
    name: "كركار",
    category: "منتجات الجسم والشعر",
    price: "150مل: 80ر.س",
    imageUrl: null,
  },
];

// ===== مرشات — كل واحدة 250مل بسعر 40 ر.س =====
const sprays = [
  {
    name: "مرشة عود ملكي",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
  {
    name: "مرشة جاردينيا",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
  {
    name: "مرشة مسك",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
  {
    name: "مرشة كراون",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
  {
    name: "مرشة رويال خلاب",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
  {
    name: "مرشة سبلاند",
    category: "مرشات",
    price: "250مل: 40ر.س",
    imageUrl: null,
  },
];

const allProducts = [...perfumes, ...incense, ...bodyAndHair, ...sprays];

// الأكثر مبيعاً — عدّل هذي الأسماء بالمنتجات الأكثر طلباً فعلياً عندكم
const bestSellerNames = [
  "بخور الشاف",
  "بخور المستكة",
  "بخور الكبريت",
  "خمرة الظفرة",
  "خمرة الصندل",
  "مجموعة عينات كوكب",
];
// المنتجات اللي عندها صورة تطلع أول (والباقي بنفس ترتيبه) — عشان أول
// شي يشوفه الزائر صور حقيقية، مب مربعات فاضية. لما تكتمل الصور ما يفرق شي
const withPhotosFirst = (list) =>
  [...list].sort((a, b) => Number(!a.imageUrl) - Number(!b.imageUrl));

const bestSellers = withPhotosFirst(
  allProducts.filter((p) => bestSellerNames.includes(p.name)),
);

/* =========================================================
   دالة تبني بطاقة منتج واحدة (تُستخدم مرتين: للأكثر مبيعاً
   وللكتالوج الكامل، بدل ما نكرر نفس الكود)
   ========================================================= */
// رقم واتساب كوكب (بصيغة wa.me: بدون + وبدون أصفار في البداية)
const WHATSAPP_NUMBER = "249900087466";

// يحوّل نص السعر ("15مل: 35ر.س · 30مل: 75ر.س") لقائمة {الحجم، السعر}
// ونضيف مسافة بين الرقم والوحدة ("15مل" ← "15 مل") عشان تنقرأ أوضح
function parsePrice(price) {
  const addSpace = (text) => text.replace(/(\d)(?=[^\d\s.,])/g, "$1 ");
  return price.split("·").map((part) => {
    const [label, value] = part.split(":").map((t) => t.trim());
    return value
      ? { label: addSpace(label), value: addSpace(value) }
      : { label: "", value: addSpace(label) };
  });
}

function createPriceList(price) {
  if (!price) return "";
  const rows = parsePrice(price)
    .map(
      ({ label, value }) => `
        <li>
          ${label ? `<span class="price-list__size"><bdi>${label}</bdi></span>` : ""}
          <span class="price-list__value"><bdi>${value}</bdi></span>
        </li>`,
    )
    .join("");
  return `<ul class="price-list">${rows}</ul>`;
}

// رابط واتساب برسالة جاهزة فيها اسم المنتج — الزبون يضغط "إرسال" بس
function createOrderLink(productName) {
  const message = `مرحباً، أرغب بطلب: ${productName}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createProductCard(product) {
  const image = product.imageUrl
    ? `<img src="${product.imageUrl}" alt="${product.name}" width="800" height="800" loading="lazy" decoding="async">`
    : // منتج بدون صورة لسه: شعار كوكب باهت بدل مربع فاضي
      `<img class="product-card__placeholder" src="logo.webp" alt="" aria-hidden="true" width="631" height="431" loading="lazy">`;

  return `
    <div class="product-card animate-in" data-category="${product.category}">
      <div class="product-card__image">${image}</div>
      <div class="product-card__body">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        ${createPriceList(product.price)}
        <a
          class="product-card__order"
          href="${createOrderLink(product.name)}"
          target="_blank"
          rel="noopener"
          aria-label="اطلب ${product.name} عبر واتساب"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.94 9.94 0 0 0 4.84 1.23h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.19 8.19 0 0 1-1.26-4.34c0-4.53 3.69-8.22 8.23-8.22 2.2 0 4.26.86 5.82 2.41a8.17 8.17 0 0 1 2.41 5.82c0 4.53-3.7 8.18-8.24 8.18Z"/></svg>
          اطلب<span class="product-card__order-long"> عبر واتساب</span>
        </a>
      </div>
    </div>
  `;
}

/* =========================================================
   تأثير الظهور عند التمرير (Scroll Reveal)
   Intersection Observer يراقب أي عنصر عليه class "animate-in"،
   ولما يوصله scroll ويبان بالشاشة، يضيف له "is-visible"
   (اللي بيشغّل الأنيميشن المعرّف بـ style.css)، ثم يوقف مراقبته
   عشان الأنيميشن يصير مرة وحدة بس.
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // البطاقات بنفس الصف تظهر بالتتابع (فرق 90ms بين كل وحدة)
        el.style.transitionDelay = `${(Number(el.dataset.stagger) || 0) * 90}ms`;
        el.classList.add("is-visible");
        // بعد ما يخلص الظهور نشيل التأخير، عشان حركة الهوفر تصير فورية
        el.addEventListener(
          "transitionend",
          () => {
            el.style.transitionDelay = "";
            el.classList.add("is-settled");
          },
          { once: true },
        );
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.15 },
);

// رقم ترتيب كل بطاقة داخل صفها (0..3) — يستخدمه revealObserver للتتابع
function setStagger(grid) {
  grid.querySelectorAll(".product-card").forEach((card, i) => {
    card.dataset.stagger = i % 4;
  });
}

function observeAnimatedElements() {
  document.querySelectorAll(".animate-in:not(.is-visible)").forEach((el) => {
    revealObserver.observe(el);
  });
}

/* ===== عرض الأكثر مبيعاً ===== */
const bestsellersGrid = document.getElementById("bestsellersGrid");
bestsellersGrid.innerHTML = bestSellers.map(createProductCard).join("");
setStagger(bestsellersGrid);

/* ===== عرض الكتالوج الكامل ===== */
const catalogGrid = document.getElementById("catalogGrid");
const loadMoreBtn = document.getElementById("loadMoreBtn");

/* =========================================================
   "عرض المزيد" — بفلتر "الكل" بس (48 منتج دفعة وحدة ثقيل
   وبطيء بالتحميل)، نبين أول 12 وبعدين نزيد 12 كل ضغطة.
   لباقي الفلاتر (عطور/بخور/الخ) نعرض كل المطابق دفعة وحدة
   عادي، لأنها أصلاً أقل بكثير من 12 غالباً.
   ========================================================= */
const CATALOG_PAGE_SIZE = 12;
let currentCatalogList = withPhotosFirst(allProducts); // القائمة الحالية بعد الفلترة
let visibleCatalogCount = CATALOG_PAGE_SIZE;

function renderCatalogPage() {
  const visibleProducts = currentCatalogList.slice(0, visibleCatalogCount);
  catalogGrid.innerHTML = visibleProducts.map(createProductCard).join("");
  observeAnimatedElements(); // نراقب بطاقات المنتجات الجديدة (بعد فلترة أو "عرض المزيد")

  // الزر يبان بس لو باقي منتجات بالقائمة الحالية ما ظهرت بعد
  const remaining = currentCatalogList.length - visibleCatalogCount;
  loadMoreBtn.classList.toggle("is-visible", remaining > 0);
  loadMoreBtn.textContent = `عرض المزيد (${remaining})`;
  setStagger(catalogGrid);
}

function renderCatalog(products, { paginate = false } = {}) {
  currentCatalogList = withPhotosFirst(products);
  visibleCatalogCount = paginate
    ? Math.min(CATALOG_PAGE_SIZE, products.length)
    : products.length; // فلتر مخصص (مب "الكل") → نعرض كل المطابق دفعة وحدة
  renderCatalogPage();
}

loadMoreBtn.addEventListener("click", () => {
  visibleCatalogCount = Math.min(
    visibleCatalogCount + CATALOG_PAGE_SIZE,
    currentCatalogList.length,
  );
  renderCatalogPage();
});

renderCatalog(allProducts, { paginate: true });

// نراقب باقي عناصر الصفحة الثابتة (عناوين الأقسام، قصتنا، تواصل معنا)
observeAnimatedElements();

/* =========================================================
   الفلاتر — تُبنى تلقائياً حسب الفئات الموجودة بالمنتجات
   (نستخدم Set عشان نشيل التكرار، ثم نحولها array)
   ========================================================= */
const categories = ["الكل", ...new Set(allProducts.map((p) => p.category))];
const filtersContainer = document.getElementById("filters");

filtersContainer.innerHTML = categories
  .map(
    (cat) => `<button class="filter-btn" data-filter="${cat}">${cat}</button>`,
  )
  .join("");

// أول زر ("الكل") يكون مفعّل افتراضياً
filtersContainer.querySelector(".filter-btn").classList.add("active");

// نستمع لأي ضغطة على أي زر فلتر
filtersContainer.addEventListener("click", function (event) {
  const clickedButton = event.target.closest(".filter-btn");
  if (!clickedButton) return;

  const selectedCategory = clickedButton.dataset.filter;

  // نحدث أي زر هو "active" حالياً
  filtersContainer.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  clickedButton.classList.add("active");

  activeCategory = selectedCategory;
  applyCatalogFilters();
});

/* =========================================================
   البحث — يشتغل مع الفلتر مع بعض (مثلاً: فئة "عطور" + "مسك").
   نوحّد الكتابة العربية قبل المقارنة عشان "خمره" تلقى "خمرة"،
   و"أ/إ/آ" كلها "ا"، ونتجاهل التشكيل والتطويل.
   ========================================================= */
const searchInput = document.getElementById("catalogSearch");
const searchClearBtn = document.getElementById("catalogSearchClear");
const catalogEmpty = document.getElementById("catalogEmpty");
let activeCategory = "الكل";

function normalizeArabic(text) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "") // تشكيل + تطويل
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

// نجهز نص البحث لكل منتج مرة وحدة بس
const searchIndex = new Map(
  allProducts.map((p) => [p, normalizeArabic(`${p.name} ${p.category}`)]),
);

function applyCatalogFilters() {
  const query = normalizeArabic(searchInput.value);
  const words = query ? query.split(" ") : [];
  const isAll = activeCategory === "الكل";

  const filtered = allProducts.filter((p) => {
    if (!isAll && p.category !== activeCategory) return false;
    const haystack = searchIndex.get(p);
    return words.every((w) => haystack.includes(w));
  });

  // "عرض المزيد" بس لما نعرض كل المنتجات بدون بحث
  renderCatalog(filtered, { paginate: isAll && !query });
  catalogEmpty.hidden = filtered.length > 0;
  searchClearBtn.hidden = !searchInput.value;
}

searchInput.addEventListener("input", applyCatalogFilters);

// زر "بحث" بكيبورد الجوال يقفل الكيبورد عشان النتائج تبان
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchInput.blur();
  if (event.key === "Escape" && searchInput.value) {
    searchInput.value = "";
    applyCatalogFilters();
  }
});

searchClearBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyCatalogFilters();
  searchInput.focus();
});

/* =========================================================
   Preloader / Splash Screen
   ننتظر "load" (مو DOMContentLoaded) عشان نتأكد إن الشعار
   وكل الصور خلصت تحميل فعلياً قبل لا نخفي شاشة البداية.

   بس المشكلة: لو التحميل سريع (زي الوضع الحالي، صفحة خفيفة)،
   حدث "load" يصير بسرعة جداً والشاشة تختفي قبل ما تبان أصلاً.
   الحل: نفرض حد أدنى لمدة العرض (MIN_DISPLAY_MS) بغض النظر
   عن سرعة التحميل، عشان الأنيميشن يبان بوضوح دايماً.

   وكمان نجمّد تمرير الصفحة (class "no-scroll" على body) طول
   ما الشاشة ظاهرة، ونشيله بنفس لحظة الاختفاء بالضبط.
   ========================================================= */
const preloader = document.getElementById("preloader");
const MIN_DISPLAY_MS = 2200; // عدّل هذا الرقم لو تبي الشاشة تبان أطول/أقصر
const pageLoadStartedAt = performance.now();

document.body.classList.add("no-scroll");

function reallyHidePreloader() {
  preloader.classList.add("is-hidden");
  document.body.classList.remove("no-scroll");
}

function hidePreloader() {
  const elapsed = performance.now() - pageLoadStartedAt;
  const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
  setTimeout(reallyHidePreloader, remaining);
}

window.addEventListener("load", hidePreloader);

// شبكة أمان: لو لسبب ما "load" تأخر كثير (نت بطيء مثلاً)،
// نخفي شاشة البداية بعد 6 ثواني بأي حال عشان ما تعلّق بوش الزائر
setTimeout(reallyHidePreloader, 6000);

/* =========================================================
   زر واتساب عائم — يختفي لما قسم "تواصل معنا" يبان بالشاشة
   (لأنه فيه زر واتساب أصلي هناك، ما نحتاج نكرره)
   ========================================================= */
const floatingWhatsapp = document.getElementById("floatingWhatsapp");
const contactSection = document.getElementById("contact");

const contactObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      floatingWhatsapp.classList.toggle("is-hidden", entry.isIntersecting);
      updateBackToCatalogStack(); // نحدّث موقع زر الرجوع لو تغيّر ظهور زر الواتساب
    });
  },
  { threshold: 0.1 },
);

contactObserver.observe(contactSection);

/* =========================================================
   زر الرجوع لأعلى الكتالوج — يظهر بس بعد ما الزائر يتجاوز
   قسم "جميع المنتجات" نزولاً، ولما يضغطه يرجعه لأول نفس
   القسم (وين الفلاتر)، مب لأعلى الصفحة كلها
   ========================================================= */
const backToCatalogBtn = document.getElementById("backToCatalog");
const catalogSection = document.getElementById("catalog");
const catalogTopMarker = document.getElementById("catalogTopMarker");

function updateBackToCatalogStack() {
  // لو زر الواتساب ظاهر بنفس الوقت، نرفع زر الرجوع فوقه عشان ما يتراكبوا
  const whatsappVisible = !floatingWhatsapp.classList.contains("is-hidden");
  backToCatalogBtn.classList.toggle("is-stacked", whatsappVisible);
}

const catalogObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // العلامة (مب القسم كامل) هي اللي نتابعها — فيبان الزر أول ما
      // نتجاوز بداية الكتالوج بالضبط، مب لازم نوصل نهايته
      const scrolledPast =
        !entry.isIntersecting && entry.boundingClientRect.top < 0;
      backToCatalogBtn.classList.toggle("is-visible", scrolledPast);
    });
  },
  { threshold: 0 },
);

catalogObserver.observe(catalogTopMarker);

backToCatalogBtn.addEventListener("click", () => {
  catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* =========================================================
   الناف (Header) — يصغر ويصير شفاف مع تمويه خلفي لما الزائر
   ينزل بالصفحة، ويرجع لشكله الطبيعي لما يرجع لفوق (زي Overwatch)
   ========================================================= */
const siteHeader = document.querySelector(".header");
const SCROLL_THRESHOLD = 150; // بعد كم بكسل نزول يبدأ التصغير

function updateHeaderOnScroll() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
}

window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll(); // نتأكد من الحالة الصحيحة أول ما الصفحة تفتح (لو كانت مفتوحة نص الصفحة مثلاً)

/* =========================================================
   قائمة الجوال (اللسان المنسحب) — يبان زرها بس بالشاشات
   الصغيرة (شوف @media max-width:640px بـ style.css). يفتح
   اللسان من جهة اليسار مع طبقة تعتيم خلفه، ويقفل بثلاث طرق:
   الضغط على الزر نفسه تاني، الضغط على التعتيم، أو اختيار رابط.
   ========================================================= */
const navToggle = document.getElementById("navToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerClose = document.getElementById("drawerClose");

function openDrawer() {
  mobileDrawer.classList.add("is-open");
  drawerOverlay.classList.add("is-open");
  navToggle.classList.add("is-active");
  navToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll"); // نجمّد الصفحة خلف اللسان طول ما مفتوح
}

function closeDrawer() {
  mobileDrawer.classList.remove("is-open");
  drawerOverlay.classList.remove("is-open");
  navToggle.classList.remove("is-active");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

navToggle.addEventListener("click", () => {
  mobileDrawer.classList.contains("is-open") ? closeDrawer() : openDrawer();
});

drawerOverlay.addEventListener("click", closeDrawer);

// زر الإغلاق (✕) اللي جوا رأس اللسان — ضروري لأن اللسان نفسه (z-index أعلى)
// يغطي زر الهمبرغر الأصلي بالهيدر وهو مفتوح، فبدون هذا الزر ما فيه طريقة واضحة تقفل فيها
drawerClose.addEventListener("click", closeDrawer);

// نقفل اللسان تلقائياً لما تضغط أي رابط جواه (بعد ما يختار وجهته)
mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

// نقفله كمان لو ضغط "Escape" — تحسين بسيط لسهولة الاستخدام بلوحة المفاتيح
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});

/* =========================================================
   Scrollytelling — قسم السرد السينمائي (بين الـ Hero و"الأكثر
   مبيعاً"). صفوف الصور (Marquee) تتحرك بـ CSS بحت طول الوقت —
   القسم ينثبت على الشاشة (sticky) مسافة سكرول، وخلالها كل شي مرتبط بالسكرول:
   1) الصفوف تنزلق يمين ويسار (فوق حركتها التلقائية)
   2) النص يظهر على مرحلتين، وبينهم خط ذهبي ينرسم
   3) تكبير خفيف للصور، و 4) تخفت شوي لما يظهر النص
   وبيوقف/يشغّل حركة الصفوف حسب ظهور القسم بالشاشة (توفير أداء).

   نتأكد أول شي إن الزائر ما مفعّل "تقليل الحركة" — لو مفعّلها،
   نسيب القسم بحالته الافتراضية (بدون تعتيم ولا حركة) بدل ما
   نفرض عليه تغيير إضاءة كبير ومفاجئ هو أصلاً حساس منه.
   ========================================================= */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// أقصى مسافة انزلاق للصفوف مع السكرول (بكسل): ثلث الشاشة، وبحد أقصى 480
const marqueeShiftRange = () => Math.min(window.innerWidth * 0.3, 480);

// كل صف = مجموعتين مختلفتين (أ و ب)، وكل المجموعات تتحرك بمقدار عرض
// مجموعتين، والصف كامل ينزلق لليسار لحد marqueeShiftRange مع السكرول.
// فلازم المجموعات (ناقص ثنتين) تغطي عرض الشاشة + مسافة الانزلاق، وإلا
// يطلع فراغ بآخر الصف. نضيف نسخ من (أ ب) بنفس الترتيب حسب الحاجة
function fillMarqueeRows() {
  const needed = window.innerWidth + marqueeShiftRange();
  document.querySelectorAll(".marquee-track").forEach((track) => {
    const [groupA, groupB] = track.querySelectorAll(".marquee-group");
    if (!groupA || !groupB || !groupA.offsetWidth) return;
    while ((track.children.length - 2) * groupA.offsetWidth < needed && track.children.length < 12) {
      [groupA, groupB].forEach((group) => {
        const copy = group.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.querySelectorAll("img").forEach((img) => (img.alt = ""));
        track.appendChild(copy);
      });
    }
  });
}
fillMarqueeRows();
window.addEventListener("resize", fillMarqueeRows, { passive: true });

if (!prefersReducedMotion) {
  const scrollySection = document.getElementById("scrollytelling");
  const scrollyDark = document.getElementById("scrollyDark");
  const scrollyMarquee = document.querySelector(".scrollytelling__marquee");
  const marqueeRows = [...document.querySelectorAll(".marquee-row")];
  const [lineOne, lineTwo] = document.querySelectorAll(".scrollytelling__line");
  const ornament = document.querySelector(".scrollytelling__ornament");

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  // تسارع ناعم بالبداية وتباطؤ بالنهاية — الحركة تحس "فخمة" بدل خطية
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  // تقدّم مرحلة وحدة: 0 قبل a، و 1 بعد b، وناعم بينهم
  const stage = (p, a, b) => easeOut(clamp((p - a) / (b - a), 0, 1));
  const round = (n) => Math.round(n * 1000) / 1000;

  // الخلفية غامقة دايماً (تكمّل غمقان فيديو الهيرو بدون فراغ بيج)
  scrollyDark.style.opacity = 1;

  // نكتب أي قيمة بس لما تتغير فعلاً (أخف على المتصفح، خصوصاً Safari)
  const lastWritten = new WeakMap();
  function setStyle(el, prop, value) {
    let cache = lastWritten.get(el);
    if (!cache) lastWritten.set(el, (cache = {}));
    if (cache[prop] === value) return;
    cache[prop] = value;
    if (prop.startsWith("--")) el.style.setProperty(prop, value);
    else el.style[prop] = value;
  }

  function revealLine(el, t) {
    setStyle(el, "opacity", String(round(t)));
    setStyle(el, "transform", `translate3d(0, ${round((1 - t) * 24)}px, 0)`);
    setStyle(el, "filter", t >= 1 ? "none" : `blur(${round((1 - t) * 8)}px)`);
  }

  function updateScrollytelling() {
    const vh = window.innerHeight;
    const rect = scrollySection.getBoundingClientRect();
    const pinDistance = Math.max(1, scrollySection.offsetHeight - vh);

    // entered: 0 لما بداية القسم عند أسفل الشاشة ← 1 لما يوصل لنصها تقريباً
    const entered = clamp((vh - rect.top) / (vh * 0.6), 0, 1);
    // p: تقدّم مسافة التثبيت — 0 أول ما ينثبت القسم، 1 لما ينفك
    const p = clamp(-rect.top / pinDistance, 0, 1);
    // q: تقدّم من دخول القسم للشاشة لين يطلع منها — للانزلاق المستمر
    const q = clamp((vh - rect.top) / (scrollySection.offsetHeight + vh), 0, 1);

    // 1) الصفوف تنزلق مع السكرول: الأول والثالث لجهة، والأوسط للجهة الثانية
    const range = marqueeShiftRange();
    marqueeRows.forEach((row, i) => {
      const t = i % 2 === 0 ? q : 1 - q;
      setStyle(row, "--shift", `${Math.round(-range * t)}px`);
    });

    // 2) النص على مرحلتين، وبينهم الخط الذهبي ينرسم من المنتصف
    revealLine(lineOne, stage(p, 0, 0.3));
    setStyle(ornament, "transform", `scaleX(${round(stage(p, 0.28, 0.48))})`);
    revealLine(lineTwo, stage(p, 0.4, 0.7));

    // 3) تكبير خفيف للصور كأنك "داخل" المشهد، و
    // 4) الصور تخفت شوي لما يظهر النص عشان يكون مقروء بوضوح
    const dim = 1 - 0.3 * stage(p, 0.1, 0.6);
    setStyle(scrollyMarquee, "opacity", String(round(entered * dim)));
    setStyle(scrollyMarquee, "transform", `scale(${round(1 + 0.12 * stage(p, 0, 1))})`);
  }

  let scrollyTicking = false;
  const requestScrollyUpdate = () => {
    if (scrollyTicking) return;
    scrollyTicking = true;
    requestAnimationFrame(() => {
      updateScrollytelling();
      scrollyTicking = false;
    });
  };
  window.addEventListener("scroll", requestScrollyUpdate, { passive: true });
  window.addEventListener("resize", requestScrollyUpdate, { passive: true });

  updateScrollytelling();

  // نوقف حركة الصور لما القسم برا الشاشة (توفير بطارية وأداء).
  // الحركة صارت على المجموعات (.marquee-group) مب على .marquee-track
  const marqueeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const playState = entry.isIntersecting ? "running" : "paused";
        document.querySelectorAll(".marquee-group").forEach((group) => {
          group.style.animationPlayState = playState;
        });
      });
    },
    { threshold: 0 },
  );
  marqueeObserver.observe(scrollySection);
}

// =========================================================
// منطق تشغيل الأكورديون (القائمة المنسدلة لجميع المنتجات)
// =========================================================
const accordionToggle = document.getElementById("accordionToggle");
const accordionContent = document.getElementById("accordionContent");

if (accordionToggle && accordionContent) {
  accordionToggle.addEventListener("click", () => {
    // نتحقق إذا كانت القائمة مفتوحة حالياً
    const isOpen = accordionContent.classList.contains("is-open");

    if (isOpen) {
      // إغلاق القائمة
      accordionContent.classList.remove("is-open");
      accordionToggle.classList.remove("is-active");
      accordionToggle.setAttribute("aria-expanded", "false");
    } else {
      // فتح القائمة
      accordionContent.classList.add("is-open");
      accordionToggle.classList.add("is-active");
      accordionToggle.setAttribute("aria-expanded", "true");
    }
  });
}

// =========================================================
// ربط روابط القائمة الجانبية (الأكورديون) بفلاتر الكتالوج
// =========================================================
const drawerCategoryLinks = document.querySelectorAll("#accordionContent a");

drawerCategoryLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // 1. إغلاق اللسان المنسحب فوراً عند الضغط
    closeDrawer();

    // 2. قراءة اسم القسم من الرابط الذي تم الضغط عليه
    const categoryName = link.getAttribute("data-filter");

    // 3. البحث عن زر الفلتر المطابق في قسم الكتالوج والضغط عليه برمجياً
    const targetFilterBtn = document.querySelector(
      `.filter-btn[data-filter="${categoryName}"]`,
    );
    if (targetFilterBtn) {
      targetFilterBtn.click();
    }
  });
});

// =========================================================
// رحلة الزر السينمائية (تحديث: التوقف عند اكتمال الفيد إن)
// يمر بقسم السرد ويتوقف لمدة 2.5 ثانية قبل إكمال الطريق
// =========================================================
const heroDiscoverBtn = document.querySelector(".hero__content .btn");
const scrollytellingSec = document.getElementById("scrollytelling");
const bestsellersSec = document.getElementById("bestsellers");

if (heroDiscoverBtn && scrollytellingSec && bestsellersSec) {
  heroDiscoverBtn.addEventListener("click", (e) => {
    e.preventDefault(); // نمنع القفز السريع الافتراضي للزر

    // 1. حساب مسافة التمرير الخاصة بالقسم بدقة لضمان دقة التوقف
    const rect = scrollytellingSec.getBoundingClientRect();
    const scrollableDistance =
      scrollytellingSec.offsetHeight - window.innerHeight;

    // 2. نوقف عند 75% من مسافة التثبيت: السطرين ظاهرين كاملين والخط الذهبي مرسوم
    const sweetSpot = window.scrollY + rect.top + scrollableDistance * 0.75;

    // 3. النزول السلس إلى المشهد
    window.scrollTo({
      top: sweetSpot,
      behavior: "smooth",
    });

    // 4. إيقاف مؤقت لمدة ثانيتين ونصف (2500 ملي ثانية) لتأمل المشهد
    setTimeout(() => {
      // 5. استكمال الرحلة بهدوء إلى قسم الأكثر مبيعاً
      bestsellersSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 2500);
  });
}

// سنة الحقوق بالفوتر تتحدث تلقائياً كل سنة (2023–السنة الحالية)
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) currentYearEl.textContent = new Date().getFullYear();
