/* My Bookshelf — renderer */
const APP_VERSION = "1.0.7";
const STR = {
  id: {
    heroTitle: "Judul buku apa yang lagi kamu incar?",
    heroSub: "Tulis judul buku atau nama penulisnya, nanti dicarikan lengkap dengan foto sampul dan penjelasan sekilasnya, lalu disimpan jadi panel di rak buku kamu.",
    placeholder: "mis. Laut Bercerita, atau Tere Liye", search: "Cari", searching: "Mencari…",
    byTitle: "Berdasarkan judul", byAuthor: "Berdasarkan penulis",
    add: "+ Masuk wishlist", added: "Sudah di rak ✓", manualLink: "Bukunya nggak ada di hasil? Tambah manual",
    shelf: "Rak buku", all: "Semua", read: "Sudah dibaca", markRead: "Tandai baca", alreadyRead: "Sudah baca", markUnread: "Tandai belum dibaca",
    del: "Hapus", yesDelete: "Ya, hapus", cancel: "Batal", viewInfo: "Lihat info",
    preparing: "Menyiapkan…", notes: "catatan pribadi", empty: "Rakmu masih kosong. Cari buku pertamamu di atas ya.",
    emptyRead: "Belum ada buku yang ditandai sudah dibaca.",
    exportBtn: "Export", importBtn: "Import", settings: "Pengaturan", themeLabel: "Tema", langLabel: "Bahasa",
    publisher: "Penerbit", year: "Terbit pertama", pages: "Halaman", language: "Bahasa", isbn: "ISBN", pagesUnit: "halaman",
    summary: "Penjelasan sekilas", source: "Sumber", noSummary: "Penjelasan sekilas belum tersedia untuk buku ini.",
    addDesc: "Tambah deskripsi", editDesc: "Ubah deskripsi", deleteDesc: "Hapus deskripsi", writtenByYou: "Ditulis sendiri",
    descPlaceholder: "Tulis deskripsi buku ini dengan kata-katamu sendiri…",
    personalNotes: "Catatan pribadi", addNote: "Tambah catatan", saveNote: "Simpan catatan", emptyNotes: "Belum ada catatan. Kalau ada bagian yang kata-katanya bagus, simpan kutipannya di sini.",
    notePlaceholder: "Tulis kutipan atau bagian yang kata-katanya bagus…",
    page: "Halaman", line: "Baris", edit: "Ubah", save: "Simpan",
    uploadCover: "Upload cover", replaceCover: "Ganti cover",
    manualTitle: "Tambah manual", manualSub: "Sampul dan penjelasan sekilasnya tetap dicarikan.", title: "Judul", author: "Penulis",
    noResults: "Tidak ketemu. Coba kata lain, atau tambah manual.",
    exported: "Backup berhasil diexport.", importDone: (a, s) => `Import selesai: ${a} buku ditambahkan, ${s} dilewati (sudah ada, tidak diubah).`,
    importFail: "File import tidak bisa dibaca.", searchFail: "Pencarian gagal. Cek koneksi internetmu ya.",
    confirmDeleteBook: "Hapus buku ini dari rak?"
  },
  en: {
    heroTitle: "What book are you hunting for?",
    heroSub: "Type a book title or an author's name and we'll find it with its cover and a short summary, then save it as a panel on your bookshelf.",
    placeholder: "e.g. The Great Gatsby, or Tere Liye", search: "Search", searching: "Searching…",
    byTitle: "By title", byAuthor: "By author",
    add: "+ Add to wishlist", added: "On your shelf ✓", manualLink: "Can't find it in the results? Add manually",
    shelf: "Bookshelf", all: "All", read: "Already read", markRead: "Mark read", alreadyRead: "Already read", markUnread: "Mark as unread",
    del: "Delete", yesDelete: "Yes, remove", cancel: "Cancel", viewInfo: "View info",
    preparing: "Preparing…", notes: "personal notes", empty: "Your shelf is still empty. Search for your first book above.",
    emptyRead: "No books marked as already read yet.",
    exportBtn: "Export", importBtn: "Import", settings: "Settings", themeLabel: "Theme", langLabel: "Language",
    publisher: "Publisher", year: "First published", pages: "Pages", language: "Language", isbn: "ISBN", pagesUnit: "pages",
    summary: "At a glance", source: "Source", noSummary: "No summary available for this book yet.",
    addDesc: "Add description", editDesc: "Edit description", deleteDesc: "Delete description", writtenByYou: "Written by you",
    descPlaceholder: "Write a description of this book in your own words…",
    personalNotes: "Personal notes", addNote: "Add note", saveNote: "Save note", emptyNotes: "No notes yet. When a passage has beautiful words, save the quote here.",
    notePlaceholder: "Save a quote or a passage you loved…",
    page: "Page", line: "Line", edit: "Edit", save: "Save",
    uploadCover: "Upload cover", replaceCover: "Replace cover",
    manualTitle: "Add manually", manualSub: "We'll still look up its cover and summary.", title: "Title", author: "Author",
    noResults: "Nothing found. Try other words, or add it manually.",
    exported: "Backup exported.", importDone: (a, s) => `Import done: ${a} books added, ${s} skipped (already there, untouched).`,
    importFail: "That import file could not be read.", searchFail: "Search failed. Check your internet connection.",
    confirmDeleteBook: "Remove this book from your shelf?"
  }
};


/* Ikon monokrom (currentColor) — mengikuti warna teks, tidak pernah berwarna */
const ICON = {
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  bookBig: '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  upload: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"/><path d="m6 10 6-6 6 6"/><path d="M4 20h16"/></svg>',
  download: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="m6 10 6 6 6-6"/><path d="M4 20h16"/></svg>',
  info: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.5" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  quote: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
  bookPlus: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M15.5 7v6M12.5 10h6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};

