let currentPage = 0;
const TOTAL_PAGES = 4;
let activeLangFilter = "all";
let currentAuthMode = "signin";

const pagesTrack = document.getElementById("pagesTrack");
const navLinks = document.querySelectorAll(".nav-link");
const btnPrevPage = document.getElementById("btnPrevPage");
const btnNextPage = document.getElementById("btnNextPage");

// ==================== INIT ====================
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  renderHomeStats();
  switchDashboardView("document");
  renderBlog();
  renderLanguageTabs();
  renderDocuments();
  setupListeners();
  updateThemeToggle();
  updateNavState();
  initScrollReveal();
});

// ==================== HORIZONTAL NAVIGATION ====================
function navigateTo(index) {
  if (index < 0 || index >= TOTAL_PAGES) return;
  currentPage = index;
  pagesTrack.style.transform = `translateX(-${currentPage * 100}vw)`;
  updateNavState();
  setTimeout(triggerVisibleCheck, 350);
}

function nextPage() { navigateTo(currentPage + 1); }
function prevPage() { navigateTo(currentPage - 1); }

function updateNavState() {
  navLinks.forEach((btn) => {
    btn.classList.toggle("active", Number(btn.getAttribute("data-nav")) === currentPage);
  });
  btnPrevPage.classList.toggle("opacity-0", currentPage === 0);
  btnPrevPage.classList.toggle("pointer-events-none", currentPage === 0);
  btnNextPage.classList.toggle("opacity-0", currentPage === TOTAL_PAGES - 1);
  btnNextPage.classList.toggle("pointer-events-none", currentPage === TOTAL_PAGES - 1);
}

function setupListeners() {
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => navigateTo(Number(btn.getAttribute("data-nav"))));
  });

  document.addEventListener("keydown", (e) => {
    if (document.activeElement.tagName === "INPUT") return;
    if (e.key === "ArrowRight") nextPage();
    if (e.key === "ArrowLeft") prevPage();
    if (e.key === "Escape") {
      closeAuthModal();
      closeLangDetailModal();
    }
  });

  let touchStartX = 0;
  document.getElementById("viewport").addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  document.getElementById("viewport").addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 70) diff > 0 ? nextPage() : prevPage();
  }, { passive: true });

  let wheelLock = false;
  document.getElementById("viewport").addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > 40 && !wheelLock) {
      wheelLock = true;
      e.deltaX > 0 ? nextPage() : prevPage();
      setTimeout(() => (wheelLock = false), 650);
    }
  }, { passive: true });
}

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;

  try {
    localStorage.setItem("codesky-theme", nextTheme);
  } catch (error) {
    console.warn("Unable to save the theme preference.", error);
  }

  updateThemeToggle();
}

function updateThemeToggle() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const toggle = document.getElementById("themeToggle");
  toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  toggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
  document.getElementById("themeToggleIcon").setAttribute("data-lucide", isDark ? "sun" : "moon");
  lucide.createIcons();
}

// ==================== SCROLL REVEAL (ALL PAGES) ====================
let revealObserver;
function initScrollReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

function triggerVisibleCheck() {
  document.querySelectorAll(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.classList.add("is-visible");
    }
  });
}

// ==================== HOME DASHBOARD (REAL-TIME) ====================
function renderHomeStats() {
  const totalResources = LANGUAGES_DATA.reduce((sum, l) => sum + l.resources.length, 0);
  document.getElementById("homeTotalResources").textContent = totalResources;
  document.getElementById("homeTotalLanguages").textContent = LANGUAGES_DATA.length;
  document.getElementById("homeTotalBlogs").textContent = BLOG_POSTS.length;

  document.getElementById("homeLatestBlog").innerHTML = BLOG_POSTS.slice(0, 2).map(b => `
    <div onclick="navigateTo(2)" class="cursor-pointer p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/60 transition border border-slate-100">
      <div class="text-[11px] font-semibold text-blue-600">${b.tag} • ${b.date}</div>
      <div class="text-sm font-bold text-slate-900 mt-0.5">${b.title}</div>
    </div>
  `).join("");
}

