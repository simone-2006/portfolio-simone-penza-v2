# Portfolio, direzione "Cursore" — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rifare la home del portfolio secondo la direzione B: nome grande con cursore, riga di stato, nastro delle tecnologie, indice dei progetti con anteprima, percorso su due colonne, senza form e senza FAQ visibili.

**Architecture:** SPA React esistente, una sola pagina a sezioni. Si sostituiscono i componenti di sezione (`AboutMe`, `Skills`, `Experience`, `Contatti`) e se ne aggiungono di piccoli in `src/components/ui/`. I dati restano in `src/data/site.js`. Nessun test runner nel repo: i test sono controlli Playwright in `scripts/smoke.mjs` contro `vite preview`.

**Tech Stack:** React 19, Vite, Tailwind 4 (`@theme` in `src/index.css`), `motion/react`, `lucide-react`, `react-icons`. Playwright preinstallato nell'ambiente (non aggiunto a `package.json`).

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-direzione-cursore-design.md`

## Global Constraints

- Nessuna dipendenza runtime nuova; `@emailjs/browser` viene rimossa.
- Solo token del DS: classi Tailwind `primary`, `secondary`, `highlight`, `text`, `text-secondary`, `muted`, `accent`, `accent-secondary`, `border-color`, `surface`. Nessun colore scritto a mano, nessuna ombra, raggio `rounded` (0.25rem) o `rounded-full`.
- Titoli `font-serif` 600, resto `font-sans`. Testi in italiano, tono diretto, nessuna emoji.
- Tema chiaro e scuro funzionanti; focus visibile `outline-2 outline-accent-secondary` con offset.
- `prefers-reduced-motion`: cursore e nastro fermi.
- Gli id di sezione restano `about`, `skills`, `experience`, `contacts`.
- `accent-secondary` non va usato come testo su `highlight` o `secondary` (contrasto sotto 4.5:1 nel DS).
- `npm run build` e `npm run lint` senza nuovi errori; nessuno scroll orizzontale a 375, 768, 1280px.

## Review Focus

1. Utente solo tastiera nell'indice progetti: Tab su ogni riga aggiorna l'anteprima (desktop) o la espande (mobile), con focus visibile. → test `index-keyboard` (Task 6).
2. Telefono 360px: "Simone Penza" va su due righe senza uscire dallo schermo; la riga di stato non crea scroll orizzontale. → test `no-overflow` a 360px (Task 1) e `hero-wrap` (Task 4).
3. Progetto senza screenshot (6 su 11): anteprima tipografica, nessuna immagine rotta. → test `preview-fallback` (Task 6).
4. Tema scuro: riga attiva dell'indice leggibile (niente `accent-secondary` su `highlight`). → test `index-dark-contrast` (Task 6).
5. Link vecchi: `/#faq` e `/#skills` aprono la pagina senza errori in console. → test `old-hashes` (Task 3).

---

### Task 1: Banco di prova Playwright

**Files:**
- Create: `scripts/smoke.mjs`

**Interfaces:**
- Produces: `node scripts/smoke.mjs [nome...]` esegue i controlli indicati (tutti se nessun nome) contro `dist/` servita con `vite preview --port 4317`; esce con codice 1 se uno fallisce. I controlli sono registrati con `check(name, async ({ page, open }) => {...})`, dove `open(path = "/", { width = 1280, theme = "light", reducedMotion = "no-preference" })` apre una pagina nuova, imposta `localStorage.theme` prima del caricamento e restituisce la `page`. Ogni pagina raccoglie gli errori di console in `page.errors` (array).

- [ ] **Step 1: Scrivi `scripts/smoke.mjs` con due controlli**
  - `loads`: a 1280px `page.errors` è vuoto e `#about` esiste.
  - `no-overflow`: per larghezze 360, 768, 1280 e temi light/dark, `document.documentElement.scrollWidth <= window.innerWidth`.
  Commento in testa: richiede Playwright installato, esegue `npx vite preview` da sé, prima serve `npm run build`.
- [ ] **Step 2: Esegui** `npm run build && node scripts/smoke.mjs` → atteso: `loads ok`, `no-overflow ok`.
- [ ] **Step 3: Commit** `git add scripts/smoke.mjs && git commit -m "Aggiunge controlli Playwright per il portfolio"`

### Task 2: Via il form contatti

**Files:**
- Delete: `src/components/ui/ContactForm.jsx`, `.env.example`
- Modify: `src/components/layout/Contatti.jsx`, `src/components/layout/Privacy.jsx`, `package.json` (+ `package-lock.json` via `npm uninstall @emailjs/browser`), `src/data/site.js` (FAQ "Come contattarmi?"), `index.html` (FAQ statica e JSON-LD: "o dal form nella sezione Contatti" → "o dalla sezione Contatti"), `public/index.md:70`, `README.md` (righe 14, 27, 57)
- Test: `scripts/smoke.mjs`

