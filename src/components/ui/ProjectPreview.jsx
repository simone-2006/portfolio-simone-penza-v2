import { ArrowUpRight } from "lucide-react";

export default function ProjectPreview({ project, headingLevel = "h3" }) {
    const Heading = headingLevel;

    return (
        <div className="min-w-0">
            {project.image ? (
                <img
                    src={project.image}
                    alt={`Anteprima del progetto ${project.title}`}
                    className="aspect-video w-full rounded border border-border-color bg-surface object-cover"
                />
            ) : (
                <div className="flex aspect-video w-full flex-col items-start justify-end gap-2 rounded border border-border-color bg-secondary p-5">
                    <p data-fallback-name aria-hidden="true" className="font-serif text-3xl leading-tight text-text">
                        {project.title}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-muted">{project.stack}</p>
                </div>
            )}
            <Heading data-preview-title className="mt-4 font-serif text-2xl leading-snug text-text">
                {project.title}
            </Heading>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{project.blurb}</p>
            <p className="mt-2 text-xs uppercase tracking-wide text-muted">{project.stack}</p>
            <div className="mt-4 flex flex-wrap gap-x-6">
                {project.live ? (
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text underline decoration-accent-secondary underline-offset-4 transition-colors hover:decoration-text"
                    >
                        Apri il sito
                        <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="sr-only"> (si apre in una nuova scheda)</span>
                    </a>
                ) : null}
                {project.github ? (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text underline decoration-border-color underline-offset-4 transition-colors hover:decoration-accent-secondary"
                    >
                        Apri su GitHub
                        <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="sr-only"> (si apre in una nuova scheda)</span>
                    </a>
                ) : null}
            </div>
        </div>
    );
}
