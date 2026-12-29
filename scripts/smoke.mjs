// Controlli Playwright per il portfolio.
// Richiede Playwright installato (non è tra le dipendenze del progetto).
// Uso: npm run build && node scripts/smoke.mjs [nome-controllo ...]
// Avvia da sé `vite preview` sulla porta 4317 e lo chiude alla fine.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try {
    ({ chromium } = require("playwright"));
} catch {
    ({ chromium } = await import("playwright"));
}

const PORT = 4317;
const BASE = `http://localhost:${PORT}`;
const checks = [];
const check = (name, fn) => checks.push({ name, fn });
const assert = (cond, msg) => {
    if (!cond) throw new Error(msg);
};

// ---------------------------------------------------------------- controlli

check("loads", async ({ open }) => {
    const page = await open("/");
    assert(page.errors.length === 0, `errori in console: ${page.errors.join(" | ")}`);
    assert(await page.$("#about"), "#about mancante");
});

check("no-overflow", async ({ open }) => {
    for (const path of ["/", "/progetti", "/percorso", "/contatti", "/privacy", "/accessibilita"]) {
        for (const width of [360, 768, 1280]) {
            for (const theme of ["light", "dark"]) {
                const page = await open(path, { width, theme });
                const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
                assert(sw <= iw, `${path}: scroll orizzontale a ${width}px (${theme}): ${sw} > ${iw}`);
            }
        }
    }
});

check("no-form", async ({ open }) => {
    const page = await open("/contatti");
    const n = await page.$$eval("#contacts form, #contacts input, #contacts textarea", (els) => els.length);
    assert(n === 0, `${n} elementi di form in #contacts`);
    assert(await page.$('#contacts a[href^="mailto:"]'), "manca il link email");
    assert(await page.$('#contacts a[href$=".pdf"]'), "manca il link al CV");
});

check("privacy-no-form", async ({ open }) => {
    const page = await open("/privacy");
    const text = await page.$eval("#privacy", (el) => el.innerText);
    assert(!/EmailJS/i.test(text), "l'informativa cita ancora EmailJS");
    assert(!/Form contatti/i.test(text), "l'informativa cita ancora il form contatti");
});


check("nav", async ({ open }) => {
    const page = await open("/");
    const labels = await page.$$eval('nav[aria-label="Navigazione principale"] .lg\\:flex a', (els) =>
        els.map((a) => [a.textContent.trim(), a.getAttribute("href")]),
    );
    const want = [["Chi sono", "/"], ["Progetti", "/progetti"], ["Competenze", "/competenze"], ["Percorso", "/percorso"], ["Contatti", "/contatti"]];
    assert(JSON.stringify(labels) === JSON.stringify(want), `voci navbar: ${JSON.stringify(labels)}`);
    assert(!(await page.$("#faq")), "#faq esiste ancora");
    const faqCount = await page.$$eval('script[type="application/ld+json"]', (els) => {
        for (const el of els) {
            const data = JSON.parse(el.textContent);
            const nodes = data["@graph"] ?? [data];
            const faq = nodes.find((n) => n["@type"] === "FAQPage");
            if (faq) return faq.mainEntity.length;
        }
        return 0;
    });
    assert(faqCount === 4, `FAQPage con ${faqCount} domande`);
});

check("old-hashes", async ({ open }) => {
    // I vecchi link del sito a pagina unica portano alla pagina nuova.
    const moves = { "#skills": "/progetti", "#experience": "/percorso", "#contacts": "/contatti", "#privacy": "/privacy", "#accessibilita": "/accessibilita" };
    for (const [hash, path] of Object.entries(moves)) {
        const page = await open("/" + hash);
        await page.waitForURL((u) => u.pathname === path);
        assert(page.errors.length === 0, `${hash}: ${page.errors.join(" | ")}`);
    }
    for (const hash of ["#faq", "#about"]) {
        const page = await open("/" + hash);
        assert(new URL(page.url()).pathname === "/", `${hash} porta a ${page.url()}`);
        assert(await page.$("#about"), `${hash}: #about mancante`);
    }
});