function switchDashboardView(view) {
  document.querySelectorAll(".dash-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-preview") === view);
  });

  const container = document.getElementById("homeDashboardLiveView");
  if (view === "document") {
    container.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-slate-800">ภาษายอดนิยมที่แนะนำ (เรียลไทม์)</h3>
        <button onclick="navigateTo(3)" class="text-xs font-semibold text-blue-600 hover:underline">เปิดหน้า Document →</button>
      </div>
      <div class="grid sm:grid-cols-3 gap-3">
        ${LANGUAGES_DATA.slice(0, 3).map(l => `
          <button onclick="openLanguageDoc('${l.id}')" class="text-left p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 transition">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-900 text-sm">${l.name}</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-blue-700 shadow-sm">${l.resources.length} เว็บ</span>
            </div>
            <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${l.summary}</p>
          </button>
        `).join("")}
      </div>
    `;
  } else if (view === "blog") {
    container.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-slate-800">ข่าวสารล่าสุดจาก Blog (เรียลไทม์)</h3>
        <button onclick="navigateTo(2)" class="text-xs font-semibold text-blue-600 hover:underline">เปิดหน้า Blog →</button>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        ${BLOG_POSTS.slice(0, 2).map(b => `
          <div onclick="navigateTo(2)" class="cursor-pointer p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-100 transition">
            <span class="text-[10px] font-bold text-blue-600 uppercase">${b.tag} • ${b.date}</span>
            <h4 class="font-bold text-slate-900 text-sm mt-1">${b.title}</h4>
            <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${b.summary}</p>
          </div>
        `).join("")}
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-slate-800">เกี่ยวกับ CodeSky (สรุป)</h3>
        <button onclick="navigateTo(1)" class="text-xs font-semibold text-blue-600 hover:underline">เปิดหน้า About →</button>
      </div>
      <div class="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-slate-700 leading-relaxed">
        CodeSky สร้างขึ้นเพื่อเป็นแผนที่นำทางสำหรับผู้เรียนชาวไทยในการค้นหาแหล่งเรียนรู้การเขียนโปรแกรมฟรีที่มีคุณภาพ ทั้งภาษาไทยและภาษาอังกฤษ พร้อมข้อมูลวิเคราะห์ข้อดี-ข้อเสียของแต่ละภาษาอย่างเป็นกลาง
      </div>
    `;
  }
}

function openLanguageDoc(langId) {
  activeLangFilter = langId;
  updateTabUI();
  renderDocuments();
  navigateTo(3);
}

// ==================== BLOG PAGE ====================
function renderBlog() {
  document.getElementById("blogGrid").innerHTML = BLOG_POSTS.map(post => `
    <article class="reveal bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between text-xs mb-3">
          <span class="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold">${post.tag}</span>
          <span class="text-slate-400">${post.date}</span>
        </div>
        <h2 class="text-base font-bold text-slate-900 leading-snug">${post.title}</h2>
        <p class="mt-2.5 text-xs text-slate-600 leading-relaxed">${post.summary}</p>
      </div>
      <div class="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-blue-600">อัปเดตสำหรับผู้เรียน CodeSky</div>
    </article>
  `).join("");
}

// ==================== DOCUMENT PAGE ====================
function renderLanguageTabs() {
  const container = document.getElementById("languageTabs");
  const totalCount = LANGUAGES_DATA.reduce((s, l) => s + l.resources.length, 0);
  const allBtn = `<button data-lang="all" onclick="selectLangTab('all')" class="lang-tab active px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-200 bg-white text-slate-700 transition">ทั้งหมด (${totalCount})</button>`;
  const langBtns = LANGUAGES_DATA.map(l => `
    <button data-lang="${l.id}" onclick="selectLangTab('${l.id}')" class="lang-tab px-4 py-1.5 rounded-full text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition">
      ${l.name} (${l.resources.length})
    </button>
  `).join("");
  container.innerHTML = allBtn + langBtns;
}

function selectLangTab(langId) {
  activeLangFilter = langId;
  updateTabUI();
  renderDocuments();
}

function updateTabUI() {
  document.querySelectorAll(".lang-tab").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === activeLangFilter);
  });
}

