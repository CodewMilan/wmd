import {
  bindShortcuts,
  canAnimate,
  clock,
  decorateFigs,
  duration,
  fetchState,
  gsap,
  h,
  liveTag,
  revealed,
  setupMotion,
  tag,
  timeAgo,
  toast,
} from "./ui.js";
import { STATIONS, buildPipeline, mergeIntoMain, showMerged, showPhase } from "./pipeline.js";

setupMotion();
decorateFigs();
bindShortcuts();

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const POLL_MS = 2000;

const pipe = buildPipeline(document.getElementById("pipeline"));
const el = (id) => document.getElementById(id);

let latest = null;
let firstRender = true;
let lastPhaseKey = "";
let lastMergeUrl = "";
let statusFilter = "all";
const seenEvents = new Set();

// ---------- small renderers ----------

function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function eventKey(e) {
  return `${e.ts}|${e.agent}|${e.phase}|${e.attempt}|${e.message}`;
}

function statusTag(status) {
  if (status === "done") return tag("done", "ok");
  if (status === "failed") return tag("failed", "bad");
  if (status === "pending") return tag("pending");
  return tag(status, "live");
}

function tweenNumber(node, value) {
  const from = Number(node.textContent) || 0;
  if (!canAnimate || from === value) {
    node.textContent = String(value);
    return;
  }
  const counter = { v: from };
  gsap.to(counter, {
    v: value,
    duration: 0.8,
    ease: "power2.out",
    onUpdate: () => {
      node.textContent = String(Math.round(counter.v));
    },
  });
}

function renderMeta(state) {
  const live = state.running;
  el("nav-live").replaceChildren(live ? liveTag("live") : tag("idle", "blue"));
  const meta = [
    live ? liveTag(`working ${state.current.itemId ?? ""}`) : tag("crew idle", "blue"),
    tag(state.runId ?? "no runs yet"),
    tag(`updated ${timeAgo(state.current.updatedAt)}`),
  ];
  if (state.current.branch) meta.push(tag(state.current.branch, "blue"));
  el("console-meta").replaceChildren(...meta);
}

function runElapsed(state) {
  const start = Date.parse(state.timing?.startedAt ?? "");
  if (Number.isNaN(start)) return 0;
  const end = state.running ? Date.now() : Date.parse(state.timing?.lastEventAt ?? "");
  return Number.isNaN(end) ? 0 : Math.max(0, end - start);
}

function renderClock() {
  if (!latest) return;
  const elapsed = runElapsed(latest);
  el("run-time").textContent = duration(elapsed);
  const pct = Math.min(100, (elapsed / SIX_HOURS_MS) * 100);
  el("runbar-text").textContent = `${pct.toFixed(1)}%`;
  el("runbar").setAttribute("aria-valuenow", pct.toFixed(0));
  if (canAnimate) gsap.to("#runbar-fill", { width: `${pct}%`, duration: 0.8, ease: "power2.out" });
  else el("runbar-fill").style.width = `${pct}%`;
}

function renderKpis(state) {
  for (const node of document.querySelectorAll("[data-kpi]")) {
    const value = state.counts?.[node.dataset.kpi] ?? 0;
    if (node.dataset.kpi === "failed") node.classList.toggle("red", value > 0);
    tweenNumber(node, value);
  }
}

function renderFlow(state) {
  const { current, running } = state;
  const failed = current.phase === "failed";
  const key = `${current.itemId}|${current.phase}|${current.attempt}|${running}`;
  if (key === lastPhaseKey) return;
  lastPhaseKey = key;

  showPhase(pipe, current.phase, { running, failed });
  const idle = current.phase === "idle" || !current.itemId;
  el("caption-step").textContent = idle ? "idle" : current.phase;
  const progressNote = running ? "in progress" : "last known phase";
  const text = idle ? "no ticket in flight" : `${current.itemId} · attempt ${current.attempt || 1} · ${progressNote}`;
  if (canAnimate && !firstRender && globalThis.ScrambleTextPlugin) {
    gsap.to("#caption-text", { duration: 0.6, scrambleText: { text, chars: "░▒▓█" } });
  } else {
    el("caption-text").textContent = text;
  }
  el("flow-aside").textContent = running ? "live" : `last update ${timeAgo(current.updatedAt)}`;
}

