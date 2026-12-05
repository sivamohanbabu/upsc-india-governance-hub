import {
  BORDERS,
  CONTRIBUTION_TRACKS,
  FUTURE_GROWTH_PILLARS,
  GOV_PORTALS,
  JOB_PORTALS,
  JOB_ROLES,
  LATEST_TRENDS,
  MHA_STRUCTURE,
  QUIZ_QUESTIONS,
  STATES_UTS,
  UNION_MINISTRIES_CLUSTERS,
  UPSC_STAGES
} from "./data.js";

const HERO_SLIDES = [
  {
    src: "assets/sansad_bhavan.jpg",
    title: "Sansad Bhavan & The Indian Tricolour",
    desc: "Seat of India's bicameral Parliament (Lok Sabha & Rajya Sabha) governing 28 States, 8 UTs, and 53 Union Ministries."
  },
  {
    src: "assets/india_gate.jpg",
    title: "India Gate, New Delhi — National Sovereignty",
    desc: "Iconic ceremonial heart of New Delhi connecting Kartavya Path, Rashtrapati Bhavan, and Central Secretariat Ministries."
  },
  {
    src: "assets/supreme_court.jpg",
    title: "Supreme Court of India — Guardian of the Constitution",
    desc: "Apex constitutional court safeguarding Fundamental Rights, Judicial Review, and Cooperative Federalism (GS-II)."
  },
  {
    src: "assets/isro_lvm3.jpg",
    title: "ISRO LVM3 Launch — India's $9B Space Economy",
    desc: "~440 space startups, 100+ IN-SPACe authorizations, and ~400 foreign satellite launches driving GS-III Science & Tech."
  },
  {
    src: "assets/bsf_soldier.jpg",
    title: "Border Security Force (BSF) — First Line of Defence",
    desc: "One of MHA's 7 CAPFs safeguarding India's 15,106.7 km international land borders alongside ITBP, SSB, and Assam Rifles."
  }
];

const state = {
  slideIdx: 0,
  stateFilter: "all",
  stateSearch: "",
  portalSearch: "",
  roleFilter: "all",
  contribTrack: "civil",
  trendFilter: "all",
  quizAnswered: {},
  quizCorrect: 0,
  speaking: false
};

// Mega-menu & Mobile Menu toggle
const megaBtn = document.getElementById("btn-mega");
const mobileMenuBtn = document.getElementById("btn-mobile-menu");
const megaPanel = document.getElementById("mega-panel");
function toggleMega(e) {
  e.stopPropagation();
  megaPanel.classList.toggle("hidden");
}
megaBtn.addEventListener("click", toggleMega);
if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMega);
document.addEventListener("click", () => megaPanel.classList.add("hidden"));
megaPanel.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => megaPanel.classList.add("hidden"))
);

// Hero Landmark Carousel
function renderHeroSlide(idx) {
  state.slideIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[state.slideIdx];
  const img = document.getElementById("hero-slide-img");
  img.src = s.src;
  img.alt = s.title;
  document.getElementById("hero-slide-title").textContent = s.title;
  document.getElementById("hero-slide-desc").textContent = s.desc;

  document.getElementById("hero-thumbs").innerHTML = HERO_SLIDES.map(
    (item, i) => `<button class="hero-thumb-pill ${i === state.slideIdx ? "active" : ""}" data-slide="${i}" type="button">${item.title.split("—")[0].split("&")[0].trim()}</button>`
  ).join("");

  document.querySelectorAll(".hero-thumb-pill").forEach((b) =>
    b.addEventListener("click", () => renderHeroSlide(parseInt(b.dataset.slide, 10)))
  );
}

document.getElementById("hero-prev").addEventListener("click", () => renderHeroSlide(state.slideIdx - 1));
document.getElementById("hero-next").addEventListener("click", () => renderHeroSlide(state.slideIdx + 1));

// Covasant-Style Audio Narration Player (Web Speech Synthesis)
const audioBtn = document.getElementById("audio-btn");
const audioStatus = document.getElementById("audio-status");
const BRIEF_TEXT =
  "Welcome to the UPSC India Governance Hub. Under the Allocation of Business Rules 1961, the Government of India operates through 53 Union Ministries, 28 States, and 8 Union Territories, safeguarding 15,106.7 kilometres of land borders and 7,516.6 kilometres of coastline. Key 2025 to 2026 milestones include the IndiaAI Mission, Semicon 2.0 with 1.27 lakh crore rupees outlay, 7.4 percent real GDP growth, 4.4 percent fiscal deficit, and record 38,424 crore rupees in defence exports.";

audioBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    audioStatus.textContent = "Audio playback unsupported in this browser — read executive summary below.";
    return;
  }
  if (state.speaking) {
    window.speechSynthesis.cancel();
    state.speaking = false;
    audioBtn.innerHTML = "&#9654;";
    audioStatus.textContent = "Listen to SME Executive Brief: India's Ministries, Borders & 2025–26 Trends";
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(BRIEF_TEXT);
  utter.rate = 1.02;
  utter.onend = () => {
    state.speaking = false;
    audioBtn.innerHTML = "&#9654;";
    audioStatus.textContent = "Listen to SME Executive Brief: India's Ministries, Borders & 2025–26 Trends";
  };
  state.speaking = true;
  audioBtn.innerHTML = "&#10074;&#10074;";
  audioStatus.textContent = "Playing SME Executive Brief...";
  window.speechSynthesis.speak(utter);
});

// Sticky TOC Scroll-Spy + Mobile Dropdown + Copy URL
const tocLinks = document.querySelectorAll(".cvx-toc__link");
const mobileToc = document.getElementById("mobile-toc");
mobileToc.addEventListener("change", () => {
  const target = document.querySelector(mobileToc.value);
  if (target) target.scrollIntoView({ behavior: "smooth" });
});

const sections = ["overview", "states-borders", "ministries-mha", "portals", "careers", "trends", "future-growth", "architecture", "faq", "quiz"];
const mobileNavPills = document.querySelectorAll(".m-nav-pill");
window.addEventListener("scroll", () => {
  let active = sections[0];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 180) active = id;
  }
  tocLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${active}`));
  mobileNavPills.forEach((p) => p.classList.toggle("active", p.getAttribute("href") === `#${active}`));
});

const copyUrlBtn = document.getElementById("btn-copy-url");
copyUrlBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyUrlBtn.classList.add("is-copied");
    copyUrlBtn.innerHTML = "&#10003;";
    setTimeout(() => {
      copyUrlBtn.classList.remove("is-copied");
      copyUrlBtn.innerHTML = "&#128279;";
    }, 1800);
  } catch {
    // ignore clipboard errors
  }
});

// 1. Syllabus Cards
function renderSyllabus() {
  document.getElementById("syllabus-grid").innerHTML = UPSC_STAGES.map(
    (s) => `
    <div class="cv-card">
      <span class="pill-mini">${s.type}</span>
      <h3 style="margin-top:10px;">${s.stage}</h3>
      <ul>
        ${s.papers.map((p) => `<li><strong>${p.name}</strong> (${p.marks}) — ${p.focus}</li>`).join("")}
      </ul>
    </div>`
  ).join("");
}

// 2. Borders & States
function renderBorders() {
  document.getElementById("borders-tbody").innerHTML = BORDERS.map(
    (b) => `
    <tr>
      <td><strong>${b.country}</strong></td>
      <td><span class="pill-mini coral">${b.length}</span></td>
      <td>${b.states}</td>
      <td>${b.force}</td>
    </tr>`
  ).join("");
}

