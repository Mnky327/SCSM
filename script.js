"use strict";

const questions = [
  {
    key: "method",
    category: "Deine Zubereitung",
    title: "Wie bereitest du deinen Kaffee zuhause zu?",
    options: [
      { value: "automatic", label: "Vollautomat", detail: "Einfach auf Knopfdruck", icon: "machine" },
      { value: "filter", label: "Filterkaffee", detail: "Handfilter oder Maschine", icon: "filter" },
      { value: "espresso", label: "Siebträger", detail: "Espresso & Home-Barista", icon: "espresso" },
      { value: "press", label: "French Press / Herdkanne", detail: "Unkompliziert & voll", icon: "press" }
    ]
  },
  {
    key: "drink",
    category: "Dein Kaffeemoment",
    title: "Wie trinkst du deinen Kaffee am liebsten?",
    options: [
      { value: "black", label: "Schwarz", detail: "Pur & unverfälscht", icon: "cup" },
      { value: "milk", label: "Mit Milch / Haferdrink", detail: "Cappuccino, Latte & Co.", icon: "milk" },
      { value: "iced", label: "Iced", detail: "Kalt & erfrischend", icon: "iced" }
    ]
  },
  {
    key: "taste",
    category: "Dein Geschmack",
    title: "Welches Geschmacksprofil magst du?",
    options: [
      { value: "mild", label: "Mild & ausgewogen", detail: "Wenig Säure, nussig-weich", icon: "soft" },
      { value: "bold", label: "Kräftig & schokoladig", detail: "Intensiv, wenig Säure, dunkle Noten", icon: "chocolate" },
      { value: "fruity", label: "Fruchtig & modern", detail: "Lebendig, beerig-frisch", icon: "berry" }
    ]
  },
  {
    key: "experience",
    category: "Dein Kaffee-Wissen",
    title: "Wie viel Kaffee-Erfahrung bringst du mit?",
    options: [
      { value: "basic", label: "Einsteiger (Basic)", detail: "„Ich will einfach besseren Kaffee ohne Aufwand.“", icon: "spark" },
      { value: "advanced", label: "Erfahren (Advanced)", detail: "„Ich experimentiere gern mit Mahlgrad & Rezepten.“", icon: "tune" }
    ]
  }
];

const coffees = [
  {
    id: "daily", name: "Daily Balance", profile: "Mild & ausgewogen",
    subtitle: "Dein entspannter Begleiter. Vom ersten Schluck an.",
    notes: ["Haselnuss", "Milchschokolade", "Karamell"], intensity: 2, roast: 3,
    taste: "mild", methods: ["automatic", "filter", "press"], drinks: ["black", "milk"],
    experience: "basic"
  },
  {
    id: "espresso", name: "Espresso No. 1", profile: "Kräftig & schokoladig",
    subtitle: "Voller Charakter. Für deine kleine, große Kaffeepause.",
    notes: ["Zartbitterschokolade", "Geröstete Mandel", "Brauner Zucker"], intensity: 5, roast: 5,
    taste: "bold", methods: ["espresso", "press"], drinks: ["milk", "black"],
    experience: "advanced"
  },
  {
    id: "nordic", name: "Nordic Berry", profile: "Fruchtig & modern",
    subtitle: "Ein bisschen Abenteuer. Mit jeder Menge Beerenglück.",
    notes: ["Blaubeere", "Rote Traube", "Kakao"], intensity: 2, roast: 1,
    taste: "fruity", methods: ["filter", "press"], drinks: ["black", "iced"],
    experience: "advanced"
  },
  {
    id: "velvet", name: "Velvet Crema", profile: "Sanft & vollmundig",
    subtitle: "Weich, rund und wunderbar unkompliziert.",
    notes: ["Nougat", "Haselnuss", "Sahnekaramell"], intensity: 3, roast: 3,
    taste: "mild", methods: ["automatic", "espresso"], drinks: ["milk"],
    experience: "basic"
  },
  {
    id: "sunny", name: "Sunny Side", profile: "Rund & erfrischend",
    subtitle: "Dein Allrounder. Auf Eis besonders zuhause.",
    notes: ["Karamell", "Kakao", "Süße Orange"], intensity: 3, roast: 3,
    taste: "mild", methods: ["automatic", "filter", "espresso", "press"], drinks: ["iced"],
    experience: "basic"
  }
];

