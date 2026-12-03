const STORAGE_KEY = "dictionar-cuvinte-v3";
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

let words = loadWords();

const wordList = document.querySelector("#word-list");
const searchInput = document.querySelector("#search-input");
const dialog = document.querySelector("#word-dialog");
const form = document.querySelector("#word-form");
const formError = document.querySelector("#form-error");

function loadWords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : seedWords;
  } catch {
    return seedWords;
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

function render() {
  const query = normalize(searchInput.value.trim());

  const visible = words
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

  if (!visible.length) {
    wordList.innerHTML = `
      <div class="empty-state">
        <strong>Niciun cuvânt găsit</strong>
        <span>Adaugă o intrare nouă sau modifică căutarea.</span>
      </div>
    `;
    return;
  }

  wordList.innerHTML = visible.map((entry) => `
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
  `).join("");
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
searchInput.addEventListener("input", render);

wordList.addEventListener("click", (event) => {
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
