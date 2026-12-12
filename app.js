const STORAGE_KEY = "dictionar-cuvinte-v4";
const LEGACY_STORAGE_KEY = "dictionar-cuvinte-v3";
const MAX_IMAGE_SIZE = 250 * 1024;

const seedWords = [
  {
    id: "nazbatie",
    word: "năzbâtie",
    partOfSpeech: "substantiv feminin",
    definition: "Faptă neastâmpărată sau poznașă, făcută de obicei în joacă.",
    synonym: "poznă",
    antonym: "cumințenie",
    family: "năzbâtios",
    sentence: "Copiii au pus la cale o năzbâtie amuzantă.",
    illustration: "🤹",
  },
  {
    id: "mireasma",
    word: "mireasmă",
    partOfSpeech: "substantiv feminin",
    definition: "Miros plăcut și delicat, de flori, mâncare sau parfum.",
    synonym: "parfum",
    antonym: "duhoare",
    family: "a mirosi",
    sentence: "Mireasma florilor se simțea în toată grădina.",
    illustration: "🌷",
  },
  {
    id: "sovai",
    word: "șovăi",
    partOfSpeech: "verb",
    definition: "A ezita sau a nu se hotărî; a acționa cu nesiguranță.",
    synonym: "ezita",
    antonym: "hotărî",
    family: "șovăială",
    sentence: "Nu mai șovăi: ai învățat și poți răspunde.",
    illustration: "🤔",
  },
  {
    id: "chibzui",
    word: "chibzui",
    partOfSpeech: "verb",
    definition: "A gândi cu atenție înainte de a lua o hotărâre.",
    synonym: "cugeta",
    antonym: "a se pripi",
    family: "chibzuință",
    sentence: "Înainte să aleagă, Mara a chibzuit bine.",
    illustration: "💭",
  },
  {
    id: "zglobiu",
    word: "zglobiu",
    partOfSpeech: "adjectiv",
    definition: "Plin de energie și veselie; jucăuș și vioi.",
    synonym: "zburdalnic",
    antonym: "liniștit",
    family: "zglobime",
    sentence: "Cățelușul zglobiu alerga prin curte.",
    illustration: "🐕",
  },
  {
    id: "poznas",
    word: "poznaș",
    partOfSpeech: "adjectiv (și substantiv)",
    definition: "Care face pozne; ștrengar și pus pe glume.",
    synonym: "ștrengar",
    antonym: "cuminte",
    family: "poznașie",
    sentence: "Fratele meu poznaș ne face mereu să râdem.",
    illustration: "😜",
  },
  {
    id: "isprava",
    word: "ispravă",
    partOfSpeech: "substantiv feminin",
    definition: "Faptă sau lucru dus la bun sfârșit, adesea vrednic de laudă.",
    synonym: "realizare",
    antonym: "eșec",
    family: "a isprăvi",
    sentence: "Ce ispravă frumoasă ați făcut împreună!",
    illustration: "🏆",
  },
  {
    id: "vazduh",
    word: "văzduh",
    partOfSpeech: "substantiv masculin",
    definition: "Întinderea de aer și cer care pare să înconjoare Pământul.",
    synonym: "cer",
    antonym: "Nu are antonim direct; pământ (prin contrast).",
    family: "Nu are un cuvânt derivat uzual.",
    sentence: "Un zmeu colorat se înălța în văzduh.",
    illustration: "🪁",
  },
  {
    id: "voios",
    word: "voios",
    partOfSpeech: "adjectiv",
    definition: "Vesel și bine dispus; plin de voie bună.",
    synonym: "vesel",
    antonym: "trist",
    family: "voioșie",
    sentence: "Grupul voios cânta pe drumul spre școală.",
    illustration: "☀️",
  },
  {
    id: "pricina",
    word: "pricină",
    partOfSpeech: "substantiv feminin",
    definition: "Motivul sau cauza pentru care se întâmplă ceva.",
    synonym: "cauză",
    antonym: "Nu are antonim direct; efect (în legătura cauză–efect).",
    family: "a pricinui",
    sentence: "Am aflat pricina întârzierii autobuzului.",
    illustration: "🔎",
  },
];