check("hero", async ({ open }) => {
    const page = await open("/");
    const h = await page.$eval("#about-heading", (el) => {
        const cs = getComputedStyle(el);
        const caret = el.querySelector("span.hero-caret");
        return {
            text: el.innerText.replace(/\s+/g, " ").trim(),
            height: el.getBoundingClientRect().height,
            fontSize: parseFloat(cs.fontSize),
            caretHidden: caret?.getAttribute("aria-hidden"),
            next: el.parentElement.querySelector("p")?.textContent ?? "",
        };
    });
    assert(h.text === "Simone Penza", `h1: "${h.text}"`);
    assert(h.caretHidden === "true", "cursore mancante o non aria-hidden");
    assert(h.fontSize >= 120, `font-size h1 ${h.fontSize}px`);
    assert(h.height < 1.4 * h.fontSize, `h1 su più righe (${h.height}px)`);
    const intro = await page.$eval("#about", (el) => el.innerText);
    assert(intro.includes("Sono un tecnico IT e sviluppatore web a Lissone (MB)"), "frase answerFirst mancante");
    const cells = await page.$$eval("[data-status-row] > div", (els) =>
        els.map((d) => [d.querySelector("dt")?.textContent.trim(), d.querySelector("dd")?.textContent.trim()]),
    );
    const labels = cells.map((c) => c[0]);
    assert(JSON.stringify(labels) === JSON.stringify(["Lavoro a", "Progetti pubblici", "Trovami su"]), `etichette: ${JSON.stringify(labels)}`);
    assert(cells[1][1] === "11 su GitHub", `seconda cella: ${cells[1][1]}`);
});

check("hero-wrap", async ({ open }) => {
    const page = await open("/", { width: 360 });
    const [sw, cw] = await page.$eval("#about-heading", (el) => [el.scrollWidth, el.clientWidth]);
    assert(sw <= cw, `h1 esce dal box a 360px: ${sw} > ${cw}`);
});

check("caret-reduced", async ({ open }) => {
    const page = await open("/", { reducedMotion: "reduce" });
    const anim = await page.$eval(".hero-caret", (el) => getComputedStyle(el).animationName);
    assert(anim === "none", `animazione cursore: ${anim}`);
});


check("marquee", async ({ open }) => {
    const page = await open("/progetti");
    const info = await page.evaluate(() => {
        const m = document.querySelector("#skills [data-skill-marquee]");
        const h = document.getElementById("skills-heading");
        if (!m || !h) return null;
        return {
            before: Boolean(m.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING),
            text: m.textContent,
        };
    });
    assert(info, "nastro o titolo progetti mancante");
    assert(info.before, "il nastro non viene prima del titolo dei progetti");
    assert(info.text.includes("React") && info.text.includes("SQL Server"), "tecnologie mancanti nel nastro");
    const reduced = await open("/progetti", { reducedMotion: "reduce" });
    const anim = await reduced.$eval("[data-skill-marquee] .animate-marquee", (el) => getComputedStyle(el).animationName);
    assert(anim === "none", `animazione nastro: ${anim}`);
});


const previewTitle = (page) =>
    page.$eval("aside[data-project-preview] [data-preview-title]", (el) => el.textContent.trim());

check("index-rows", async ({ open }) => {
    const page = await open("/progetti");
    const rows = await page.$$eval("#skills li[data-project]", (els) =>
        els.map((li) => ({
            n: li.querySelector("[data-n]")?.textContent.trim(),
            name: li.querySelector("[data-name]")?.textContent.trim(),
            blurb: li.querySelector("[data-blurb]")?.textContent.trim(),
            status: li.querySelector("[data-status]")?.textContent.trim(),
        })),
    );
    assert(rows.length === 12, `${rows.length} righe`);
    rows.forEach((r, i) => {
        assert(r.n === String(i + 1).padStart(2, "0"), `riga ${i}: numero ${r.n}`);
        assert(r.name && r.blurb && r.status, `riga ${i} incompleta: ${JSON.stringify(r)}`);
    });
});

