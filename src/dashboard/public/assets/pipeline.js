// The crew workflow figure, shared by the landing page (looping walkthrough)
// and the crew console (driven by the live cursor phase).
import { canAnimate, gsap, s } from "./ui.js";

export const STATIONS = [
  { role: "scout", tool: "pick_next" },
  { role: "builder", tool: "build_item" },
  { role: "gatekeeper", tool: "run_gate" },
  { role: "reviewer", tool: "review_diff" },
  { role: "integrator", tool: "integrate_branch" },
  { role: "scribe", tool: "write_log" },
];

const PHASE_INDEX = {
  picked: 0,
  built: 1,
  verifying: 2,
  reviewing: 3,
  integrating: 4,
  done: 5,
  failed: 5,
};

const TRACK_Y = 170;
const MAIN_Y = 360;
const START_X = 40;
const END_X = 1160;
const NODE_X = [110, 306, 502, 698, 894, 1090];
const GATE_X = 970;
const MERGE_X = 1030;

function stationNode(station, index) {
  const x = NODE_X[index];
  return s(
    "g",
    { class: "pipe-node", "data-index": index },
    s("circle", { class: "halo", cx: x, cy: TRACK_Y, r: 36 }),
    s("circle", { cx: x, cy: TRACK_Y, r: 36 }),
    s("text", { class: "num", x, y: TRACK_Y + 5, "text-anchor": "middle", text: String(index + 1).padStart(2, "0") }),
    s("text", { class: "role", x, y: TRACK_Y + 76, "text-anchor": "middle", text: station.role }),
    s("text", { class: "tool", x, y: TRACK_Y + 98, "text-anchor": "middle", text: station.tool }),
  );
}

/** Build the figure inside `host` and return handles for animating it. */
export function buildPipeline(host) {
  const trackD = `M${START_X} ${TRACK_Y} H${END_X}`;
  const track = s("path", { class: "pipe-track", d: trackD });
  const progress = s("path", { class: "pipe-progress", d: trackD });
  const retry = s("path", { class: "pipe-retry", d: `M${NODE_X[3]} ${TRACK_Y} C 650 20, 354 20, ${NODE_X[1]} ${TRACK_Y}` });
  const merge = s("path", {
    class: "pipe-merge",
    d: `M${NODE_X[4]} ${TRACK_Y} C 950 175, ${GATE_X} 220, ${GATE_X} 280 V ${MAIN_Y - 24} Q ${GATE_X} ${MAIN_Y} ${GATE_X + 24} ${MAIN_Y} H ${MERGE_X}`,
  });
  const main = s("path", { class: "pipe-main", d: `M${START_X} ${MAIN_Y} H${END_X}` });

  const commits = [];
  for (let x = 90; x < NODE_X[4] - 20; x += 110) commits.push(s("circle", { class: "pipe-commit", cx: x, cy: MAIN_Y, r: 3.5 }));
  const newCommit = s("circle", { class: "pipe-commit", cx: MERGE_X, cy: MAIN_Y, r: 6, opacity: 0 });
  const commitLabel = s("text", { class: "pipe-label teal", x: MERGE_X + 14, y: MAIN_Y - 12, text: "", opacity: 0 });

  const gate = s(
    "g",
    { class: "pipe-gate" },
    s("rect", { x: GATE_X - 30, y: 288, width: 60, height: 24, rx: 2 }),
    s("text", { class: "pipe-label teal", x: GATE_X, y: 304, "text-anchor": "middle", text: "QG" }),
  );

  const nodes = STATIONS.map((station, index) => stationNode(station, index));
  const token = s("circle", { class: "pipe-token", cx: 0, cy: 0, r: 7 });

  const svg = s(
    "svg",
    { viewBox: "0 0 1200 420", role: "img", "aria-label": "Moonlighter crew workflow: scout, builder, gatekeeper, reviewer, integrator, scribe, then the Sonar gate to main" },
    track,
    progress,
    retry,
    merge,
    main,
    s("text", { class: "pipe-label red", x: 502, y: 44, "text-anchor": "middle", text: "retry ≤ 3 attempts" }),
    s("text", { class: "pipe-label teal", x: GATE_X - 42, y: 304, "text-anchor": "end", text: "sonar pr gate" }),
    s("text", { class: "pipe-label teal", x: START_X, y: MAIN_Y - 14, text: "main" }),
    s("text", { class: "pipe-label", x: START_X, y: TRACK_Y - 56, text: "ticket branch" }),
    ...commits,
    gate,
    newCommit,
    commitLabel,
    ...nodes,
    token,
  );
  host.append(svg);

  if (gsap) {
    gsap.set(token, { x: START_X, y: TRACK_Y });
    gsap.set(progress, { drawSVG: "0%" });
  }

  return { svg, nodes, token, progress, retry, merge, gate, newCommit, commitLabel };
}

function fractionFor(index) {
  return index < 0 ? 0 : ((NODE_X[index] - START_X) / (END_X - START_X)) * 100;
}

/** Mark stations: everything before `index` done, `index` active (or failed). */
export function markStations(pipe, index, { failed = false } = {}) {
  pipe.nodes.forEach((node, i) => {
    node.classList.toggle("is-done", i < index);
    node.classList.toggle("is-active", i === index && !failed);
    node.classList.toggle("is-failed", i === index && failed);
  });
}

