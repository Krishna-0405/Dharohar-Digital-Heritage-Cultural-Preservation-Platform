/* ==========================================================================
   Dharohar — Digital Heritage & Cultural Preservation Platform
   Interactive Client-Side Controller (Theme, Navigation, Search, Persistence)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "dharohar_theme",
    lang: "dharohar_lang",
    bookmarks: "dharohar_bookmarks",
    sites: "dharohar_sites",
    events: "dharohar_events",
    rsvps: "dharohar_rsvps",
    submissions: "dharohar_submissions",
    reports: "dharohar_reports"
  };

  const DEFAULT_CATALOG = {
    "suryagarh-fort": {
      id: "suryagarh-fort",
      title: "Suryagarh Hill Fort",
      category: "Fort",
      href: "explore.html#site-fort"
    },
    "kaveri-temple": {
      id: "kaveri-temple",
      title: "Kaveri Stone Temple & Mandapa",
      category: "Temple",
      href: "explore.html#site-temple"
    },
    "chandni-tower": {
      id: "chandni-tower",
      title: "Chandni Clock Tower & Freedom Memorial",
      category: "Historical Monument",
      href: "explore.html#site-monument"
    },
    "folk-museum": {
      id: "folk-museum",
      title: "Regional Folk & Epigraphy Museum",
      category: "Museum",
      href: "explore.html#site-museum"
    },
    "neemwadi-stepwell": {
      id: "neemwadi-stepwell",
      title: "Neemwadi Underground Stepwell",
      category: "Lesser-Known Site",
      href: "explore.html#site-stepwell"
    }
  };

  const DEFAULT_BOOKMARKS = [
    {
      id: "suryagarh-fort",
      title: "Suryagarh Hill Fort",
      category: "Fort",
      href: "explore.html#site-fort",
      note: "Visit early morning for Dawn Heritage Walk."
    },
    {
      id: "neemwadi-stepwell",
      title: "Neemwadi Underground Stepwell",
      category: "Lesser-Known Site",
      href: "explore.html#site-stepwell",
      note: "Photograph water carvings for community archive."
    }
  ];

  const DEFAULT_SUBMISSIONS = [
    {
      id: "SUB-408",
      type: "Lesser-Known Site",
      title: "Old Caravan Sarai Archway near West Road",
      author: "Arjun Verma",
      date: "2026-12-02",
      location: "West Road Junction",
      description: "17th-century vaulted stone archway used by historic spice caravans.",
      status: "pending"
    },
    {
      id: "SUB-409",
      type: "Archival Photo",
      title: "1962 Festival Procession at Clock Tower",
      author: "Meera Kulkarni",
      date: "2026-12-03",
      location: "Central Market Square",
      description: "Restored family monochrome print showing traditional street lanterns.",
      status: "pending"
    },
    {
      id: "SUB-410",
      type: "Local Story",
      title: "Folklore of the Twin Banyan Wells",
      author: "Farhan Siddiqui",
      date: "2026-12-04",
      location: "East Tehsil",
      description: "Oral tradition passed down across three generations of farmers.",
      status: "pending"
    }
  ];

  const DEFAULT_REPORTS = [
    {
      id: "ALR-091",
      site: "Neemwadi Stepwell",
      issue: "Wild fig roots cracking lower stone steps",
      urgency: "Medium",
      status: "Conservation Team B — Inspection Scheduled"
    },
    {
      id: "ALR-092",
      site: "Suryagarh Hill Fort (East Wall)",
      issue: "Monsoon water seepage near lime-plaster arch",
      urgency: "Critical",
      status: "Archaeology Engineer — Under Urgent Review"
    }
  ];

  const TRANSLATIONS = {
    en: {
      title: "Dharohar — Digital Heritage & Cultural Preservation Platform",
      tagline: "Documenting, preserving, and celebrating local monuments, historical archives, living traditions, and community stories."
    },
    hi: {
      title: "धरोहर — डिजिटल विरासत एवं सांस्कृतिक संरक्षण मंच",
      tagline: "स्थानीय स्मारकों, ऐतिहासिक अभिलेखों, जीवंत परंपराओं और सामुदायिक कहानियों का दस्तावेज़ीकरण एवं संरक्षण।"
    },
    ta: {
      title: "தரோஹர் — டிஜிட்டல் பாரம்பரியம் மற்றும் கலாச்சார பாதுகாப்பு தளம்",
      tagline: "உள்ளூர் நினைவுச்சின்னங்கள், வரலாற்று ஆவணங்கள் மற்றும் பாரம்பரிய கலைகளை ஆவணப்படுத்தி பாதுகாக்கும் தளம்."
    },
    bn: {
      title: "ধরোহর — ডিজিটাল ঐতিহ্য ও সাংস্কৃতিক সংরক্ষণ প্ল্যাটফর্ম",
      tagline: "স্থানীয় ঐতিহাসিক নিদর্শন, ইতিহাস ও লোকসংস্কৃতি নথিভুক্ত ও সংরক্ষণের উদ্যোগ।"
    },
    mr: {
      title: "धरोहर — डिजिटल वारसा आणि सांस्कृतिक संवर्धन व्यासपीठ",
      tagline: "स्थानिक ऐतिहासिक वास्तू, दस्तऐवज, लोककला आणि परंपरांचे जतन व संवर्धन."
    },
    te: {
      title: "ధరోహర్ — డిజిటల్ వారసత్వ మరియు సాంస్కృతిక సంరక్షణ వేదిక",
      tagline: "స్థానిక చారిత్రక కట్టడాలు, కళలు మరియు కథనాలను భద్రపరిచే డిజిటల్ వేదిక."
    },
    kn: {
      title: "ಧರೋಹರ್ — ಡಿಜಿಟಲ್ ಪರಂಪರೆ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಸಂರಕ್ಷಣಾ ವೇದಿಕೆ",
      tagline: "ಸ್ಥಳೀಯ ಸ್ಮಾರಕಗಳು, ಐತಿಹಾಸಿಕ ದಾಖಲೆಗಳು ಮತ್ತು ಜನಪದ ಕಲೆಗಳ ಸಂರಕ್ಷಣೆ."
    },
    ur: {
      title: "دھروہر — ڈیجیٹل ورثہ اور ثقافتی تحفظ کا پلیٹ فارم",
      tagline: "مقامی تاریخی یادگاروں، دستاویزات اور روایتی فنون کے تحفظ و فروغ کا مرکز۔"
    }
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) {
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota/security errors in restricted environments
    }
  }

  async function apiSync(endpoint, options = {}) {
    if (!window.location.protocol.startsWith("http")) return null;
    try {
      const res = await fetch(endpoint, options);
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  function showBanner(container, message, isAlert = false) {
    if (!container) return;
    let banner = container.querySelector(".status-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "status-banner";
      banner.setAttribute("role", "status");
      banner.setAttribute("aria-live", "polite");
      container.prepend(banner);
    }
    banner.classList.toggle("alert", isAlert);
    banner.textContent = message;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     1. Dark Mode / Light Mode Switcher
     ------------------------------------------------------------------------ */
  function initThemeSwitcher() {
    const toggleBtn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    let currentTheme = saved || (prefersDark ? "dark" : "light");

    function applyTheme(theme) {
      currentTheme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, theme);
      } catch {
        // ignore
      }
      if (toggleBtn) {
        const isDark = theme === "dark";
        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        toggleBtn.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
      }
    }

    applyTheme(currentTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Multilingual Switcher
     ------------------------------------------------------------------------ */
  function initLanguageSwitcher() {
    const select = document.getElementById("language-select");
    const form = document.querySelector('form[aria-label="Language selection"]');
    const h1 = document.querySelector("header h1");
    const tagline = document.querySelector("header > p");

    function applyLang(langCode) {
      const entry = TRANSLATIONS[langCode] || TRANSLATIONS.en;
      if (h1) h1.textContent = entry.title;
      if (tagline) tagline.textContent = entry.tagline;
      document.documentElement.lang = langCode;
      if (select) select.value = langCode;
      try {
        localStorage.setItem(STORAGE_KEYS.lang, langCode);
      } catch {
        // ignore
      }
    }

    let savedLang = "en";
    try {
      savedLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
    } catch {
      savedLang = "en";
    }
    applyLang(savedLang);

    if (select) {
      select.addEventListener("change", () => applyLang(select.value));
    }
    if (form && select) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        applyLang(select.value);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Active Page Anchor Highlighting
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const pathParts = window.location.pathname.split("/");
    const currentFile = pathParts[pathParts.length - 1] || "index.html";
    const navLinks = document.querySelectorAll('header nav a[href]');
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentFile) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Home Search Form Routing
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const searchForm = document.querySelector('#search form[action="explore.html"]');
    if (!searchForm) return;
    searchForm.addEventListener("submit", () => {
      // Native GET submission routes cleanly to explore.html?q=...&category=...&region=...
    });
  }

  /* ------------------------------------------------------------------------
     5. Explore Heritage Sites: Filtering, Custom Sites & Bookmarking
     ------------------------------------------------------------------------ */
  function initExplorePage() {
    const exploreSection = document.getElementById("explore");
    if (!exploreSection) return;

    // Render any user/admin-published sites stored in localStorage
    const customSites = readStorage(STORAGE_KEYS.sites, []);
    customSites.forEach((site) => {
      if (document.getElementById(site.id)) return;
      const article = document.createElement("article");
      article.id = site.id;
      article.dataset.category = (site.categoryKey || "lesser-known").toLowerCase();
      article.innerHTML = `
        <h3>${escapeHtml(site.title)}</h3>
        <p><strong>Category:</strong> ${escapeHtml(site.category)} | <strong>Era:</strong> ${escapeHtml(site.era || "Community Documented")} | <strong>Status:</strong> Verified</p>
        <p>${escapeHtml(site.description)}</p>
        <dl>
          <dt>Location</dt>
          <dd>${escapeHtml(site.location || "Local Heritage District")}</dd>
        </dl>
        <form action="bookmarks.html" method="post">
          <input type="hidden" name="site_id" value="${escapeHtml(site.id)}">
          <button type="submit">Bookmark This Site</button>
        </form>
      `;
      exploreSection.appendChild(article);
    });

    // Sync bookmark buttons with saved state
    function syncBookmarkButtons() {
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, DEFAULT_BOOKMARKS);
      const savedIds = new Set(bookmarks.map((b) => b.id));
      exploreSection.querySelectorAll('form[action*="bookmarks"] button').forEach((btn) => {
        const form = btn.closest("form");
        const input = form && form.querySelector('input[name="site_id"]');
        if (!input) return;
        const isSaved = savedIds.has(input.value);
        btn.classList.toggle("bookmarked-btn", isSaved);
        btn.textContent = isSaved ? "Bookmarked ✓ (Click to Remove)" : "Bookmark This Site";
      });
    }

    syncBookmarkButtons();

    exploreSection.addEventListener("submit", (e) => {
      const form = e.target.closest('form[action*="bookmarks"]');
      if (!form) return;
      e.preventDefault();

      const siteIdInput = form.querySelector('input[name="site_id"]');
      const article = form.closest("article");
      if (!siteIdInput || !article) return;

      const siteId = siteIdInput.value;
      const title = article.querySelector("h3")?.textContent || siteId;
      const category = DEFAULT_CATALOG[siteId]?.category || article.dataset.category || "Heritage Site";
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, DEFAULT_BOOKMARKS);
      const existingIdx = bookmarks.findIndex((b) => b.id === siteId);

      if (existingIdx >= 0) {
        bookmarks.splice(existingIdx, 1);
        writeStorage(STORAGE_KEYS.bookmarks, bookmarks);
        apiSync(`/api/bookmarks/${encodeURIComponent(siteId)}`, { method: "DELETE" });
        showBanner(exploreSection, `Removed "${title}" from your bookmarks.`);
      } else {
        const entry = {
          id: siteId,
          title,
          category,
          href: `explore.html#${article.id}`,
          note: "Saved from Heritage Explorer."
        };
        bookmarks.push(entry);
        writeStorage(STORAGE_KEYS.bookmarks, bookmarks);
        apiSync("/api/bookmarks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ siteId, title, category, href: entry.href, note: entry.note })
        });
        showBanner(exploreSection, `Saved "${title}" to your bookmarks!`);
      }
      syncBookmarkButtons();
    });

    // Filtering logic (supports URLSearchParams from index.html & local filter form/pills)
    const filterForm = document.getElementById("explore-filter-form");
    const qInput = document.getElementById("explore-q");
    const catSelect = document.getElementById("explore-category");
    const regionInput = document.getElementById("explore-region");

    function applyFilters() {
      const query = (qInput?.value || "").trim().toLowerCase();
      const cat = (catSelect?.value || "all").toLowerCase();
      const region = (regionInput?.value || "").trim().toLowerCase();
      const articles = exploreSection.querySelectorAll("article");
      let visibleCount = 0;

      articles.forEach((art) => {
        const text = art.textContent.toLowerCase();
        const artCat = (art.dataset.category || "").toLowerCase();
        const matchesQ = !query || text.includes(query);
        const matchesCat = cat === "all" || artCat === cat || text.includes(cat);
        const matchesRegion = !region || text.includes(region);
        const show = matchesQ && matchesCat && matchesRegion;
        art.classList.toggle("hidden", !show);
        if (show) visibleCount += 1;
      });

      if (query || cat !== "all" || region) {
        showBanner(
          exploreSection,
          `Showing ${visibleCount} heritage site${visibleCount === 1 ? "" : "s"} matching your filter.`,
          visibleCount === 0
        );
      }
    }

    const params = new URLSearchParams(window.location.search);
    if (params.has("q") && qInput) qInput.value = params.get("q") || "";
    if (params.has("category") && catSelect) {
      const paramCat = params.get("category") || "all";
      if ([...catSelect.options].some((o) => o.value === paramCat)) {
        catSelect.value = paramCat;
      }
    }
    if (params.has("region") && regionInput) regionInput.value = params.get("region") || "";
    if (params.has("q") || params.has("category") || params.has("region")) {
      applyFilters();
    }

    if (filterForm) {
      filterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        applyFilters();
      });
      [qInput, catSelect, regionInput].forEach((el) => {
        if (el) el.addEventListener("input", applyFilters);
      });
    }

    exploreSection.querySelectorAll("nav a[data-filter]").forEach((pill) => {
      pill.addEventListener("click", (e) => {
        const filterVal = pill.dataset.filter;
        if (!filterVal || !catSelect) return;
        e.preventDefault();
        catSelect.value = filterVal;
        applyFilters();
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Bookmarks Page
     ------------------------------------------------------------------------ */
  function initBookmarksPage() {
    const section = document.getElementById("bookmarks");
    if (!section) return;
    const tbody = section.querySelector("tbody");
    if (!tbody) return;

    function renderBookmarks() {
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, DEFAULT_BOOKMARKS);
      if (bookmarks.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="4">No bookmarked heritage places yet. Visit <a href="explore.html">Explore Sites</a> to bookmark your favourites!</td></tr>';
        return;
      }

      tbody.innerHTML = bookmarks
        .map(
          (item) => `
          <tr>
            <td><a href="${escapeHtml(item.href || "explore.html")}">${escapeHtml(item.title)}</a></td>
            <td>${escapeHtml(item.category)}</td>
            <td>
              <input type="text" class="bookmark-note-input" data-id="${escapeHtml(item.id)}" value="${escapeHtml(item.note || "")}" aria-label="Note for ${escapeHtml(item.title)}">
            </td>
            <td>
              <button type="button" class="save-note-btn" data-id="${escapeHtml(item.id)}">Save Note</button>
              <button type="button" class="remove-bookmark-btn" data-id="${escapeHtml(item.id)}">Remove</button>
            </td>
          </tr>`
        )
        .join("");
    }

    renderBookmarks();

    tbody.addEventListener("click", (e) => {
      const removeBtn = e.target.closest(".remove-bookmark-btn");
      const saveBtn = e.target.closest(".save-note-btn");
      const bookmarks = readStorage(STORAGE_KEYS.bookmarks, DEFAULT_BOOKMARKS);

      if (removeBtn) {
        const id = removeBtn.dataset.id;
        const next = bookmarks.filter((b) => b.id !== id);
        writeStorage(STORAGE_KEYS.bookmarks, next);
        renderBookmarks();
        showBanner(section, "Bookmark removed.");
      } else if (saveBtn) {
        const id = saveBtn.dataset.id;
        const input = tbody.querySelector(`.bookmark-note-input[data-id="${CSS.escape(id)}"]`);
        const target = bookmarks.find((b) => b.id === id);
        if (target && input) {
          target.note = input.value.trim();
          writeStorage(STORAGE_KEYS.bookmarks, bookmarks);
          showBanner(section, `Updated note for "${target.title}".`);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Archives Page (Quick Search)
     ------------------------------------------------------------------------ */
  function initArchivesPage() {
    const section = document.getElementById("archives");
    const searchInput = document.getElementById("archive-filter");
    if (!section || !searchInput) return;

    const rows = section.querySelectorAll("tbody tr");
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      rows.forEach((row) => {
        row.classList.toggle("hidden", q && !row.textContent.toLowerCase().includes(q));
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Cultural Events & RSVP
     ------------------------------------------------------------------------ */
  function initEventsPage() {
    const section = document.getElementById("events");
    if (!section) return;

    const tbody = section.querySelector("tbody");
    const select = document.getElementById("event-select");
    const customEvents = readStorage(STORAGE_KEYS.events, []);

    customEvents.forEach((ev) => {
      if (tbody) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${escapeHtml(ev.name)}</strong></td>
          <td><time datetime="${escapeHtml(ev.datetime)}">${escapeHtml(ev.datetime.replace("T", ", "))}</time></td>
          <td>${escapeHtml(ev.venue)}</td>
          <td>Community Event</td>
          <td>Open Registration</td>
        `;
        tbody.appendChild(tr);
      }
      if (select) {
        const opt = document.createElement("option");
        opt.value = ev.id;
        opt.textContent = `${ev.name} (${ev.datetime.split("T")[0]})`;
        select.appendChild(opt);
      }
    });

    const rsvpForm = section.querySelector('form[action="#events"]');
    if (rsvpForm) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const eventText = select?.options[select.selectedIndex]?.text || "Selected Event";
        const contact = document.getElementById("event-email")?.value.trim();
        if (!contact) return;

        const rsvps = readStorage(STORAGE_KEYS.rsvps, []);
        rsvps.push({ event: eventText, contact, createdAt: new Date().toISOString() });
        writeStorage(STORAGE_KEYS.rsvps, rsvps);
        apiSync("/api/rsvps", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventId: select?.value || "custom",
            eventName: eventText,
            contact
          })
        });
        rsvpForm.reset();
        showBanner(section, `Reminder confirmed for "${eventText}" (${contact}).`);
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Interactive Map Page
     ------------------------------------------------------------------------ */
  function initMapPage() {
    const section = document.getElementById("map");
    if (!section) return;

    const form = section.querySelector('form[action="#map"]');
    const locInput = document.getElementById("location-input");
    const rows = section.querySelectorAll("tbody tr");
    const previewBox = document.getElementById("map-selected-info");

    if (form && locInput) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = locInput.value.trim().toLowerCase();
        let count = 0;
        rows.forEach((row) => {
          const match = !q || row.textContent.toLowerCase().includes(q);
          row.classList.toggle("hidden", !match);
          if (match) count += 1;
        });
        showBanner(
          section,
          q
            ? `Found ${count} heritage location${count === 1 ? "" : "s"} matching "${locInput.value.trim()}".`
            : "Showing all mapped heritage locations.",
          count === 0
        );
      });
    }

    section.querySelectorAll("map area").forEach((area) => {
      area.addEventListener("click", () => {
        if (previewBox) {
          const siteName = area.getAttribute("alt") || "Heritage Site";
          const href = area.getAttribute("href") || "explore.html";
          previewBox.innerHTML = `<strong>Selected Map Landmark:</strong> ${escapeHtml(siteName)} — <a href="${escapeHtml(href)}">Open full site details &rarr;</a>`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. AI Heritage Assistant
     ------------------------------------------------------------------------ */
  function initAssistantPage() {
    const section = document.getElementById("assistant");
    if (!section) return;

    const form = section.querySelector("form");
    const promptEl = document.getElementById("ai-prompt");
    const langEl = document.getElementById("ai-language");
    const modeEl = document.getElementById("ai-mode");
    const responseBox = document.getElementById("assistant-response");

    const KNOWLEDGE_BASE = [
      {
        keywords: ["fort", "suryagarh", "cistern", "rampart", "bastion"],
        answer:
          "Suryagarh Hill Fort (14th century CE) features triple-layered basalt ramparts, curved elephant gates, and rock-cut rainwater harvesting cisterns engineered to sustain garrisons year-round."
      },
      {
        keywords: ["temple", "kaveri", "pillar", "mandapa", "equinox"],
        answer:
          "Kaveri Stone Temple (11th century CE) is celebrated for its musical granite pillars, copper-plate inscriptions, and solar alignment inside the inner sanctuary during equinoxes."
      },
      {
        keywords: ["stepwell", "neemwadi", "water", "baori"],
        answer:
          "Neemwadi Underground Stepwell (16th century CE) descends seven stone levels to cool groundwater chambers. It was funded collectively by merchant guilds and nearby villages."
      },
      {
        keywords: ["clock", "chandni", "bazaar", "tower"],
        answer:
          "Chandni Clock Tower (1898 CE) marks the historic Old Bazaar crossroads and carries sandstone plaques honoring civic reformers and local craft guilds."
      },
      {
        keywords: ["trail", "itinerary", "walk", "half-day", "visit", "route"],
        answer:
          "Recommended Half-Day Heritage Trail: Start at 6:30 AM at Suryagarh Hill Fort (Royal Ridge Trail), visit Chandni Clock Tower & Old Bazaar at 9:30 AM, explore the Regional Folk Museum at 10:30 AM, and conclude at Kaveri Stone Temple Ghats by sunset."
      },
      {
        keywords: ["festival", "event", "sharad", "aarti", "loom", "craft"],
        answer:
          "Upcoming highlights include the Sharad Lantern & River Aarti Festival (18 Dec 2026), Dawn Fort Walk (20 Dec 2026), and Living Looms & Terracotta Bazaar (26–28 Dec 2026)."
      },
      {
        keywords: ["indigo", "terracotta", "art", "craft", "baul", "music"],
        answer:
          "Regional living traditions include natural indigo hand-block dyeing by the Chhipa Artisan Collective, Kumharpara alluvial terracotta drums, and wandering Baul folk ballads."
      }
    ];

    function buildReply(prompt, mode, lang) {
      const lower = prompt.toLowerCase();
      const matched = KNOWLEDGE_BASE.filter((item) =>
        item.keywords.some((kw) => lower.includes(kw))
      );

      let core =
        matched.length > 0
          ? matched.map((m) => m.answer).join(" ")
          : "Based on our regional archive, you can explore 14th-century hill forts, 11th-century riverside temples, 16th-century stepwells, and living artisan traditions across the Cultural Precinct. Ask about Suryagarh Fort, Kaveri Temple, Neemwadi Stepwell, walking trails, or upcoming festivals for detailed insights.";

      if (mode === "kids") {
        core = `Student-Friendly Summary: ${core} Tip: Look for hidden stone carvings and rainwater channels when you visit!`;
      } else if (mode === "itinerary") {
        core = `Trail Suggestion: ${core} Carry water, wear comfortable walking shoes, and check visiting hours on the Explore page.`;
      } else if (mode === "translation") {
        core = `Translation & Archive Note (${lang.toUpperCase()}): ${core}`;
      }
      return core;
    }

    section.querySelectorAll(".quick-prompt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (promptEl) {
          promptEl.value = btn.dataset.prompt || btn.textContent;
          promptEl.focus();
        }
      });
    });

    if (form && promptEl && responseBox) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = promptEl.value.trim();
        if (!q) return;
        const mode = modeEl?.value || "historical";
        const lang = langEl?.value || "en";
        const reply = buildReply(q, mode, lang);

        const entry = document.createElement("div");
        entry.innerHTML = `
          <hr>
          <p><strong>Your Question (${escapeHtml(mode)}):</strong> "${escapeHtml(q)}"</p>
          <p><strong>Heritage Assistant:</strong> ${escapeHtml(reply)}</p>
        `;
        responseBox.appendChild(entry);
        promptEl.value = "";
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Community Contributions
     ------------------------------------------------------------------------ */
  function initCommunityPage() {
    const section = document.getElementById("community");
    if (!section) return;

    const forms = section.querySelectorAll("form");
    const listEl = document.getElementById("community-recent-list");

    function renderRecent() {
      if (!listEl) return;
      const submissions = readStorage(STORAGE_KEYS.submissions, DEFAULT_SUBMISSIONS);
      listEl.innerHTML = submissions
        .slice(-5)
        .reverse()
        .map(
          (s) =>
            `<li><strong>${escapeHtml(s.id)}</strong> [${escapeHtml(s.type)}] — ${escapeHtml(s.title)} by ${escapeHtml(s.author)} (<em>Status: ${escapeHtml(s.status)}</em>)</li>`
        )
        .join("");
    }

    renderRecent();

    forms.forEach((form, idx) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const submissions = readStorage(STORAGE_KEYS.submissions, DEFAULT_SUBMISSIONS);
        const nextId = `SUB-${411 + submissions.length}`;
        const today = new Date().toISOString().slice(0, 10);

        let item;
        if (idx === 0) {
          const siteRef = form.querySelector("#media-site")?.value || "Heritage Site";
          const caption = form.querySelector("#media-caption")?.value.trim() || "Uploaded Heritage Media";
          const author = form.querySelector("#media-contributor")?.value.trim() || "Community Member";
          item = {
            id: nextId,
            type: "Archival Photo/Video",
            title: `${caption} (${siteRef})`,
            author,
            date: today,
            location: siteRef,
            description: caption,
            status: "pending"
          };
        } else if (idx === 1) {
          const title = form.querySelector("#story-title")?.value.trim() || "Local Heritage Story";
          const body = form.querySelector("#story-body")?.value.trim() || "";
          const author = form.querySelector("#story-author")?.value.trim() || "Community Storyteller";
          item = {
            id: nextId,
            type: "Local Story",
            title,
            author,
            date: today,
            location: "Community Archive",
            description: body,
            status: "pending"
          };
        } else {
          const title = form.querySelector("#new-site-name")?.value.trim() || "Lesser-Known Site";
          const category = form.querySelector("#new-site-type")?.value || "lesser-known";
          const location = form.querySelector("#new-site-location")?.value.trim() || "Local District";
          const history = form.querySelector("#new-site-history")?.value.trim() || "";
          item = {
            id: nextId,
            type: "Lesser-Known Site",
            title,
            author: "Community Contributor",
            date: today,
            location,
            categoryKey: category,
            description: history,
            status: "pending"
          };
        }

        submissions.push(item);
        writeStorage(STORAGE_KEYS.submissions, submissions);

        const fd = new FormData();
        fd.append("type", item.type);
        fd.append("title", item.title);
        fd.append("author", item.author);
        fd.append("location", item.location || "");
        fd.append("categoryKey", item.categoryKey || "lesser-known");
        fd.append("description", item.description || "");
        form.querySelectorAll('input[type="file"]').forEach((fileInput) => {
          Array.from(fileInput.files || []).forEach((f) => fd.append("files", f));
        });
        apiSync("/api/submissions", { method: "POST", body: fd });

        form.reset();
        renderRecent();
        showBanner(
          section,
          `Thank you! Submission ${item.id} ("${item.title}") was sent to the Admin Verification Queue.`
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Report Damaged Monuments & Preservation Concerns
     ------------------------------------------------------------------------ */
  function initReportPage() {
    const section = document.getElementById("report");
    if (!section) return;

    const form = section.querySelector("form");
    const listEl = document.getElementById("recent-reports-list");

    function renderReports() {
      if (!listEl) return;
      const reports = readStorage(STORAGE_KEYS.reports, DEFAULT_REPORTS);
      listEl.innerHTML = reports
        .slice(-5)
        .reverse()
        .map(
          (r) =>
            `<li><strong>${escapeHtml(r.id)}</strong> — ${escapeHtml(r.site)}: ${escapeHtml(r.issue)} [<em>${escapeHtml(r.urgency)}</em>] — ${escapeHtml(r.status)}</li>`
        )
        .join("");
    }

    renderReports();

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const site = document.getElementById("report-site")?.value.trim();
        const issueSelect = document.getElementById("report-issue");
        const issueLabel = issueSelect?.options[issueSelect.selectedIndex]?.text || "Concern";
        const details = document.getElementById("report-details")?.value.trim() || "";
        const urgencyRaw = form.querySelector('input[name="urgency"]:checked')?.value || "medium";
        const urgency = urgencyRaw.charAt(0).toUpperCase() + urgencyRaw.slice(1);

        if (!site) return;

        const reports = readStorage(STORAGE_KEYS.reports, DEFAULT_REPORTS);
        const newAlert = {
          id: `ALR-0${93 + reports.length}`,
          site,
          issue: `${issueLabel}: ${details}`.slice(0, 120),
          urgency,
          status: "Logged — Pending Inspector Assignment"
        };
        reports.push(newAlert);
        writeStorage(STORAGE_KEYS.reports, reports);

        const reportFd = new FormData();
        reportFd.append("site", site);
        reportFd.append("issue", newAlert.issue);
        reportFd.append("urgency", urgency);
        reportFd.append("reporterContact", document.getElementById("report-contact")?.value.trim() || "");
        const evidenceInput = document.getElementById("report-evidence");
        Array.from(evidenceInput?.files || []).forEach((f) => reportFd.append("evidence", f));
        apiSync("/api/reports", { method: "POST", body: reportFd });

        form.reset();
        renderReports();
        showBanner(
          section,
          `Preservation alert ${newAlert.id} logged for "${site}" (${urgency} priority).`,
          urgency === "Critical"
        );
      });
    }
  }

  /* ------------------------------------------------------------------------
     13. Admin & Curator Dashboard
     ------------------------------------------------------------------------ */
  function initAdminPage() {
    const section = document.getElementById("admin");
    if (!section) return;

    const subTbody = document.getElementById("admin-submissions-body");
    const reportTbody = document.getElementById("admin-reports-body");

    function updateKPIs() {
      const sites = readStorage(STORAGE_KEYS.sites, []);
      const submissions = readStorage(STORAGE_KEYS.submissions, DEFAULT_SUBMISSIONS);
      const reports = readStorage(STORAGE_KEYS.reports, DEFAULT_REPORTS);
      const events = readStorage(STORAGE_KEYS.events, []);

      const pendingCount = submissions.filter((s) => s.status === "pending").length;
      const sitesDd = document.getElementById("kpi-sites");
      const subsDd = document.getElementById("kpi-submissions");
      const alertsDd = document.getElementById("kpi-alerts");
      const eventsDd = document.getElementById("kpi-events");

      if (sitesDd) sitesDd.textContent = `${148 + sites.length} verified sites`;
      if (subsDd) subsDd.textContent = `${pendingCount} awaiting review`;
      if (alertsDd) alertsDd.textContent = `${reports.length} open inspections`;
      if (eventsDd) eventsDd.textContent = `${4 + events.length} upcoming events`;
    }

    function renderSubmissions() {
      if (!subTbody) return;
      const submissions = readStorage(STORAGE_KEYS.submissions, DEFAULT_SUBMISSIONS);
      if (submissions.length === 0) {
        subTbody.innerHTML = '<tr><td colspan="6">No community submissions in queue.</td></tr>';
        return;
      }

      subTbody.innerHTML = submissions
        .map((sub) => {
          const actionsHtml =
            sub.status === "pending"
              ? `
                <button type="button" value="approve" data-id="${escapeHtml(sub.id)}">Verify &amp; Publish</button>
                <button type="button" value="revise" data-id="${escapeHtml(sub.id)}">Request Info</button>
                <button type="button" value="reject" data-id="${escapeHtml(sub.id)}">Reject</button>
              `
              : `<strong>${escapeHtml(sub.status.toUpperCase())}</strong>`;
          return `
            <tr>
              <td>${escapeHtml(sub.id)}</td>
              <td>${escapeHtml(sub.type)}</td>
              <td>${escapeHtml(sub.title)}</td>
              <td>${escapeHtml(sub.author)}</td>
              <td><time datetime="${escapeHtml(sub.date)}">${escapeHtml(sub.date)}</time></td>
              <td>${actionsHtml}</td>
            </tr>
          `;
        })
        .join("");
    }

    function renderAdminReports() {
      if (!reportTbody) return;
      const reports = readStorage(STORAGE_KEYS.reports, DEFAULT_REPORTS);
      reportTbody.innerHTML = reports
        .map(
          (r) => `
          <tr>
            <td>${escapeHtml(r.id)}</td>
            <td>${escapeHtml(r.site)}</td>
            <td>${escapeHtml(r.issue)}</td>
            <td>${escapeHtml(r.urgency)}</td>
            <td>${escapeHtml(r.status)}</td>
          </tr>
        `
        )
        .join("");
    }

    updateKPIs();
    renderSubmissions();
    renderAdminReports();

    if (subTbody) {
      subTbody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-id]");
        if (!btn) return;
        const id = btn.dataset.id;
        const action = btn.value;
        const submissions = readStorage(STORAGE_KEYS.submissions, DEFAULT_SUBMISSIONS);
        const target = submissions.find((s) => s.id === id);
        if (!target) return;

        if (action === "approve") {
          target.status = "verified & published";
          if (target.type === "Lesser-Known Site") {
            const sites = readStorage(STORAGE_KEYS.sites, []);
            sites.push({
              id: `site-${target.id.toLowerCase()}`,
              title: target.title,
              category: "Lesser-Known Heritage Site",
              categoryKey: target.categoryKey || "lesser-known",
              era: "Community Documented",
              location: target.location || "Local Heritage District",
              description: target.description || target.title
            });
            writeStorage(STORAGE_KEYS.sites, sites);
          }
          showBanner(section, `Submission ${id} verified and published!`);
        } else if (action === "revise") {
          target.status = "revision requested";
          showBanner(section, `Requested more details for ${id}.`);
        } else if (action === "reject") {
          target.status = "rejected";
          showBanner(section, `Submission ${id} marked as rejected.`, true);
        }

        writeStorage(STORAGE_KEYS.submissions, submissions);
        apiSync(`/api/submissions/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action })
        });
        renderSubmissions();
        updateKPIs();
      });
    }

    const addSiteForm = document.getElementById("admin-add-site-form");
    if (addSiteForm) {
      addSiteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("admin-site-name")?.value.trim();
        const catEl = document.getElementById("admin-site-cat");
        const category = catEl?.options[catEl.selectedIndex]?.text || "Monument";
        const categoryKey = catEl?.value || "monument";
        const era = document.getElementById("admin-site-era")?.value.trim() || "Historic";
        const description = document.getElementById("admin-site-desc")?.value.trim() || "";
        if (!title) return;

        const sites = readStorage(STORAGE_KEYS.sites, []);
        const newSite = {
          id: `custom-${Date.now()}`,
          title,
          category,
          categoryKey,
          era,
          location: "Verified Regional Registry",
          description
        };
        sites.push(newSite);
        writeStorage(STORAGE_KEYS.sites, sites);
        apiSync("/api/sites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newSite)
        });
        addSiteForm.reset();
        updateKPIs();
        showBanner(section, `Added "${title}" to Explore Heritage Sites.`);
      });
    }

    const addEventForm = document.getElementById("admin-add-event-form");
    if (addEventForm) {
      addEventForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("admin-event-name")?.value.trim();
        const datetime = document.getElementById("admin-event-date")?.value;
        const venue = document.getElementById("admin-event-venue")?.value.trim();
        if (!name || !datetime || !venue) return;

        const events = readStorage(STORAGE_KEYS.events, []);
        const newEvent = {
          id: `evt-${Date.now()}`,
          name,
          datetime,
          venue
        };
        events.push(newEvent);
        writeStorage(STORAGE_KEYS.events, events);
        apiSync("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newEvent)
        });
        addEventForm.reset();
        updateKPIs();
        showBanner(section, `Published cultural event "${name}" to Cultural Events page.`);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeSwitcher();
    initLanguageSwitcher();
    initActiveNav();
    initGlobalSearch();
    initExplorePage();
    initBookmarksPage();
    initArchivesPage();
    initEventsPage();
    initMapPage();
    initAssistantPage();
    initCommunityPage();
    initReportPage();
    initAdminPage();
  });
})();