- [ ] **Step 1: Test `no-form`**: in `#contacts` nessun elemento `form`, `input`, `textarea`; esiste `a[href^="mailto:"]` e `a[href$=".pdf"]`. Test `privacy-no-form`: aprendo `/#privacy`, il testo di `#privacy` non contiene "EmailJS" né "Form contatti".
- [ ] **Step 2: Esegui** `npm run build && node scripts/smoke.mjs no-form privacy-no-form` → atteso FAIL su entrambi.
- [ ] **Step 3: Implementa.** In `Contatti.jsx` togli colonna "Scrivimi / Un messaggio" e `ContactForm`; la sezione diventa due colonne da `lg`: a sinistra titolo `h3` "Dove trovarmi" con il blocco contatti esistente (telefono, email, luogo, social, invariato), a destra il blocco CV esistente. In `Privacy.jsx` togli le parti sul form (righe ~37, ~69, ~113–123, ~148) senza toccare le parti su Vercel Analytics, e aggiorna la data in fondo se presente. Rimuovi `@emailjs/browser`.
- [ ] **Step 4: Esegui** `npm run build && node scripts/smoke.mjs` → tutti ok; `grep -ri emailjs src index.html public README.md` → nessun risultato.
- [ ] **Step 5: Commit** `"Toglie il form contatti e EmailJS"`

### Task 3: Navigazione a quattro voci e FAQ solo nei dati

**Files:**
- Delete: `src/components/layout/Faq.jsx`
- Modify: `src/data/site.js` (`pages`, rimuovi `faqs`), `src/context/appContext.js` (rimuovi `faqsContext`), `src/App.jsx` (togli `<Faq />`), `index.html` (JSON-LD `FAQPage.url` → `https://www.simonepenza.cloud/`; nav statica: togli FAQ e rinomina voci), `public/llms.txt` (togli riga FAQ, rinomina link sezioni)
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Produces: `pages = [{id:"about",title:"Chi sono"},{id:"skills",title:"Progetti"},{id:"experience",title:"Percorso"},{id:"contacts",title:"Contatti"}]`.

- [ ] **Step 1: Test `nav`**: a 1280px i link della navbar principale (`nav[aria-label="Navigazione principale"] a[href^="#"]` escluso il logo) hanno testi esattamente `["Chi sono","Progetti","Percorso","Contatti"]`; `#faq` non esiste; lo script `application/ld+json` contiene un nodo `@type: "FAQPage"` con 4 `mainEntity`. Test `old-hashes`: aprendo `/#faq` e `/#skills`, `page.errors` è vuoto e `#about` esiste.
- [ ] **Step 2: Esegui** → atteso FAIL su `nav`.
- [ ] **Step 3: Implementa** come da file sopra.
- [ ] **Step 4: Esegui** tutti i controlli → ok.
- [ ] **Step 5: Commit** `"Navigazione a quattro voci; FAQ solo nei dati strutturati"`

### Task 4: Hero con cursore e riga di stato

**Files:**
- Create: `src/components/ui/StatusRow.jsx`
- Modify: `src/components/layout/AboutMe.jsx`, `src/data/site.js` (aggiungi `now`), `src/context/appContext.js` (aggiungi `nowContext`), `src/index.css` (classi `.hero-name`, `.hero-caret`)
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Produces: in `site.js`
  `export const now = { workplace: "Infopad, Milano", building: { title: "Nexo ERP", url: "https://github.com/simone-2006/Nexo-ERP" } };`
  `nowContext` in `appContext.js`. `StatusRow()` senza props: legge `nowContext`, `projectsContext`, `contactsContext`.