const personalWords = [
  {
    id: "a-zabovi",
    word: "a zăbovi",
    partOfSpeech: "verb",
    definition: "A sta mai mult decât trebuie într-un loc sau a întârzi fără motiv.",
    synonym: "a șovăi",
    antonym: "a se grăbi",
    family: "zăbovire",
    sentence: "Nu trebuie să zăbovim, pentru că suntem în întârziere.",
    illustration: "⏳",
  },
  {
    id: "harnic",
    word: "harnic",
    partOfSpeech: "adjectiv",
    definition: "Care muncește cu pricepere, răbdare și sârguință.",
    synonym: "diligent",
    antonym: "leneș",
    family: "hărnicie",
    sentence: "Elevul harnic își pregătește lecțiile în fiecare zi.",
    illustration: "📚",
  },
  {
    id: "a-nazui",
    word: "a năzui",
    partOfSpeech: "verb",
    definition: "A dorește cu putere sau a ținti spre un scop înalt.",
    synonym: "a aspira",
    antonym: "a renunța",
    family: "năzuință",
    sentence: "El năzuiește să devină un bun inventator.",
    illustration: "🎯",
  },
  {
    id: "blajin",
    word: "blajin",
    partOfSpeech: "adjectiv",
    definition: "Bun, cu sufletul lin și cu înclinație spre milă.",
    synonym: "bun",
    antonym: "crud",
    family: "blândețe",
    sentence: "Băiatul blajin i-a oferit apă unui cățeluș obosit.",
    illustration: "🤲",
  },
  {
    id: "a-iscodi",
    word: "a iscodi",
    partOfSpeech: "verb",
    definition: "A găsi sau a inventa o soluție, un plan ori o idee nouă.",
    synonym: "a inventa",
    antonym: "a copia",
    family: "iscodire",
    sentence: "Copiii au iscodit un joc nou pentru pauză.",
    illustration: "💡",
  },
  {
    id: "sprintar",
    word: "sprințar",
    partOfSpeech: "adjectiv",
    definition: "Agil, iute și priceput în mișcare.",
    synonym: "agil",
    antonym: "încet",
    family: "sprințeneală",
    sentence: "Pisica sprințară a sărit pe gard.",
    illustration: "🐈",
  },
  {
    id: "a-tainui",
    word: "a tăinui",
    partOfSpeech: "verb",
    definition: "A păstra ceva ascuns sau a nu spune un secret.",
    synonym: "a ascunde",
    antonym: "a arăta",
    family: "tăinuire",
    sentence: "Prietenii au tăinuit surpriza până în ziua aniversării.",
    illustration: "🤫",
  },
  {
    id: "vrednic",
    word: "vrednic",
    partOfSpeech: "adjectiv",
    definition: "Demn de laudă, de încredere sau de o anumită răsplată.",
    synonym: "demn",
    antonym: "nedemn",
    family: "vrednicie",
    sentence: "El este vrednic de premiul primit.",
    illustration: "🏅",
  },
  {
    id: "a-dojeni",
    word: "a dojeni",
    partOfSpeech: "verb",
    definition: "A certa pe cineva cu cuvinte pentru o faptă greșită.",
    synonym: "a certa",
    antonym: "a lăuda",
    family: "dojenire",
    sentence: "Învațătoarea l-a dojenit pentru că nu și-a făcut tema.",
    illustration: "🗣️",
  },
  {
    id: "posomorat",
    word: "posomorât",
    partOfSpeech: "adjectiv",
    definition: "Întunecat la față, trist sau morocănos.",
    synonym: "morocănos",
    antonym: "vesel",
    family: "posomorâre",
    sentence: "Cerul posomorât anunța o furtună.",
    illustration: "🌧️",
  },
  {
    id: "a-izbuti",
    word: "a izbuti",
    partOfSpeech: "verb",
    definition: "A reuși să îndeplinești ceea ce ți-ai propus.",
    synonym: "a reuși",
    antonym: "a eșua",
    family: "izbutire",
    sentence: "După multe încercări, Mihai a izbutit să construiască avionul.",
    illustration: "✅",
  },
  {
    id: "falnic",
    word: "falnic",
    partOfSpeech: "adjectiv",
    definition: "Impunător, înalt și splendid; care inspiră admirație.",
    synonym: "impunător",
    antonym: "neînsemnat",
    family: "fală",
    sentence: "Un stejar falnic se ridica în mijlocul pădurii.",
    illustration: "🌳",
  },
  {
    id: "a-deslusi",
    word: "a desluși",
    partOfSpeech: "verb",
    definition: "A face un lucru clar și ușor de înțeles; a lămuri.",
    synonym: "a clarifica",
    antonym: "a încurca",
    family: "deslușire",
    sentence: "Profesorul a deslușit regula dificilă.",
    illustration: "🔍",
  },
  {
    id: "guraliv",
    word: "guraliv",
    partOfSpeech: "adjectiv",
    definition: "Care vorbește mult și cu ușurință.",
    synonym: "vorbăreț",
    antonym: "taciturn",
    family: "guralivitate",
    sentence: "Vecinul guraliv ne-a povestit multe întâmplări.",
    illustration: "🗨️",
  },
  {
    id: "a-ocroti",
    word: "a ocroti",
    partOfSpeech: "verb",
    definition: "A apăra pe cineva sau ceva împotriva unui pericol.",
    synonym: "a apăra",
    antonym: "a părăsi",
    family: "ocrotire",
    sentence: "Mama păsărele ocrotește puii din cuib.",
    illustration: "🛡️",
  },
  {
    id: "nemarginit",
    word: "nemărginit",
    partOfSpeech: "adjectiv",
    definition: "Care nu are limite sau sfârșit; foarte întins.",
    synonym: "infinit",
    antonym: "mărginit",
    family: "nemărginire",
    sentence: "Înaintea lor se întindea un ocean nemărginit.",
    illustration: "🌌",
  },
  {
    id: "a-se-sfii",
    word: "a se sfii",
    partOfSpeech: "verb",
    definition: "A se feri să faci ceva din timiditate sau rușine.",
    synonym: "a se rușina",
    antonym: "a se îndrăzni",
    family: "sfială",
    sentence: "Fetița se sfii să ceară ajutor.",
    illustration: "🙈",
  },
  {
    id: "iscusit",
    word: "iscusit",
    partOfSpeech: "adjectiv",
    definition: "Foarte priceput și capabil să facă bine o muncă.",
    synonym: "dibaci",
    antonym: "neîndemânatic",
    family: "iscusință",
    sentence: "Meșterul iscusit a reparat ceasul vechi.",
    illustration: "🛠️",
  },
  {
    id: "a-rascoli",
    word: "a răscoli",
    partOfSpeech: "verb",
    definition: "A zgudui, a agita sau a tulbura un lucru ori o situație.",
    synonym: "a agita",
    antonym: "a liniști",
    family: "răscolire",
    sentence: "Vântul a răscolit frunzele din grădină.",
    illustration: "🌪️",
  },
  {
    id: "staruitor",
    word: "stăruitor",
    partOfSpeech: "adjectiv",
    definition: "Care continuă cu răbdare până reușește; perseverent.",
    synonym: "perseverent",
    antonym: "nestăruitor",
    family: "stăruință",
    sentence: "Elevul stăruitor a repetat exercițiul până a înțeles.",
    illustration: "🧗",
  },
];

