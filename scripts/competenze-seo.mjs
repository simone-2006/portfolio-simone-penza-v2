// Pagina /competenze: testo statico, JSON-LD e versione Markdown generati da src/data/site.js,
// così crawler e motori generativi leggono esattamente quello che mostra la pagina React.
import {
    contact,
    profile,
    siteMeta,
    skillAreas,
    skillLanguages,
    skillLevels,
    skillTools,
    skillsIntro,
    workStyle,
} from "../src/data/site.js";

const url = `${siteMeta.url}/competenze`;
const home = `${siteMeta.url}/`;

const esc = (text) =>
    String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const competenzeIntro = skillsIntro;

const label = (level) => skillLevels[level]?.label ?? level;

function itemText(item) {
    return `${item.name} (${label(item.level)})${item.detail ? `: ${item.detail}` : ""}`;
}

export function renderStatic() {
    const areas = skillAreas
        .map(
            (area) => `        <section>
          <h2>${esc(area.title)}</h2>
          <ul>
${area.items.map((item) => `            <li>${esc(itemText(item))}</li>`).join("\n")}
          </ul>
        </section>`,
        )
        .join("\n");
    const legend = Object.values(skillLevels)
        .map((l) => `<li>${esc(l.label)}: ${esc(l.hint)}</li>`)
        .join("");
    return `<main>
      <article>
        <h1>Competenze di Simone Penza</h1>
        <p>${esc(competenzeIntro)}</p>
        <ul>${legend}</ul>
${areas}
        <section>
          <h2>Strumenti</h2>
          <ul>
${skillTools.map((t) => `            <li>${esc(t.group)}: ${esc(t.items.join(", "))}</li>`).join("\n")}
          </ul>
        </section>
        <section>
          <h2>Lingue</h2>
          <p>${esc(skillLanguages.map((l) => `${l.name} (${l.level})`).join(", "))}</p>
        </section>
        <section>
          <h2>Come lavoro</h2>
          <ul>
${workStyle.map((w) => `            <li>${esc(`${w.title}. ${w.text}`)}</li>`).join("\n")}
          </ul>
        </section>
        <p>Ultimo aggiornamento: ${esc(profile.skillsUpdatedAt)}</p>
        <nav aria-label="Altre pagine">
          <a href="/">Portfolio</a> · <a href="/#skills">Progetti</a> · <a href="/#experience">Percorso</a> ·
          <a href="/#contacts">Contatti e CV</a> · <a href="/competenze.md">Versione Markdown</a>
        </nav>
      </article>
    </main>`;
}

/** Nomi brevi delle competenze per knowsAbout: le voci tolgono i dettagli. */
function skillNames() {
    const names = new Set();
    for (const area of skillAreas) {
        for (const item of area.items) {
            for (const part of item.name.split(/,\s*| e | ed /)) {
                const name = part.trim();
                if (name) names.add(name);
            }
        }
    }
    return [...names];
}

export function renderJsonLd() {
    const graph = [
        {
            "@type": "ProfilePage",
            "@id": `${url}#webpage`,
            url,
            name: "Competenze di Simone Penza",
            description: competenzeIntro,
            inLanguage: "it-IT",
            dateModified: profile.skillsUpdatedIso,
            isPartOf: { "@id": `${home}#website` },
            about: { "@id": `${home}#person` },
            mainEntity: { "@id": `${home}#person` },
            primaryImageOfPage: { "@id": `${home}#primaryimage` },
            breadcrumb: { "@id": `${url}#breadcrumb` },
            hasPart: skillAreas.map((area) => ({ "@id": `${url}#${area.id}` })),
        },
        {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Simone Penza", item: home },
                { "@type": "ListItem", position: 2, name: "Competenze", item: url },
            ],
        },
        ...skillAreas.map((area) => ({
            "@type": "ItemList",
            "@id": `${url}#${area.id}`,
            name: area.title,
            numberOfItems: area.items.length,
            itemListElement: area.items.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: item.name,
                description: `${label(item.level)}${item.detail ? `. ${item.detail}` : ""}`,
            })),
        })),
        {
            "@type": "Person",
            "@id": `${home}#person`,
            name: `${profile.firstName} ${profile.lastName}`,
            url: home,
            image: { "@id": `${home}#photo` },
            jobTitle: profile.role,
            sameAs: Object.values(contact.social).map((s) => s.url),
            knowsLanguage: [
                { "@type": "Language", name: "Italiano", alternateName: "it" },
                { "@type": "Language", name: "Inglese", alternateName: "en" },
            ],
            knowsAbout: skillNames(),
            hasOccupation: {
                "@type": "Occupation",
                name: profile.role,
                occupationLocation: {
                    "@type": "City",
                    name: siteMeta.geo.locality,
                    address: {
                        "@type": "PostalAddress",
                        addressLocality: siteMeta.geo.locality,
                        addressRegion: siteMeta.geo.region,
                        addressCountry: siteMeta.geo.country,
                    },
                },
                skills: skillAreas.map((a) => a.title).join(", "),
            },
            address: {
                "@type": "PostalAddress",
                addressLocality: siteMeta.geo.locality,
                addressRegion: siteMeta.geo.region,
                addressCountry: siteMeta.geo.country,
            },
        },
    ];
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c");
    return `<script type="application/ld+json">\n${json}\n  </script>`;
}

export function renderMarkdown() {
    const lines = [
        "# Competenze di Simone Penza",
        "",
        `**Risposta breve:** ${competenzeIntro}`,
        "",
        `Pagina: ${url}`,
        `Ultimo aggiornamento: ${profile.skillsUpdatedIso}`,
        "",
        "Livelli:",
        ...Object.values(skillLevels).map((l) => `- **${l.label}**: ${l.hint}`),
        "",
    ];
    for (const area of skillAreas) {
        lines.push(`## ${area.title}`, "");
        for (const item of area.items) {
            lines.push(`- **${item.name}** · ${label(item.level)}${item.detail ? `. ${item.detail}` : ""}`);
        }
        lines.push("");
    }
    lines.push("## Strumenti", "", ...skillTools.map((t) => `- ${t.group}: ${t.items.join(", ")}`), "");
    lines.push("## Lingue", "", ...skillLanguages.map((l) => `- ${l.name}: ${l.level}`), "");
    lines.push("## Come lavoro", "", ...workStyle.map((w) => `- **${w.title}.** ${w.text}`), "");
    lines.push("## Contatti", "", `- Portfolio: ${home}`, `- Contatti e CV: ${home}#contacts`, "");
    return lines.join("\n");
}