- [ ] **Step 1: Test `hero`**: `#about-heading` ha `innerText` "Simone Penza"; contiene uno `span.hero-caret[aria-hidden="true"]`; a 1280px l'h1 sta su una riga (`height < 1.4 * fontSize`) e `fontSize >= 120px`; il paragrafo subito dopo contiene "Sono un tecnico IT e sviluppatore web a Lissone (MB)"; la riga di stato `[data-status-row]` ha 4 celle con etichette `["Lavoro a","Sto costruendo","Progetti pubblici","Trovami su"]` e valore della terza "11 su GitHub". Test `hero-wrap`: a 360px l'h1 ha `scrollWidth <= clientWidth`. Test `caret-reduced`: con `reducedMotion: "reduce"`, `getComputedStyle(.hero-caret).animationName === "none"`.
- [ ] **Step 2: Esegui** → FAIL.
- [ ] **Step 3: Implementa.**
  - `.hero-name`: `font-size: clamp(3rem, 12.5vw, 9.5rem); line-height: .95; letter-spacing: -.03em;` (sostituisce `.display-name`, che va rimossa). Su una riga da 1024px (`lg:whitespace-nowrap`), due righe sotto (`<span class="block lg:inline">Simone</span> Penza`).
  - `.hero-caret`: barra `inline-block`, larghezza `.07em`, altezza `.78em`, `bg-accent`, `rounded-sm`, animazione lampeggio 1.1s `steps(1)`; `animation: none` dentro il blocco `prefers-reduced-motion` esistente.
  - Sotto il nome: `profile.answerFirst` in `text-lg sm:text-xl text-text-secondary max-w-[60ch]`. Togli "Ciao, sono", il box `role`, `bio` e la riga luogo/lingue/data.
  - `StatusRow`: `dl` a griglia `grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4`, filetto superiore `border-t border-text`, inferiore `border-b border-border-color`, celle separate da `border-l border-border-color` da `md`. Etichetta `text-sm text-muted` (`dt`), valore `font-serif text-xl text-text` (`dd`). "Nexo ERP" e "LinkedIn · GitHub" sono link (nuova scheda, `rel="noopener noreferrer"`, testo sr-only "(si apre in una nuova scheda)"). Il numero è `projects.length`.
- [ ] **Step 4: Esegui** tutti i controlli → ok.
- [ ] **Step 5: Commit** `"Hero con nome grande, cursore e riga di stato"`

### Task 5: Nastro delle tecnologie come componente

**Files:**
- Create: `src/components/ui/SkillMarquee.jsx` (sposta `allSkills`, `CursorIcon`, `SkillChip`, `SkillRow` e il markup del nastro da `Skills.jsx`)
- Modify: `src/components/layout/Skills.jsx`
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Produces: `SkillMarquee()` senza props; elemento radice con `data-skill-marquee`.