let words = loadWords();
let pageIndex = -1;
let isTurning = false;
let dragState = null;

const flipbookStage = document.querySelector("#flipbook-stage");
const flipPage = document.querySelector("#flip-page");
const pageFront = document.querySelector("#page-front");
const pageBack = document.querySelector("#page-back");
const pageUnderlay = document.querySelector("#page-underlay");
const pageCurlHandle = document.querySelector("#page-curl-handle");
const pageCount = document.querySelector("#page-count");
const previousPageButton = document.querySelector("#previous-page");
const nextPageButton = document.querySelector("#next-page");
const searchInput = document.querySelector("#search-input");
const dialog = document.querySelector("#word-dialog");
const form = document.querySelector("#word-form");
const formError = document.querySelector("#form-error");

function loadWords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;

    const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
    const baseWords = Array.isArray(legacy) ? legacy : seedWords;
    const existingIds = new Set(baseWords.map((entry) => entry.id));
    const combinedWords = [
      ...baseWords,
      ...personalWords.filter((entry) => !existingIds.has(entry.id)),
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(combinedWords));
    return combinedWords;
  } catch {
    return [...seedWords, ...personalWords];
  }
}

function saveWords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function normalize(value) {
  return value
    .toLocaleLowerCase("ro")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(new Error("Imaginea nu a putut fi citită.")));
    reader.readAsDataURL(file);
  });
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function getVisibleWords() {
  const query = normalize(searchInput.value.trim());

  return words
    .filter((entry) => {
      if (!query) return true;

      const searchable = [
        entry.word,
        entry.partOfSpeech,
        entry.definition,
        entry.synonym,
        entry.antonym,
        entry.family,
        entry.sentence,
      ].map(normalize).join(" ");
      return searchable.includes(query);
    })
    .sort((a, b) => normalize(a.word).localeCompare(normalize(b.word), "ro"));
}