function agentStatus(agent) {
  if (agent.active) {
    return h("span", { class: "tag live" }, h("span", { class: "working", "aria-hidden": "true" }, h("i"), h("i"), h("i")), "working");
  }
  return tag(agent.actions > 0 ? "standing by" : "not used yet");
}

function agentCard(agent, index) {
  const station = STATIONS[index];
  const status = agentStatus(agent);
  return h(
    "article",
    { class: agent.active ? "agent is-active" : "agent", "data-role": agent.role },
    h("div", { class: "agent-top" }, h("span", { class: "agent-num" }, String(index + 1).padStart(2, "0")), status),
    h("h3", null, agent.role),
    h("p", { class: "agent-msg" }, agent.lastMessage ?? "No log lines from this agent in the current run."),
    h(
      "div",
      { class: "agent-foot mono" },
      h("span", null, station.tool),
      h("span", null, `${plural(agent.actions, "line")} · ${agent.lastAt ? timeAgo(agent.lastAt) : "never"}`),
    ),
  );
}

function renderCrew(state) {
  const cards = state.agents.map(agentCard);
  el("crew-grid").replaceChildren(...cards);
  if (canAnimate && firstRender) {
    gsap.from(cards, { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: "power3.out", delay: 0.2 });
  }
  const active = cards.find((card) => card.classList.contains("is-active"));
  if (active && canAnimate) {
    gsap.fromTo(active, { boxShadow: "0 0 0 0 rgba(254,201,125,0.45)" }, { boxShadow: "0 0 0 10px rgba(254,201,125,0)", duration: 1.2 });
  }
}

function logLine(e) {
  const good = e.phase === "done" || e.message.startsWith("merged");
  const bad = e.phase === "failed" || e.message.includes("rejected") || e.message.includes("failed");
  const what = h("span", { class: "what" }, e.message);
  if (e.prUrl) {
    what.append(" ", h("a", { href: e.prUrl, target: "_blank", rel: "noopener noreferrer" }, "open PR"));
  }
  let tone = null;
  if (good) tone = "is-good";
  else if (bad) tone = "is-bad";
  return h("li", { class: tone }, h("span", { class: "t" }, clock(e.ts)), h("span", { class: "who" }, e.agent), what);
}

function renderLog(state) {
  const list = el("shell-log");
  const chronological = [...state.timeline].reverse();
  const fresh = chronological.filter((e) => !seenEvents.has(eventKey(e)));
  for (const e of fresh) seenEvents.add(eventKey(e));

  if (firstRender) {
    list.replaceChildren(...chronological.map(logLine));
  } else {
    for (const e of fresh) {
      const line = logLine(e);
      list.append(line);
      if (canAnimate) gsap.from(line, { x: -16, autoAlpha: 0, duration: 0.45, ease: "power2.out" });
      notify(e);
    }
  }
  if (fresh.length) list.scrollTop = list.scrollHeight;
  el("log-count").textContent = plural(state.timeline.length, "line");
  el("log-bar").textContent = `[ Fig. 2 ] ${state.runId ?? "no run"}/log.jsonl`;
  el("shell-cmd").textContent = state.runId ? `tail -f runs/${state.runId}/log.jsonl` : "npm start";
}

function notify(e) {
  if (e.agent === "integrator" && e.prUrl) toast("integrator", e.message);
  else if (e.phase === "failed") toast("failed", `${e.itemId ?? ""} ${e.message}`);
  else if (e.phase === "done" && e.itemId) toast("shipped", e.message);
}

function mergeCell(label, value) {
  return h("div", null, h("span", { class: "kpi-label" }, label), h("span", { class: "v" }, value));
}

