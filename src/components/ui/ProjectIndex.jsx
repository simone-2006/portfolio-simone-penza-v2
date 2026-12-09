import { useEffect, useState } from "react";
import ProjectPreview from "./ProjectPreview";

const DESKTOP_QUERY = "(min-width: 1024px)";

function useIsDesktop() {
    const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);

    useEffect(() => {
        const media = window.matchMedia(DESKTOP_QUERY);
        const onChange = (event) => setIsDesktop(event.matches);
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    return isDesktop;
}

export default function ProjectIndex({ projects }) {
    const isDesktop = useIsDesktop();
    const [activeId, setActiveId] = useState(projects[0]?.id ?? null);
    const [expandedId, setExpandedId] = useState(null);
    const active = projects.find((project) => project.id === activeId) ?? projects[0];

    if (!active) {
        return <p className="text-sm text-muted">Nessun progetto.</p>;
    }

    return (
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-12">
            <ol className="min-w-0 border-b border-border-color">
                {projects.map((project) => {
                    const highlighted = isDesktop ? project.id === active.id : project.id === expandedId;
                    const expanded = !isDesktop && project.id === expandedId;
                    const panelId = `project-${project.id}-panel`;

                    return (
                        <li key={project.id} data-project={project.id} className="border-t border-border-color">
                            <button
                                type="button"
                                aria-expanded={expanded}
                                aria-controls={isDesktop ? "project-preview" : panelId}
                                onMouseEnter={() => setActiveId(project.id)}
                                onFocus={() => setActiveId(project.id)}
                                onClick={() => {
                                    setActiveId(project.id);
                                    if (!isDesktop) {
                                        setExpandedId((current) => (current === project.id ? null : project.id));
                                    }
                                }}
                                className={`grid w-full cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-l-2 px-3 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-secondary md:grid-cols-[3rem_minmax(0,11rem)_minmax(0,1fr)_auto] md:gap-x-4 ${
                                    highlighted ? "border-accent-secondary bg-highlight" : "border-transparent hover:bg-overlay"
                                }`}
                            >
                                <span data-n className={`text-xs ${highlighted ? "font-semibold text-text" : "text-muted"}`}>
                                    {project.index}
                                </span>
                                <span data-name className="font-serif text-lg leading-snug text-text sm:text-xl">
                                    {project.title}
                                </span>
                                <span
                                    data-blurb
                                    className="col-start-2 row-start-2 text-sm leading-relaxed text-muted md:col-start-3 md:row-start-1"
                                >
                                    {project.blurb}
                                </span>
                                <span
                                    data-status
                                    className="col-start-3 row-start-1 justify-self-end rounded bg-highlight px-2 py-0.5 text-[11px] font-semibold tracking-wide whitespace-nowrap text-text-secondary uppercase md:col-start-4"
                                >
                                    {project.status}
                                </span>
                            </button>
                            {expanded ? (
                                <div id={panelId} className="px-3 pt-2 pb-6">
                                    <ProjectPreview project={project} />
                                </div>
                            ) : null}
                        </li>
                    );
                })}
            </ol>

            <aside
                id="project-preview"
                data-project-preview
                aria-label="Anteprima del progetto"
                aria-live="polite"
                className="hidden lg:block lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start"
            >
                <ProjectPreview project={active} />
            </aside>
        </div>
    );
}
