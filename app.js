const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* Fragments */
const grandTotal = FRAGMENTS.flat().reduce((a, b) => a + b, 0);
let running = 0;
$("#list-fragments").innerHTML = FRAGMENTS.map((steps, i) => {
  const total = steps.reduce((a, b) => a + b, 0);
  running += total;
  return `<article class="card frag" style="--i:${i}">
    <header><h3>${i}★ → ${i + 1}★</h3><div class="total">${total}<small>fragments</small></div></header>
    <ol class="steps">${steps.map((v, s) => `<li><small>Step ${s + 1}</small>${v}</li>`).join("")}</ol>
    <div class="meter"><i style="width:${(running / grandTotal) * 100}%"></i></div>
    <p class="cum">${running} of ${grandTotal} from 0★</p>
  </article>`;
}).join("");

/* Calculator: a level is the number of steps done, 0 (0★) to 25 (5★) */
const costs = FRAGMENTS.flat();
const levelName = (n) => n % 5 ? `${Math.floor(n / 5)}★ + step ${n % 5}` : `${n / 5}★`;
const level = { from: 0, to: costs.length };

/* One star is five kite-shaped branches around the centre, top first, then left to right (counter-clockwise) */
const point = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return `${(50 + r * Math.cos(a)).toFixed(1)} ${(52 + r * Math.sin(a)).toFixed(1)}`;
};
const branch = (i) => {
  const a = -90 - i * 72;
  return `M50 52L${point(a - 36, 21)}L${point(a, 49)}L${point(a + 36, 21)}Z`;
};
const starRow = (side) => FRAGMENTS.map((steps, s) => `
  <figure>
    <svg viewBox="0 0 100 100">${steps.map((cost, i) => `
      <path class="branch" d="${branch(i)}" data-n="${s * 5 + i + 1}" role="button" tabindex="0"
        aria-label="${side}: ${s}★ to ${s + 1}★, step ${i + 1}"><title>Step ${i + 1}: ${cost} fragments</title></path>`).join("")}
    </svg>
    <figcaption>${s + 1}★</figcaption>
  </figure>`).join("");

function calculate() {
  const a = level.from, b = level.to;
  const sum = (x, y) => costs.slice(x, y).reduce((t, v) => t + v, 0);
  for (const side of ["from", "to"]) {
    $(`#${side} .picker-title b`).textContent = levelName(level[side]);
    $$(`#${side} .branch`).forEach((p) => {
      const n = Number(p.dataset.n);
      const on = n <= level[side];
      p.classList.toggle("on", on);
      p.classList.toggle("owned", on && side === "to" && n <= a);
      p.setAttribute("aria-pressed", on);
    });
  }
  $("#need").textContent = sum(a, b);
}

function pick(side, n) {
  level[side] = level[side] === n ? n - 1 : n;
  /* keep the target at or above the start */
  if (level.from > level.to) {
    if (side === "from") level.to = level.from;
    else level.from = level.to;
  }
  calculate();
}

for (const side of ["from", "to"]) {
  const row = $(`#${side} .star-row`);
  row.innerHTML = starRow(side === "from" ? "From" : "To");
  const choose = (e) => {
    const p = e.target.closest(".branch");
    if (!p) return;
    e.preventDefault();
    pick(side, Number(p.dataset.n));
  };
  row.addEventListener("click", choose);
  row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") choose(e); });
}
$("#calc").addEventListener("submit", (e) => e.preventDefault());
calculate();

/* Watchtower */
const needs = (list) => list.map(([n, v]) => `<li>${esc(n)} <b>${v}</b></li>`).join("");
$("#list-tower").innerHTML = WATCHTOWER.map(([level, list], i) => `
  <article class="card level" style="--i:${i}">
    <span class="num">${level}</span>
    <ul class="needs">${list.length ? needs(list) : "<li>No building required</li>"}</ul>
  </article>`).join("");
$("#list-industry").innerHTML = INDUSTRY.map(([tier, list, parts], i) => `
  <article class="card level" style="--i:${i}">
    <span class="num">${tier}</span>
    <ul class="needs">${needs(list)}<li class="parts">${parts} Precision Parts</li></ul>
  </article>`).join("");

/* Heroes */
const heroCard = (h, i) => `
  <article class="card hero" data-troop="${h.troop}" style="--i:${i}">
    <div class="tags"><span class="tag">${h.troop}</span><span>${h.unlock}</span></div>
    <h3>${esc(h.name)}</h3>
    <p class="skill">${esc(h.skill)}</p>
    <p class="passive"><span class="label">Passive</span>${esc(h.passive)}</p>
    <span class="label">Star bonus</span>
    <ul class="bonus">${h.stars.map((t, s) => `<li><b>${s + 1}★</b><span>${esc(t)}</span></li>`).join("")}</ul>
  </article>`;

let troop = "";
function renderHeroes() {
  const q = $("#q").value.trim().toLowerCase();
  const found = HEROES.filter((h) =>
    (!troop || h.troop === troop) &&
    [h.name, h.skill, h.passive, ...h.stars].join(" ").toLowerCase().includes(q));
  $("#list-heroes").innerHTML = [1, 2, 3, 4].map((season) => {
    const list = found.filter((h) => h.season === season);
    return list.length
      ? `<h3 class="season">Season ${season}</h3><div class="grid heroes-grid">${list.map(heroCard).join("")}</div>`
      : "";
  }).join("");
  $("#empty").hidden = found.length > 0;
}
$("#q").addEventListener("input", () => { $("#v-heroes").classList.remove("enter"); renderHeroes(); });
$$(".filter").forEach((b) => b.addEventListener("click", () => {
  troop = b.dataset.troop;
  $$(".filter").forEach((x) => x.setAttribute("aria-pressed", x === b));
  renderHeroes();
}));
renderHeroes();

/* Views */
const VIEWS = ["fragments", "tower", "heroes"];
let current;
function show(name) {
  if (!VIEWS.includes(name)) name = "fragments";
  if (name === current) return;
  const first = current === undefined;
  current = name;
  $$("[role=tab]").forEach((t) => t.setAttribute("aria-selected", t.dataset.view === name));
  $(".ink").style.transform = `translateX(${VIEWS.indexOf(name) * 100}%)`;
  VIEWS.forEach((v) => {
    const el = $("#v-" + v);
    el.hidden = v !== name;
    el.classList.toggle("enter", v === name);
  });
  const barTop = $(".top").offsetHeight;
  if (!first && scrollY > barTop) scrollTo(0, barTop);
}
$$("[role=tab]").forEach((t) => t.addEventListener("click", () => {
  show(t.dataset.view);
  location.hash = t.dataset.view;
}));
addEventListener("hashchange", () => show(location.hash.slice(1)));
show(location.hash.slice(1));
