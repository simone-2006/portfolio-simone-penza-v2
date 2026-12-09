# Portfolio, direzione "Cursore" — design

Data: 2026-12-09 · Mockup di riferimento: https://claude.ai/artifact/3A21XseUpEG7R2y1bjpg7x (sezione B)

## Perché

Il sito deve **mostrare Simone**: è un'aggiunta a LinkedIn, al CV e a GitHub. Simone lavora in azienda e
non cerca lavoro né clienti. Chi arriva sul sito viene da quei profili e vuole capire in fretta chi è e
cosa costruisce. Oggi la pagina sembra spoglia: l'apertura è solo testo, con metà schermo vuota; gli 11
progetti sono chiusi in un carosello; tutte le sezioni hanno la stessa forma e sono separate da grandi
vuoti.

## Obiettivi

- Primo schermo con personalità: nome grande, cosa fa, cosa sta facendo adesso.
- Tutti gli 11 progetti visibili senza sfogliare.
- Ogni sezione con una forma sua, nessuna colonna di testo accanto al vuoto.
- Restare dentro il design system "Simone Penza" (token, font, raggi, nessuna ombra).

## Non obiettivi

- Nessuna funzione nuova (blog, area admin, multilingua).
- Nessun cambio di dominio, hosting, analytics o pagine legali (Privacy, Accessibilità restano come sono).
- Nessun nuovo screenshot dei progetti in questa fase.

## Anti-obiettivi (sarebbe un fallimento anche se funziona)

- Un tono da "assumimi" o da vetrina commerciale: niente call to action insistenti, niente "servizi".
- Perdere l'accessibilità attuale (WCAG 2.1 AA, focus visibile, `prefers-reduced-motion`).
- Peggiorare l'indicizzazione: titolo, description, JSON-LD, `llms.txt` e `index.md` devono restare coerenti.
- Uscire dal DS: colori nuovi, ombre, gradienti decorativi, emoji.

## Approcci considerati

- **A · Scheda**: nome e una frase a sinistra, scheda di fatti a destra, progetti in griglia. Sobria e
  vicina a LinkedIn, ma meno personale.
- **B · Cursore** (scelta): nome enorme con il cursore che lampeggia, riga di stato, progetti come
  indice con anteprima. La più riconoscibile; funziona anche per i progetti senza screenshot.
- **C · Bacheca**: mosaico di screenshot in apertura, blocco "Adesso", percorso in scala di tempo.
  La più ricca, ma dipende da immagini che oggi mancano per 6 progetti su 11.

Simone ha scelto B il 2026-12-09.

## Già deciso

- La schermata di caricamento è stata rimossa (commit `5e3d13c`).
- Il logo non ha più il cursore (sito e DS, commit `e397aff`). Il cursore resta come elemento grafico
  **fuori dal logo**: qui lo si usa dopo il nome grande nell'hero.

## Struttura della pagina

Navbar (logotipo senza cursore) con voci: **Chi sono · Progetti · Percorso · Contatti**. Gli id di
sezione restano `about`, `skills`, `experience`, `contacts` per non rompere i link esistenti.

1. **Hero (`#about`)**
   - `h1` "Simone Penza" su una riga sola su desktop, in `serif` 600, dimensione fluida fino a circa
     150px a 1200px di larghezza (clamp), su due righe sotto ~640px. Cursore in `accent` subito dopo la
     "a", lampeggiante; fermo con `prefers-reduced-motion`. Il cursore è `aria-hidden`.
   - Sotto, in `sans` (circa 19–21px, `text-secondary`, massimo ~60 caratteri per riga) la frase attuale
     `profile.answerFirst`: "Sono un tecnico IT e sviluppatore web a Lissone (MB). Mi occupo di …".
     Deciso da Simone il 2026-12-09. `role`, `bio` e la riga luogo/lingue/aggiornamento attuali escono
     dall'hero: le informazioni restano nella riga di stato e nei dati strutturati.
