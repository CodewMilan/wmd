// Shared browser helpers for the landing page and the crew console.
// Everything here builds DOM with textContent / createElementNS, never innerHTML,
// so run-log text can never be interpreted as markup.

const SVG_NS = "http://www.w3.org/2000/svg";

export const gsap = globalThis.gsap;
export const reduceMotion = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canAnimate = Boolean(gsap) && !reduceMotion;

/** Register the GSAP plugins once, and reveal anything hidden for intro animations. */
export function setupMotion() {
  if (gsap) {
    const plugins = [
      globalThis.ScrollTrigger,
      globalThis.SplitText,
      globalThis.DrawSVGPlugin,
      globalThis.MotionPathPlugin,
      globalThis.ScrambleTextPlugin,
    ].filter(Boolean);
    gsap.registerPlugin(...plugins);
  }
  if (canAnimate) {
    // Never leave intro content hidden if fonts or a tween fail to arrive.
    globalThis.setTimeout(() => revealed("[data-reveal]"), 3000);
  } else {
    document.documentElement.classList.remove("js");
  }
}

/** Make an [data-reveal] element visible again once its intro tween takes over. */
export function revealed(targets) {
  if (gsap) gsap.set(targets, { visibility: "visible" });
}

/** Tiny hyperscript: h("a", { href, class: "x" }, "text", child). */
export function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") el.className = value;
    else if (key === "text") el.textContent = value;
    else el.setAttribute(key, value === true ? "" : String(value));
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

/** SVG element helper with the same shape as h(). */
export function s(tag, attrs, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === null || value === undefined) continue;
    if (key === "text") el.textContent = value;
    else el.setAttribute(key, String(value));
  }
  for (const child of children.flat()) {
    if (child) el.append(child);
  }
  return el;
}

/** A dotted mono tag chip; tone is one of ok | bad | live | blue | undefined. */
export function tag(text, tone) {
  return h("span", { class: tone ? `tag ${tone}` : "tag" }, text);
}

export function liveTag(text) {
  return h("span", { class: "tag live" }, h("span", { class: "dot", "aria-hidden": "true" }), text);
}

export async function fetchState() {
  const res = await fetch("/api/state", { cache: "no-store" });
  if (!res.ok) throw new Error(`state ${res.status}`);
  return res.json();
}

export function clock(iso) {
  if (!iso) return "--:--:--";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "--:--:--";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}

export function shortDate(iso) {
  if (!iso) return "----.--.--";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "----.--.--";
  return `${d.getFullYear()}.${d.getMonth() + 1}.${String(d.getDate()).padStart(2, "0")}`;
}

export function timeAgo(iso) {
  if (!iso) return "never";
  const seconds = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000));
  if (Number.isNaN(seconds)) return "never";
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function duration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

/** Letter shortcuts declared as data-key on links/buttons, like stripe.dev's [B] BLOG chips. */
export function bindShortcuts() {
  const byKey = new Map();
  for (const el of document.querySelectorAll("[data-key]")) byKey.set(el.dataset.key.toLowerCase(), el);
  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return;
    const el = byKey.get(event.key.toLowerCase());
    if (el) {
      event.preventDefault();
      el.click();
    }
  });
}

let toastHost = null;

export function toast(label, message) {
  if (!toastHost) {
    toastHost = h("div", { class: "toasts", role: "status", "aria-live": "polite" });
    document.body.append(toastHost);
  }
  const el = h("div", { class: "toast" }, h("span", { class: "mono" }, label), h("span", null, message));
  toastHost.append(el);
  if (canAnimate) gsap.from(el, { x: 40, autoAlpha: 0, duration: 0.45, ease: "power3.out" });
  const remove = () => el.remove();
  globalThis.setTimeout(() => {
    if (canAnimate) gsap.to(el, { x: 40, autoAlpha: 0, duration: 0.35, onComplete: remove });
    else remove();
  }, 3600);
}

/** Buttons with data-copy copy that text and confirm with a toast. */
export function bindCopyButtons() {
  for (const button of document.querySelectorAll("[data-copy]")) {
    button.addEventListener("click", async () => {
      const text = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        toast("copied", text);
      } catch {
        toast("copy", `select and copy: ${text}`);
      }
    });
  }
}

/** Seamless horizontal marquee: duplicates the track once and loops it. */
export function startTicker(track, secondsPerItem = 3.2) {
  const items = [...track.children];
  for (const item of items) {
    const clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.append(clone);
  }
  if (!canAnimate) return null;
  const loop = gsap.to(track, {
    xPercent: -50,
    ease: "none",
    duration: Math.max(12, items.length * secondsPerItem),
    repeat: -1,
  });
  track.addEventListener("mouseenter", () => loop.timeScale(0.25));
  track.addEventListener("mouseleave", () => loop.timeScale(1));
  return loop;
}

/** Pause a looping tween when its element scrolls out of view. */
export function playWhenVisible(el, animation) {
  if (!animation || !globalThis.IntersectionObserver) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) animation.play();
    else animation.pause();
  });
  observer.observe(el);
}