let state = { books: [], lang: "id", theme: "dark" };
let filter = "all";
let confirmDeleteId = null;
let coverTargetId = null;
const $ = (id) => document.getElementById(id);
const t = () => STR[state.lang];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

async function persist() {
  try { await window.bookshelf.saveData(state); } catch (e) { /* abaikan */ }
}
function notice(msg) {
  const n = $("notice");
  n.textContent = msg;
  n.classList.remove("hidden");
  setTimeout(() => n.classList.add("hidden"), 6000);
}

/* ---------- tema & bahasa ---------- */
function applyPrefs() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.lang;
  $("themeSwitch").classList.toggle("right", state.theme === "dark");
  $("langSwitch").classList.toggle("right", state.lang === "en");
  const s = t();
  $("heroTitle").textContent = s.heroTitle;
  $("heroSub").textContent = s.heroSub;
  $("searchInput").placeholder = s.placeholder;
  $("searchBtn").innerHTML = ICON.search + "<span>" + s.search + "</span>";
  $("byTitleHead").textContent = s.byTitle;
  $("byAuthorHead").textContent = s.byAuthor;
  renderManualTexts();
  $("shelfTitle").textContent = s.shelf;
  $("exportBtn").innerHTML = ICON.download + "<span>" + s.exportBtn + "</span>";
  $("importBtn").innerHTML = ICON.upload + "<span>" + s.importBtn + "</span>";
  $("settingsTitle").textContent = s.settings;
  $("themeLabel").textContent = s.themeLabel;
  $("langLabel").textContent = s.langLabel;
  $("settingsBtn").setAttribute("aria-label", s.settings);
  $("settingsBtn").title = s.settings;
  $("appVersion").textContent = "My Bookshelf v" + APP_VERSION;
  renderShelf();
  showQuote(currentQuote(), false);
}
$("themeSwitch").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  persist(); applyPrefs();
});
$("langSwitch").addEventListener("click", () => {
  state.lang = state.lang === "id" ? "en" : "id";
  persist(); applyPrefs();
});

