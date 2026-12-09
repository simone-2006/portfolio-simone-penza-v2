import { useContext } from "react";
import { contactsContext, nowContext, projectsContext } from "../../context/appContext";

function ExternalLink({ href, children }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border-color underline-offset-4 transition-colors hover:decoration-accent-secondary"
        >
            {children}
            <span className="sr-only"> (si apre in una nuova scheda)</span>
        </a>
    );
}

function Cell({ label, children }) {
    return (
        <div className="min-w-0 border-border-color py-4 md:border-l md:px-5 md:first:border-l-0 md:first:pl-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 font-serif text-xl leading-snug text-text">{children}</dd>
        </div>
    );
}

export default function StatusRow() {
    const now = useContext(nowContext);
    const projects = useContext(projectsContext);
    const contact = useContext(contactsContext);
    const { linkedin, github } = contact.social;

    return (
        <dl
            data-status-row
            className="grid grid-cols-1 gap-x-6 border-t border-b border-t-text border-b-border-color min-[400px]:grid-cols-2 md:grid-cols-4 md:gap-x-0"
        >
            <Cell label="Lavoro a">{now.workplace}</Cell>
            <Cell label="Sto costruendo">
                <ExternalLink href={now.building.url}>{now.building.title}</ExternalLink>
            </Cell>
            <Cell label="Progetti pubblici">{projects.length} su GitHub</Cell>
            <Cell label="Trovami su">
                <ExternalLink href={linkedin.url}>{linkedin.label}</ExternalLink>
                {" · "}
                <ExternalLink href={github.url}>{github.label}</ExternalLink>
            </Cell>
        </dl>
    );
}