function renderEntry(entry) {
  if (!entry) {
    return `
      <div class="empty-state">
        <strong>Niciun cuvânt găsit</strong>
        <span>Adaugă o intrare nouă sau modifică căutarea.</span>
      </div>
    `;
  }

  return `
    <article class="word-entry" data-id="${escapeHtml(entry.id)}">
      <header class="word-heading">
        <h2>${escapeHtml(entry.word)}</h2>
      </header>
      <div class="word-fields">
        <p class="entry-field">
          <strong class="field-label label-blue">Partea de vorbire</strong>
          <span>${escapeHtml(entry.partOfSpeech)}</span>
        </p>
        <p class="entry-field">
          <strong class="field-label label-pink">Sensul</strong>
          <span>${escapeHtml(entry.definition)}</span>
        </p>
        <p class="entry-field">
          <strong class="field-label label-yellow">Sinonim</strong>
          <span>${escapeHtml(entry.synonym || "—")}</span>
        </p>
        <p class="entry-field">
          <strong class="field-label label-green">Antonim</strong>
          <span>${escapeHtml(entry.antonym || "—")}</span>
        </p>
        <p class="entry-field">
          <strong class="field-label label-purple">Familia lexicală</strong>
          <span>${escapeHtml(entry.family || "Nu este cunoscut")}</span>
        </p>
        <p class="entry-field sentence-field">
          <strong class="field-label label-blue">Propoziție</strong>
          <span>„${escapeHtml(entry.sentence)}”</span>
        </p>
      </div>
      <figure class="illustration" aria-label="Imagine sugestivă pentru ${escapeHtml(entry.word)}">
        ${entry.image
          ? `<img src="${escapeHtml(entry.image)}" alt="Imagine sugestivă pentru ${escapeHtml(entry.word)}" />`
          : `<span aria-hidden="true">${escapeHtml(entry.illustration || "📖")}</span>`}
      </figure>
      <div class="word-actions">
        <button class="icon-button edit-button" type="button" aria-label="Editează ${escapeHtml(entry.word)}" title="Editează">✎</button>
        <button class="icon-button delete-button" type="button" aria-label="Șterge ${escapeHtml(entry.word)}" title="Șterge">×</button>
      </div>
    </article>
  `;
}

function renderCover() {
  return `
    <div class="cover-inner">
      <span class="cover-mark" aria-hidden="true">D</span>
      <h2>Mini-dicționarul personal</h2>
      <p class="cover-subtitle">Un caiet pentru cuvinte și sensuri</p>
      <span class="cover-rule" aria-hidden="true"></span>
      <p class="cover-invitation">Deschide caietul</p>
      <small>Dezvoltat de Nicolai Calmîș</small>
    </div>
  `;
}

function setCoverContent(face, interactive = false) {
  face.innerHTML = `<div class="page-content cover-content">${renderCover()}</div>`;
  face.setAttribute("aria-hidden", interactive ? "false" : "true");
}

function setFaceContent(face, entry, interactive = false) {
  face.innerHTML = entry
    ? `<div class="page-content">${renderEntry(entry)}</div>`
    : "";
  face.setAttribute("aria-hidden", interactive ? "false" : "true");
}