function pulse(pipe, index) {
  const halo = pipe.nodes[index]?.querySelector(".halo");
  if (!halo || !canAnimate) return null;
  return gsap.fromTo(
    halo,
    { opacity: 0.9, scale: 1, transformOrigin: "50% 50%" },
    { opacity: 0, scale: 1.7, duration: 0.9, ease: "power2.out" },
  );
}

/** Live mode: put the token on the station that owns `phase`. */
export function showPhase(pipe, phase, { running, failed }) {
  const index = phase in PHASE_INDEX ? PHASE_INDEX[phase] : -1;
  markStations(pipe, index, { failed });
  const x = index < 0 ? START_X : NODE_X[index];
  if (!gsap) return;
  const settle = { duration: canAnimate ? 0.9 : 0, ease: "power3.inOut" };
  gsap.to(pipe.token, { x, y: TRACK_Y, opacity: running || index >= 0 ? 1 : 0.35, ...settle });
  gsap.to(pipe.progress, { drawSVG: `0% ${fractionFor(index)}%`, ...settle });
  if (running && index >= 0) pulse(pipe, index);
}

/** Show an already-merged PR as a commit on main, without moving the token. */
export function showMerged(pipe, label) {
  pipe.commitLabel.textContent = label;
  pipe.newCommit.setAttribute("opacity", "1");
  pipe.commitLabel.setAttribute("opacity", "1");
}

/** Flash the merge into main for a finished PR (used by both pages). */
export function mergeIntoMain(pipe, label) {
  if (!canAnimate) {
    showMerged(pipe, label);
    return null;
  }
  pipe.commitLabel.textContent = label;
  return gsap
    .timeline()
    .to(pipe.token, { motionPath: { path: pipe.merge, align: pipe.merge, alignOrigin: [0.5, 0.5] }, duration: 1.3, ease: "power2.inOut" })
    .fromTo(pipe.gate, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.18, yoyo: true, repeat: 1, duration: 0.18 }, 0.45)
    .fromTo(pipe.newCommit, { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(3)" })
    .fromTo(pipe.commitLabel, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 }, "<");
}

/**
 * Landing-page walkthrough: one ticket goes through every station, bounces off
 * the reviewer once (out-of-scope file), retries, passes the Sonar gate and
 * merges. `caption(step, text)` narrates each beat.
 */
export function playWalkthrough(pipe, caption) {
  const beats = [
    [0, "scout", "claims FEAT-002 from the queue and checkpoints it"],
    [1, "builder", "tirion writes the change on branch moonlighter/feat-002"],
    [2, "gatekeeper", "target tests and acceptance tests pass"],
    [3, "reviewer", "rejects: diff touches an out-of-scope file", true],
    [1, "builder", "attempt 2 of 3: tirion retries with the reviewer's reason"],
    [2, "gatekeeper", "target tests and acceptance tests pass"],
    [3, "reviewer", "review passed: 2 files, all inside the ticket scope"],
    [4, "integrator", "pushes the branch, opens PR #2, waits for sonarcloud"],
  ];
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, defaults: { ease: "power3.inOut" } });
  tl.call(() => {
    markStations(pipe, -1);
    pipe.newCommit.setAttribute("opacity", "0");
    pipe.commitLabel.setAttribute("opacity", "0");
  });
  tl.set(pipe.token, { x: START_X, y: TRACK_Y, opacity: 1 });
  tl.set(pipe.progress, { drawSVG: "0%" });

  let previous = -1;
  for (const [index, step, text, failed] of beats) {
    const backwards = index < previous;
    if (backwards) {
      tl.to(pipe.token, { motionPath: { path: pipe.retry, align: pipe.retry, alignOrigin: [0.5, 0.5] }, duration: 1.1 });
    } else {
      tl.to(pipe.token, { x: NODE_X[index], y: TRACK_Y, duration: 0.85 });
    }
    tl.to(pipe.progress, { drawSVG: `0% ${fractionFor(index)}%`, duration: 0.85 }, "<");
    tl.call(() => {
      markStations(pipe, index, { failed: Boolean(failed) });
      pulse(pipe, index);
      caption(step, text, Boolean(failed));
    });
    tl.to({}, { duration: failed ? 1.5 : 1.25 });
    previous = index;
  }

  tl.call(() => caption("sonar", "pull-request quality gate: OK. squash-merging to main"));
  tl.add(mergeIntoMain(pipe, "PR #2 merged"));
  tl.to({}, { duration: 0.8 });
  tl.set(pipe.token, { x: NODE_X[5], y: TRACK_Y, opacity: 0 });
  tl.to(pipe.token, { opacity: 1, duration: 0.3 });
  tl.to(pipe.progress, { drawSVG: "0% 100%", duration: 0.6 }, "<");
  tl.call(() => {
    markStations(pipe, 5);
    pulse(pipe, 5);
    caption("scribe", "logs done FEAT-002 via PR #2; the morning report picks it up");
  });
  tl.to({}, { duration: 2 });
  return tl;
}
