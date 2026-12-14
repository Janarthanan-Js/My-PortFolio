/* ==========================================================
   script.js
   1) EDIT THE `SITE` OBJECT BELOW - that is all your content.
   2) The code under it just puts that content onto the page.
   ========================================================== */

const SITE = {
  name: "Janarthanan JS",
  status: "Open to internships and collaborations",   // shown in the glowing pill; "" hides it
  photo: "profile.png",    // e.g. "profile.jpg" (put the image in this folder). "" shows your initials instead
  resume: "resume.pdf",   // put your resume file in this folder with this exact name (or change it here)
  headline: "I build web apps and the hardware they talk to.",
  intro:
    "An ECE student passionate about both software development and hardware engineering. I build software applications, explore embedded systems, and design PCBs to turn innovative ideas into real-world solutions.",
  about:
    "I'm an Electronics and Communication Engineering student who enjoys " +
    "building useful things end to end: a backend API, the interface on top, " +
    "and sometimes the circuit board underneath. My goal is to become a " +
    "skilled software developer and ship products people actually use.",

  // Replace these with your real links.
  email: "jsjanarthanan6@gmail.com",
  github: "https://github.com/Janarthanan-Js",
  linkedin: "https://www.linkedin.com/in/janarthanan-js-4aa9b237b/",            // leave "" to hide it

  // Each project becomes one row. Add, remove or reorder freely.
  projects: [
    {
      title: "Chef-Gemini",
      description: "Developed a React-based recipe discovery application that helps users generate creative meal ideas based on the ingredients they have available. Users can enter ingredients and receive recipe suggestions, making meal planning easier and reducing food waste.",
      tags: ["HTML", "CSS", "JavaScript","React","Api Integration"],
      link: "https://github.com/Janarthanan-Js/Chef-Gemini",   // repo or live demo
    },
    {
      title: "Smart Room Monitor PCB design",
      description: "The Smart Room Environment Monitor is an embedded hardware project designed to monitor environmental parameters such as temperature, humidity, and atmospheric pressure.The PCB integrates an ESP32 module, a BME280 sensor interface, and an OLED display interface into a compact board. It is designed using KiCad with the goal of creating a practical, manufacturable embedded system.",
      tags: ["KiCad", "PCB Design"],
      link: "https://github.com/Janarthanan-Js/SmartRoomMonitor-PCB-design-",
    },
    {
      title: "Knee Osteoarthritis Screening",
      description: "Image model that grades knee X-rays from KL0 to KL4, exported to TFLite.",
      tags: ["Python", "MobileNetV2", "TensorFlow Lite","Keras"],
      link: "https://github.com/Janarthanan-Js",
    },
    {
      title: "Automated Alarm System",
      description: "Developed an Automated Alarm System focused on safety, real-time detection, and smart alerts. This project enhanced our practical knowledge in sensors, microcontrollers, and system integration.",
      tags: ["Arduino", "Ultrasonic Sensor", "Buzzer", "LEDs"],
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7434534708300038144/",                                    // "" = no link shown
    },
    {
      title:"Labstock",
      description:"Developed an App that empowers college lab administrators, instructors, lab assistants, and students to seamlessly catalog, track, borrow, inspect, and maintain electronic components, microcontrollers, development boards, sensors, and bench instrumentation.",
      tags:["TypeScript","JavaScript"],
      link:"https://github.com/Janarthanan-Js/LabStock"
    }
  ],

  // Skill groups. Each skill is [name, note]. The note appears when the chip
  // "powers on" - write what you built or used it for (keep it short).
  skills: [
    { group: "Languages", items: [
      ["C",          "Developed an Automated Alarm System using C on Arduino."],
      ["C++",        "Solved problems on LeetCode and HackerRank using C++."],
      ["Python",     "Developed a knee osteoarthritis screening model using MobileNetV2 and TensorFlow Lite."],
      ["JavaScript", "Developed KitKat-3D Website by integrating HTML, CSS, and JavaScript for a responsive and interactive user experience."],
      ["TypeScript","Developed a TypeScript-based Pizza Ordering System"]
    ]},
    { group: "Web", items: [
      ["Node.js", "Backend runtime for my web apps."],
      ["React", "Developed a React-based recipe discovery application that helps users generate creative meal ideas based on the ingredients they have available."],
      ["HTML",    "Designed and structured web pages for various projects."],
      ["CSS",     "Styled web pages for various projects."],
      ["MySQL",   "Managed databases for various projects."],
    ]},
    { group: "Tools", items: [
      ["Git",     "Used for version control in various projects."],
      ["VS Code", "Primary code editor for development."],
      ["KiCad",   "Designed my ESP32 dev board PCB."],
      ["LTspice", "Used for circuit simulation and analysis."],
      ["GitHub",  "Hosted and collaborated on projects using GitHub."]
    ]},
  ],
};

