import { djSite, legalPages, pages } from "../../data/site";

const linkClass = "transition-colors hover:text-text";

export default function Footer({ currentPage }) {
  return (
    <footer className="page-gutter flex w-full flex-col items-center gap-4 border-t border-accent bg-primary pt-9 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-xs text-muted lg:flex-row lg:justify-between lg:text-left">
      <p>© {new Date().getFullYear()} Simone Penza</p>
      <nav aria-label="Pagine del sito" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {pages.map((item) => (
          <a
            key={item.page}
            href={item.href}
            aria-current={currentPage === item.page ? "page" : undefined}
            className={linkClass}
          >
            {item.title}
          </a>
        ))}
        <a href={djSite.url} target="_blank" rel="noopener" className={linkClass}>
          {djSite.title}
          <span className="sr-only"> (si apre in una nuova scheda)</span>
        </a>
      </nav>
      <nav aria-label="Legale" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        {legalPages.map((item, i) => (
          <span key={item.page} className="contents">
            {i > 0 ? (
              <span aria-hidden="true" className="text-border-color">
                ·
              </span>
            ) : null}
            <a
              href={item.href}
              aria-current={currentPage === item.page ? "page" : undefined}
              className={linkClass}
            >
              {item.title}
            </a>
          </span>
        ))}
      </nav>
    </footer>
  );
}
