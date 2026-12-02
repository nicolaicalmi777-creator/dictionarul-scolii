const STORAGE_KEY = "dictionar-cuvinte-v2";

const seedWords = [
  {
    id: "balabani",
    word: "Bălăbăni",
    definitions: ["Om prost, flecăritor sau lipsit de judecată; personaj ridicol."],
    synonyms: ["tont", "neghiob", "netot"],
    antonyms: ["înțelept", "priceput", "chibzuit"],
  },
  {
    id: "bazdaganie",
    word: "Bâzdâganie",
    definitions: ["Mișcare stângace, afacere proastă ori încurcătură lipsită de seamă."],
    synonyms: ["năzdrăvănie", "prostie", "încurcătură"],
    antonyms: ["îndemânare", "chibzuință", "ordine"],
  },
  {
    id: "fleandura",
    word: "Fleandură",
    definitions: ["Vorbe goale, fleacuri sau prostii spuse în grabă."],
    synonyms: ["fleac", "babardeală", "vorbărie"],
    antonyms: ["adevăr", "seriozitate", "temeinicie"],
  },
  {
    id: "gagauta",
    word: "Găgăuță",
    definitions: ["Persoană bătrână și mică de statură ori cățeluș bătrân, prețuit într-o casă."],
    synonyms: ["bătrână", "mămăligă", "pitică"],
    antonyms: ["tânără", "puternică", "staturașă"],
  },
  {
    id: "habauc",
    word: "Hăbăuc",
    definitions: ["Om prost, neîndemânatic și lipsit de experiență."],
    synonyms: ["neghiob", "tont", "netot"],
    antonyms: ["deștept", "îndemânatic", "deosebit"],
  },
  {
    id: "imboldori",
    word: "Îmboldori",
    definitions: ["A fi plin de îmbold, a împinge, a stimula sau a îndemna pe cineva la acțiune."],
    synonyms: ["stimula", "îndemna", "împinge"],
    antonyms: ["descuraja", "potoli", "întârzia"],
  },
  {
    id: "macaleandru",
    word: "Măcăleandru",
    definitions: ["Pasăre mică cântătoare, cunoscută mai ales prin sunetele fine și vioaie."],
    synonyms: ["pănțăruș", "cântăreață", "pietruș"],
    antonyms: ["pasăre tăcută", "pradă", "animal mut"],
  },
  {
    id: "papagaliceste",
    word: "Papagalicește",
    definitions: ["În felul unui papagal: prin repetarea unor cuvinte fără înțelegere proprie."],
    synonyms: ["mecanic", "repetitiv", "imitativ"],
    antonyms: ["înțelept", "creativ", "cu gândire proprie"],
  },
  {
    id: "sfarleaza",
    word: "Sfârlează",
    definitions: ["A învârti, a zăvorî sau a întoarce într-o mișcare repede și neîndemânatică."],
    synonyms: ["învârti", "zvârli", "schimonosi"],
    antonyms: ["opotoli", "stabili", "înțeleptori"],
  },
  {
    id: "zapauceala",
    word: "Zăpăuceală",
    definitions: ["Stare de confuzie, agitație și pierdere a firului gândirii."],
    synonyms: ["amăreleală", "încurcătură", "neorânduială"],
    antonyms: ["liniște", "claritate", "ordine"],
  },
  {
    id: "agiotaj",
    word: "Agiotaj",
    definitions: ["Speculație financiară vicleană, cu scopul de a obține profit rapid prin manipularea prețurilor."],
    synonyms: ["speculație", "smecherie", "manipulare"],
    antonyms: ["investiție echitabilă", "onestitate", "cinste"],
  },
  {
    id: "beldie",
    word: "Beldie",
    definitions: ["Mâncare simplă de legume, mai ales ciorbă cu lobodă sau spanac."],
    synonyms: ["mâncare", "ciorbă", "suppă"],
    antonyms: ["desert", "dulceață", "gustare dulce"],
  },
  {
    id: "carcotasi",
    word: "Cârcotaș",
    definitions: ["Om gălăgios care găsește defecte la toate și critică mereu."],
    synonyms: ["nemulțumit", "certăreț", "pisălog"],
    antonyms: ["înțelegător", "îngăduitor", "multumit"],
  },
  {
    id: "dihanie",
    word: "Dihanie",
    definitions: ["Ființă urâtă, monstruoasă ori animal necivilizat și înfricoșător."],
    synonyms: ["monstru", "bestie", "târâtoare"],
    antonyms: ["înger", "ființă drăgălașă", "om blând"],
  },
  {
    id: "galceava",
    word: "Gâlceavă",
    definitions: ["Ceartă, ceartă târzie sau dispută între oameni."],
    synonyms: ["ceartă", "priveală", "neînțelegere"],
    antonyms: ["pace", "armonie", "înțelegere"],
  },
  {
    id: "hamesi",
    word: "Hămesi",
    definitions: ["A se agita, a se grăbi ori a se face de râs prin mișcări stângace."],
    synonyms: ["agita", "năzui", "grăbi"],
    antonyms: ["încetini", "potoli", "calma"],
  },
  {
    id: "iele",
    word: "Iele",
    definitions: ["În folclor, ființe feminine supranaturale, frumoase și neprevăzute."],
    synonyms: ["zâne", "uritoare", "sfetnice"],
    antonyms: ["gândaci", "muritori", "păgâni"],
  },
  {
    id: "nazbatie",
    word: "Năzbâtie",
    definitions: ["Faptă amuzantă, păcătoasă sau spiritul de ștrengar dintre copii."],
    synonyms: ["fărădelege", "poșimărie", "pățanie"],
    antonyms: ["ascultare", "seriozitate", "cumsecădenie"],
  },
  {
    id: "otreapa",
    word: "Otreapă",
    definitions: ["Om rușinos, nedrept și necivilizat ori ființă urâtă."],
    synonyms: ["netot", "prostanac", "spurcat"],
    antonyms: ["distins", "cumsecade", "nobil"],
  },
  {
    id: "zazanie",
    word: "Zăzanie",
    definitions: ["Ceartă, învrăjbire, neînțelegere sau gând rău între oameni."],
    synonyms: ["discordie", "gâlceavă", "vrăjmășie"],
    antonyms: ["pace", "armonie", "bună înțelegere"],
  },
];