check("index-desktop", async ({ open }) => {
    const page = await open("/progetti");
    assert(!(await page.$('[aria-roledescription="carousel"]')), "il carosello esiste ancora");
    await page.hover('#skills li[data-project="flowmoney"] button');
    assert((await previewTitle(page)) === "Flowmoney", `anteprima: ${await previewTitle(page)}`);
    const alt = await page.$eval("aside[data-project-preview] img", (el) => el.alt);
    assert(alt === "Anteprima del progetto Flowmoney", `alt: ${alt}`);
});

check("index-keyboard", async ({ open }) => {
    const page = await open("/progetti");
    await page.focus('#skills li[data-project="react-task"] button');
    for (let i = 0; i < 20; i++) {
        const id = await page.evaluate(() => document.activeElement.closest("li[data-project]")?.dataset.project);
        if (id === "nms26") break;
        await page.keyboard.press("Tab");
    }
    const focused = await page.evaluate(() => ({
        id: document.activeElement.closest("li[data-project]")?.dataset.project,
        outline: getComputedStyle(document.activeElement).outlineStyle,
    }));
    assert(focused.id === "nms26", `focus su ${focused.id}`);
    assert(focused.outline !== "none", "focus non visibile");
    assert((await previewTitle(page)) === "NMS26", `anteprima: ${await previewTitle(page)}`);
});

check("index-mobile", async ({ open }) => {
    const page = await open("/progetti", { width: 375 });
    const asideVisible = await page.$eval("aside[data-project-preview]", (el) => el.offsetParent !== null).catch(() => false);
    assert(!asideVisible, "pannello laterale visibile su mobile");
    const btn = (id) => `#skills li[data-project="${id}"] button`;
    await page.click(btn("dropeasy"));
    assert((await page.getAttribute(btn("dropeasy"), "aria-expanded")) === "true", "dropeasy non espansa");
    const link = await page.$$eval('#skills li[data-project="dropeasy"] a', (as) =>
        as.map((a) => [a.textContent.trim(), a.href]).find(([t]) => t.startsWith("Apri su GitHub")) ?? [],
    );
    assert(link[0].startsWith("Apri su GitHub") && link[1] === "https://github.com/simone-2006/dropeasy", `link: ${link}`);
    await page.click(btn("react-task"));
    assert((await page.getAttribute(btn("dropeasy"), "aria-expanded")) === "false", "dropeasy resta espansa");
});

check("preview-fallback", async ({ open }) => {
    const page = await open("/progetti");
    await page.hover('#skills li[data-project="ollama-chatbot"] button');
    const info = await page.$eval("aside[data-project-preview]", (el) => ({
        img: Boolean(el.querySelector("img")),
        family: getComputedStyle(el.querySelector("[data-fallback-name]") ?? el).fontFamily,
    }));
    assert(!info.img, "c'è un'immagine per un progetto senza screenshot");
    assert(info.family.includes("Playfair"), `font del nome: ${info.family}`);
});

check("index-dark-contrast", async ({ open }) => {
    const page = await open("/progetti", { theme: "dark" });
    await page.hover('#skills li[data-project="flowmoney"] button');
    const colors = await page.$eval('#skills li[data-project="flowmoney"] button', (b) =>
        [...b.querySelectorAll("*")].map((el) => getComputedStyle(el).color),
    );
    assert(!colors.includes("rgb(196, 165, 116)"), "testo in accent-secondary sulla riga attiva");
});

check("experience-cols", async ({ open, assert }) => {
    const layout = async (width) => {
        const page = await open("/percorso", { width });
        const heading = (await page.locator("#experience-heading").textContent()).trim();
        assert(heading === "Percorso", `titolo sezione "${heading}"`);
        const card = page.locator("#experience h3").first();
        await card.scrollIntoViewIfNeeded();
        const title = await card.boundingBox();
        const section = await page.locator("#experience [data-exp-section]").first().boundingBox();
        assert(title && section, "titolo o sottosezione mancanti");
        return { title, section };
    };
    const wide = await layout(1280);
    assert(wide.section.x > wide.title.x + wide.title.width, "a 1280px le sottosezioni non sono a destra del titolo");
    const narrow = await layout(375);
    assert(narrow.section.y > narrow.title.y + narrow.title.height, "a 375px le sottosezioni non stanno sotto il titolo");
});

