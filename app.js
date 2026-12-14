const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* Fragments */
const grandTotal = FRAGMENTS.flat().reduce((a, b) => a + b, 0);
function renderFragments() {
  let running = 0;
  $("#list-fragments").innerHTML = FRAGMENTS.map((steps, i) => {
  const total = steps.reduce((a, b) => a + b, 0);
  running += total;
  return `<article class="card frag" style="--i:${i}">
    <header><h3>${i}★ → ${i + 1}★</h3><div class="total">${total}<small>${t("fragments")}</small></div></header>
    <ol class="steps">${steps.map((v, s) => `<li><small>${t("step")} ${s + 1}</small>${v}</li>`).join("")}</ol>
    <div class="meter"><i style="width:${(running / grandTotal) * 100}%"></i></div>
    <p class="cum">${t("cumul", running, grandTotal)}</p>
  </article>`;
}).join("");
}

/* Calculator: a level is the number of steps done, 0 (0★) to 25 (5★) */
const costs = FRAGMENTS.flat();
const levelName = (n) => n % 5 ? `${Math.floor(n / 5)}★ + ${t("step").toLowerCase()} ${n % 5}` : `${n / 5}★`;
const level = { from: 0, to: costs.length };
const sum = (x, y) => costs.slice(x, y).reduce((total, v) => total + v, 0);
let mode = "target"; /* "target": pick the star to reach. "add": type how many fragments you have */

/* Highest level reachable from `start` with `amount` fragments */
function reach(start, amount) {
  let n = start, left = amount;
  while (n < costs.length && left >= costs[n]) left -= costs[n++];
  return { n, left };
}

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
        aria-label="${side}: ${t("branchLabel", s, i + 1)}"><title>${t("step")} ${i + 1}: ${cost} ${t("fragments")}</title></path>`).join("")}
    </svg>
    <figcaption>${s + 1}★</figcaption>
  </figure>`).join("");

function calculate() {
  const adding = mode === "add";
  const a = level.from;
  const amount = Math.max(0, Math.floor(Number($("#amount").value) || 0));
  const result = reach(a, amount);
  const shown = { from: a, to: adding ? result.n : level.to };
  for (const side of ["from", "to"]) {
    const locked = adding && side === "to";
    $(`#${side} .picker-title b`).textContent = levelName(shown[side]);
    $(`#${side}`).classList.toggle("locked", locked);
    $$(`#${side} .branch`).forEach((p) => {
      const n = Number(p.dataset.n);
      const on = n <= shown[side];
      p.classList.toggle("on", on);
      p.classList.toggle("owned", on && side === "to" && n <= a);
      p.setAttribute("aria-pressed", on);
      p.setAttribute("aria-disabled", locked);
      p.setAttribute("tabindex", locked ? -1 : 0);
    });
  }
  $("#amount-field").hidden = !adding;
  $("#extra").hidden = !adding;
  if (!adding) {
    $("#need").textContent = sum(a, level.to);
    $("#need-label").textContent = t("needed");
    return;
  }
  const maxed = result.n === costs.length;
  $("#need").textContent = result.left;
  $("#need-label").textContent = t("leftover");
  const starEnd = (Math.floor(result.n / 5) + 1) * 5;
  $("#extra").textContent = maxed ? t("maxed")
    : `${t("nextStep", costs[result.n] - result.left)}\n${t("nextStar", sum(result.n, starEnd) - result.left)}`;
}

function pick(side, n) {
  if (mode === "add" && side === "to") return;
  level[side] = level[side] === n ? n - 1 : n;
  /* keep the target at or above the start */
  if (mode === "target" && level.from > level.to) {
    if (side === "from") level.to = level.from;
    else level.from = level.to;
  }
  calculate();
}