/* ---------- menu pengaturan (dropdown kanan atas) ---------- */
function setSettingsOpen(open) {
  $("settingsMenu").classList.toggle("open", open);
  $("settingsMenu").setAttribute("aria-hidden", String(!open));
  $("settingsBtn").setAttribute("aria-expanded", String(open));
  $("settingsBtn").classList.toggle("open", open);
}
$("settingsBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  setSettingsOpen(!$("settingsMenu").classList.contains("open"));
});
document.addEventListener("click", (e) => {
  if (!$("settingsMenu").contains(e.target)) setSettingsOpen(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setSettingsOpen(false);
});
$("exportBtn").addEventListener("click", () => setSettingsOpen(false));
$("importBtn").addEventListener("click", () => setSettingsOpen(false));

/* ---------- kutipan ---------- */
const QUOTE_MS = 5 * 60 * 1000;
function currentQuote() {
  const list = window.QUOTES[state.lang];
  const idx = Math.floor(Date.now() / QUOTE_MS) % list.length;
  return list[idx];
}
let shownQuote = null;
function showQuote(q, animate) {
  const box = $("quoteBox");
  const render = () => {
    shownQuote = q;
    $("quoteText").textContent = q.text;
    $("quoteAttr").innerHTML = `— ${esc(q.author)}, <i>${esc(q.book)}</i> ${ICON.info}`;
    box.classList.remove("fading");
  };
  if (!animate || !shownQuote) { render(); return; }
  box.classList.add("fading");
  setTimeout(render, 460);
}
setInterval(() => {
  const q = currentQuote();
  if (!shownQuote || q.text !== shownQuote.text) showQuote(q, true);
}, 15000);
let quoteLoading = false;
$("quoteAttr").addEventListener("click", async () => {
  if (!shownQuote || quoteLoading) return;
  quoteLoading = true;
  const q = shownQuote;
  const attr = $("quoteAttr");
  attr.classList.add("loading");
  attr.setAttribute("aria-busy", "true");
  attr.disabled = true;
  const spinner = document.createElement("span");
  spinner.className = "quote-spinner";
  spinner.setAttribute("aria-hidden", "true");
  attr.appendChild(spinner);
  try {
    const results = await searchOpenLibrary("title", q.book).catch(() => []);
    const match = results.find((r) => (r.author || "").toLowerCase().includes(q.author.split(" ").pop().toLowerCase())) || results[0];
    if (match) openInfo(match, false);
    else notice(t().noResults);
  } finally {
    quoteLoading = false;
    attr.classList.remove("loading");
    attr.removeAttribute("aria-busy");
    attr.disabled = false;
    spinner.remove();
  }
});

/* ---------- pencarian ---------- */
function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}
async function searchOpenLibrary(kind, query) {
  const param = kind === "title" ? "title" : "author";
  const url = `https://openlibrary.org/search.json?${param}=${encodeURIComponent(query)}&limit=12&fields=key,title,author_name,first_publish_year,number_of_pages_median,publisher,language,isbn,cover_i,subject,edition_key`;
  const res = await withTimeout(fetch(url), 12000);
  const data = await res.json();
  return (data.docs || []).map((d) => ({
    key: d.key || "",
    title: d.title || "",
    author: (d.author_name || []).join(", "),
    year: d.first_publish_year || null,
    pages: d.number_of_pages_median || null,
    publisher: (d.publisher || [])[0] || "",
    language: (d.language || [])[0] || "",
    isbn: (d.isbn || [])[0] || "",
    cover: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : "",
    subjects: (d.subject || []).slice(0, 6),
    editionKey: (d.edition_key || [])[0] || ""
  }));
}
async function coverFallback(book, siblings) {
  if (book.cover) return book.cover;
  // edisi lain buku yang sama
  const sib = (siblings || []).find((s) => s !== book && s.cover &&
    s.title.toLowerCase() === book.title.toLowerCase());
  if (sib) return sib.cover;
  if (book.isbn) {
    try {
      const res = await withTimeout(fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(book.isbn)}`), 6000);
      const data = await res.json();
      const img = data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail;
      if (img) return img.replace("http://", "https://");
    } catch (e) { /* lanjut placeholder */ }
    return `https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg?default=false`;
  }
  return "";
}
async function enrichCovers(list) {
  await Promise.all(list.map(async (b) => { b.cover = await coverFallback(b, list); }));
  return list;
}
function coverHtml(book, cls) {
  if (book.cover) return `<img class="${cls || ""}" src="${esc(book.cover)}" alt="" onerror="this.outerHTML=window.__ph()">`;
  return window.__ph(cls);
}
window.__ph = (cls) => `<div class="cover-ph ${cls || ""}">${ICON.bookBig}<small>×_×</small></div>`;

let lastResults = { byTitle: [], byAuthor: [] };
let lastQuery = "";
$("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = $("searchInput").value.trim();
  if (!q) return;
  lastQuery = q;
  $("searchBtn").innerHTML = ICON.search + "<span>" + t().searching + "</span>";
  try {
    const [byTitle, byAuthor] = await Promise.all([
      searchOpenLibrary("title", q), searchOpenLibrary("author", q)
    ]);
    lastResults = { byTitle: await enrichCovers(byTitle), byAuthor: await enrichCovers(byAuthor) };
    renderResults();
  } catch (err) {
    notice(t().searchFail);
  } finally {
    $("searchBtn").innerHTML = ICON.search + "<span>" + t().search + "</span>";
  }
});
function isOnShelf(book) {
  return state.books.some((b) => sameBook(b, book));
}
function normIsbn(s) { return String(s || "").replace(/[^0-9Xx]/g, "").toUpperCase(); }
function sameBook(a, b) {
  if (a.key && b.key && a.key === b.key) return true;
  const ia = normIsbn(a.isbn), ib = normIsbn(b.isbn);
  if (ia && ib && (ia === ib || ia.endsWith(ib.slice(-10)) || ib.endsWith(ia.slice(-10)))) return true;
  return a.title.trim().toLowerCase() === b.title.trim().toLowerCase() &&
    (a.author || "").trim().toLowerCase() === (b.author || "").trim().toLowerCase();
}
function resultCard(book, idx, col) {
  const meta = [book.year, book.pages ? book.pages + (state.lang === "id" ? " hlm" : " pp.") : "", book.publisher].filter(Boolean).join(" · ");
  const onShelf = isOnShelf(book);
  return `<div class="result-card" data-col="${col}" data-idx="${idx}" role="button" tabindex="0">
    ${coverHtml(book)}
    <div class="result-meta"><b>${esc(book.title)}</b><span>${esc(book.author)}</span><span>${esc(meta)}</span>
    <button class="primary add-btn" data-add="${col}:${idx}" ${onShelf ? "disabled" : ""}>${onShelf ? t().added : t().add}</button></div>
  </div>`;
}
function renderResults() {
  $("searchResults").classList.remove("hidden");
  closeManualForm();
  $("mTitle").value = lastQuery;
  $("mAuthor").value = "";
  $("byTitle").innerHTML = lastResults.byTitle.length
    ? lastResults.byTitle.map((b, i) => resultCard(b, i, "byTitle")).join("")
    : `<p class="muted">${t().noResults}</p>`;
  $("byAuthor").innerHTML = lastResults.byAuthor.length
    ? lastResults.byAuthor.map((b, i) => resultCard(b, i, "byAuthor")).join("")
    : `<p class="muted">${t().noResults}</p>`;
  document.querySelectorAll(".result-card").forEach((el) => {
    el.addEventListener("click", (ev) => {
      const book = lastResults[el.dataset.col][Number(el.dataset.idx)];
      if (ev.target.closest("[data-add]")) { addBook(book); return; }
      openInfo(book, false);
    });
  });
}

/* ---------- rak ---------- */
async function addBook(found) {
  if (isOnShelf(found)) return;
  const book = {
    id: uid(), key: found.key || "", title: found.title, author: found.author || "",
    year: found.year || null, pages: found.pages || null, publisher: found.publisher || "",
    language: found.language || "", isbn: found.isbn || "", cover: found.cover || "", editionKey: found.editionKey || "",
    coverUploaded: false, manual: !!found.manual, summary: found.summary || "", summarySource: found.summarySource || "", summaryFallback: !!found.summaryFallback, summaryUserWritten: !!found.summaryUserWritten, subjects: found.subjects || [],
    read: false, addedAt: new Date().toISOString(), note: "", notes: [], preparing: !found.summary || !!found.summaryFallback
  };
  state.books.unshift(book);
  await persist();
  renderShelf(); renderResults();
  prepareBook(book); // latar belakang, tidak menahan UI
}
/* ---------- penjelasan sekilas: rantai sumber katalog ----------
   Urutan: deskripsi work Open Library -> deskripsi edisi (edition_key / ISBN)
   -> edisi-edisi lain work yang sama -> Google Books (ISBN, lalu judul+penulis,
   utamakan bahasa aktif) -> work lain judul+penulis sama -> subjek (terakhir).
   Teks selalu dari katalog, tidak pernah dikarang. */
function cleanSummary(raw) {
  if (!raw) return "";
  let text = String(raw);
  try {
    const doc = new DOMParser().parseFromString(text, "text/html");
    text = doc.body ? doc.body.textContent : text;
  } catch (e) { text = text.replace(/<[^>]*>/g, " "); }
  text = text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")          // tautan markdown -> teksnya
    .replace(/https?:\/\/\S+/g, "")                    // URL telanjang
    .replace(/^\s*(source|sumber)\s*:.*$/gim, "")      // baris atribusi katalog
    .replace(/\s+/g, " ").trim();
  if (text.length > 700) {
    const cut = text.slice(0, 700);
    const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
    text = (end > 300 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(" "))) + " …";
  }
  return text;
}
async function fetchJson(url, ms) {
  return withTimeout((async () => {
    const res = await fetch(url);
    if (!res.ok) throw new Error("http " + res.status);
    return res.json();
  })(), ms || 8000);
}
function olDesc(data) {
  if (!data) return "";
  const d = typeof data.description === "string" ? data.description : data.description?.value;
  return cleanSummary(d);
}
function firstTruthy(promises) {
  return new Promise((resolve) => {
    let pending = promises.length;
    if (!pending) return resolve(null);
    for (const pr of promises) {
      Promise.resolve(pr).then((v) => {
        if (v) resolve(v);
        else if (--pending === 0) resolve(null);
      }).catch(() => { if (--pending === 0) resolve(null); });
    }
  });
}
async function summaryFromOpenLibrary(book) {
  const hadKey = !!book.key;
  const tasks = [];
  // deskripsi work + edisi dicari paralel (dulu sekuensial, bisa >60 dtk)
  if (book.key) tasks.push(fetchJson(`https://openlibrary.org${book.key}.json`).then(olDesc).catch(() => ""));
  const editionUrls = [];
  if (book.editionKey) editionUrls.push(`https://openlibrary.org/books/${book.editionKey}.json`);
  if (book.isbn) editionUrls.push(`https://openlibrary.org/isbn/${encodeURIComponent(normIsbn(book.isbn))}.json`);
  for (const url of editionUrls) {
    tasks.push(fetchJson(url).then((data) => {
      if (!book.key && data.works?.[0]?.key) book.key = data.works[0].key;
      return olDesc(data);
    }).catch(() => ""));
  }
  const firstText = await firstTruthy(tasks);
  if (firstText) return { text: firstText, source: "Open Library" };
  // work baru ketemu dari edisi di atas: coba deskripsinya (sekali saja)
  if (book.key && !hadKey) {
    try {
      const text = olDesc(await fetchJson(`https://openlibrary.org${book.key}.json`));
      if (text) return { text, source: "Open Library" };
    } catch (e) { /* lanjut */ }
  }
  // edisi-edisi lain dari work yang sama
  if (book.key) {
    try {
      const data = await fetchJson(`https://openlibrary.org${book.key}/editions.json?limit=10`);
      for (const ed of data.entries || []) {
        const text = olDesc(ed);
        if (text) return { text, source: "Open Library" };
      }
    } catch (e) { /* lanjut */ }
  }
  return null;
}
function normTitle(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
async function googleBooksQuery(q, langRestrict) {
  let url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=8&printType=books`;
  if (langRestrict) url += `&langRestrict=${langRestrict}`;
  const data = await fetchJson(url, 8000);
  return (data.items || []).map((it) => it.volumeInfo || {}).filter((v) => v.description);
}
async function summaryFromGoogleBooks(book) {
  const wantLang = state.lang === "id" ? "id" : "en";
  const queries = [];
  if (book.isbn) queries.push({ q: "isbn:" + normIsbn(book.isbn), lang: "" });
  const titleQ = `intitle:"${book.title}"` + (book.author ? ` inauthor:"${book.author.split(",")[0].trim()}"` : "");
  if (state.lang === "id") queries.push({ q: titleQ, lang: "id" }); // utamakan sumber Indonesia
  queries.push({ q: titleQ, lang: "" });
  const bookTitle = normTitle(book.title);
  for (const { q, lang } of queries) {
    try {
      const items = await googleBooksQuery(q, lang);
      if (!items.length) continue;
      const scored = items.map((v) => {
        const vt = normTitle(v.title);
        let score = 0;
        if (vt === bookTitle) score += 4;
        else if (vt && (bookTitle.includes(vt) || vt.includes(bookTitle))) score += 2;
        if (v.language === wantLang) score += 2;
        if ((v.industryIdentifiers || []).some((x) => normIsbn(x.identifier) === normIsbn(book.isbn) && book.isbn)) score += 4;
        return { v, score };
      }).sort((a, b) => b.score - a.score);
      const best = scored[0];
      // hasil judul+penulis harus cukup mirip; hasil ISBN selalu diterima
      if (q.startsWith("isbn:") || best.score >= 2) {
        const text = cleanSummary(best.v.description);
        if (text) return { text, source: "Google Books" };
      }
    } catch (e) { /* 429/gagal: lanjut sumber berikutnya */ }
  }
  return null;
}
async function summaryFromOtherWorks(book) {
  // work lain dengan judul sama + penulis sama (edisi/terjemahan lain)
  try {
    const results = await searchOpenLibrary("title", book.title);
    const surname = (book.author || "").split(",")[0].trim().split(" ").pop().toLowerCase();
    const seen = new Set([book.key]);
    let tried = 0;
    for (const r of results) {
      if (!r.key || seen.has(r.key) || tried >= 3) continue;
      if (normTitle(r.title) !== normTitle(book.title)) continue;
      if (surname && !(r.author || "").toLowerCase().includes(surname)) continue;
      seen.add(r.key); tried++;
      try {
        const text = olDesc(await fetchJson(`https://openlibrary.org${r.key}.json`));
        if (text) return { text, source: "Open Library" };
      } catch (e) { /* lanjut */ }
    }
  } catch (e) { /* abaikan */ }
  return null;
}
async function fetchSummary(book) {
  // Open Library + Google Books paralel; work lain hanya kalau keduanya kosong.
  // Batas total 25 dtk: apa pun yang terjadi, "Menyiapkan…" tidak pernah macet.
  const chain = (async () => {
    const found = await firstTruthy([
      summaryFromOpenLibrary(book).catch(() => null),
      summaryFromGoogleBooks(book).catch(() => null)
    ]);
    return found || summaryFromOtherWorks(book).catch(() => null);
  })();
  return withTimeout(chain, 25000).catch(() => null);
}
function isFallbackSummary(book) {
  return !!book.summaryFallback ||
    /^(Buku ini membahas:|This book covers:)/.test(book.summary || "");
}
function needsSummary(book) { return !book.summaryUserWritten && (!book.summary || isFallbackSummary(book)); }
function summarySourceLabel(book) { return book.summaryUserWritten ? t().writtenByYou : (book.summarySource || ""); }
const summaryInFlight = new Map();
const summaryLastTry = new Map();
async function prepareBook(book, force) {
  const flightKey = book.id || (book.key + "|" + book.title);
  if (summaryInFlight.has(flightKey)) {
    // job lama masih jalan: pastikan modal yang sekarang terbuka tetap
    // ter-update saat job itu selesai (mis. info ditutup lalu dibuka lagi)
    const job = summaryInFlight.get(flightKey);
    job.then(() => updateInfoSummary(book)).catch(() => {});
    return job;
  }
  if (!force && Date.now() - (summaryLastTry.get(flightKey) || 0) < 20000) {
    // Throttle: jangan biarkan modal macet di "Menyiapkan…" — tampilkan
    // hasil yang ada sekarang (ringkasan / fallback subjek / belum tersedia).
    book.preparing = false;
    updateInfoSummary(book);
    return;
  }
  summaryLastTry.set(flightKey, Date.now());
  const job = (async () => {
    try {
      const [, found] = await Promise.all([
        (async () => { if (!book.cover) book.cover = await withTimeout(coverFallback(book, []), 8000).catch(() => book.cover || ""); })(),
        needsSummary(book) ? fetchSummary(book) : Promise.resolve(null)
      ]);
      if (found && !book.summaryUserWritten) {
        book.summary = found.text;
        book.summarySource = found.source;
        book.summaryFallback = false;
      } else if (!book.summary && !book.summaryUserWritten && book.subjects?.length) {
        // jalan terakhir saja, ditandai fallback supaya bisa diganti hasil nyata nanti
        book.summary = (state.lang === "id" ? "Buku ini membahas: " : "This book covers: ") + book.subjects.slice(0, 6).join(", ") + ".";
        book.summarySource = "Open Library";
        book.summaryFallback = true;
      }
    } catch (e) { /* tetap tersimpan, dicoba lagi saat info dibuka */ }
    finally {
      book.preparing = false;
      try {
        if (book.id && state.books.some((b) => b.id === book.id)) await persist();
        renderShelf();
      } catch (e) { /* UI modal tetap harus ter-update di bawah */ }
      updateInfoSummary(book);
    }
  })();
  summaryInFlight.set(flightKey, job);
  try { await job; } finally { summaryInFlight.delete(flightKey); }
}
let openInfoBook = null;
function updateInfoSummary(book) {
  const el = $("infoSummary");
  if (!el) return;
  const sameBook = openInfoBook === book ||
    (openInfoBook && book.key && openInfoBook.key === book.key) ||
    el.dataset.book === (book.id || book.title);
  if (!sameBook) return;
  el.textContent = book.summary || t().noSummary;
  const src = $("infoSummarySource");
  const label = summarySourceLabel(book);
  if (src) {
    src.textContent = label ? `${t().source}: ${label}` : "";
    src.classList.toggle("hidden", !label);
  }
  // katalog datang saat info terbuka: tombol tambah deskripsi tidak perlu lagi
  // (kecuali form sedang dibuka/diketik user)
  const editor = $("descEditor");
  const form = $("descForm");
  if (editor && book.id && (!form || form.classList.contains("hidden"))) {
    editor.innerHTML = descEditorHtml(book);
    wireDescEditor(book);
  }
}
function renderShelf() {
  const s = t();
  const readCount = state.books.filter((b) => b.read).length;
  $("tabAll").textContent = `${s.all} · ${state.books.length}`;
  $("tabRead").textContent = `${s.read} · ${readCount}`;
  $("tabAll").classList.toggle("active", filter === "all");
  $("tabRead").classList.toggle("active", filter === "read");
  const list = filter === "read" ? state.books.filter((b) => b.read) : state.books;
  $("emptyShelf").textContent = filter === "read" ? s.emptyRead : s.empty;
  $("emptyShelf").classList.toggle("hidden", list.length > 0);
  $("shelfGrid").innerHTML = list.map((b) => {
    const meta = [b.year, b.pages ? b.pages + (state.lang === "id" ? " hlm" : " pp.") : "", b.publisher].filter(Boolean).join(" · ");
    const confirming = confirmDeleteId === b.id;
    return `<article class="card" data-id="${b.id}">
      <div class="cover-wrap">${coverHtml(b, "cover")}
        ${b.read ? `<span class="read-pill">${ICON.check}<span>${s.read}</span></span>` : ""}
        ${b.preparing ? `<span class="prep-pill"${b.read ? ' style="top:44px"' : ""}>${s.preparing}</span>` : ""}
        <span class="info-pill">${ICON.info}<span>${s.viewInfo}</span></span></div>
      <div class="card-body"><b>${esc(b.title)}</b><span>${esc(b.author)}</span><span>${esc(meta)}</span>
        ${b.notes?.length ? `<span>❝ ${b.notes.length} ${s.notes}</span>` : ""}
        ${!b.cover ? `<div class="row-btns"><button class="small-btn" data-upload="${b.id}">${ICON.upload}<span>${s.uploadCover}</span></button></div>` : ""}
        ${confirming
          ? `<div class="confirm-row"><button class="yes" data-del-yes="${b.id}">${s.yesDelete}</button><button data-del-no="1">${s.cancel}</button></div>`
          : `<div class="card-actions"><button class="${b.read ? "done" : ""}" data-toggle-read="${b.id}">${b.read ? ICON.check + "<span>" + s.alreadyRead + "</span>" : ICON.book + "<span>" + s.markRead + "</span>"}</button><button class="del" data-del="${b.id}" aria-label="${s.del}">${ICON.trash}</button></div>`}
      </div></article>`;
  }).join("");
  document.querySelectorAll(".card").forEach((el) => {
    el.addEventListener("click", (ev) => {
      const id = el.dataset.id;
      const book = state.books.find((b) => b.id === id);
      if (ev.target.closest("[data-toggle-read]")) { book.read = !book.read; persist(); renderShelf(); return; }
      if (ev.target.closest("[data-del]")) { confirmDeleteId = id; renderShelf(); return; }
      if (ev.target.closest("[data-del-yes]")) {
        state.books = state.books.filter((b) => b.id !== id);
        confirmDeleteId = null; persist(); renderShelf(); return;
      }
      if (ev.target.closest("[data-del-no]")) { confirmDeleteId = null; renderShelf(); return; }
      if (ev.target.closest("[data-upload]")) { coverTargetId = id; $("coverFile").click(); return; }
      openInfo(book, true);
    });
  });
}
$("tabAll").addEventListener("click", () => { filter = "all"; renderShelf(); });
$("tabRead").addEventListener("click", () => { filter = "read"; renderShelf(); });

