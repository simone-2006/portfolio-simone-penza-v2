// SEO e GEO delle pagine interne (/progetti, /competenze, /percorso, /contatti, /privacy, /accessibilita):
// <head>, JSON-LD e testo statico generati da src/data/site.js. La home (index.html) è scritta a mano.
import { contact, djSite, experiences, legalPages, pages, profile, projects, siteMeta } from "../src/data/site.js";
import * as competenze from "./competenze-seo.mjs";

const base = siteMeta.url;
const home = `${base}/`;
const person = { "@id": `${home}#person` };
const fullName = `${profile.firstName} ${profile.lastName}`;
const geo = siteMeta.geo;

export const esc = (text) =>
    String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const address = {
    "@type": "PostalAddress",
    addressLocality: geo.locality,
    addressRegion: geo.region,
    addressCountry: geo.country,
};

const projectUrl = (p) => p.live ?? p.github ?? `${base}/progetti`;

/** Dati di ogni pagina: testi del <head>, tipo schema.org, nodi JSON-LD e corpo statico. */
const config = {
    progetti: {
        title: "Progetti di Simone Penza, sviluppatore web in Brianza",
        description:
            "I progetti di Simone Penza, tecnico IT e sviluppatore web a Lissone (MB): applicazioni React, database SQL, Docker e strumenti di rete, con demo e codice.",
        type: "CollectionPage",
        intro: "Indice dei miei progetti personali: applicazioni web, database e strumenti di rete. Per ognuno trovi lo stato, le tecnologie e, dove c’è, la demo o il codice su GitHub.",
        graph: (url) => [
            {
                "@type": "ItemList",
                "@id": `${url}#progetti`,
                name: "Progetti di Simone Penza",
                numberOfItems: projects.length,
                itemListElement: projects.map((p, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                        "@type": "SoftwareSourceCode",
                        name: p.title,
                        description: p.blurb,
                        url: projectUrl(p),
                        ...(p.github ? { codeRepository: p.github } : {}),
                        programmingLanguage: p.stack.split(" · "),
                        creativeWorkStatus: p.status,
                        author: person,
                    },
                })),
            },
        ],
        body: () => `<ol>
${projects
    .map(
        (p) =>
            `          <li><strong>${esc(p.title)}</strong> (${esc(p.status)}, ${esc(p.stack)}): ${esc(p.blurb)}${
                p.live ? ` <a href="${esc(p.live)}">Demo</a>` : ""
            }${p.github ? ` <a href="${esc(p.github)}">GitHub</a>` : ""}</li>`,
    )
    .join("\n")}
        </ol>`,
    },
    competenze: {
        title: "Competenze di Simone Penza, tecnico IT e sviluppatore web",
        description:
            "Competenze di Simone Penza, tecnico IT e sviluppatore web a Lissone (MB): sviluppo web, SQL Server, Microsoft 365, reti e supporto IT, con dove le ho usate.",
        type: "ProfilePage",
        markdown: "/competenze.md",
        custom: true,
    },
    percorso: {
        title: "Percorso di Simone Penza: lavoro e formazione",
        description:
            "Il percorso di Simone Penza, tecnico IT e sviluppatore web a Lissone (MB): Infopad (Milano), Greenchemicals (Desio), Voome (Brugherio) e ITIS Hensemberger.",
        type: "ProfilePage",
        intro: `Il mio percorso di lavoro e formazione. Oggi lavoro come ${experiences[0].title.toLowerCase()} presso ${experiences[0].company} (${experiences[0].location}).`,
        graph: (url) => [
            {
                "@type": "ItemList",
                "@id": `${url}#percorso`,
                name: "Esperienze di lavoro e formazione",
                numberOfItems: experiences.length,
                itemListElement: experiences.map((e, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: `${e.title} — ${e.company}`,
                    description: `${e.period}, ${e.location}. ${e.sections.map((s) => s.text).join(" ")}`,
                })),
            },
        ],
        body: () =>
            experiences
                .map(
                    (e) => `<section>
          <h2>${esc(e.title)} — ${esc(e.company)}</h2>
          <p>${esc(e.kind)} · ${esc(e.period)} · ${esc(e.location)}</p>
          <ul>
${e.sections.map((s) => `            <li>${esc(s.title)}: ${esc(s.text)}</li>`).join("\n")}
          </ul>
          <p>Tecnologie: ${esc(e.stack)}</p>
        </section>`,
                )
                .join("\n        "),
    },
    contatti: {
        title: "Contatti di Simone Penza, tecnico IT a Lissone (MB)",
        description:
            "Come contattare Simone Penza, tecnico IT e sviluppatore web a Lissone (MB): email, telefono, LinkedIn, GitHub e CV da scaricare in PDF.",
        type: "ContactPage",
        intro: `Per contattarmi scrivimi un’email o chiamami. Ho sede a ${contact.location}.`,
        graph: () => [
            {
                "@type": "Person",
                ...person,
                name: fullName,
                email: `mailto:${contact.mail}`,
                telephone: contact.phone.replace(/\s+/g, "-"),
                address,
                sameAs: Object.values(contact.social).map((s) => s.url),
            },
        ],
        body: () => `<ul>
          <li>Email: <a href="mailto:${esc(contact.mail)}">${esc(contact.mail)}</a></li>
          <li>Telefono: <a href="tel:${esc(contact.phone.replace(/\s+/g, ""))}">${esc(contact.phone)}</a></li>
          <li>Sede: ${esc(contact.location)}</li>
${Object.values(contact.social)
    .map((s) => `          <li>${esc(s.label)}: <a href="${esc(s.url)}">${esc(s.username)}</a></li>`)
    .join("\n")}
          <li><a href="${esc(contact.cv)}">Scarica il CV (PDF)</a></li>
        </ul>`,
    },
    privacy: {
        title: "Privacy e cookie — Simone Penza",
        description:
            "Informativa privacy e cookie del sito di Simone Penza: nessun modulo di contatto, statistiche Vercel Web Analytics senza cookie, nessuna profilazione.",
        type: "WebPage",
        intro: "Informativa sul trattamento dei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR) e sulla gestione dei cookie di questo sito. Il sito non ha moduli di contatto e non usa cookie di profilazione.",
        graph: () => [],
        body: () => "",
    },
    accessibilita: {
        title: "Accessibilità — Simone Penza",
        description:
            "Dichiarazione di accessibilità del sito di Simone Penza: obiettivo WCAG 2.1 livello AA, uso da tastiera, lettori di schermo e movimento ridotto.",
        type: "WebPage",
        intro: "Dichiarazione di accessibilità del sito, secondo l’European Accessibility Act e lo standard EN 301 549 (WCAG 2.1 livello AA).",
        graph: () => [],
        body: () => "",
    },
};