function render() {
  const visible = getVisibleWords();
  pageIndex = Math.max(-1, Math.min(pageIndex, visible.length - 1));
  if (!visible.length) pageIndex = -1;

  if (pageIndex === -1) {
    setCoverContent(pageFront, true);
  } else {
    setFaceContent(pageFront, visible[pageIndex], true);
  }
  setFaceContent(pageBack, null);
  const underlayEntry = visible[pageIndex + 1];
  pageUnderlay.innerHTML = underlayEntry
    ? `<div class="page-content">${renderEntry(underlayEntry)}</div>`
    : "";

  pageCount.textContent =
    pageIndex === -1
      ? "Copertă"
      : visible.length
        ? `${pageIndex + 1} / ${visible.length}`
        : "0 / 0";
  previousPageButton.disabled = pageIndex <= -1;
  nextPageButton.disabled = pageIndex >= visible.length - 1;
  pageCurlHandle.disabled = pageIndex >= visible.length - 1;
}

function prepareTurn(direction) {
  const visible = getVisibleWords();
  const nextIndex = pageIndex + direction;
  setFaceContent(pageBack, null);
  if (nextIndex === -1) {
    setCoverContent(pageUnderlay);
  } else {
    pageUnderlay.innerHTML = visible[nextIndex]
      ? `<div class="page-content">${renderEntry(visible[nextIndex])}</div>`
      : "";
  }
}

function finishTurn(direction) {
  pageIndex += direction;
  isTurning = false;
  flipPage.classList.remove("turn-next", "turn-previous", "is-turning", "is-dragging");
  flipPage.style.removeProperty("--flip-angle");
  render();
}

function startPageTurn(direction, startingAngle = 0) {
  const visible = getVisibleWords();
  if (
    isTurning ||
    pageIndex + direction < -1 ||
    pageIndex + direction >= visible.length
  ) return;

  isTurning = true;
  prepareTurn(direction);
  flipPage.classList.remove("turn-next", "turn-previous", "is-dragging");
  flipPage.classList.add(direction > 0 ? "turn-next" : "turn-previous", "is-turning");
  flipPage.style.setProperty("--flip-angle", `${startingAngle}deg`);

  requestAnimationFrame(() => {
    flipPage.style.setProperty("--flip-angle", `${direction > 0 ? -180 : 180}deg`);
  });
  window.setTimeout(() => finishTurn(direction), 720);
}

function returnDraggedPage(angle) {
  isTurning = true;
  flipPage.classList.remove("is-dragging");
  flipPage.classList.add("is-turning");
  flipPage.style.setProperty("--flip-angle", `${-angle}deg`);
  requestAnimationFrame(() => flipPage.style.setProperty("--flip-angle", "0deg"));
  window.setTimeout(() => {
    isTurning = false;
    flipPage.classList.remove("turn-next", "is-turning");
    flipPage.style.removeProperty("--flip-angle");
    render();
  }, 720);
}

function openDialog(entry = null) {
  form.reset();
  formError.hidden = true;
  document.querySelector("#word-id").value = entry?.id ?? "";
  document.querySelector("#dialog-title").textContent = entry ? "Editează cuvântul" : "Adaugă cuvânt";
  document.querySelector("#word-input").value = entry?.word ?? "";
  document.querySelector("#part-of-speech-input").value = entry?.partOfSpeech ?? "";
  document.querySelector("#definition-input").value = entry?.definition ?? "";
  document.querySelector("#synonym-input").value = entry?.synonym ?? "";
  document.querySelector("#antonym-input").value = entry?.antonym ?? "";
  document.querySelector("#family-input").value = entry?.family ?? "";
  document.querySelector("#sentence-input").value = entry?.sentence ?? "";
  dialog.showModal();
  document.querySelector("#word-input").focus();
}

function closeDialog() {
  dialog.close();
}

document.querySelector("#open-add-button").addEventListener("click", () => openDialog());
document.querySelector("#close-dialog-button").addEventListener("click", closeDialog);
document.querySelector("#cancel-button").addEventListener("click", closeDialog);
searchInput.addEventListener("input", () => {
  pageIndex = 0;
  render();
});
previousPageButton.addEventListener("click", () => startPageTurn(-1));
nextPageButton.addEventListener("click", () => startPageTurn(1));
flipbookStage.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    startPageTurn(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    startPageTurn(-1);
  }
});

