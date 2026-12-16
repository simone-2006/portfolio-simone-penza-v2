import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AboutMe from "./components/layout/AboutMe";
import Explore from "./components/layout/Explore";
import Skills from "./components/layout/Skills";
import Competenze from "./components/layout/Competenze";
import Experience from "./components/layout/Experience";
import Contatti from "./components/layout/Contatti";
import Privacy from "./components/layout/Privacy";
import Accessibilita from "./components/layout/Accessibilita";
import BackToTop from "./components/ui/BackToTop";
import PageNav from "./components/ui/PageNav";
import { ThemeProvider } from "./hooks/theme";
import { legacyHashes } from "./data/site";

// Ogni pagina ha il suo HTML con <html data-page="...">: qui si sceglie il contenuto.
const content = {
    home: () => (
        <>
            <AboutMe />
            <Explore />
        </>
    ),
    progetti: Skills,
    competenze: Competenze,
    percorso: Experience,
    contatti: Contatti,
    privacy: Privacy,
    accessibilita: Accessibilita,
};

const currentPage = document.documentElement.dataset.page ?? "home";

// Vecchi link del sito a pagina unica (es. /#contacts): portano alla pagina nuova.
const hash = window.location.hash.slice(1);
const legacyTarget = currentPage === "home" ? legacyHashes[hash] : undefined;
if (legacyTarget && legacyTarget !== "/") {
    window.location.replace(legacyTarget);
} else {
    if (legacyTarget === "/") history.replaceState(null, "", "/");
    const Content = content[currentPage] ?? content.home;

    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <ThemeProvider>
                <a href="#main-content" className="skip-link">
                    Vai al contenuto
                </a>
                <div className="min-w-0 overflow-x-clip bg-primary">
                    <Navbar currentPage={currentPage} />
                    <main id="main-content" tabIndex={-1} className="outline-none">
                        <Content />
                    </main>
                    <PageNav currentPage={currentPage} />
                    <Footer currentPage={currentPage} />
                </div>
                <BackToTop />
                <Analytics />
                <SpeedInsights />
            </ThemeProvider>
        </StrictMode>,
    );
}