$("coverFile").addEventListener("change", () => {
  const file = $("coverFile").files[0];
  if (!file || !coverTargetId) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 480 / img.width);
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const book = state.books.find((b) => b.id === coverTargetId);
      if (book) {
        book.cover = canvas.toDataURL("image/jpeg", 0.85);
        book.coverUploaded = true;
        await persist(); renderShelf();
        if (!$("modalBackdrop").classList.contains("hidden")) openInfo(book, true);
      }
      $("coverFile").value = "";
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

/* ---------- info buku ---------- */
/* Kunci scroll halaman utama selama popup terbuka: latar tidak ikut
   scroll, sheet info tetap scroll sendiri di dalamnya. Lebar scrollbar
   dikompensasi padding kanan body supaya layout tidak bergeser. */
let scrollLocked = false;
function lockScroll() {
  if (scrollLocked) return;
  scrollLocked = true;
  const bar = window.innerWidth - document.documentElement.clientWidth;
  if (bar > 0) document.body.style.paddingRight = bar + "px";
  document.documentElement.classList.add("modal-open");
  document.body.classList.add("modal-open");
}
function unlockScroll() {
  if (!scrollLocked) return;
  scrollLocked = false;
  document.documentElement.classList.remove("modal-open");
  document.body.classList.remove("modal-open");
  document.body.style.paddingRight = "";
}
function openModal(html) {
  $("modalBody").innerHTML = html;
  $("modalBackdrop").classList.remove("hidden");
  lockScroll();
}
function closeModal() {
  $("modalBackdrop").classList.add("hidden");
  openInfoBook = null;
  unlockScroll();
}
$("modalClose").addEventListener("click", closeModal);
$("modalBackdrop").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeModal(); });