2. **Riga di stato** (parte dell'hero): quattro celle divise da filetti `border-color`, filetto
   superiore in `text`. Etichetta piccola `muted` + valore in `serif` 21px:
   - Lavoro a → "Infopad, Milano"
   - Sto costruendo → "Nexo ERP" (link al progetto nell'indice)
   - Progetti pubblici → "11 su GitHub" (numero calcolato da `projects.length`)
   - Trovami su → "LinkedIn · GitHub" (link veri)
   I valori vengono da un nuovo oggetto `now` in `src/data/site.js`. Sotto 768px: griglia 2×2; sotto
   400px: una colonna.
3. **Progetti (`#skills`)**: "Indice dei progetti".
   - Desktop (≥1024px): due colonne. A sinistra l'elenco completo di 11 righe: numero, nome in `serif`,
     descrizione breve in `muted`, stato come pill (`highlight`, maiuscolo `eyebrow`). A destra un
     pannello sticky di anteprima: screenshot se c'è, altrimenti una card tipografica (nome grande in
     `serif` su `secondary`, stack in `caption`). Il pannello mostra il progetto con hover o focus; di
     default il primo. Riga attiva: fondo `highlight`, numero in `accent-secondary`.
   - Ogni riga è un link al repository GitHub (apre in nuova scheda con `rel="noopener"`), raggiungibile
     da tastiera; il focus aggiorna l'anteprima come l'hover.
   - Sotto 1024px: niente pannello; la riga attiva (tap o focus) si espande e mostra l'anteprima sotto
     di sé, una sola alla volta, con un pulsante "Apri su GitHub".
   - Sostituisce il carosello attuale. Il nastro scorrevole delle skill **resta** (deciso da Simone):
     si sposta come striscia a tutta larghezza tra la riga di stato e l'indice dei progetti, con lo
     stesso componente e le stesse regole di `prefers-reduced-motion` di oggi.
   - Serve un campo `stack` breve per ogni progetto in `site.js` (ricavato dalle descrizioni attuali).
4. **Percorso (`#experience`)**: le 4 voci esistenti con `ExperienceCard`, ma su due colonne da 1024px
   (periodo e titolo a sinistra, sottosezioni a destra) per non lasciare metà schermo vuota. Contenuti
   invariati.
5. **FAQ**: tolte dalla pagina (deciso da Simone). Le domande e risposte restano solo nei dati
   strutturati: JSON-LD `FAQPage` in `index.html` (aggiornato con le 4 FAQ di `site.js`), più
   `public/index.md` e `public/llms.txt`. Nessuna voce FAQ in navbar; `#faq` sparisce dai link.
6. **Contatti (`#contacts`)**: CV con anteprima e download, email, telefono, LinkedIn, GitHub,
   Instagram. **Il form contatti viene tolto** (deciso da Simone): si rimuovono `ContactForm`,
   la dipendenza `@emailjs/browser`, `.env.example` per EmailJS e il testo sul form nell'informativa
   privacy (`Privacy.jsx`), che va riletta perché non parli più di dati inviati dal form.
7. Footer e `BackToTop` invariati.

## Movimento

Una sola animazione caratteristica: il cursore che lampeggia. Le sezioni entrano con la dissolvenza
leggera già prevista dal DS (12–18px). Niente altro.

## Vincoli tecnici

- Stack attuale: React 19, Vite, Tailwind 4, `motion/react`, `lucide-react`. Nessuna dipendenza nuova.
- Token solo da `src/index.css` (`@theme`); nessun colore scritto a mano.
- Tema chiaro e scuro devono funzionare entrambi.
- Aggiornare `public/llms.txt`, `public/index.md` e la sitemap se cambiano le etichette di sezione.
- Build (`npm run build`) e lint (`npm run lint`) senza nuovi errori; verifica a 375, 768, 1280px.

## Lasciato al builder

- Dimensioni esatte di clamp, spaziature interne e breakpoint intermedi, dentro i token del DS.
- Nome e posizione dei nuovi componenti (es. `ProjectIndex`, `StatusRow`).
- Come mostrare `answerFirst` (riga sotto il nome o paragrafo nell'hero).

## Decisioni di Simone (2026-12-09)

1. Form contatti: tolto.
2. FAQ: solo nei dati nascosti (JSON-LD, `index.md`, `llms.txt`).
3. Frase sotto il nome: quella attuale, `answerFirst`.
4. Nastro delle tecnologie: resta.
