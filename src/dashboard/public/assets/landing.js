import {
  animateArt,
  bindCopyButtons,
  bindShortcuts,
  canAnimate,
  decorateFigs,
  fetchState,
  gsap,
  liveTag,
  paintArt,
  playWhenVisible,
  revealed,
  s,
  setupMotion,
  shortDate,
  startTicker,
  tag,
  timeAgo,
} from "./ui.js";
import { buildPipeline, playWalkthrough } from "./pipeline.js";

setupMotion();
decorateFigs();
paintArt();
bindShortcuts();
bindCopyButtons();

// ---------- accordion rows + runtime filter ----------

function toggleRow(button) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  if (!canAnimate) {
    panel.hidden = !open;
    return;
  }
  if (open) {
    panel.hidden = false;
    gsap.fromTo(panel, { height: 0, autoAlpha: 0 }, { height: "auto", autoAlpha: 1, duration: 0.5, ease: "power3.out" });
  } else {
    const collapse = () => {
      panel.hidden = true;
    };
    gsap.to(panel, { height: 0, autoAlpha: 0, duration: 0.35, ease: "power2.in", onComplete: collapse });
  }
}

for (const button of document.querySelectorAll(".index-row[aria-controls]")) {
  button.addEventListener("click", () => toggleRow(button));
}

const filterButtons = document.querySelectorAll("[data-filter]");
for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const want = button.dataset.filter;
    for (const other of filterButtons) other.setAttribute("aria-pressed", String(other === button));
    const shown = [];
    for (const item of document.querySelectorAll("#crew-index .index-item")) {
      const match = want === "all" || item.dataset.runtime === want;
      item.classList.toggle("is-hidden", !match);
      if (match) shown.push(item);
    }
    if (canAnimate) gsap.from(shown, { y: 14, autoAlpha: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" });
  });
}

// ---------- workflow figure ----------

const pipe = buildPipeline(document.getElementById("pipeline"));
const captionStep = document.getElementById("caption-step");
const captionText = document.getElementById("caption-text");

function caption(step, text, failed) {
  captionStep.textContent = step;
  captionStep.style.color = failed ? "var(--red)" : "";
  if (canAnimate && globalThis.ScrambleTextPlugin) {
    gsap.to(captionText, { duration: 0.7, scrambleText: { text, chars: "░▒▓█", speed: 0.6 }, ease: "none" });
  } else {
    captionText.textContent = text;
  }
}

if (canAnimate) {
  const walkthrough = playWalkthrough(pipe, caption);
  walkthrough.pause();
  playWhenVisible(pipe.svg, walkthrough);
}

// ---------- footer wordmark: stacked outlines read as an extrusion ----------

function buildWordmark(svg) {
  const layers = 26;
  const group = s("g");
  for (let i = layers; i > 0; i--) {
    group.append(s("text", { class: "layer", x: 700, y: 190 + i * 4.6, opacity: (1 - (i / layers) * 0.75).toFixed(2), text: "MOONLIGHTER" }));
  }
  group.append(s("text", { class: "face", x: 700, y: 190, text: "MOONLIGHTER" }));
  svg.append(group);
  return group;
}

const wordmark = buildWordmark(document.getElementById("wordmark"));

// ---------- live data from the crew ----------

const heroStatus = document.getElementById("hero-status");

function crewStatus(state) {
  if (state.running) return liveTag(`crew live · ${state.current.itemId ?? "queue"} · ${state.current.phase}`);
  if (!state.runId) return tag("crew idle · no runs yet", "blue");
  return tag(`crew idle · last run ${timeAgo(state.timing?.lastEventAt)}`, "blue");
}