let words = loadWords();

const wordList = document.querySelector("#word-list");
const searchInput = document.querySelector("#search-input");
const dialog = document.querySelector("#word-dialog");
const form = document.querySelector("#word-form");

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

function splitList(value) {
  return value
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitDefinitions(value) {
  return value
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);
}

function render() {
  const query = normalize(searchInput.value.trim());

  let visible = words.filter((entry) => {
    if (!query) return true;

    const searchable = [
      entry.word,
      ...entry.definitions,
      ...entry.synonyms,
      ...entry.antonyms,
    ].map(normalize).join(" ");
    return searchable.includes(query);
  });

  visible.sort((a, b) => normalize(a.word).localeCompare(normalize(b.word), "ro"));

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
        <span>substantiv</span>
      </header>
      <div>
        <ol class="definitions">
          ${entry.definitions.map((definition) => `<li>${escapeHtml(definition)}</li>`).join("")}
        </ol>
        <div class="relations">
          ${entry.synonyms.length ? `
            <span><strong>Sinonime</strong>${entry.synonyms.map(escapeHtml).join(", ")}</span>
          ` : ""}
          ${entry.antonyms.length ? `
            <span class="antonyms"><strong>Antonime</strong>${entry.antonyms.map(escapeHtml).join(", ")}</span>
          ` : ""}
        </div>
        <div class="word-actions">
          <button class="icon-button edit-button" type="button" aria-label="Editează ${escapeHtml(entry.word)}" title="Editează">✎</button>
          <button class="icon-button delete-button" type="button" aria-label="Șterge ${escapeHtml(entry.word)}" title="Șterge">×</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openDialog(entry = null) {
  form.reset();
  document.querySelector("#word-id").value = entry?.id ?? "";
  document.querySelector("#dialog-title").textContent = entry ? "Editează cuvântul" : "Adaugă cuvânt";
  document.querySelector("#word-input").value = entry?.word ?? "";
  document.querySelector("#definitions-input").value = entry?.definitions.join("; ") ?? "";
  document.querySelector("#synonyms-input").value = entry?.synonyms.join(", ") ?? "";
  document.querySelector("#antonyms-input").value = entry?.antonyms.join(", ") ?? "";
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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = document.querySelector("#word-id").value;
  const word = document.querySelector("#word-input").value.trim();
  const definitions = splitDefinitions(document.querySelector("#definitions-input").value);

  if (!word || !definitions.length) return;

  const newEntry = {
    id: id || `${Date.now()}-${normalize(word).replace(/[^a-z0-9]+/g, "-")}`,
    word,
    definitions,
    synonyms: splitList(document.querySelector("#synonyms-input").value),
    antonyms: splitList(document.querySelector("#antonyms-input").value),
  };

  if (id) {
    words = words.map((entry) => (entry.id === id ? newEntry : entry));
  } else {
    words.push(newEntry);
  }

  saveWords();
  closeDialog();
  render();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

render();
