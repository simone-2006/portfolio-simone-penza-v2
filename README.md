# Simone Penza

Sito personale di Simone Penza, tecnico IT e sviluppatore web a Lissone (MB). Una pagina sola, pensata come complemento a LinkedIn e al CV: chi sono, progetti, percorso e contatti.

Repository: [simone-2006/portfolio-simone-penza-v2](https://github.com/simone-2006/portfolio-simone-penza-v2)

## Cosa c’è

| Sezione | Contenuto |
| --- | --- |
| Chi sono | Nome, presentazione e riga di stato (dove lavoro, progetti pubblici, profili) |
| Progetti | Striscia delle competenze e indice dei progetti con anteprima e link al codice |
| Percorso | Lavoro e formazione, su due colonne da desktop |
| Contatti e CV | Mail, telefono, social e curriculum in PDF (nessun form) |

Il sito parte sempre in tema chiaro; il tema scuro si attiva dal pulsante nella navbar. Le animazioni rispettano `prefers-reduced-motion`.

Testi, progetti, esperienze e link stanno in [`src/data/site.js`](src/data/site.js). Per aggiornare il sito basta modificare quel file.

SEO e privacy: meta Open Graph, JSON-LD (Person, FAQPage: le FAQ stanno solo nei dati strutturati, in `index.md` e in `llms.txt`, non nella pagina), contenuto answer-first statico in `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt` e `index.md` sono in `index.html` / `public/`. I font sono self-hosted. È attivo Vercel Web Analytics (cookieless); l’informativa privacy è su `#privacy` e nel footer.

## Stack

- [React 19](https://react.dev/) e [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) per le animazioni
- [Lucide](https://lucide.dev/) e [React Icons](https://react-icons.github.io/react-icons/)

## Avvio in locale

Serve Node.js.

```bash
npm install
npm run dev
```

Vite stampa l’indirizzo locale, di solito `http://localhost:5173`.

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Server di sviluppo |
| `npm run build` | Build di produzione in `dist/` |
| `npm run preview` | Anteprima della build |
| `npm run lint` | Controllo con Oxlint |
| `npm run cv` | Genera il nuovo CV da `cv/cv.html` in `cv/` (serve Playwright). Per ora è da parte: il sito usa ancora il PDF in `public/` |

## Struttura

```text
index.html       home (/), head scritto a mano
progetti/ competenze/ percorso/ contatti/ privacy/ accessibilita/
                 una cartella per pagina; head, JSON-LD e testo statico generati
cv/              nuovo CV nello stile del sito (sorgente e PDF), non ancora pubblicato
public/          immagini, CV, favicon, sitemap, llms.txt, index.md
scripts/         generatore SEO/GEO delle pagine, controlli Playwright, CV
src/
  page.jsx       entry di tutte le pagine (sceglie il contenuto da data-page)
  data/site.js   contenuti del sito e elenco delle pagine
  components/    pagine e componenti
  hooks/         tema chiaro/scuro
  context/       dati condivisi tra i componenti
```

Ogni pagina ha il suo indirizzo. Per aggiungerne una: voce in `pages` (o `legalPages`) in `src/data/site.js`,
cartella con `index.html` come le altre, contenuto in `src/page.jsx`, testi SEO in `scripts/pages-seo.mjs`,
rewrite in `vercel.json` e riga in `public/sitemap.xml`. I vecchi link con `#` (es. `/#contacts`) portano alla pagina nuova.
