import { ArrowRight } from "lucide-react";
import { pages } from "../../data/site";

/** Home: collegamenti alle altre pagine del sito. */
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
            </ul>
        </section>
    );
}