function renderMerge(state) {
  const merge = state.lastMerge;
  const card = el("merge-card");
  if (!merge) {
    card.replaceChildren(h("div", { class: "empty mono" }, "No pull request has been merged in this run yet."));
    return;
  }
  const gateOk = merge.sonarStatus === "OK";
  card.replaceChildren(
    mergeCell("Ticket", merge.itemId ?? "unknown"),
    mergeCell("Pull request", h("a", { href: merge.prUrl, target: "_blank", rel: "noopener noreferrer" }, `#${merge.prNumber ?? "?"} ↗`)),
    mergeCell("Merge commit", merge.mergeCommit ? merge.mergeCommit.slice(0, 7) : "not merged"),
    mergeCell("Sonar gate", tag(merge.sonarStatus ?? "pending", gateOk ? "ok" : "bad")),
  );
  if (merge.prUrl !== lastMergeUrl && gateOk) {
    const label = `PR #${merge.prNumber ?? "?"} merged`;
    if (firstRender) showMerged(pipe, label);
    else mergeIntoMain(pipe, label);
  }
  lastMergeUrl = merge.prUrl;
}

function matchesFilter(ticket) {
  if (statusFilter === "all") return true;
  if (statusFilter === "pending") return ticket.status !== "done" && ticket.status !== "failed";
  return ticket.status === statusFilter;
}

function renderBacklog(state) {
  const rows = state.tickets
    .filter(matchesFilter)
    .map((t) =>
      h(
        "div",
        { class: t.id === state.current.itemId && state.running ? "index-item is-current" : "index-item" },
        h(
          "div",
          { class: "index-row" },
          h("span", { class: "when" }, t.id),
          h("span", { class: "name" }, t.title),
          h("span", { class: "attempts tagcell" }, `${t.attempts} / 3`),
          h("span", null, statusTag(t.status)),
        ),
      ),
    );
  el("backlog-list").replaceChildren(...(rows.length ? rows : [h("div", { class: "empty mono" }, "No tickets match this filter.")]));
  return rows;
}

for (const button of document.querySelectorAll("[data-status]")) {
  button.addEventListener("click", () => {
    statusFilter = button.dataset.status;
    for (const other of document.querySelectorAll("[data-status]")) other.setAttribute("aria-pressed", String(other === button));
    if (!latest) return;
    const rows = renderBacklog(latest);
    if (canAnimate) gsap.from(rows, { y: 12, autoAlpha: 0, duration: 0.35, stagger: 0.04 });
  });
}

// ---------- loop ----------

function intro() {
  revealed(["#console-title", "#console-meta"]);
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".topnav .navchip", { y: -12, autoAlpha: 0, duration: 0.45, stagger: 0.04 })
    .from(".cross", { rotation: -90, scale: 0, duration: 0.5, stagger: 0.03 }, 0.05)
    .from("#console-title", { yPercent: 40, autoAlpha: 0, duration: 0.9 }, 0.1)
    .to("#console-title .pixel", { duration: 1, scrambleText: { text: "console", chars: "█▓▒░" } }, 0.4)
    .from("#console-meta > *", { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.05 }, 0.5)
    .from(".kpi", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 0.5)
    .from(".pipeline-fig", { clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "power3.inOut" }, 0.6)
    .from(pipe.nodes, { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.07, ease: "back.out(2)" }, 1);
}

async function tick() {
  try {
    const state = await fetchState();
    latest = state;
    renderMeta(state);
    renderKpis(state);
    renderFlow(state);
    renderCrew(state);
    renderLog(state);
    renderMerge(state);
    renderBacklog(state);
    renderClock();
    firstRender = false;
  } catch {
    el("nav-live").replaceChildren(tag("offline", "bad"));
  }
}

async function start() {
  await tick();
  if (canAnimate) intro();
  else revealed("[data-reveal]");
  globalThis.setInterval(tick, POLL_MS);
  globalThis.setInterval(renderClock, 1000);
}

start().catch(() => revealed("[data-reveal]"));