function renderStates() {
  const q = state.stateSearch.trim().toLowerCase();
  const filtered = STATES_UTS.filter((item) => {
    if (state.stateFilter === "State" && item.type !== "State") return false;
    if (state.stateFilter === "UT" && item.type !== "UT") return false;
    if (state.stateFilter === "coastal" && !item.coastal) return false;
    if (state.stateFilter === "landborder" && item.borders.length === 0) return false;
    if (q) {
      const hay = `${item.name} ${item.type} ${item.borders.join(" ")} ${item.coastal ? "coastal" : ""} ${item.note}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById("states-grid").innerHTML = filtered
    .map(
      (s) => `
    <div class="cv-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <h3 style="margin:0;">${s.name}</h3>
        <span class="pill-mini ${s.type === "UT" ? "coral" : ""}">${s.type}</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
        ${s.coastal ? '<span class="pill-mini green">Coastal</span>' : ""}
        ${s.borders.map((b) => `<span class="pill-mini">Border: ${b}</span>`).join("")}
      </div>
      <p>${s.note}</p>
    </div>`
    )
    .join("");
}

document.getElementById("state-search").addEventListener("input", (e) => {
  state.stateSearch = e.target.value;
  renderStates();
});
document.querySelectorAll("#state-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#state-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.stateFilter = btn.dataset.sf;
    renderStates();
  });
});

// 3. Ministries & MHA
function renderMinistries() {
  document.getElementById("mha-depts").innerHTML = MHA_STRUCTURE.departments
    .map((d) => `<li><strong>${d.name}:</strong> ${d.role}</li>`)
    .join("");
  document.getElementById("mha-capfs").innerHTML = MHA_STRUCTURE.capfs
    .map((c) => `<li><strong>${c.name}:</strong> ${c.mandate}</li>`)
    .join("");
  document.getElementById("ministries-grid").innerHTML = UNION_MINISTRIES_CLUSTERS.map(
    (c) => `
    <div class="cv-card">
      <h3>${c.cluster}</h3>
      <ul>${c.ministries.map((m) => `<li>${m}</li>`).join("")}</ul>
    </div>`
  ).join("");
}

// 4. 24 Portals
function renderPortals() {
  const q = state.portalSearch.trim().toLowerCase();
  const list = GOV_PORTALS.filter((p) => {
    if (!q) return true;
    return `${p.name} ${p.domain} ${p.upsc} ${p.url}`.toLowerCase().includes(q);
  });

  document.getElementById("portals-grid").innerHTML = list
    .map(
      (p) => `
    <div class="cv-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <span class="pill-mini">${p.domain}</span>
        <span class="pill-mini green">HTTP 200</span>
      </div>
      <h3><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.name} &rarr;</a></h3>
      <p>${p.upsc}</p>
    </div>`
    )
    .join("");
}

document.getElementById("portal-search").addEventListener("input", (e) => {
  state.portalSearch = e.target.value;
  renderPortals();
});

// 5. Trends
function renderTrends() {
  const list = LATEST_TRENDS.filter((t) => state.trendFilter === "all" || t.category === state.trendFilter);
  document.getElementById("trends-grid").innerHTML = list
    .map(
      (t) => `
    <div class="cv-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <span class="pill-mini coral">${t.gsPaper}</span>
        <span class="pill-mini green">${t.source}</span>
      </div>
      <h3>${t.title}</h3>
      <ul>${t.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
    </div>`
    )
    .join("");
}

document.querySelectorAll("#trend-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#trend-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.trendFilter = btn.dataset.tf;
    renderTrends();
  });
});

// 6. Quiz
function renderQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = QUIZ_QUESTIONS.map(
    (item, qIdx) => `
    <div class="quiz-box">
      <div><strong>Q${qIdx + 1}.</strong> ${item.q}</div>
      <div class="quiz-opts">
        ${item.options
          .map((opt, oIdx) => `<button class="quiz-opt" data-q="${qIdx}" data-o="${oIdx}" type="button">${opt}</button>`)
          .join("")}
      </div>
      <div class="quiz-explain" id="exp-${qIdx}"><strong>Explanation:</strong> ${item.explain}</div>
    </div>`
  ).join("");

  container.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qIdx = parseInt(btn.dataset.q, 10);
      const oIdx = parseInt(btn.dataset.o, 10);
      if (state.quizAnswered[qIdx] != null) return;
      state.quizAnswered[qIdx] = oIdx;

      const qObj = QUIZ_QUESTIONS[qIdx];
      container.querySelectorAll(`.quiz-opt[data-q="${qIdx}"]`).forEach((s, idx) => {
        if (idx === qObj.answer) s.classList.add("correct");
        else if (idx === oIdx) s.classList.add("wrong");
      });
      if (oIdx === qObj.answer) state.quizCorrect += 1;
      document.getElementById(`exp-${qIdx}`).classList.add("show");
      document.getElementById("quiz-score").textContent = `Score: ${state.quizCorrect} / ${QUIZ_QUESTIONS.length}`;
    });
  });
}

// Daily Digest Goal Form
document.getElementById("digest-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = document.getElementById("digest-input").value.trim();
  if (!val) return;
  localStorage.setItem("upsc_daily_goal", val);
  document.getElementById("digest-msg").textContent = `Saved revision goal: "${val}"`;
  document.getElementById("digest-input").value = "";
});
const savedGoal = localStorage.getItem("upsc_daily_goal");
if (savedGoal) {
  document.getElementById("digest-msg").textContent = `Current saved goal: "${savedGoal}"`;
}

renderHeroSlide(0);
renderSyllabus();
renderBorders();
renderStates();
renderMinistries();
renderPortals();
renderJobPortals();
renderRolesAndEligibility();
const ARCH_DETAILS = {
  sources: {
    title: "Layer 1: Official Government Sources & Verified Media",
    bullets: [
      "Live Feed: Press Information Bureau RSS 2.0 (https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Reg=3) serving real-time central releases.",
      "Verified Directories: 24 GoI Portals (india.gov.in, igod.gov.in, upsc.gov.in, cabsec.gov.in, mha.gov.in, indiabudget.gov.in) + 11 Job Portals checked at HTTP 200.",
      "Local Visuals (assets/): Official Indian Flag, National Emblem, India States/UTs Map, Sansad Bhavan, India Gate, Supreme Court, ISRO LVM3 & BSF photos."
    ]
  },
  automation: {
    title: "Layer 2: Hourly Automated Ingestion & GitOps Pipeline",
    bullets: [
      "Scheduler: Antigravity 'Hourly UPSC PIB Feed Updater' (CRON_TZ=Asia/Kolkata 0 * * * *) plus reusable GitHub Actions template (scripts/hourly-updates.workflow.yml).",
      "Fetcher (scripts/update_feed.py): Parses PIB XML RSS, strips BOM, maps topic keywords to local assets/*.jpg via pick_image(), and writes updates.json.",
      "GitOps Sync: Commits updates.json only when changed and pushes over TLS (http.sslBackend=openssl) to origin/main."
    ]
  },
  delivery: {
    title: "Layer 3: Zero-Build Static Hosting & CDN Delivery",
    bullets: [
      "GitHub Pages (https://sivamohanbabu.github.io/upsc-india-governance-hub/): Serves branch main (/) over enforced HTTPS with automatic pages-build-deployment.",
      "Zero Build Step: Pure HTML5, CSS3, and ES6 Modules load directly without bundlers or external npm runtime dependencies.",
      "Local Mirror (http://127.0.0.1:8766): Served via Python http.server for instant local preview and testing."
    ]
  },
  frontend: {
    title: "Layer 4: Responsive Covasant-Style Interactive Client",
    bullets: [
      "Hourly Client Loop (app.js): Polls updates.json?t=... every 3,600s, rotates Hero Landmark Carousel, pops #notif-toast, and triggers optional Browser Notifications.",
      "Interactive Study Modules: Web Speech API Audio Brief, India Borders & 36 States/UTs filter, Interactive Eligibility Checker (isRoleEligible), and Prelims Quiz.",
      "Multi-Device UX: Sticky scroll-spy TOC on desktop (>=1001px) and scrollable .mobile-nav-strip + hamburger drawer on mobile/tablet (<=1000px)."
    ]
  }
};

function renderArchitecture(key) {
  const nodes = document.querySelectorAll("#arch-layers .arch-node");
  if (!nodes.length) return;
  nodes.forEach((n) => n.classList.toggle("active", n.dataset.arch === key));
  const detail = ARCH_DETAILS[key] || ARCH_DETAILS.sources;
  document.getElementById("arch-detail").innerHTML = `
    <h3>${detail.title}</h3>
    <ul>${detail.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
  `;
}

document.querySelectorAll("#arch-layers .arch-node").forEach((node) => {
  node.addEventListener("click", () => renderArchitecture(node.dataset.arch));
});

renderTrends();
renderFutureGrowth();
renderArchitecture("sources");
renderQuiz();
initHourlyUpdatesAndNotifications();

// ============================================================================
// Hourly Important Updates Ticker, Image Rotation & Visual Notifications
// ============================================================================
const ONE_HOUR_SEC = 3600;
let tickerItems = [];
let alertIdx = 0;
let secondsLeft = ONE_HOUR_SEC;
let tickerPaused = false;

function renderTickerStrip() {
  const track = document.getElementById("ticker-track");
  if (!tickerItems.length) return;
  track.innerHTML = tickerItems
    .map(
      (item) => `
      <a class="ticker-item" href="${item.link}" target="_blank" rel="noopener noreferrer">
        <img class="ticker-thumb" src="${item.image}" alt="" />
        <span><strong>[${item.category}]</strong> ${item.title}</span>
      </a>`
    )
    .join("");
}

function showVisualNotification(item, triggerNative = false) {
  if (!item) return;
  const toast = document.getElementById("notif-toast");
  document.getElementById("notif-img").src = item.image || "assets/india_gate.jpg";
  document.getElementById("notif-title").textContent = item.title;
  document.getElementById("notif-meta").textContent = `${item.category} · ${item.pubDate || "Official"}`;
  document.getElementById("notif-link").href = item.link || "https://pib.gov.in/";
  toast.classList.remove("hidden");

  if (triggerNative && "Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("UPSC India Hub — Hourly Update", {
        body: item.title,
        icon: "assets/flag_of_india.svg"
      });
    } catch {
      // ignore notification errors in restricted frames
    }
  }
}

function cycleAlertAndImage(triggerNative = false) {
  if (!tickerItems.length) return;
  alertIdx = (alertIdx + 1) % tickerItems.length;
  const item = tickerItems[alertIdx];
  // Rotate Hero Landmark & Flag Carousel in sync every hour
  renderHeroSlide(state.slideIdx + 1);
  showVisualNotification(item, triggerNative);
  const badge = document.getElementById("notif-badge");
  if (badge) badge.textContent = String((alertIdx % tickerItems.length) + 1);
}

async function fetchHourlyUpdates(isHourlyRefresh = false) {
  try {
    const resp = await fetch(`updates.json?t=${Date.now()}`);
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.items) && data.items.length) {
        tickerItems = data.items;
        renderTickerStrip();
        if (isHourlyRefresh) {
          cycleAlertAndImage(true);
        } else {
          showVisualNotification(tickerItems[0], false);
        }
        return;
      }
    }
  } catch {
    // fallback if offline
  }
  if (!tickerItems.length) {
    tickerItems = [
      {
        title: "IndiaAI Mission, Semicon 2.0 & 24 Live GoI Portals Ready for Revision",
        category: "UPSC Brief",
        link: "#trends",
        image: "assets/sansad_bhavan.jpg",
        pubDate: "Hourly Brief"
      }
    ];
    renderTickerStrip();
    showVisualNotification(tickerItems[0], false);
  }
}

function initHourlyUpdatesAndNotifications() {
  fetchHourlyUpdates(false);

  const marquee = document.getElementById("ticker-marquee");
  const toggleBtn = document.getElementById("btn-ticker-toggle");
  const nextBtn = document.getElementById("btn-next-alert");
  const pushBtn = document.getElementById("btn-enable-push");
  const bellBtn = document.getElementById("btn-notif-bell");
  const closeBtn = document.getElementById("notif-close");
  const timerEl = document.getElementById("hourly-countdown");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      tickerPaused = !tickerPaused;
      marquee.classList.toggle("paused", tickerPaused);
      toggleBtn.textContent = tickerPaused ? "Resume Scroll" : "Pause Scroll";
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      cycleAlertAndImage(false);
      secondsLeft = ONE_HOUR_SEC;
    });
  }

  if (bellBtn) {
    bellBtn.addEventListener("click", () => {
      const toast = document.getElementById("notif-toast");
      if (toast.classList.contains("hidden")) {
        showVisualNotification(tickerItems[alertIdx] || tickerItems[0], false);
      } else {
        cycleAlertAndImage(false);
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      document.getElementById("notif-toast").classList.add("hidden");
    });
  }

  if (pushBtn) {
    if ("Notification" in window && Notification.permission === "granted") {
      pushBtn.textContent = "Alerts Active ✓";
    }
    pushBtn.addEventListener("click", async () => {
      if (!("Notification" in window)) {
        showVisualNotification(tickerItems[alertIdx] || tickerItems[0], false);
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        pushBtn.textContent = "Alerts Active ✓";
        showVisualNotification(tickerItems[alertIdx] || tickerItems[0], true);
      } else {
        pushBtn.textContent = "In-Page Alerts Active";
      }
    });
  }

  // 1-second countdown + automatic 1-hour (3600s) fetch + image/notification cycle
  setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
      secondsLeft = ONE_HOUR_SEC;
      fetchHourlyUpdates(true);
    }
    const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const secs = String(secondsLeft % 60).padStart(2, "0");
    if (timerEl) timerEl.textContent = `Next 1h image & alert: ${mins}:${secs}`;
  }, 1000);
}

// 4B. Job Portals, Roles & Interactive Eligibility Checker
function renderJobPortals() {
  document.getElementById("job-portals-grid").innerHTML = JOB_PORTALS.map(
    (j) => `
    <div class="cv-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <span class="pill-mini">${j.category}</span>
        <span class="pill-mini green">HTTP 200</span>
      </div>
      <h3><a href="${j.url}" target="_blank" rel="noopener noreferrer">${j.name} &rarr;</a></h3>
      <p>${j.desc}</p>
    </div>`
  ).join("");
}

function isRoleEligible(role, age, cat, edu) {
  const bonus = cat === "obc" ? role.obcBonus : cat === "scst" ? role.scstBonus : 0;
  const effectiveMax = role.maxAgeGen + bonus;
  const ageOk = age >= role.minAge && age <= effectiveMax;
  let eduOk = true;
  if (role.edu === "eng") eduOk = edu === "eng";
  else if (role.edu === "science") eduOk = edu === "eng" || edu === "science";
  return ageOk && eduOk;
}

function renderRolesAndEligibility() {
  const age = parseInt(document.getElementById("elig-age").value, 10) || 23;
  const cat = document.getElementById("elig-cat").value;
  const edu = document.getElementById("elig-edu").value;

  const eligibleAll = JOB_ROLES.filter((r) => isRoleEligible(r, age, cat, edu));
  document.getElementById("elig-summary").textContent =
    `Based on Age ${age} (${cat.toUpperCase()}) & selected degree: You match ${eligibleAll.length} of ${JOB_ROLES.length} major Central Government tracks.`;

  const list = JOB_ROLES.filter((r) => state.roleFilter === "all" || r.track === state.roleFilter);
  document.getElementById("roles-tbody").innerHTML = list
    .map((r) => {
      const ok = isRoleEligible(r, age, cat, edu);
      const bonus = cat === "obc" ? r.obcBonus : cat === "scst" ? r.scstBonus : 0;
      const ageRange = `${r.minAge}–${r.maxAgeGen} yrs${bonus ? ` (+${bonus} ${cat.toUpperCase()})` : ""}`;
      return `
      <tr>
        <td><strong>${r.role}</strong><div class="muted" style="font-size:11.5px;">${r.track}</div></td>
        <td><span class="pill-mini">${ageRange}</span></td>
        <td>${r.attempts}</td>
        <td><strong>${r.eduLabel}</strong><div class="muted" style="font-size:12px;margin-top:3px;">${r.duties}</div></td>
        <td><span class="pill-mini ${ok ? "green" : "coral"}">${ok ? "Eligible" : "Check Criteria"}</span></td>
      </tr>`;
    })
    .join("");
}

["elig-age", "elig-cat", "elig-edu"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderRolesAndEligibility);
  document.getElementById(id).addEventListener("change", renderRolesAndEligibility);
});

document.querySelectorAll("#role-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#role-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.roleFilter = btn.dataset.rf;
    renderRolesAndEligibility();
  });
});

// 5B. Future Growth & Contribution Tracks
function renderFutureGrowth() {
  document.getElementById("growth-pillars-grid").innerHTML = FUTURE_GROWTH_PILLARS.map(
    (g) => `
    <div class="cv-card">
      <span class="pill-mini green">${g.target}</span>
      <h3 style="margin-top:8px;">${g.sector}</h3>
      <ul>${g.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
    </div>`
  ).join("");

  const tabsRoot = document.getElementById("contrib-tabs");
  tabsRoot.innerHTML = CONTRIBUTION_TRACKS.map(
    (t) => `<button class="chip-btn ${t.id === state.contribTrack ? "active" : ""}" data-ct="${t.id}" type="button">${t.label}</button>`
  ).join("");

  tabsRoot.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.contribTrack = btn.dataset.ct;
      renderFutureGrowth();
    });
  });

  const activeTrack = CONTRIBUTION_TRACKS.find((t) => t.id === state.contribTrack) || CONTRIBUTION_TRACKS[0];
  document.getElementById("contrib-detail").innerHTML = `
    <h3>${activeTrack.headline}</h3>
    <ul>${activeTrack.actions.map((a) => `<li>${a}</li>`).join("")}</ul>
  `;
}