check("live-links", async ({ open, assert }) => {
    const page = await open("/progetti");
    const live = {
        "react-task": "https://reacttaskdemo.simonepenza.cloud/",
        flowmoney: "https://flowmoneydemo.simonepenza.cloud/",
        dropeasy: "https://dropeasy.vercel.app/",
    };
    const siteLink = () =>
        page.$$eval("aside[data-project-preview] a", (as) =>
            as.filter((a) => a.textContent.trim().startsWith("Apri il sito")).map((a) => [a.href, a.target, a.rel]),
        );
    for (const [id, url] of Object.entries(live)) {
        await page.hover(`#skills li[data-project="${id}"] button`);
        const links = await siteLink();
        assert(links.length === 1 && links[0][0] === url, `${id}: ${JSON.stringify(links)}`);
        assert(links[0][1] === "_blank" && links[0][2].includes("noopener"), `${id}: target/rel`);
    }
    for (const id of ["nms26", "nexo-erp", "contacts-simone"]) {
        await page.hover(`#skills li[data-project="${id}"] button`);
        assert((await siteLink()).length === 0, `${id} non dovrebbe avere il link al sito`);
    }
    const mobile = await open("/progetti", { width: 375 });
    await mobile.click('#skills li[data-project="flowmoney"] button');
    const m = await mobile.$$eval('#skills li[data-project="flowmoney"] a', (as) => as.map((a) => a.textContent.trim()));
    assert(m.some((t) => t.startsWith("Apri il sito")), `mobile: ${m}`);
});

check("photo", async ({ open, assert }) => {
    for (const width of [1280, 1024, 375]) {
        const page = await open("/", { width });
        const img = page.locator("#about img[data-portrait]");
        const info = await img.evaluate((el) => ({
            alt: el.alt,
            natural: el.naturalWidth,
            complete: el.complete,
            src: el.currentSrc,
            border: getComputedStyle(el).borderTopWidth,
        }));
        assert(info.src.endsWith("/simone-penza.webp"), `${width}px foto non scontornata: ${info.src}`);
        assert(info.border === "0px", `${width}px la foto scontornata ha la cornice`);
        assert(info.alt === "Simone Penza", `${width}px alt: ${info.alt}`);
        assert(info.complete && info.natural > 0, `${width}px foto non caricata`);
        const box = await img.boundingBox();
        const h1 = await page.locator("#about-heading").boundingBox();
        assert(box.width >= 96 && box.x >= 0 && box.x + box.width <= width, `${width}px riquadro foto ${JSON.stringify(box)}`);
        const overlap = box.x < h1.x + h1.width && box.x + box.width > h1.x && box.y < h1.y + h1.height && box.y + box.height > h1.y;
        assert(!overlap, `${width}px la foto copre il nome`);
        const beside = box.x >= h1.x + h1.width && box.y < h1.y + h1.height && box.y + box.height > h1.y;
        assert(beside, `${width}px la foto non è a destra del nome`);
    }
});

check("photo-seo", async ({ open, assert }) => {
    const page = await open("/");
    const og = await page.getAttribute('meta[property="og:image"]', "content");
    assert(og === "https://www.simonepenza.com/og-simone-penza.jpg", `og:image ${og}`);
    const tw = await page.getAttribute('meta[name="twitter:image"]', "content");
    assert(tw === og, `twitter:image ${tw}`);
    const graph = JSON.parse(await page.$eval('script[type="application/ld+json"]', (el) => el.textContent))["@graph"];
    const person = graph.find((n) => n["@type"] === "Person");
    const photo = graph.find((n) => n["@id"] === person.image?.["@id"]);
    assert(photo?.contentUrl === "https://www.simonepenza.com/simone-penza.jpg", `Person.image ${JSON.stringify(person.image)}`);
    for (const path of ["/simone-penza.jpg", "/og-simone-penza.jpg"]) {
        const res = await page.request.get(new URL(path, page.url()).href);
        assert(res.ok() && res.headers()["content-type"].startsWith("image/jpeg"), `${path} ${res.status()}`);
    }
    const sitemap = await (await page.request.get(new URL("/sitemap.xml", page.url()).href)).text();
    assert(sitemap.includes("<image:loc>https://www.simonepenza.com/simone-penza.jpg</image:loc>"), "sitemap senza foto");
});