/* ---------- Rendering code (you can ignore this at first) ---------- */

// Small helper so text from SITE can never break the HTML.
function esc(text) {
  const el = document.createElement("div");
  el.textContent = text;
  return el.innerHTML;
}

// 1) Fill every element that has data-text="key" with SITE[key].
document.querySelectorAll("[data-text]").forEach((el) => {
  const value = SITE[el.dataset.text];
  if (value) el.textContent = value;
});

// 2) Projects
document.getElementById("project-list").innerHTML = SITE.projects
  .map((p) => {
    const title = p.link
      ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>`
      : esc(p.title);
    const tags = p.tags.map((t) => `<li>${esc(t)}</li>`).join("");
    return `
      <article class="project">
        <h3>${title}</h3>
        <p>${esc(p.description)}</p>
        <ul class="tags">${tags}</ul>
      </article>`;
  })
  .join("");

// 3) Skills: each skill is a chip. Click/tap toggles "on" (works on phones too);
//    hover and keyboard focus power it on through CSS.
document.getElementById("skill-list").innerHTML = SITE.skills
  .map(
    (g) => `
      <div class="skill-group">
        <h3>${esc(g.group)}</h3>
        <div class="chips">
          ${g.items
            .map(
              ([name, note]) => `
            <button type="button" class="chip" aria-pressed="false">
              <span class="chip-led" aria-hidden="true"></span>
              <span class="chip-name">${esc(name)}</span>
              <span class="chip-status">
                <span class="chip-idle">standby</span>
                <span class="chip-note">${esc(note)}</span>
              </span>
            </button>`
            )
            .join("")}
        </div>
      </div>`
  )
  .join("");

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const on = chip.classList.toggle("on");
    chip.setAttribute("aria-pressed", String(on));
  });
});

// 4) Contact links (empty ones are skipped)
const links = [
  SITE.email    && `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`,
  SITE.github   && `<a href="${esc(SITE.github)}" target="_blank" rel="noopener">GitHub</a>`,
  SITE.linkedin && `<a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
].filter(Boolean);
document.getElementById("contact-links").innerHTML = links.join("");

// 5) Page title and footer year
document.title = `${SITE.name} - Portfolio`;
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Extra wiring: status pill, buttons, project spotlight ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelector(".status").hidden = !SITE.status;
// Resume: the hero button, the About button and the header link all share one file.
if (SITE.resume) {
  const fileName = SITE.name.replace(/\s+/g, "_") + "_Resume.pdf";   // name the visitor's download nicely
  ["resume-btn", "resume-btn-2", "nav-resume"].forEach((id) => {
    const a = document.getElementById(id);
    a.href = SITE.resume; a.setAttribute("download", fileName); a.hidden = false;
  });
}

// Profile photo: use the image if set (and fall back to initials if it fails to load).
const avatar = document.getElementById("avatar");
const initials = SITE.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
function showInitials() { avatar.innerHTML = `<span class="avatar-initials">${esc(initials)}</span>`; }
if (SITE.photo) {
  avatar.innerHTML = `<img src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">`;
  avatar.querySelector("img").addEventListener("error", showInitials);
} else {
  showInitials();
}
document.getElementById("github-btn").href = SITE.github;

// Project cards get a soft gold spotlight that follows the cursor.
document.querySelectorAll(".project").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - r.left + "px");
    card.style.setProperty("--y", e.clientY - r.top + "px");
    // 3D tilt toward the cursor (max 8 degrees)
    if (!reduceMotion) {
      const rx = (0.5 - (e.clientY - r.top) / r.height) * 8;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  });
  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("--x"); card.style.removeProperty("--y"); card.style.transform = "";
  });
});