function languageName(code) {
  const names = {
    id: { eng: "Inggris", ind: "Indonesia", spa: "Spanyol", fra: "Prancis", deu: "Jerman", ger: "Jerman", fre: "Prancis", chi: "Mandarin", dut: "Belanda", per: "Persia", cze: "Ceko", gre: "Yunani", nld: "Belanda", jpn: "Jepang", ara: "Arab", zho: "Mandarin", kor: "Korea", por: "Portugis", ita: "Italia", rus: "Rusia", lat: "Latin", tur: "Turki", hin: "Hindi", vie: "Vietnam", tha: "Thailand", msa: "Melayu", fil: "Filipina", ces: "Ceko", pol: "Polandia", ukr: "Ukraina", heb: "Ibrani", ell: "Yunani", fin: "Finlandia", swe: "Swedia", dan: "Denmark", nor: "Norwegia" },
    en: { eng: "English", ind: "Indonesian", spa: "Spanish", fra: "French", deu: "German", ger: "German", fre: "French", chi: "Chinese", dut: "Dutch", per: "Persian", cze: "Czech", gre: "Greek", nld: "Dutch", jpn: "Japanese", ara: "Arabic", zho: "Chinese", kor: "Korean", por: "Portuguese", ita: "Italian", rus: "Russian", lat: "Latin", tur: "Turkish", hin: "Hindi", vie: "Vietnamese", tha: "Thai", msa: "Malay", fil: "Filipino", ces: "Czech", pol: "Polish", ukr: "Ukrainian", heb: "Hebrew", ell: "Greek", fin: "Finnish", swe: "Swedish", dan: "Danish", nor: "Norwegian" }
  };
  const c = String(code || "").toLowerCase();
  return names[state.lang][c] || code || "";
}
function openInfo(book, onShelf) {
  openInfoBook = book;
  const s = t();
  const details = [
    [s.publisher, book.publisher], [s.year, book.year], [s.pages, book.pages ? `${book.pages} ${s.pagesUnit}` : ""],
    [s.language, languageName(book.language)], [s.isbn, book.isbn]
  ].filter(([, v]) => v);
  openModal(`
    <div class="info-head">${coverHtml(book)}
      <div><h2 style="margin:4px 0">${esc(book.title)}</h2>
      <p class="muted" style="margin:2px 0">${esc(book.author)}</p>
      ${book.subjects?.length ? `<div class="chips">${book.subjects.slice(0, 6).map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
      ${onShelf && book.read ? `<span class="read-badge">${s.read}</span>` : ""}
      <div class="row-btns">
        ${onShelf
          ? `<button class="small-btn" id="infoUpload">${ICON.upload}<span>${book.cover ? s.replaceCover : s.uploadCover}</span></button>`
          : `<button class="primary" id="infoAdd" ${isOnShelf(book) ? "disabled" : ""}>${isOnShelf(book) ? s.added : s.add}</button>`}
      </div></div>
    </div>
    <h3>${s.summary}</h3>
    <p class="summary-text" id="infoSummary" data-book="${esc(book.id || book.title)}">${book.preparing && needsSummary(book) ? s.preparing : esc(book.summary || s.noSummary)}</p>
    <p class="muted source-line${summarySourceLabel(book) ? "" : " hidden"}" id="infoSummarySource">${summarySourceLabel(book) ? `${s.source}: ${esc(summarySourceLabel(book))}` : ""}</p>
    ${onShelf ? `<div class="desc-editor" id="descEditor">${descEditorHtml(book)}</div>` : ""}
    <div class="detail-grid">${details.map(([k, v]) => `<div><small>${k}</small><span>${esc(v)}</span></div>`).join("")}</div>
    ${onShelf ? notesHtml(book) + `
    <div class="info-actions" id="infoActions">
      <button class="info-action-main" id="infoToggleRead">${ICON.book}<span>${book.read ? s.markUnread : s.markRead}</span></button>
      <button class="info-action-del" id="infoDelete">${ICON.trash}<span>${s.del}</span></button>
    </div>
    <div class="info-confirm hidden" id="infoConfirm">
      <span>${s.confirmDeleteBook}</span>
      <div class="row-btns">
        <button class="small-btn danger" id="infoDeleteYes">${s.yesDelete}</button>
        <button class="small-btn" id="infoDeleteNo">${s.cancel}</button>
      </div>
    </div>` : ""}
  `);
  if (onShelf) {
    $("infoToggleRead").addEventListener("click", () => { book.read = !book.read; persist(); renderShelf(); openInfo(book, true); });
    $("infoUpload").addEventListener("click", () => { coverTargetId = book.id; $("coverFile").click(); });
    $("infoDelete").addEventListener("click", () => { $("infoConfirm").classList.remove("hidden"); });
    $("infoDeleteNo").addEventListener("click", () => { $("infoConfirm").classList.add("hidden"); });
    $("infoDeleteYes").addEventListener("click", async () => {
      state.books = state.books.filter((b) => b.id !== book.id);
      await persist(); renderShelf(); closeModal();
    });
    wireDescEditor(book);
    wireNotes(book);
  } else {
    const btn = $("infoAdd");
    if (btn) btn.addEventListener("click", async () => { await addBook(book); closeModal(); });
  }
  if (needsSummary(book)) {
    book.preparing = true;
    const el = $("infoSummary");
    if (el && !book.summary) el.textContent = s.preparing;
    // Klik eksplisit (kutipan/hasil pencarian) selalu mencoba fetch;
    // buku rak memakai throttle tapi modal tetap ter-update (lihat prepareBook).
    prepareBook(book, !onShelf);
  }
}

/* ---------- deskripsi ditulis sendiri ----------
   Buku tambahan manual sering tidak ada di katalog, jadi penjelasan
   sekilasnya bisa ditulis user sendiri. Tampil untuk buku di rak yang
   belum punya penjelasan katalog (atau yang deskripsinya tulisan sendiri).
   Deskripsi user tidak pernah ditimpa hasil katalog. */
function canWriteDesc(book) {
  return !!book.summaryUserWritten || !book.summary || isFallbackSummary(book);
}
function descEditorHtml(book) {
  const s = t();
  if (!canWriteDesc(book)) return "";
  const btns = book.summaryUserWritten
    ? `<button class="small-btn" id="descEdit"><span>${s.editDesc}</span></button>
       <button class="small-btn danger" id="descDelete">${s.deleteDesc}</button>`
    : `<button class="small-btn" id="descEdit">${ICON.plus}<span>${s.addDesc}</span></button>`;
  return `<div class="row-btns desc-btns">${btns}</div>
    <div class="desc-form hidden" id="descForm">
      <textarea id="descText" rows="4" placeholder="${s.descPlaceholder}">${book.summaryUserWritten ? esc(book.summary) : ""}</textarea>
      <div class="row-btns">
        <button class="primary" id="descSave">${s.save}</button>
        <button class="small-btn" id="descCancel">${s.cancel}</button>
      </div>
    </div>`;
}
function wireDescEditor(book) {
  const editBtn = $("descEdit");
  if (!editBtn) return;
  const form = $("descForm");
  editBtn.addEventListener("click", () => {
    form.classList.toggle("hidden");
    if (!form.classList.contains("hidden")) $("descText").focus();
  });
  $("descCancel").addEventListener("click", () => form.classList.add("hidden"));
  $("descSave").addEventListener("click", async () => {
    const text = $("descText").value.trim();
    if (!text) { $("descText").focus(); return; }
    book.summary = text;
    book.summaryUserWritten = true;
    book.summaryFallback = false;
    book.summarySource = "";
    book.preparing = false;
    await persist(); renderShelf(); openInfo(book, true);
  });
  const delBtn = $("descDelete");
  if (delBtn) delBtn.addEventListener("click", async () => {
    book.summary = "";
    book.summaryUserWritten = false;
    book.summarySource = "";
    await persist(); renderShelf(); openInfo(book, true);
    prepareBook(book, true); // cari lagi ke katalog, abaikan throttle
  });
}
function notesHtml(book) {
  const s = t();
  const notes = (book.notes || []).map((n) => `
    <div class="note" data-note="${n.id}">
      <div class="note-text">${esc(n.text)}</div>
      <div class="chips">
        ${n.page ? `<span class="chip">${s.page}: ${esc(n.page)}</span>` : ""}
        ${n.line ? `<span class="chip">${s.line}: ${esc(n.line)}</span>` : ""}
        <span class="chip">${new Date(n.createdAt).toLocaleDateString(state.lang === "id" ? "id-ID" : "en-US")}</span>
      </div>
      <div class="row-btns note-btns">
        <button class="small-btn" data-note-edit="${n.id}">${s.edit}</button>
        <button class="small-btn danger" data-note-del="${n.id}">${s.del}</button>
      </div>
    </div>`).join("");
  return `<section class="notes-section">
    <div class="notes-head">
      <h3>${ICON.quote}<span>${s.personalNotes}</span></h3>
      <button class="small-btn add-note-btn" id="noteToggle">${ICON.plus}<span>${s.addNote}</span></button>
    </div>
    ${notes || `<p class="muted notes-empty">${s.emptyNotes}</p>`}
    <div class="note-form hidden" id="noteForm">
      <textarea id="noteText" rows="3" placeholder="${s.notePlaceholder}"></textarea>
      <div class="field-row">
        <div><label>${s.page}</label><input class="field" id="notePage" type="text"></div>
        <div><label>${s.line}</label><input class="field" id="noteLine" type="text"></div>
      </div>
      <div class="row-btns">
        <button class="primary" id="noteSave">${s.saveNote}</button>
        <button class="small-btn" id="noteCancel">${s.cancel}</button>
      </div>
    </div>
  </section>`;
}
function wireNotes(book) {
  let editingId = null;
  const form = $("noteForm");
  const openForm = () => { form.classList.remove("hidden"); $("noteText").focus(); };
  const closeForm = () => {
    form.classList.add("hidden"); editingId = null;
    $("noteText").value = ""; $("notePage").value = ""; $("noteLine").value = "";
    $("noteSave").textContent = t().saveNote;
  };
  $("noteToggle").addEventListener("click", () => {
    if (form.classList.contains("hidden")) { editingId = null; openForm(); } else closeForm();
  });
  $("noteCancel").addEventListener("click", closeForm);
  $("noteSave").addEventListener("click", async () => {
    const text = $("noteText").value.trim();
    if (!text) return;
    book.notes = book.notes || [];
    if (editingId) {
      const n = book.notes.find((x) => x.id === editingId);
      if (n) { n.text = text; n.page = $("notePage").value.trim(); n.line = $("noteLine").value.trim(); }
    } else {
      book.notes.push({ id: uid(), text, page: $("notePage").value.trim(), line: $("noteLine").value.trim(), createdAt: new Date().toISOString() });
    }
    await persist(); renderShelf(); openInfo(book, true);
  });
  document.querySelectorAll("[data-note-del]").forEach((btn) => btn.addEventListener("click", async () => {
    book.notes = book.notes.filter((n) => n.id !== btn.dataset.noteDel);
    await persist(); renderShelf(); openInfo(book, true);
  }));
  document.querySelectorAll("[data-note-edit]").forEach((btn) => btn.addEventListener("click", () => {
    const n = book.notes.find((x) => x.id === btn.dataset.noteEdit);
    if (!n) return;
    editingId = n.id;
    $("noteText").value = n.text; $("notePage").value = n.page || ""; $("noteLine").value = n.line || "";
    $("noteSave").textContent = t().save;
    openForm();
  }));
}

/* ---------- tambah manual: inline di bawah hasil, persis Space ----------
   Tidak ada tombol di bawah kutipan dan tidak ada popup. Setelah mencari,
   di bawah hasil ada tautan "Bukunya nggak ada di hasil? Tambah manual";
   klik membuka form inline (judul terisi kata pencarian). */
function renderManualTexts() {
  const s = t();
  $("manualToggle").innerHTML = ICON.bookPlus + "<span>" + esc(s.manualLink) + "</span>";
  $("manualHead").textContent = s.manualTitle;
  $("manualSub").textContent = s.manualSub;
  $("mTitle").placeholder = s.title;
  $("mAuthor").placeholder = s.author;
  $("mSave").textContent = s.add;
  $("mCancel").textContent = s.cancel;
}
function closeManualForm() {
  $("manualForm").classList.add("hidden");
  $("manualToggle").classList.remove("hidden");
}
$("manualToggle").addEventListener("click", () => {
  $("manualToggle").classList.add("hidden");
  $("manualForm").classList.remove("hidden");
  if (!$("mTitle").value) $("mTitle").value = lastQuery;
  $("mAuthor").focus();
});
$("mCancel").addEventListener("click", closeManualForm);
async function saveManual() {
  const title = $("mTitle").value.trim();
  if (!title) { $("mTitle").focus(); return; }
  await addBook({ title, author: $("mAuthor").value.trim(), manual: true });
  closeManualForm();
}
$("mSave").addEventListener("click", saveManual);
[$("mTitle"), $("mAuthor")].forEach((el) => el.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); saveManual(); }
}));

/* ---------- export / import ---------- */
$("exportBtn").addEventListener("click", async () => {
  const payload = {
    app: "my-bookshelf", version: 1, exportedAt: new Date().toISOString(),
    lang: state.lang, theme: state.theme,
    books: state.books.map(({ preparing, ...b }) => b)
  };
  const res = await window.bookshelf.exportFile(JSON.stringify(payload, null, 2));
  if (res.saved) notice(t().exported);
});
$("importBtn").addEventListener("click", async () => {
  const res = await window.bookshelf.importFile();
  if (!res.opened) return;
  try {
    const data = JSON.parse(res.text);
    const incoming = Array.isArray(data.books) ? data.books : [];
    let added = 0, skipped = 0;
    for (const b of incoming) {
      if (!b.title || state.books.some((x) => sameBook(x, b))) { skipped++; continue; }
      state.books.push({ ...b, id: b.id || uid(), notes: b.notes || [], preparing: false });
      added++;
    }
    // bahasa/tema dari file hanya dipakai kalau rak masih kosong sebelumnya
    if (state.books.length === added) {
      if (data.lang) state.lang = data.lang;
      if (data.theme) state.theme = data.theme;
    }
    await persist(); applyPrefs();
    notice(t().importDone(added, skipped));
  } catch (e) {
    notice(t().importFail);
  }
});

/* ---------- mulai ---------- */
(async () => {
  const saved = await window.bookshelf.loadData().catch(() => null);
  if (saved && Array.isArray(saved.books)) {
    state = { books: saved.books, lang: saved.lang || "id", theme: saved.theme || "dark" };
    state.books.forEach((b) => { b.preparing = false; });
  }
  applyPrefs();
})();