check("dj-link", async ({ open, assert }) => {
    // Il sito da DJ è collegato in modo visibile dalla home e dal footer di ogni pagina, e nel testo statico.
    const DJ = "https://dj.simonepenza.com";
    for (const path of ["/", "/progetti", "/competenze", "/contatti"]) {
        const html = await (await fetch(BASE + path)).text();
        assert(html.includes(`href="${DJ}"`), `${path}: testo statico senza link al sito da DJ`);
        assert(!html.includes("www.simonepenza.cloud"), `${path}: vecchio dominio ancora presente`);
        const page = await open(path);
        assert(await page.isVisible(`footer a[href="${DJ}"]`), `${path}: footer senza link al sito da DJ`);
        if (path === "/") assert(await page.isVisible(`a[data-explore="dj"][href="${DJ}"]`), "home senza scheda DJ");
    }
});

check("default-light", async ({ open, assert }) => {
    const page = await open("/", { system: "dark" });
    const dark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    assert(!dark, "con il sistema in tema scuro il sito parte scuro");
    await page.click('button[aria-label="Attiva tema scuro"]');
    assert(await page.evaluate(() => document.documentElement.classList.contains("dark")), "il pulsante non attiva il tema scuro");
});

check("no-services-claim", async ({ open, assert }) => {
    // Simone lavora per un'azienda: il sito non dice che offre servizi alle aziende della zona.
    const page = await open("/");
    const about = await page.$eval("#about", (el) => el.innerText);
    assert(!about.includes("supporto informatico e infrastruttura IT per aziende"), "frase sui servizi ancora nell'hero");
    const html = await (await page.request.get(page.url())).text();
    for (const bad of ["per aziende in Brianza", "ProfessionalService", "Opero in Brianza"]) {
        assert(!html.includes(bad), `index.html contiene ancora "${bad}"`);
    }
    for (const path of ["/llms.txt", "/index.md"]) {
        const text = await (await page.request.get(new URL(path, page.url()).href)).text();
        assert(!/per aziende in Brianza|Opero in/.test(text), `${path} contiene ancora la frase sui servizi`);
    }
});

check("forge-private", async ({ open, assert }) => {
    // Forge è in sviluppo e il suo repository resta privato: nessun link che porterebbe a un 404.
    const page = await open("/progetti");
    const html = await (await page.request.get(page.url())).text();
    assert(!html.includes("forge-wp-page-builder\""), "index.html linka il repository di Forge");
    await page.hover('#skills li[data-project="forge-wp-page-builder"] button');
    const links = await page.$$eval("aside[data-project-preview] a", (as) => as.map((a) => a.href));
    assert(!links.some((h) => h.includes("forge-wp-page-builder")), `anteprima Forge: ${links}`);
    const all = await page.$$eval("a", (as) => as.map((a) => a.href));
    assert(!all.some((h) => h.includes("github.com/simone-2006/forge")), "c'è ancora un link al repository di Forge");
    const mobile = await open("/progetti", { width: 375 });
    await mobile.click('#skills li[data-project="forge-wp-page-builder"] button');
    const m = await mobile.$$eval('#skills li[data-project="forge-wp-page-builder"] a', (as) => as.map((a) => a.textContent.trim()));
    assert(!m.some((t) => t.startsWith("Apri su GitHub")), `mobile: ${m}`);
});

