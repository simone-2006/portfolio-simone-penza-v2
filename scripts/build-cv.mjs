// Genera il CV dal sorgente cv/cv.html:
//   cv/CV_penza_simone.pdf  (A4, una pagina)
//   cv/CV_anteprima.png     (anteprima)
// Per ora resta da parte: il sito usa ancora il CV in public/. Per pubblicarlo copia i due file in public/.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

// playwright non è una dipendenza del progetto: usa quello installato globalmente (NODE_PATH).
const { chromium } = createRequire(import.meta.url)("playwright");
const root = resolve(fileURLToPath(import.meta.url), "../..");
const src = "file://" + resolve(root, "cv/cv.html");

const browser = await chromium.launch();
try {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
    await page.goto(src);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => {
        // ogni sezione deve finire dentro la pagina A4
        const bottom = document.querySelector(".page").getBoundingClientRect().bottom;
        return [...document.querySelectorAll("aside > *, main > *")].some((el) => el.getBoundingClientRect().bottom > bottom - 4);
    });
    if (overflow) throw new Error("il CV non sta in una pagina A4");
    await page.pdf({ path: resolve(root, "cv/CV_penza_simone.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
    await page.screenshot({ path: resolve(root, "cv/CV_anteprima.png"), clip: { x: 0, y: 0, width: 794, height: 1123 } });
    console.log("CV generato");
} finally {
    await browser.close();
}
