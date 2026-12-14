/* Interface texts and translations. data.js stays in English; add the French text of new entries to DATA_FR. */
let lang = "en";

const LANGS = {
  fr: { name: "Français", flag: '<svg viewBox="0 0 3 2" aria-hidden="true"><path fill="#fff" d="M0 0h3v2H0z"/><path fill="#0055a4" d="M0 0h1v2H0z"/><path fill="#ef4135" d="M2 0h1v2H2z"/></svg>' },
  en: { name: "English", flag: '<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="m0 0 60 40M60 0 0 40"/><path stroke="#c8102e" stroke-width="3" d="m0 0 60 40M60 0 0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/></svg>' }
};

const UI = {
  en: {
    language: "Language", kicker: "Survivor field manual",
    tabFragments: "Fragments", tabTower: "Watchtower", tabHeroes: "Heroes",
    fragTitle: "Hero fragments", fragIntro: "Orange universal fragments for each star and step. Hero unlock not included.",
    calcTitle: "Fragment calculator", hint: "Tap a star branch to set a level. Tap it again to go back one step.",
    from: "From", to: "To", fromLevel: "From level", toLevel: "To level", needed: "fragments needed",
    mode: "Mode", modeTarget: "To star", modeAdd: "Add fragments", amount: "Fragments to add",
    leftover: "fragments left over", maxed: "Maximum level reached.", nextStep: (n) => `${n} more for the next step.`, nextStar: (n) => `${n} more to finish the star.`,
    fragments: "fragments", step: "Step", cumul: (n, total) => `${n} of ${total} from 0★`,
    branchLabel: (s, i) => `${s}★ to ${s + 1}★, step ${i}`,
    towerTitle: "Watchtower", towerIntro: "Buildings to upgrade before each level.", noBuilding: "No building required",
    indTitle: "Industry tiers", indIntro: "After level 30. Each tier has 5 notches. 15,800 Precision Parts for all ten.", parts: "Precision Parts",
    heroTitle: "Orange heroes", heroIntro: "Seasons 1 to 4.", search: "Search a hero or a skill", troopType: "Troop type",
    All: "All", Fighter: "Fighter", Shooter: "Shooter", Rider: "Rider",
    season: "Season", day: "Day", passive: "Passive", starBonus: "Star bonus",
    empty: "No hero matches. Try another name or choose All."
  },
  fr: {
    language: "Langue", kicker: "Manuel de terrain du survivant",
    tabFragments: "Fragments", tabTower: "Tour de guet", tabHeroes: "Héros",
    fragTitle: "Fragments de héros", fragIntro: "Fragments universels orange pour chaque étoile et étape. Déblocage du héros non inclus.",
    calcTitle: "Calculateur de fragments", hint: "Touchez une branche pour choisir un niveau. Touchez-la à nouveau pour revenir d'une étape.",
    from: "De", to: "À", fromLevel: "Niveau de départ", toLevel: "Niveau visé", needed: "fragments nécessaires",
    mode: "Mode", modeTarget: "Étoile visée", modeAdd: "Ajouter des fragments", amount: "Fragments à ajouter",
    leftover: "fragments restants", maxed: "Niveau maximum atteint.", nextStep: (n) => `Encore ${n} pour l'étape suivante.`, nextStar: (n) => `Encore ${n} pour finir l'étoile.`,
    fragments: "fragments", step: "Étape", cumul: (n, total) => `${n} sur ${total} depuis 0★`,
    branchLabel: (s, i) => `de ${s}★ à ${s + 1}★, étape ${i}`,
    towerTitle: "Tour de guet", towerIntro: "Bâtiments à améliorer avant chaque niveau.", noBuilding: "Aucun bâtiment requis",
    indTitle: "Paliers Industrie", indIntro: "Après le niveau 30. Chaque palier compte 5 crans. 15 800 pièces de précision pour les dix.", parts: "pièces de précision",
    heroTitle: "Héros orange", heroIntro: "Saisons 1 à 4.", search: "Chercher un héros ou une compétence", troopType: "Type de troupe",
    All: "Tous", Fighter: "Guerrier", Shooter: "Tireur", Rider: "Cavalier",
    season: "Saison", day: "Jour", passive: "Passif", starBonus: "Bonus d'étoiles",
    empty: "Aucun héros trouvé. Essayez un autre nom ou choisissez Tous."
  }
};