/* ==========================================================
   HERO BOARD: hardware + software in one background.
   Every trace is a data path:
     sensor pad -> chip (hardware: volts, hex) -> dashboard window (software: JSON, HTTP)
   Pulses carry small labels that change from hardware words to software words
   as they pass the chip. When a pulse reaches a window it flashes.
   Traces near your cursor brighten and speed up.
   Tweak: G (grid size), GOLD (color), HW / SW (the label words).
   ========================================================== */
(function initBoard() {
  const cv = document.getElementById("board");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const hero = cv.parentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; // no motion if the user asks
  const G = 30, GOLD = "240,184,74", BG = "15,23,42";
  const HW = ["0x1C8", "3.3V", "ADC 512", "I2C", "0b1011", "GPIO 4"];            // hardware side
  const SW = ['{"t":28.4}', "200 OK", "GET /temp", "POST /api", "<div>", "JSON"]; // software side
  const FONT = "11px ui-monospace, Consolas, monospace";
  let W, H, traces = [], mx = -9999, my = -9999, last = 0;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  function pointAt(t, f) {                       // position at fraction f (0..1) of a trace
    let d = f * t.len;
    for (let i = 0; i < t.seg.length; i++) {
      if (d <= t.seg[i]) {
        const a = t.pts[i], b = t.pts[i + 1], k = d / t.seg[i];
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      }
      d -= t.seg[i];
    }
    return t.pts[t.pts.length - 1];
  }

  function build() {                             // random traces: straight runs and 45-degree bends
    const dpr = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    traces = [];
    for (let i = 0; i < Math.max(10, W / 70); i++) {
      let x = Math.round(Math.random() * W / G) * G, y = Math.round(Math.random() * H / G) * G;
      const dir = Math.random() < 0.5 ? -1 : 1, pts = [[x, y]];
      for (let s = 0; s < 4 + Math.random() * 3; s++) {
        const n = (1 + Math.floor(Math.random() * 4)) * G;
        if (s % 2 === 0) x += dir * n;
        else { const dy = (Math.random() < 0.5 ? -1 : 1) * n; x += dir * n; y += dy; }
        pts.push([x, y]);
      }
      const seg = []; let len = 0;
      for (let j = 0; j < pts.length - 1; j++) {
        const l = Math.hypot(pts[j + 1][0] - pts[j][0], pts[j + 1][1] - pts[j][1]);
        seg.push(l); len += l;
      }
      const t = { pts, seg, len, f: Math.random(), v: (60 + Math.random() * 80) / len,
                  hw: pick(HW), sw: pick(SW), win: i % 2 === 0, cf: 0, wf: 0 };  // cf/wf = chip/window flash
      t.mid = pointAt(t, 0.5);                   // the chip sits halfway along the trace
      traces.push(t);
    }
  }

  function near(t) {                             // 0..1: how close the cursor is to this trace
    let m = 1e9;
    for (const p of t.pts) m = Math.min(m, Math.hypot(p[0] - mx, p[1] - my));
    return Math.max(0, 1 - m / 220);
  }

  function drawChip(t, k) {                      // hardware: small IC with pins
    const [x, y] = t.mid;
    ctx.fillStyle = `rgba(${BG},.95)`; ctx.fillRect(x - 13, y - 9, 26, 18);
    ctx.strokeStyle = `rgba(${GOLD},${0.28 + 0.65 * Math.max(k, t.cf)})`; ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 13, y - 9, 26, 18);
    ctx.beginPath();
    for (let i = -1; i <= 1; i++) {
      ctx.moveTo(x + i * 8, y - 9); ctx.lineTo(x + i * 8, y - 13);
      ctx.moveTo(x + i * 8, y + 9); ctx.lineTo(x + i * 8, y + 13);
    }
    ctx.stroke();
  }

  function drawWindow(t, k) {                    // software: tiny browser with a chart inside
    const [x, y] = t.pts[t.pts.length - 1];
    ctx.fillStyle = `rgba(${BG},.95)`; ctx.fillRect(x - 18, y - 13, 36, 26);
    ctx.strokeStyle = `rgba(${GOLD},${0.3 + 0.65 * Math.max(k, t.wf)})`; ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 18, y - 13, 36, 26);
    ctx.beginPath();
    ctx.moveTo(x - 18, y - 7); ctx.lineTo(x + 18, y - 7);                               // title bar
    ctx.moveTo(x - 13, y + 8); ctx.lineTo(x - 6, y + 1); ctx.lineTo(x, y + 5);
    ctx.lineTo(x + 6, y - 2); ctx.lineTo(x + 13, y + 3);                                // mini chart
    ctx.stroke();
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000 || 0, 0.05); last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.font = FONT;
    for (const t of traces) {
      const k = near(t), prev = t.f;
      if (!still) t.f = (t.f + t.v * dt * (1 + 3 * k)) % 1;
      if (prev < 0.5 && t.f >= 0.5) t.cf = 1;                                   // passed the chip
      if (t.f < prev) { t.wf = 1; t.hw = pick(HW); t.sw = pick(SW); }           // arrived: new reading
      t.cf = Math.max(0, t.cf - dt * 2); t.wf = Math.max(0, t.wf - dt * 2);

      ctx.lineWidth = 2; ctx.strokeStyle = `rgba(${GOLD},${0.14 + 0.6 * k})`;   // trace line
      ctx.beginPath();
      t.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.stroke();

      const s0 = t.pts[0];                                                       // start: sensor pad with a ring
      ctx.beginPath(); ctx.arc(s0[0], s0[1], 4, 0, 7); ctx.fillStyle = `rgba(${GOLD},${0.3 + 0.7 * k})`; ctx.fill();
      ctx.beginPath(); ctx.arc(s0[0], s0[1], 8, 0, 7); ctx.lineWidth = 1; ctx.strokeStyle = `rgba(${GOLD},${0.2 + 0.4 * k})`; ctx.stroke();

      drawChip(t, k);
      if (t.win) drawWindow(t, k);
      else { const e = t.pts[t.pts.length - 1]; ctx.beginPath(); ctx.arc(e[0], e[1], 4, 0, 7); ctx.fillStyle = `rgba(${GOLD},${0.3 + 0.7 * k})`; ctx.fill(); }

      for (let i = 0; i < 10; i++) {                                             // pulse + fading tail
        const q = pointAt(t, (((t.f - i * 0.006) % 1) + 1) % 1);
        ctx.fillStyle = `rgba(255,217,138,${(1 - i / 10) * (0.7 + 0.3 * k)})`;
        ctx.beginPath(); ctx.arc(q[0], q[1], 3.2 - i * 0.28, 0, 7); ctx.fill();
      }
      const hd = pointAt(t, t.f), soft = t.f >= 0.5;                             // square = data packet after the chip
      if (soft) { ctx.fillStyle = "rgba(255,217,138,.95)"; ctx.fillRect(hd[0] - 4, hd[1] - 4, 8, 8); }
      ctx.fillStyle = `rgba(255,217,138,${0.5 + 0.4 * k})`;
      ctx.fillText(soft ? t.sw : t.hw, hd[0] + 10, hd[1] - 8);                   // label: hardware -> software
    }
    if (!still) requestAnimationFrame(frame);
  }

  hero.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { mx = my = -9999; });
  addEventListener("resize", () => { build(); if (still) frame(0); });
  build();
  requestAnimationFrame(frame);
})();

/* ==========================================================
   POLISH LAYER
   - Name "boots up" letter by letter (LED flicker, plays once)
   - Gold progress trace under the header while you scroll
   - Section title underlines draw when they scroll into view
   - Contact call-to-action opens your email
   ========================================================== */

// 1) Split the name into letters so CSS can flicker them on one by one.
const nameEl = document.querySelector(".hero h1");
nameEl.setAttribute("aria-label", nameEl.textContent);   // screen readers read the real name
nameEl.innerHTML = [...nameEl.textContent]
  .map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${esc(ch)}</span>`)
  .join("");

// 2) Scroll progress bar
const bar = document.querySelector(".progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// 3) Underline draws when each section title becomes visible
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.6 }
);
document.querySelectorAll("h2").forEach((h) => io.observe(h));

// 4) Contact call-to-action
document.getElementById("cta-mail").href = `mailto:${SITE.email}`;