for (const side of ["from", "to"]) {
  const row = $(`#${side} .star-row`);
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
$("#amount").addEventListener("input", calculate);
$("#mode").addEventListener("change", () => {
  mode = $("#mode").value;
  if (mode === "target" && level.to < level.from) level.to = level.from;
  calculate();
});
function renderStars() {
  for (const side of ["from", "to"]) $(`#${side} .star-row`).innerHTML = starRow(t(side));
  calculate();
}

/* Watchtower */
const needs = (list) => list.map(([n, v]) => `<li>${esc(tr(n))} <b>${v}</b></li>`).join("");
function renderTower() {
  $("#list-tower").innerHTML = WATCHTOWER.map(([level, list], i) => `
    <article class="card level" style="--i:${i}">
      <span class="num">${level}</span>
      <ul class="needs">${list.length ? needs(list) : `<li>${t("noBuilding")}</li>`}</ul>
    </article>`).join("");
  $("#list-industry").innerHTML = INDUSTRY.map(([tier, list, parts], i) => `
    <article class="card level" style="--i:${i}">
      <span class="num">${tier}</span>
      <ul class="needs">${needs(list)}<li class="parts">${lang === "fr" ? parts.replace(",", "\u202f") : parts} ${t("parts")}</li></ul>
    </article>`).join("");
}

/* Heroes */
const heroCard = (h, i) => `
  <article class="card hero" data-troop="${h.troop}" style="--i:${i}">
    <div class="tags"><span class="tag">${t(h.troop)}</span><span>${h.unlock.replace("Day", t("day"))}</span></div>
    <h3>${esc(h.name)}</h3>
    <p class="skill">${esc(tr(h.skill))}</p>
    <p class="passive"><span class="label">${t("passive")}</span>${esc(tr(h.passive))}</p>
    <span class="label">${t("starBonus")}</span>
    <ul class="bonus">${h.stars.map((x, s) => `<li><b>${s + 1}★</b><span>${esc(tr(x))}</span></li>`).join("")}</ul>
  </article>`;

let troop = "";
function renderHeroes() {
  const q = plain($("#q").value.trim());
  const found = HEROES.filter((h) =>
    (!troop || h.troop === troop) &&
    plain([h.name, ...[h.skill, h.passive, ...h.stars].map(tr)].join(" ")).includes(q));
  $("#list-heroes").innerHTML = [1, 2, 3, 4].map((season) => {
    const list = found.filter((h) => h.season === season);
    return list.length
      ? `<h3 class="season">${t("season")} ${season}</h3><div class="grid heroes-grid">${list.map(heroCard).join("")}</div>`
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

/* Language */
function setLang(next) {
  lang = next;
  try { localStorage.setItem("lang", lang); } catch {}
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $("#lang-btn").innerHTML = `${LANGS[lang].flag}<span>${lang.toUpperCase()}</span><i aria-hidden="true">▾</i>`;
  $("#lang-btn").setAttribute("aria-label", `${t("language")}: ${LANGS[lang].name}`);
  $$("#lang-menu button").forEach((b) => b.setAttribute("aria-current", b.dataset.lang === lang));
  $$(".view").forEach((v) => v.classList.remove("enter"));
  renderFragments();
  renderStars();
  renderTower();
  renderHeroes();
}
const menu = $("#lang-menu");
const openMenu = (open) => {
  menu.hidden = !open;
  $("#lang-btn").setAttribute("aria-expanded", open);
};
menu.innerHTML = Object.entries(LANGS).map(([code, l]) =>
  `<li><button type="button" data-lang="${code}" aria-label="${l.name}">${l.flag}<span>${code.toUpperCase()}</span></button></li>`).join("");
$("#lang-btn").addEventListener("click", () => openMenu(menu.hidden));
menu.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  setLang(b.dataset.lang);
  openMenu(false);
  $("#lang-btn").focus();
});
document.addEventListener("click", (e) => { if (!e.target.closest(".lang")) openMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") openMenu(false); });
let saved;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(LANGS[saved] ? saved : navigator.language.startsWith("fr") ? "fr" : "en");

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