const methodPhrases = {
  automatic: "deinen Vollautomaten",
  filter: "deinen Filterkaffee",
  espresso: "deinen Siebträger",
  press: "deine French Press oder Herdkanne"
};
const drinkExplanations = {
  black: "Schwarz getrunken kommen die eigenen Aromen der Bohne ganz ohne Ablenkung zur Geltung.",
  milk: "Mit Milch oder Haferdrink wird daraus ein runder, cremiger Kaffeemoment, bei dem der Kaffee seinen Charakter behält.",
  iced: "Auf Eis bleiben die Aromen angenehm präsent – für deinen erfrischenden Kaffeemoment zuhause."
};
const basicTips = {
  automatic: "Fülle frisches, kaltes Wasser ein und wähle zunächst eine mittlere Kaffeestärke. Schmeckt es dir zu kräftig, reduziere die Stärke beim nächsten Mal um eine Stufe.",
  filter: "Nimm etwa einen gehäuften Esslöffel Kaffee pro kleiner Tasse und gieße langsam auf. Lass das Wasser nach dem Kochen kurz stehen, statt es sprudelnd zu verwenden.",
  espresso: "Starte mit dem Rezept deiner Maschine und verteile das Kaffeemehl möglichst gleichmäßig. Schmeckt es zu bitter, probiere beim nächsten Mal einen etwas gröberen Mahlgrad.",
  press: "Für die French Press: Nimm grob gemahlenen Kaffee, lass ihn vier Minuten ziehen und drücke langsam herunter. Für die Herdkanne: Fülle Wasser nur bis unter das Ventil und drücke das Kaffeemehl nicht fest."
};
const advancedTips = {
  automatic: "Starte mit mittelfeinem Mahlgrad, 9–11 g Kaffee und 30–40 ml pro Bezug bei etwa 92 °C, sofern einstellbar. Passe den Mahlgrad nur bei laufender Mühle und gemäß Geräteanleitung an.",
  filter: "Starte mit 15 g Kaffee auf 250 g Wasser, mittlerem Mahlgrad und 92–94 °C. Lass 30 Sekunden vorquellen und peile insgesamt 2:30–3:30 Minuten Brühzeit an.",
  espresso: "Starte mit 18 g Kaffee auf 36 g Espresso (1:2), 25–30 Sekunden Bezugszeit und 92–94 °C. Läuft der Bezug zu schnell, mahle etwas feiner; bei zu langsamem Bezug etwas gröber.",
  press: "French Press: 30 g auf 500 g Wasser, grober Mahlgrad, 94 °C und 4 Minuten Ziehzeit. Herdkanne: mittelfeiner Mahlgrad, Sieb locker füllen, Wasser unter dem Ventil halten und bei niedriger bis mittlerer Hitze beziehen."
};

const views = [...document.querySelectorAll(".view")];
const questionContent = document.getElementById("question-content");
const optionsContainer = document.getElementById("quiz-options");
const backButton = document.getElementById("back-button");
const confirmation = document.getElementById("demo-confirmation");
let answers = {};
let currentStep = 0;
let transitionTimer;
let loadingTimer;
let isTransitioning = false;

function showView(id, focusId) {
  views.forEach(view => { view.hidden = view.id !== id; });
  if (focusId) document.getElementById(focusId).focus({ preventScroll: true });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
}

function renderQuestion() {
  const question = questions[currentStep];
  document.getElementById("question-title").textContent = question.title;
  document.getElementById("step-label").textContent = `Schritt ${currentStep + 1} von 4`;
  document.getElementById("step-category").textContent = question.category;
  const progress = document.getElementById("quiz-progress");
  progress.setAttribute("aria-valuenow", String(currentStep + 1));
  progress.firstElementChild.style.width = `${(currentStep + 1) * 25}%`;
  optionsContainer.dataset.count = String(question.options.length);
  optionsContainer.replaceChildren(...question.options.map(option => {
    const button = document.createElement("button");
    button.className = "option-card";
    button.type = "button";
    button.setAttribute("aria-pressed", String(answers[question.key] === option.value));
    button.innerHTML = `<svg class="option-icon" aria-hidden="true"><use href="#icon-${option.icon}"/></svg>
      <span class="option-copy"><strong></strong><small></small></span>
      <span class="option-indicator"><svg aria-hidden="true"><use href="#icon-check"/></svg></span>`;
    button.querySelector("strong").textContent = option.label;
    button.querySelector("small").textContent = option.detail;
    button.addEventListener("click", () => selectOption(option.value, button));
    return button;
  }));
  questionContent.classList.remove("is-leaving");
  isTransitioning = false;
  backButton.disabled = false;
}