function renderLive(state) {
  heroStatus.replaceChildren(crewStatus(state));

  for (const el of document.querySelectorAll("[data-stat]")) {
    const value = state.counts?.[el.dataset.stat];
    if (typeof value === "number") el.textContent = String(value);
  }

  const merge = state.lastMerge;
  if (merge?.prUrl) {
    const link = document.getElementById("ship-link");
    link.href = merge.prUrl;
    link.textContent = `${merge.itemId ?? "Ticket"} shipped overnight as PR #${merge.prNumber ?? "?"} ↗`;
    document.getElementById("ship-when").textContent = shortDate(merge.ts);
    const tags = [tag("tirion"), tag(`sonar ${(merge.sonarStatus ?? "pending").toLowerCase()}`, merge.sonarStatus === "OK" ? "ok" : "bad")];
    if (merge.mergeCommit) tags.push(tag(merge.mergeCommit.slice(0, 7), "blue"));
    document.getElementById("ship-tags").replaceChildren(...tags);
  }
}

async function refresh() {
  try {
    renderLive(await fetchState());
  } catch {
    heroStatus.replaceChildren(tag("console offline", "bad"));
  }
}

// ---------- choreography ----------

function intro() {
  const chips = document.querySelectorAll(".topnav [data-reveal]");
  const lines = { lines: document.querySelectorAll(".hero-line > span") };
  const lede = new globalThis.SplitText("#hero-lede", { type: "lines", mask: "lines" });
  revealed([chips, "#hero-title", "#hero-lede", "#hero-status", ".hero-badges", ".hero-actions"]);

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(chips, { y: -14, autoAlpha: 0, duration: 0.5, stagger: 0.04 })
    .from(".cross", { rotation: -90, scale: 0, duration: 0.6, stagger: 0.03 }, 0.1)
    .from(".hero-badges > *", { scale: 0.4, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "back.out(2)" }, 0.2)
    .from(lines.lines, { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.25)
    .to("#hero-pixel", { duration: 1.1, scrambleText: { text: "Shift", chars: "█▓▒░<>/", revealDelay: 0.35, speed: 0.5 }, ease: "none" }, 0.75)
    .from(lede.lines, { yPercent: 105, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.75)
    .from("#hero-status", { y: 10, autoAlpha: 0, duration: 0.5 }, 1)
    .from(".hero-actions > *", { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 1.05);
}

function scrollScenes() {
  const ST = globalThis.ScrollTrigger;
  for (const title of document.querySelectorAll("[data-title]")) {
    const split = new globalThis.SplitText(title, { type: "words,chars" });
    gsap.from(split.chars, {
      yPercent: 70,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.025,
      ease: "power4.out",
      scrollTrigger: { trigger: title, start: "top 85%", once: true },
    });
  }

  for (const feature of document.querySelectorAll("[data-feature]")) {
    gsap.from(feature.querySelectorAll(".slash, .fig, .feature-copy > *"), {
      y: 26,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.07,
      ease: "power3.out",
      scrollTrigger: { trigger: feature, start: "top 85%", once: true },
    });
  }

  ST.batch("#crew-index .index-item, .topic, .tool", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.from(batch, { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }),
  });

  for (const list of document.querySelectorAll(".examples")) {
    const rows = list.querySelectorAll("[data-scramble]");
    ST.create({
      trigger: list,
      start: "top 85%",
      once: true,
      onEnter: () =>
        rows.forEach((row, i) =>
          gsap.to(row, { delay: i * 0.25, duration: 1.2, scrambleText: { text: row.textContent, chars: "lowerCase", speed: 0.4 } }),
        ),
    });
  }

  gsap.from(".pipeline-fig", {
    clipPath: "inset(0 100% 0 0)",
    duration: 1.2,
    ease: "power3.inOut",
    scrollTrigger: { trigger: ".pipeline-fig", start: "top 80%", once: true },
  });

  const layers = wordmark.querySelectorAll(".layer");
  gsap.from(layers, {
    attr: { y: 190 },
    stagger: { each: 0.02, from: "end" },
    ease: "none",
    scrollTrigger: { trigger: "#wordmark", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
  });
}

void refresh();
globalThis.setInterval(refresh, 15000);

if (canAnimate) {
  document.fonts.ready
    .then(() => {
      intro();
      scrollScenes();
      animateArt();
      const ticker = startTicker(document.getElementById("ticker"));
      playWhenVisible(document.getElementById("ticker"), ticker);
    })
    .catch(() => revealed("[data-reveal]"));
} else {
  startTicker(document.getElementById("ticker"));
}
