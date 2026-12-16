import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Competenze from "./components/layout/Competenze";
import BackToTop from "./components/ui/BackToTop";
import { ThemeProvider } from "./hooks/theme";

const goHome = (id = "about") => {
    window.location.assign(`/#${typeof id === "string" ? id : "about"}`);
};

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider>
            <a href="#competenze" className="skip-link">
                Vai al contenuto
            </a>
            <div className="min-w-0 overflow-x-clip bg-primary">
                <Navbar hideSections currentPage="competenze" sectionHrefPrefix="/" onHome={goHome} />
                <Competenze />
                <Footer hrefPrefix="/" />
            </div>
            <BackToTop targetId="competenze" />
            <Analytics />
            <SpeedInsights />
        </ThemeProvider>
    </StrictMode>,
);