const allPages = [...pages, ...legalPages];
const pageInfo = (key) => allPages.find((p) => p.page === key);

function breadcrumb(url, key) {
    return {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
            { "@type": "ListItem", position: 1, name: fullName, item: home },
            { "@type": "ListItem", position: 2, name: pageInfo(key).title, item: url },
        ],
    };
}

function jsonLd(key) {
    const c = config[key];
    const url = `${base}${pageInfo(key).href}`;
    const graph = [
        {
            "@type": c.type,
            "@id": `${url}#webpage`,
            url,
            name: c.title,
            description: c.description,
            inLanguage: "it-IT",
            dateModified: profile.updatedAt,
            isPartOf: { "@id": `${home}#website` },
            about: person,
            ...(c.type === "ProfilePage" ? { mainEntity: person } : {}),
            breadcrumb: { "@id": `${url}#breadcrumb` },
        },
        breadcrumb(url, key),
        ...c.graph(url),
    ];
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c");
    return `<script type="application/ld+json">\n${json}\n  </script>`;
}

export function renderHead(key) {
    const c = config[key];
    const url = `${base}${pageInfo(key).href}`;
    const og = `${base}/og-simone-penza.jpg`;
    const ogAlt = "Simone Penza — tecnico IT e sviluppatore web a Lissone (MB)";
    return `<title>${esc(c.title)}</title>
  <meta name="description" content="${esc(c.description)}" />
  <meta name="author" content="${esc(fullName)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="googlebot" content="index, follow" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="it" href="${url}" />
  <link rel="alternate" hreflang="x-default" href="${url}" />
  <link rel="alternate" type="text/markdown" href="${base}${c.markdown ?? "/index.md"}" title="Versione Markdown" />
  <link rel="describedby" href="${base}/llms.txt" />

  <!-- Local / GEO -->
  <meta name="geo.region" content="IT-${geo.region}" />
  <meta name="geo.placename" content="${geo.locality}" />
  <meta name="geo.position" content="${geo.latitude};${geo.longitude.toFixed(4)}" />
  <meta name="ICBM" content="${geo.latitude}, ${geo.longitude.toFixed(4)}" />
  <meta name="language" content="Italian" />
  <meta name="revised" content="${profile.updatedAt}" />

  <meta property="og:type" content="profile" />
  <meta property="profile:first_name" content="${profile.firstName}" />
  <meta property="profile:last_name" content="${profile.lastName}" />
  <meta property="og:locale" content="${siteMeta.locale}" />
  <meta property="og:site_name" content="${esc(fullName)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${esc(c.title)}" />
  <meta property="og:description" content="${esc(c.description)}" />
  <meta property="og:image" content="${og}" />
  <meta property="og:image:secure_url" content="${og}" />
  <meta property="og:image:alt" content="${ogAlt}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(c.title)}" />
  <meta name="twitter:description" content="${esc(c.description)}" />
  <meta name="twitter:image" content="${og}" />
  <meta name="twitter:image:alt" content="${ogAlt}" />

  <meta name="theme-color" content="#f9f9f6" />
  <meta name="color-scheme" content="light" />

  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
  <link rel="icon" type="image/png" sizes="100x100" href="/favicon.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />

  ${c.custom ? competenze.renderJsonLd() : jsonLd(key)}`;
}

/** Link tra le pagine, uguali in tutto il testo statico. */
export function staticNav() {
    return `<nav aria-label="Pagine del sito">
          <ul>
${allPages.map((p) => `            <li><a href="${p.href}">${esc(p.title)}</a></li>`).join("\n")}
            <li><a href="${djSite.url}">${esc(djSite.title)}</a>: ${esc(djSite.description)}</li>
            <li><a href="/llms.txt">llms.txt</a></li>
            <li><a href="/index.md">Versione Markdown</a></li>
          </ul>
        </nav>`;
}

export function renderStatic(key) {
    const c = config[key];
    if (c.custom) return competenze.renderStatic(staticNav());
    return `<main>
      <article>
        <h1>${esc(pageInfo(key).title)} — ${esc(fullName)}</h1>
        <p>${esc(c.intro)}</p>
        ${c.body()}
        <p>${esc(fullName)}, ${esc(profile.role.toLowerCase())} a ${esc(geo.locality)} (${esc(geo.region)}). Ultimo aggiornamento: ${profile.updatedAt}</p>
        ${staticNav()}
      </article>
    </main>`;
}

export const pageKeys = Object.keys(config);
export const renderMarkdown = competenze.renderMarkdown;