function renderDocuments() {
  const container = document.getElementById("docContainer");
  let totalBoxes = 0;

  const filtered = LANGUAGES_DATA.filter(l => activeLangFilter === "all" || l.id === activeLangFilter);

  container.innerHTML = filtered.map(l => {
    totalBoxes += l.resources.length;
    return `
      <div class="reveal is-visible bg-white rounded-3xl p-6 md:p-7 border border-slate-100 shadow-sm">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2.5 flex-wrap">
              <h2 class="text-xl font-extrabold text-slate-900">${l.name}</h2>
              <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">${l.badge}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">${l.resources.length} กล่อง</span>
            </div>
            <p class="text-xs text-slate-600 mt-1.5">${l.summary}</p>
          </div>
          <button onclick="openLangDetailModal('${l.id}')" class="shrink-0 px-4 py-2 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition flex items-center gap-1.5">
            <i data-lucide="info" class="w-3.5 h-3.5"></i> อ่านเพิ่มเติม (ข้อดี-ข้อเสีย)
          </button>
        </div>

        <div class="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${l.resources.map(r => `
            <div class="resource-card rounded-2xl p-4 bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${r.lang === 'TH' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}">
                    ${r.lang === 'TH' ? 'ภาษาไทย (TH)' : 'English (EN)'}
                  </span>
                  <span class="text-[10px] font-medium text-slate-400">${l.name}</span>
                </div>
                <h3 class="text-sm font-bold text-slate-900">${r.name}</h3>
                <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">${r.desc}</p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between gap-2">
                <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="flex-1 text-center py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-[11px] font-semibold transition">
                  กดเพื่อเข้าชม ↗
                </a>
                <button onclick="openLangDetailModal('${l.id}')" class="py-1.5 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold transition">
                  อ่านเพิ่มเติม
                </button>
              </div>
            </div>
          `).join("")}
        </div>

        ${l.note ? `
          <div class="mt-5 p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs text-blue-900 leading-relaxed">
            <span class="font-bold">คำแนะนำ:</span> ${l.note}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  document.getElementById("docResultCount").textContent = `${totalBoxes} กล่อง`;
  lucide.createIcons();
}

// ==================== LANGUAGE DETAIL MODAL ====================
const langDetailModal = document.getElementById("langDetailModal");
const langDetailCard = document.getElementById("langDetailCard");

function openLangDetailModal(langId) {
  const l = LANGUAGES_DATA.find(item => item.id === langId);
  if (!l) return;

  document.getElementById("detailLangName").textContent = l.name;
  document.getElementById("detailLangContent").innerHTML = `
    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <h4 class="font-bold text-slate-900 mb-1">📜 ประวัติความเป็นมาคร่าวๆ</h4>
      <p class="text-xs text-slate-600 leading-relaxed">${l.history}</p>
    </div>

    <div class="grid sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
        <h4 class="font-bold text-emerald-900 mb-2">✅ ข้อดี</h4>
        <ul class="space-y-1.5 text-xs text-emerald-800 list-disc pl-4">
          ${l.pros.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </div>
      <div class="p-4 rounded-2xl bg-rose-50/70 border border-rose-100">
        <h4 class="font-bold text-rose-900 mb-2">⚠️ ข้อเสีย</h4>
        <ul class="space-y-1.5 text-xs text-rose-800 list-disc pl-4">
          ${l.cons.map(c => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="grid sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
        <h4 class="font-bold text-blue-900 mb-1">✨ ความน่าสนใจ</h4>
        <p class="text-xs text-blue-800 leading-relaxed">${l.highlight}</p>
      </div>
      <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
        <h4 class="font-bold text-amber-900 mb-1">🔎 จุดที่ต้องพิจารณา</h4>
        <p class="text-xs text-amber-800 leading-relaxed">${l.consider}</p>
      </div>
    </div>
  `;

  langDetailModal.classList.remove("hidden");
  langDetailModal.classList.add("flex");
  requestAnimationFrame(() => {
    langDetailModal.classList.remove("opacity-0");
    langDetailCard.classList.remove("scale-95");
  });
}

function closeLangDetailModal() {
  langDetailModal.classList.add("opacity-0");
  langDetailCard.classList.add("scale-95");
  setTimeout(() => {
    langDetailModal.classList.add("hidden");
    langDetailModal.classList.remove("flex");
  }, 250);
}
langDetailModal.addEventListener("click", (e) => {
  if (e.target === langDetailModal) closeLangDetailModal();
});

// ==================== AUTH MODAL (Sign in & Sign up) ====================
const authModal = document.getElementById("authModal");
const authCard = document.getElementById("authCard");

function openAuthModal(mode = "signin") {
  setAuthMode(mode);
  authModal.classList.remove("hidden");
  authModal.classList.add("flex");
  requestAnimationFrame(() => {
    authModal.classList.remove("opacity-0");
    authCard.classList.remove("scale-95");
  });
}

function setAuthMode(mode) {
  currentAuthMode = mode;
  const isSignUp = mode === "signup";
  document.getElementById("authTitle").textContent = isSignUp ? "Create CodeSky Account" : "Sign in to CodeSky";
  document.getElementById("authSubtitle").textContent = isSignUp ? "สมัครสมาชิกฟรีเพื่อติดตามเส้นทางการเรียน" : "เข้าสู่ระบบเพื่อบันทึกแหล่งเรียนรู้ที่ชอบ";
  document.getElementById("signUpNameField").classList.toggle("hidden", !isSignUp);
  document.getElementById("authSubmitBtn").textContent = isSignUp ? "สมัครสมาชิก" : "เข้าสู่ระบบ";

  const tabIn = document.getElementById("tabSignIn");
  const tabUp = document.getElementById("tabSignUp");
  if (isSignUp) {
    tabUp.className = "flex-1 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm transition";
    tabIn.className = "flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-500 transition";
  } else {
    tabIn.className = "flex-1 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-900 shadow-sm transition";
    tabUp.className = "flex-1 py-1.5 rounded-lg text-xs font-bold text-slate-500 transition";
  }
  document.getElementById("authMsg").classList.add("hidden");
}

function closeAuthModal() {
  authModal.classList.add("opacity-0");
  authCard.classList.add("scale-95");
  setTimeout(() => {
    authModal.classList.add("hidden");
    authModal.classList.remove("flex");
    document.getElementById("authMsg").classList.add("hidden");
  }, 250);
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById("authMsg");
  msg.textContent = currentAuthMode === "signup"
    ? "สมัครสมาชิกสำเร็จ (ตัวอย่างโหมดทดสอบ)"
    : "เข้าสู่ระบบสำเร็จ (ตัวอย่างโหมดทดสอบ)";
  msg.classList.remove("hidden");
}
authModal.addEventListener("click", (e) => {
  if (e.target === authModal) closeAuthModal();
});