// ---------- deterministic line art for [ FIG. N ] frames ----------

function polyline(points) {
  return points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

/** A hypotrochoid rosette, one stroke per turn so DrawSVG can stagger them. */
function rosette(svg) {
  const fixed = 120;
  const rolling = 42;
  const pen = 104;
  const strokes = rolling / gcd(fixed, rolling);
  const stepsPerStroke = 220;
  const span = Math.PI * 2;
  const arm = fixed - rolling;
  for (let k = 0; k < strokes; k++) {
    const points = [];
    for (let i = 0; i <= stepsPerStroke; i++) {
      const t = k * span + (i / stepsPerStroke) * span;
      points.push([
        150 + arm * Math.cos(t) + pen * Math.cos((arm / rolling) * t),
        150 + arm * Math.sin(t) - pen * Math.sin((arm / rolling) * t),
      ]);
    }
    svg.append(s("path", { d: polyline(points) }));
  }
}

/** Stacked shells riding a sine wave (each ellipse occludes the one behind it). */
function ribbon(svg) {
  for (let i = 0; i < 46; i++) {
    const x = 8 + i * 6.6;
    const y = 160 + Math.sin(i * 0.21) * 58;
    const rx = 10 + Math.abs(Math.sin(i * 0.17)) * 22;
    const ry = 26 + Math.abs(Math.cos(i * 0.13)) * 38;
    svg.append(s("ellipse", { class: "solid", cx: x, cy: y, rx, ry, transform: `rotate(${-24 + i} ${x} ${y})` }));
  }
}

/** A wireframe moon: meridians and parallels of a sphere seen slightly from above. */
function moon(svg) {
  const cx = 150;
  const cy = 150;
  const radius = 112;
  svg.append(s("circle", { cx, cy, r: radius }));
  for (let k = 1; k < 12; k++) {
    svg.append(s("ellipse", { cx, cy, rx: Math.abs(radius * Math.cos((k * Math.PI) / 12)), ry: radius }));
  }
  for (let k = 1; k < 8; k++) {
    const y = cy - radius + (k * 2 * radius) / 8;
    const half = Math.sqrt(radius * radius - (y - cy) * (y - cy));
    svg.append(s("ellipse", { cx, cy: y, rx: half, ry: half * 0.12 }));
  }
}

/** Radiating sticks of deterministic length, like a bundle dropped on the floor. */
function burst(svg) {
  for (let i = 0; i < 64; i++) {
    const angle = (i / 64) * Math.PI * 2 + Math.sin(i * 3.1) * 0.2;
    const inner = 12 + Math.abs(Math.sin(i * 7.7)) * 30;
    const outer = 70 + Math.abs(Math.sin(i * 12.9898)) * 70;
    svg.append(
      s("line", {
        x1: 150 + Math.cos(angle) * inner,
        y1: 150 + Math.sin(angle) * inner,
        x2: 150 + Math.cos(angle) * outer,
        y2: 150 + Math.sin(angle) * outer,
      }),
    );
  }
}

const ART = { rosette, ribbon, moon, burst };

/** Fill every <svg data-art="name"> with its generated line art. */
export function paintArt(root = document) {
  for (const svg of root.querySelectorAll("svg[data-art]")) {
    const draw = ART[svg.dataset.art];
    if (!draw) continue;
    svg.setAttribute("viewBox", "0 0 300 300");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.classList.add("art");
    draw(svg);
  }
}

/** Draw the line art in as each frame scrolls into view. */
export function animateArt(root = document) {
  if (!canAnimate || !globalThis.ScrollTrigger) return;
  for (const svg of root.querySelectorAll("svg.art")) {
    const marks = svg.querySelectorAll("path, ellipse, line, circle");
    gsap.from(marks, {
      drawSVG: 0,
      duration: 1.6,
      ease: "power2.inOut",
      stagger: { amount: 1.1 },
      scrollTrigger: { trigger: svg, start: "top 85%", once: true },
    });
    gsap.to(svg, { rotation: 6, transformOrigin: "50% 50%", duration: 14, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }
}

/** Frame chrome icons for the fig bar (terminal glyph and sliders glyph). */
export function figIcons(bar) {
  const term = s(
    "svg",
    { viewBox: "0 0 16 16", "aria-hidden": "true" },
    s("rect", { x: 1.5, y: 2.5, width: 13, height: 11 }),
    s("path", { d: "M4 6l2 2-2 2M8 10h3" }),
  );
  const sliders = s(
    "svg",
    { viewBox: "0 0 16 16", "aria-hidden": "true" },
    s("path", { d: "M2 4h12M2 8h12M2 12h12" }),
    s("circle", { cx: 10, cy: 4, r: 1.6 }),
    s("circle", { cx: 5, cy: 8, r: 1.6 }),
    s("circle", { cx: 11, cy: 12, r: 1.6 }),
  );
  bar.prepend(term);
  bar.append(sliders);
}

export function decorateFigs(root = document) {
  for (const bar of root.querySelectorAll(".fig-bar")) figIcons(bar);
}
