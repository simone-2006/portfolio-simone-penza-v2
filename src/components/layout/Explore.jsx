import { ArrowRight, ArrowUpRight } from "lucide-react";
import { djSite, pages } from "../../data/site";

/** Home: collegamenti alle altre pagine del sito e, in fondo, al sito da DJ. */
export default function Explore() {
    return (
        <section aria-labelledby="explore-heading" className="page-section pt-0">
            <h2 id="explore-heading" className="text-xs font-semibold uppercase tracking-wide text-muted">
                Nel sito
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {pages
                    .filter((item) => item.page !== "home")
                    .map((item) => (
                        <li key={item.page}>
                            <a
                                href={item.href}
                                data-explore={item.page}
                                className="group flex h-full items-start justify-between gap-4 rounded border border-border-color bg-surface p-5 transition-colors hover:border-accent-secondary"
                            >
                                <span className="space-y-1">
                                    <span className="block font-serif text-2xl text-text">{item.title}</span>
                                    <span className="block text-sm text-muted">{item.description}</span>
                                </span>
                                <ArrowRight
                                    size={18}
                                    aria-hidden="true"
                                    className="mt-2 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-text"
                                />
                            </a>
                        </li>
                    ))}
                <li className="sm:col-span-2">
                    <a
                        href={djSite.url}
                        data-explore="dj"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-full items-start justify-between gap-4 rounded border border-border-color bg-surface p-5 transition-colors hover:border-accent-secondary"
                    >
                        <span className="space-y-1">
                            <span className="block font-serif text-2xl text-text">{djSite.title}</span>
                            <span className="block text-sm text-muted">
                                {djSite.description}
                                <span className="sr-only"> (si apre in una nuova scheda)</span>
                            </span>
                        </span>
                        <ArrowUpRight
                            size={18}
                            aria-hidden="true"
                            className="mt-2 shrink-0 text-muted transition-colors group-hover:text-text"
                        />
                    </a>
                </li>
            </ul>
        </section>
    );
}