check("person-sameas", async ({ open, assert }) => {
    // Google collega sito e profili alla stessa persona tramite Person.sameAs.
    const LINKEDIN = "https://www.linkedin.com/in/simonepenza/";
    const page = await open("/");
    const graph = JSON.parse(await page.$eval('script[type="application/ld+json"]', (el) => el.textContent))["@graph"];
    const person = graph.find((n) => n["@type"] === "Person");
    for (const url of [LINKEDIN, "https://github.com/simone-2006"]) {
        assert(person.sameAs?.includes(url), `sameAs senza ${url}: ${JSON.stringify(person.sameAs)}`);
    }
    const hrefs = await page.$$eval("a", (as) => as.map((a) => a.href));
    assert(hrefs.includes(LINKEDIN), "il link LinkedIn visibile non punta al nuovo profilo");
    for (const path of ["/", "/llms.txt", "/index.md"]) {
        const text = await (await page.request.get(new URL(path, page.url()).href)).text();
        assert(!text.includes("simone-penza-604031388"), `${path} usa ancora il vecchio LinkedIn`);
    }
});

check("cv-centered", async ({ open, assert }) => {
    const page = await open("/contatti", { width: 375 });
    const img = page.locator('#contacts img[alt="Anteprima del mio curriculum"]');
    await img.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1600); // fine dell'animazione d'ingresso
    const heading = await page.locator("#contacts h3", { hasText: "Il mio CV" }).boundingBox();
    const column = await page.locator("#contacts h3", { hasText: "Il mio CV" }).evaluate((el) => {
        const r = el.parentElement.getBoundingClientRect();
        return { x: r.x, width: r.width };
    });
    const mid = column.x + column.width / 2;
    for (const [name, loc] of [["anteprima", img], ["pulsante", page.locator("#contacts a[download]")]]) {
        const box = await loc.boundingBox();
        const center = box.x + box.width / 2;
        assert(Math.abs(center - mid) < 2, `${name} non centrato: ${center.toFixed(1)} vs ${mid.toFixed(1)}`);
    }
    assert(heading, "titolo CV mancante");
});

check("competenze", async ({ open, assert }) => {
    const page = await open("/competenze");
    assert(page.errors.length === 0, `errori: ${page.errors.join(" | ")}`);
    const h1 = await page.$eval("#competenze h1", (el) => el.textContent.trim());
    assert(h1 === "Le mie competenze", `h1: ${h1}`);
    const intro = await page.$eval("#competenze h1 + p", (el) => el.textContent);
    assert(intro.startsWith("Sono Simone Penza, tecnico IT e sviluppatore web a Lissone (MB)"), `intro: ${intro}`);
    const areas = await page.$$eval("#competenze section[id] h2", (els) => els.map((e) => e.textContent.trim()));
    for (const want of ["Sviluppo web", "Database", "Microsoft 365", "Sistemi e reti", "Supporto IT", "WordPress"]) {
        assert(areas.includes(want), `area mancante: ${want}`);
    }
    const rows = await page.$$eval("[data-skill]", (els) => els.map((el) => Boolean(el.querySelector("[data-skill-level]"))));
    assert(rows.length > 20 && rows.every(Boolean), `righe senza livello (${rows.length})`);
    const text = await page.$eval("#competenze", (el) => el.innerText);
    assert(!/\b(Java|C\+\+)\b/.test(text), "compaiono linguaggi solo scolastici");
    assert(!/%/.test(text), "compaiono percentuali");
    const active = await page.$eval('nav[aria-label="Navigazione principale"] a[aria-current="page"]', (a) => a.textContent.trim());
    assert(active === "Competenze", `voce attiva: ${active}`);
    const canonical = await page.$eval('link[rel="canonical"]', (l) => l.href);
    assert(canonical.endsWith("/competenze"), `canonical: ${canonical}`);
});

