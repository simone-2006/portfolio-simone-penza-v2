# Simone Penza

Sito personale di Simone Penza, tecnico IT e sviluppatore web a Lissone (MB). Una pagina sola: chi sono, competenze, progetti, esperienza e contatti.

Repository: [simone-2006/portfolio-simone-penza-v2](https://github.com/simone-2006/portfolio-simone-penza-v2)

## Cosa c’è

| Sezione | Contenuto |
| --- | --- |
| Chi sono | Ruolo e bio |
| Skills e progetti | Competenze e carosello dei progetti, con link al codice |
| Esperienza | Lavoro e formazione |
| Contatti & CV | Mail, telefono, social e curriculum in PDF |

All’apertura compare una schermata di avvio. Il tema segue la preferenza di sistema e si può invertire dalla navbar. Le animazioni rispettano `prefers-reduced-motion`.

Testi, progetti, esperienze e link stanno in [`src/data/site.js`](src/data/site.js). Per aggiornare il sito basta modificare quel file.

SEO e privacy: meta Open Graph, JSON-LD (Person, ProfessionalService, FAQPage), contenuto answer-first statico in `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt` e `index.md` sono in `index.html` / `public/`. I font sono self-hosted. È attivo Vercel Web Analytics (cookieless); l’informativa privacy è su `#privacy` e nel footer.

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

## Struttura

```text
public/          immagini, CV e favicon
src/
  data/site.js   contenuti del sito
  components/    sezioni e componenti
  hooks/         tema chiaro/scuro
  context/       dati condivisi tra le sezioni
```