function selectOption(value, button) {
  if (isTransitioning) return;
  isTransitioning = true;
  answers[questions[currentStep].key] = value;
  optionsContainer.querySelectorAll("button").forEach(option => {
    option.setAttribute("aria-pressed", String(option === button));
    option.disabled = true;
  });
  backButton.disabled = true;
  transitionTimer = window.setTimeout(() => {
    if (currentStep === questions.length - 1) {
      showView("loading-view", "loading-title");
      loadingTimer = window.setTimeout(() => {
        renderResult();
        showView("result-view", "result-title");
        isTransitioning = false;
      }, 500);
    } else {
      questionContent.classList.add("is-leaving");
      transitionTimer = window.setTimeout(() => {
        currentStep += 1;
        renderQuestion();
        document.getElementById("question-title").focus({ preventScroll: true });
      }, 160);
    }
  }, 180);
}

function getRecommendation(selection) {
  // Taste leads; an iced preparation gets its own allrounder when tastes are close.
  const ranked = coffees.map(coffee => {
    let score = coffee.taste === selection.taste ? 7 : 0;
    if (coffee.methods.includes(selection.method)) score += 3;
    if (coffee.drinks.includes(selection.drink)) score += 3;
    if (selection.drink === "iced" && coffee.id === "sunny") score += 5;
    if (coffee.experience === selection.experience) score += 1;
    return { coffee, score };
  }).sort((a, b) => b.score - a.score);
  return { coffee: ranked[0].coffee, match: Math.min(98, 84 + ranked[0].score) };
}

function renderMeter(id, value, label) {
  const meter = document.getElementById(id);
  meter.setAttribute("aria-label", `${label}: ${value} von 5`);
  meter.replaceChildren(...Array.from({ length: 5 }, (_, index) => {
    const segment = document.createElement("span");
    segment.classList.toggle("is-filled", index < value);
    return segment;
  }));
}

function renderResult() {
  const { coffee, match } = getRecommendation(answers);
  document.getElementById("coffee-name").textContent = `HomeBrew ${coffee.name}`;
  document.getElementById("coffee-subtitle").textContent = coffee.subtitle;
  document.getElementById("bag-name").textContent = coffee.name;
  document.getElementById("bag-profile").textContent = coffee.profile;
  document.getElementById("match-badge").textContent = `${match} % Match für dich`;
  document.getElementById("flavor-notes").replaceChildren(...coffee.notes.map(note => {
    const tag = document.createElement("li");
    tag.textContent = note;
    return tag;
  }));
  renderMeter("intensity-meter", coffee.intensity, "Intensität");
  renderMeter("roast-meter", coffee.roast, "Röstgrad");
  document.getElementById("match-explanation").textContent =
    `Für ${methodPhrases[answers.method]} empfehlen wir dir ${coffee.name}: ${coffee.profile.toLocaleLowerCase("de-DE")} und eine stimmige Wahl für deine Zubereitung. ${drinkExplanations[answers.drink]}`;
  const advanced = answers.experience === "advanced";
  document.getElementById("tip-title").textContent = advanced ? "Dein Brührezept zum Experimentieren" : "Dein Tipp für den einfachen Start";
  let tip = (advanced ? advancedTips : basicTips)[answers.method];
  if (answers.drink === "iced") {
    tip += advanced
      ? " Für Iced Coffee: Ersetze bei Filterkaffee etwa 40 % des Brühwassers durch Eis im Gefäß; Espresso direkt auf Eis geben."
      : " Für deinen Iced Coffee: Bereite den Kaffee etwas kräftiger zu und gieße ihn direkt über Eiswürfel.";
  } else if (answers.drink === "milk") {
    tip += " Gib warme Milch oder Haferdrink erst nach dem Brühen dazu.";
  }
  document.getElementById("brew-tip").textContent = tip;
  confirmation.hidden = true;
}

function startQuiz() {
  window.clearTimeout(transitionTimer);
  window.clearTimeout(loadingTimer);
  answers = {};
  currentStep = 0;
  confirmation.hidden = true;
  renderQuestion();
  showView("quiz-view", "question-title");
}

document.querySelectorAll(".start-quiz-button").forEach(button => {
  button.addEventListener("click", startQuiz);
});
document.getElementById("restart-button").addEventListener("click", startQuiz);
document.getElementById("save-button").addEventListener("click", () => {
  confirmation.hidden = false;
});
backButton.addEventListener("click", () => {
  if (isTransitioning) return;
  if (currentStep === 0) {
    showView("landing-view", "start-button");
  } else {
    currentStep -= 1;
    renderQuestion();
    document.getElementById("question-title").focus({ preventScroll: true });
  }
});

const logo = document.getElementById("brand-logo");
function updateLogo() {
  const loaded = logo.complete && logo.naturalWidth > 0;
  logo.hidden = !loaded;
  document.getElementById("logo-fallback").toggleAttribute("hidden", loaded);
}
logo.addEventListener("load", updateLogo);
logo.addEventListener("error", updateLogo);
updateLogo();