check("competenze-seo", async ({ assert }) => {
    // HTML servito prima di JavaScript: quello che leggono crawler e LLM
    const html = await (await fetch(`${BASE}/competenze`)).text();
    const title = html.match(/<title>([^<]*)/)?.[1] ?? "";
    assert(title.includes("Simone Penza") && title.length <= 60, `title: ${title} (${title.length})`);
    const desc = html.match(/name="description"\s+content="([^"]*)"/)?.[1] ?? "";
    assert(desc.length >= 120 && desc.length <= 160 && desc.includes("Lissone"), `description (${desc.length})`);
    for (const geo of ['name="geo.region" content="IT-MB"', 'name="geo.placename" content="Lissone"', 'rel="canonical" href="https://www.simonepenza.com/competenze"']) {
        assert(html.includes(geo), `manca ${geo}`);
    }
    assert(!html.includes("competenze:static") && !html.includes("competenze:jsonld"), "segnaposto non sostituiti");
    assert(/<h1>Competenze di Simone Penza<\/h1>/.test(html), "h1 statico mancante");
    assert(["SQL Server", "Exchange Online", "Stampanti", "Installazione di Windows"].every((w) => html.includes(w)), "testo statico incompleto");
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const types = ld["@graph"].map((n) => n["@type"]);
    for (const t of ["ProfilePage", "BreadcrumbList", "ItemList", "Person"]) assert(types.includes(t), `JSON-LD senza ${t}`);
    const person = ld["@graph"].find((n) => n["@type"] === "Person");
    assert(person.knowsAbout.includes("SQL Server") && !person.knowsAbout.includes("PWA"), "knowsAbout errato");
    assert(person.address.addressLocality === "Lissone", "indirizzo mancante");
    const md = await fetch(`${BASE}/competenze.md`);
    assert(md.ok && (await md.text()).startsWith("# Competenze di Simone Penza"), "competenze.md mancante");
});

check("competenze-nav", async ({ open, assert }) => {
    const progetti = await open("/progetti");
    assert(await progetti.$('#skills a[href="/competenze"]'), "manca il link alle competenze nei progetti");
    const page = await open("/competenze");
    await page.click('nav[aria-label="Navigazione principale"] a[href="/percorso"]');
    await page.waitForURL(/\/percorso$/);
    assert(await page.$("#experience"), "dalla pagina competenze non arriva al percorso");
});

check("pages", async ({ open, assert }) => {
    // Ogni pagina ha il suo indirizzo, un solo h1, SEO e GEO propri e i collegamenti alle altre.
    const all = [
        ["/", "home", "about"],
        ["/progetti", "progetti", "skills"],
        ["/competenze", "competenze", "competenze"],
        ["/percorso", "percorso", "experience"],
        ["/contatti", "contatti", "contacts"],
        ["/privacy", "privacy", "privacy"],
        ["/accessibilita", "accessibilita", "accessibilita"],
    ];
    const titles = new Set();
    const descriptions = new Set();
    for (const [path, key, id] of all) {
        const html = await (await fetch(BASE + path)).text();
        assert(html.includes(`data-page="${key}"`), `${path}: HTML sbagliato`);
        const title = html.match(/<title>([^<]*)/)?.[1] ?? "";
        const desc = html.match(/name="description"\s+content="([^"]*)"/)?.[1] ?? "";
        assert(title.includes("Simone Penza") && title.length <= 65, `${path}: title "${title}" (${title.length})`);
        assert(desc.length >= 110 && desc.length <= 165, `${path}: description di ${desc.length} caratteri`);
        titles.add(title);
        descriptions.add(desc);
        const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1];
        assert(canonical === `https://www.simonepenza.com${path}`, `${path}: canonical ${canonical}`);
        for (const geo of ['name="geo.region" content="IT-MB"', 'name="geo.placename" content="Lissone"', 'name="ICBM"']) {
            assert(html.includes(geo), `${path}: manca ${geo}`);
        }
        assert(!html.includes("page:head") && !html.includes("page:static"), `${path}: segnaposto non sostituiti`);
        const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
        assert(ld["@graph"].some((n) => n["@type"] === "BreadcrumbList" || n["@type"] === "WebSite"), `${path}: JSON-LD senza breadcrumb`);
        for (const link of ["/progetti", "/competenze", "/percorso", "/contatti"]) {
            assert(html.includes(`href="${link}"`), `${path}: il testo statico non collega ${link}`);
        }

        const page = await open(path);
        assert(page.errors.length === 0, `${path}: ${page.errors.join(" | ")}`);
        assert(await page.$(`#${id}`), `${path}: #${id} mancante`);
        const h1 = await page.$$eval("h1", (els) => els.length);
        assert(h1 === 1, `${path}: ${h1} h1`);
        const current = await page.$$eval('nav[aria-label="Navigazione principale"] .lg\\:flex a[aria-current="page"]', (as) => as.map((a) => a.getAttribute("href")));
        const inMenu = !["privacy", "accessibilita"].includes(key);
        assert(JSON.stringify(current) === JSON.stringify(inMenu ? [path] : []), `${path}: voce attiva ${current}`);
        const footer = await page.$$eval("footer a", (as) => as.map((a) => a.getAttribute("href")));
        for (const link of ["/", "/progetti", "/competenze", "/percorso", "/contatti", "/privacy", "/accessibilita"]) {
            assert(footer.includes(link), `${path}: il footer non collega ${link}`);
        }
        if (inMenu && key !== "home") {
            const pager = await page.$$eval("[data-page-nav] a", (as) => as.map((a) => a.getAttribute("href")));
            assert(pager.length >= 1, `${path}: manca il link alla pagina successiva`);
        }
    }
    assert(titles.size === all.length && descriptions.size === all.length, "title o description ripetuti");

    const home = await open("/");
    const explore = await home.$$eval("[data-explore]", (as) => as.map((a) => a.getAttribute("href")));
    assert(JSON.stringify(explore) === JSON.stringify(["/progetti", "/competenze", "/percorso", "/contatti", "https://dj.simonepenza.com"]), `home: ${explore}`);
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    for (const [path] of all) assert(sitemap.includes(`<loc>https://www.simonepenza.com${path}</loc>`), `sitemap senza ${path}`);
});