pageFront.addEventListener("click", (event) => {
  const entryElement = event.target.closest(".word-entry");
  if (!entryElement) return;
  const entry = words.find((item) => item.id === entryElement.dataset.id);
  if (!entry) return;

  if (event.target.closest(".edit-button")) {
    openDialog(entry);
  }

  if (event.target.closest(".delete-button")) {
    if (confirm(`Ștergi cuvântul „${entry.word}”?`)) {
      words = words.filter((item) => item.id !== entry.id);
      saveWords();
      render();
    }
  }
});

pageCurlHandle.addEventListener("pointerdown", (event) => {
  const visible = getVisibleWords();
  if (isTurning || pageIndex >= visible.length - 1) return;

  event.preventDefault();
  prepareTurn(1);
  dragState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    width: flipbookStage.getBoundingClientRect().width,
    angle: 0,
  };
  flipPage.classList.remove("turn-previous", "is-turning");
  flipPage.classList.add("turn-next", "is-dragging");
  flipPage.style.setProperty("--flip-angle", "0deg");
  pageCurlHandle.setPointerCapture(event.pointerId);
});

pageCurlHandle.addEventListener("pointermove", (event) => {
  if (!dragState || dragState.pointerId !== event.pointerId) return;
  const distance = Math.max(0, dragState.startX - event.clientX);
  dragState.angle = Math.min(155, (distance / (dragState.width * 0.82)) * 180);
  flipPage.style.setProperty("--flip-angle", `${-dragState.angle}deg`);
});

function endPageDrag(event) {
  if (!dragState || dragState.pointerId !== event.pointerId) return;
  const { angle } = dragState;
  dragState = null;
  if (pageCurlHandle.hasPointerCapture(event.pointerId)) {
    pageCurlHandle.releasePointerCapture(event.pointerId);
  }

  if (angle >= 24) {
    startPageTurn(1, angle);
  } else {
    returnDraggedPage(angle);
  }
}

pageCurlHandle.addEventListener("pointerup", endPageDrag);
pageCurlHandle.addEventListener("pointercancel", endPageDrag);
pageCurlHandle.addEventListener("click", (event) => {
  if (event.detail === 0) startPageTurn(1);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;

  const id = document.querySelector("#word-id").value;
  const word = document.querySelector("#word-input").value.trim();
  const definition = document.querySelector("#definition-input").value.trim();
  const sentence = document.querySelector("#sentence-input").value.trim();
  const imageFile = document.querySelector("#image-input").files[0];

  if (!word || !definition || !sentence) {
    showError("Completează cuvântul, explicația și propoziția.");
    return;
  }

  if (imageFile && (!imageFile.type.startsWith("image/") || imageFile.size > MAX_IMAGE_SIZE)) {
    showError("Alege o imagine validă, de cel mult 250 KB.");
    return;
  }

  const existingEntry = words.find((entry) => entry.id === id);
  let image = existingEntry?.image ?? null;
  if (imageFile) {
    try {
      image = await readImage(imageFile);
    } catch (error) {
      console.error(error);
      showError("Imaginea nu a putut fi citită. Încearcă alt fișier.");
      return;
    }
  }

  const newEntry = {
    id: id || `${Date.now()}-${normalize(word).replace(/[^a-z0-9]+/g, "-")}`,
    word,
    partOfSpeech: document.querySelector("#part-of-speech-input").value.trim(),
    definition,
    synonym: document.querySelector("#synonym-input").value.trim(),
    antonym: document.querySelector("#antonym-input").value.trim(),
    family: document.querySelector("#family-input").value.trim(),
    sentence,
    illustration: existingEntry?.illustration ?? "📖",
    image,
  };

  const updatedWords = id
    ? words.map((entry) => (entry.id === id ? newEntry : entry))
    : [...words, newEntry];

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedWords));
  } catch (error) {
    console.error(error);
    showError("Nu s-a putut salva. Încearcă o imagine mai mică sau eliberează spațiu în browser.");
    return;
  }

  words = updatedWords;
  closeDialog();
  render();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

render();
