import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import NavbarButton from "../ui/NavbarButton";
import Logo from "../ui/Logo";
import { pages } from "../../data/site";
import { useTheme } from "../../hooks/theme";

/** Menu del sito: ogni voce è una pagina con il suo indirizzo. */
export default function Navbar({ currentPage }) {
    const { theme, toggleTheme } = useTheme();
    const mobileNavId = useId();
    const [menuOpen, setMenuOpen] = useState(false);
    const navRef = useRef(null);
    const menuButtonRef = useRef(null);
    const mobileNavRef = useRef(null);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;

        const syncHeaderHeight = () => {
            document.documentElement.style.setProperty("--header-height", `${nav.offsetHeight}px`);
        };

        syncHeaderHeight();
        const observer = new ResizeObserver(syncHeaderHeight);
        observer.observe(nav);
        return () => observer.disconnect();
    }, [menuOpen]);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)");
        const closeOnDesktop = (event) => {
            if (event.matches) setMenuOpen(false);
        };
        media.addEventListener("change", closeOnDesktop);
        return () => media.removeEventListener("change", closeOnDesktop);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const menu = mobileNavRef.current;
        const focusable = menu?.querySelectorAll("a[href], button:not([disabled])");
        focusable?.[0]?.focus();

        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
                return;
            }

            if (event.key !== "Tab" || !focusable?.length) return;

            const items = Array.from(focusable);
            const first = items[0];
            const last = items[items.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        const onPointerDown = (event) => {
            if (!navRef.current?.contains(event.target)) setMenuOpen(false);
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("pointerdown", onPointerDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("pointerdown", onPointerDown);
        };
    }, [menuOpen]);

    return (
        <nav
            ref={navRef}
            aria-label="Navigazione principale"
            className={`page-gutter sticky top-0 z-50 flex items-center justify-between border-b border-accent py-3 backdrop-blur-sm sm:py-5 ${menuOpen ? "bg-primary" : "bg-primary/80"}`}
        >
            <motion.a
                href="/"
                aria-label="Simone Penza, vai alla pagina iniziale"
                className="-my-1 inline-flex items-center py-1 text-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <Logo className="h-5 w-auto sm:h-6" />
            </motion.a>
            <div className="flex items-center gap-4">
                <div className="hidden lg:flex items-center gap-5">
                    {pages.map((item) => (
                        <NavbarButton key={item.page} href={item.href} active={currentPage === item.page}>
                            {item.title}
                        </NavbarButton>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "Attiva tema scuro" : "Attiva tema chiaro"}
                    aria-pressed={theme === "dark"}
                    className="font-sans text-sm font-medium transition-colors text-muted hover:text-text p-2 -m-2 min-h-11 min-w-11 inline-flex items-center justify-center cursor-pointer"
                >
                    {theme === "light" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                </button>
                <button
                    ref={menuButtonRef}
                    type="button"
                    className="lg:hidden p-2 -m-2 min-h-11 min-w-11 inline-flex items-center justify-center text-muted hover:text-text"
                    aria-expanded={menuOpen}
                    aria-controls={mobileNavId}
                    aria-haspopup="true"
                    aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                </button>
            </div>
            {menuOpen ? (
                <div
                    id={mobileNavId}
                    ref={mobileNavRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu di navigazione"
                    className="absolute left-0 right-0 top-full z-50 flex max-h-[min(70vh,calc(100dvh-var(--header-height)))] flex-col gap-1 overflow-y-auto border-b border-accent bg-primary px-4 py-3 shadow-sm lg:hidden"
                >
                    {pages.map((item) => (
                        <NavbarButton
                            key={item.page}
                            href={item.href}
                            active={currentPage === item.page}
                            className="w-fit py-2"
                        >
                            {item.title}
                        </NavbarButton>
                    ))}
                </div>
            ) : null}
        </nav>
    );
}