const DATA_FR = {
  /* buildings */
  "Hunter's Hut": "Cabane de chasseur", "Dorm": "Dortoir", "Kitchen": "Cuisine", "Power Plant": "Centrale électrique",
  "Lumber Mill": "Scierie", "Scrapyard": "Casse", "Alliance Hall": "Hall des alliances", "Fighter Camp": "Camp de guerriers",
  "Shooter Camp": "Camp de tireurs", "Rider Camp": "Camp de cavaliers", "Military Camp": "Camp militaire", "Research Center": "Institut",
  /* passives */
  "Idle food from Adventure +35%.": "Nourriture passive de l'Aventure +35 %.",
  "5 free radar events daily, radar food +15%.": "5 événements radar gratuits par jour, nourriture du radar +15 %.",
  "+20 min free construction time, construction resource cost -35%.": "+20 min de construction gratuite, coût en ressources de construction -35 %.",
  "100 free gears daily.": "100 engrenages gratuits par jour.",
  "20 min free research time, research resource cost -35%.": "20 min de recherche gratuite, coût en ressources de recherche -35 %.",
  "Training resource cost -35%.": "Coût en ressources d'entraînement -35 %.",
  /* star bonuses without a regular pattern */
  "Energy recovery +5% and 50 free energy daily": "Récupération d'énergie +5 % et 50 d'énergie gratuite par jour",
  "Energy recovery +10% and 100 free energy daily": "Récupération d'énergie +10 % et 100 d'énergie gratuite par jour",
  "+5 free tasks": "+5 missions gratuites", "+10 free tasks": "+10 missions gratuites",
  "+60 min free time": "+60 min gratuites", "+120 min free time": "+120 min gratuites",
  "+50 gears daily": "+50 engrenages par jour", "+250 gears daily": "+250 engrenages par jour"
};

/* Repeated sentences: [English pattern, French text] */
const TROOP_FR = { Fighter: "des Guerriers", Shooter: "des Tireurs", Rider: "des Cavaliers" };
const PATTERNS_FR = [
  [/^(Fighter|Shooter|Rider) (DEF|ATK|HP) \+(\d+)%(\.?)$/, (m, u, s, v, d) => `${{ DEF: "DÉF", ATK: "ATQ", HP: "PV" }[s]} ${TROOP_FR[u]} +${v} %${d}`],
  [/^(Fighter|Shooter|Rider) battle damage \+(\d+)%$/, (m, u, v) => `Dégâts au combat ${TROOP_FR[u]} +${v} %`],
  [/^(Fighter|Shooter|Rider) (attack )?damage \+(\d+)%\.$/, (m, u, a, v) => `Dégâts ${a ? "d'attaque " : ""}${TROOP_FR[u]} +${v} %.`],
  [/^All (Fighter|Shooter|Rider) battle damage \+(\d+)%, even when not deployed$/, (m, u, v) => `Tous les dégâts au combat ${TROOP_FR[u]} +${v} %, même non déployé`],
  [/^Troop (skill|normal attack) damage \+(\d+)%$/, (m, k, v) => `Dégâts ${k === "skill" ? "de compétence" : "d'attaque normale"} de la troupe +${v} %`],
  [/^(Normal attack|Counterattack) damage taken by the led troop reduced by (\d+)%$/, (m, k, v) => `Dégâts ${k === "Counterattack" ? "de contre-attaque" : "d'attaque normale"} subis par la troupe menée -${v} %`],
  [/^Training speed \+(\d+)%, Alliance Duel points \+(\d+)%$/, (m, a, b) => `Vitesse d'entraînement +${a} %, points de Duel d'alliance +${b} %`],
  [/^(Food|Radar food|Speed|Vehicle speed|Vehicle skill damage|Vehicle upgrade gear cost) ([+-]\d+)%$/, (m, k, v) => `${{ "Food": "Nourriture", "Radar food": "Nourriture du radar", "Speed": "Vitesse", "Vehicle speed": "Vitesse du véhicule", "Vehicle skill damage": "Dégâts de compétence du véhicule", "Vehicle upgrade gear cost": "Coût en engrenages des améliorations du véhicule" }[k]} ${v} %`]
];

/* Interface text */
function t(key, ...args) {
  const v = UI[lang][key];
  return typeof v === "function" ? v(...args) : v;
}
/* Text coming from data.js (skill names stay in English) */
function tr(text) {
  if (lang !== "fr") return text;
  if (DATA_FR[text]) return DATA_FR[text];
  const p = PATTERNS_FR.find(([re]) => re.test(text));
  return p ? text.replace(p[0], p[1]) : text;
}
/* lower case without accents, for the search */
const plain = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