- [ ] **Step 1: Test `marquee`**: `[data-skill-marquee]` esiste dentro `#skills`, prima di `#skills-heading` nel DOM; contiene il testo "React" e "SQL Server"; con `reducedMotion: "reduce"` l'elemento `.animate-marquee` ha `animationName === "none"`.
- [ ] **Step 2: Esegui** → FAIL (oggi il nastro viene dopo l'h2).
- [ ] **Step 3: Implementa** lo spostamento; in `Skills.jsx` il nastro va in cima alla sezione, a tutta larghezza (margini negativi pari al gutter: `-mx-4 min-[480px]:-mx-5 md:-mx-8 lg:-mx-12`), con le sfumature laterali esistenti.
- [ ] **Step 4: Esegui** → ok.
- [ ] **Step 5: Commit** `"Estrae il nastro delle tecnologie in SkillMarquee"`

### Task 6: Indice dei progetti con anteprima

**Files:**
- Create: `src/components/ui/ProjectIndex.jsx`, `src/components/ui/ProjectPreview.jsx`
- Modify: `src/components/layout/Skills.jsx` (togli `ProjectCarousel`, varianti di slide e il blocco "Lavoro su / Sviluppo. Database. Supporto IT."), `src/data/site.js` (campo `stack` per progetto)
- Test: `scripts/smoke.mjs`

**Interfaces:**
- Consumes: `projects` da `projectsContext`.
- Produces: `ProjectIndex({ projects })`; `ProjectPreview({ project, headingLevel = "h3" })`. Ogni progetto ha `stack: string`, valori:
  portfolio "React · Vite · Tailwind CSS"; react-task "React · Vite"; flowmoney "React · Supabase"; demo-dashboard-auto "SQL · Docker"; dropeasy "React · Vite · Python"; nms26 "Rete · Monitoraggio"; ollama-chatbot "React · Vite · Ollama"; contacts-simone "HTML · CSS · QR code"; ticketing-easy "React · TypeScript · Express"; nexo-erp "Next.js · PostgreSQL"; family-plan "PWA".

Comportamento (decisione del piano): ogni riga è un `button` con `aria-expanded` e `aria-controls`. Hover, focus e click rendono attiva la riga. Da `lg` l'anteprima è in un `aside` sticky (`top: calc(var(--header-height) + 1.5rem)`) a destra e `aria-expanded` resta `false`; sotto `lg` la riga attiva si espande e mostra `ProjectPreview` sotto di sé. Il link a GitHub sta nell'anteprima ("Apri su GitHub", nuova scheda), non sulla riga. Default: primo progetto attivo su desktop, nessuno espanso su mobile.

- [ ] **Step 1: Test.**
  - `index-rows`: `#skills li[data-project]` sono 11, in ordine `01`…`11`, ognuno con nome, descrizione e stato.
  - `index-desktop`: a 1280px, hover sulla riga 03 → `[data-project-preview]` mostra "Flowmoney" e un `img` con `alt` "Anteprima del progetto Flowmoney"; il carosello (`[aria-roledescription="carousel"]`) non esiste.
  - `index-keyboard`: a 1280px, focus via `Tab` fino alla riga 06 → anteprima "NMS26"; `outlineStyle` del bottone focalizzato non è `none`.
  - `index-mobile`: a 375px nessun `aside[data-project-preview]` visibile; click sulla riga 05 → `aria-expanded="true"` e sotto compare "Dropeasy" con link "Apri su GitHub" a `https://github.com/simone-2006/dropeasy`; click sulla riga 02 → la 05 torna `false`.
  - `preview-fallback`: per "Ollama chatbot" l'anteprima non contiene `img` e mostra il nome in `font-serif`.
  - `index-dark-contrast`: in tema dark la riga attiva non usa `color` uguale a quello di `accent-secondary` (`#c4a574`) su sfondo `highlight`.
- [ ] **Step 2: Esegui** → FAIL.
- [ ] **Step 3: Implementa.** Titolo sezione `h2#skills-heading` "Indice dei progetti" in `font-serif text-3xl sm:text-4xl font-semibold`. Riga: griglia `[3rem_minmax(0,11rem)_1fr_auto]` da `md`, numero `text-xs text-muted`, nome `font-serif text-lg sm:text-xl text-text`, descrizione `text-sm text-muted`, stato pill `text-[11px] font-semibold uppercase tracking-wide rounded bg-highlight text-text-secondary px-2 py-0.5`. Sotto `md` la descrizione va sotto il nome. Riga attiva: `bg-highlight`, bordo sinistro `border-l-2 border-accent-secondary`, numero `text-text` (non `accent-secondary`). Anteprima: immagine `aspect-video object-cover rounded border border-border-color` se `project.image`, altrimenti blocco `aspect-video bg-secondary` con nome `font-serif text-3xl` e `stack` in `text-xs uppercase tracking-wide text-muted`; sotto, `blurb`, `stack` e link "Apri su GitHub".
- [ ] **Step 4: Esegui** tutti i controlli → ok.
- [ ] **Step 5: Commit** `"Indice dei progetti con anteprima al posto del carosello"`

### Task 7: Percorso su due colonne

**Files:**
- Modify: `src/components/ui/ExperienceCard.jsx`, `src/components/layout/Experience.jsx`
- Test: `scripts/smoke.mjs`

- [ ] **Step 1: Test `experience-cols`**: a 1280px, per la prima card, il primo elemento `[data-exp-section]` ha `left` maggiore del `right` del titolo `h3` (colonne affiancate); a 375px stanno uno sotto l'altro (`top` della sezione > `bottom` del titolo). Il titolo sezione `#experience-heading` ha testo "Percorso".
- [ ] **Step 2: Esegui** → FAIL.
- [ ] **Step 3: Implementa.** In `Experience.jsx` togli `max-w-3xl` (usa la larghezza piena). In `ExperienceCard`, dentro la colonna contenuto, da `lg` griglia `lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12`: a sinistra tipo, titolo, luogo e stack; a destra le sottosezioni (ognuna con `data-exp-section`). Titolo sezione `h2` in `font-serif` come gli altri titoli nuovi.
- [ ] **Step 4: Esegui** → ok.
- [ ] **Step 5: Commit** `"Percorso su due colonne da desktop"`

### Task 8: Allineamento contenuti statici e verifica finale

**Files:**
- Modify: `index.html` (nav statica: etichette "Chi sono", "Progetti", "Percorso", "Contatti e CV"), `public/llms.txt`, `public/index.md` (sezioni rinominate, niente form), `README.md` (tabella sezioni, togli EmailJS e FAQ visibili), `src/data/site.js` (`profile.updatedAt` alla data del lavoro), `index.html` + `public/llms.txt` (stessa data)

- [ ] **Step 1: Esegui** `npm run build && npm run lint && node scripts/smoke.mjs` → tutti ok, lint senza errori nuovi.
- [ ] **Step 2: Screenshot** a 375, 768, 1280px in light e dark (`deviceScaleFactor: 1`), da guardare: nessuna sovrapposizione, nessuna colonna di testo accanto al vuoto.
- [ ] **Step 3: Commit** `"Allinea llms.txt, index.md e README alla nuova struttura"`
