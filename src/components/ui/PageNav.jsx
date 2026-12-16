import { ArrowLeft, ArrowRight } from "lucide-react";
import { pages } from "../../data/site";

/** In fondo a ogni pagina: pagina precedente e successiva, nell'ordine del menu. */
export default function PageNav({ currentPage }) {
    const index = pages.findIndex((item) => item.page === currentPage);
    // La home ha già i riquadri verso tutte le pagine: niente "Avanti" ripetuto.
    if (index <= 0) return null;
    const prev = pages[index - 1];
    const next = pages[index + 1];

    return (
        <nav
            aria-label="Pagina precedente e successiva"
            data-page-nav
            className="page-gutter mt-6 mb-16 grid gap-4 sm:grid-cols-2"
        >
            {prev ? (
                <a
                    href={prev.href}
                    rel="prev"
                    className="group flex flex-col gap-1 rounded border border-border-color bg-surface p-5 transition-colors hover:border-accent-secondary"
                >
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                        <ArrowLeft size={14} aria-hidden="true" /> Indietro
                    </span>
                    <span className="font-serif text-xl text-text">{prev.title}</span>
                    <span className="text-sm text-muted">{prev.description}</span>
                </a>
            ) : (
                <span aria-hidden="true" className="hidden sm:block" />
            )}
            {next ? (
                <a
                    href={next.href}
                    rel="next"
                    className="group flex flex-col gap-1 rounded border border-border-color bg-surface p-5 transition-colors hover:border-accent-secondary sm:items-end sm:text-right"
                >
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                        Avanti <ArrowRight size={14} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-xl text-text">{next.title}</span>
                    <span className="text-sm text-muted">{next.description}</span>
                </a>
            ) : null}
        </nav>
    );
}