check("competenze-overflow", async ({ open, assert }) => {
    for (const width of [360, 768, 1280]) {
        for (const theme of ["light", "dark"]) {
            const page = await open("/competenze", { width, theme });
            const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
            assert(sw <= iw, `scroll orizzontale a ${width}px (${theme}): ${sw} > ${iw}`);
        }
    }
});

// ---------------------------------------------------------------- runner

async function waitForServer() {
    for (let i = 0; i < 100; i++) {
        try {
            const res = await fetch(BASE);
            if (res.ok) return;
        } catch {
            // non ancora pronto
        }
        await new Promise((r) => setTimeout(r, 150));
    }
    throw new Error("vite preview non risponde");
}

const wanted = process.argv.slice(2);
const selected = wanted.length ? checks.filter((c) => wanted.includes(c.name)) : checks;
const unknown = wanted.filter((n) => !checks.some((c) => c.name === n));
if (unknown.length) {
    console.error(`controlli sconosciuti: ${unknown.join(", ")}`);
    process.exit(2);
}

const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], {
    stdio: "ignore",
    detached: true,
});
let failed = 0;
const browser = await chromium.launch();
try {
    await waitForServer();
    for (const { name, fn } of selected) {
        const pages = [];
        // theme: tema del sito (il tema scuro si attiva col pulsante); system: preferenza del sistema
        const open = async (path = "/", { width = 1280, theme = "light", system = theme, reducedMotion = "no-preference" } = {}) => {
            const page = await browser.newPage({
                viewport: { width, height: 900 },
                colorScheme: system,
                reducedMotion,
            });
            page.setDefaultTimeout(3000);
            page.errors = [];
            page.on("pageerror", (e) => page.errors.push(e.message));
            page.on("console", (m) => {
                // i 404 sono controllati sotto, con l'URL
                if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) page.errors.push(m.text());
            });
            page.on("response", (r) => {
                // gli script di Vercel Analytics esistono solo in produzione
                if (r.status() >= 400 && !r.url().includes("/_vercel/")) page.errors.push(`${r.status()} ${r.url()}`);
            });
            await page.goto(BASE + path);
            await page.waitForLoadState("networkidle");
            if (theme === "dark") await page.click('button[aria-label="Attiva tema scuro"]');
            pages.push(page);
            return page;
        };
        try {
            await fn({ open, assert });
            console.log(`ok    ${name}`);
        } catch (e) {
            failed++;
            console.log(`FAIL  ${name}: ${e.message}`);
        } finally {
            await Promise.all(pages.map((p) => p.close()));
        }
    }
} finally {
    await browser.close();
    try {
        process.kill(-server.pid);
    } catch {
        // già chiuso
    }
}
process.exit(failed ? 1 : 0);
