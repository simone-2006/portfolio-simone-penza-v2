import { motion } from "motion/react";
import {
    contact,
    profile,
    skillAreas,
    skillLanguages,
    skillLevels,
    skillTools,
    skillsIntro,
    workStyle,
} from "../../data/site";
import { cn } from "../../lib/utils";

function LevelBadge({ level }) {
    const info = skillLevels[level];
    if (!info) return null;
    return (
        <span
            data-skill-level={level}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-medium whitespace-nowrap text-text-secondary"
        >
            <span
                aria-hidden="true"
                className={cn(
                    "h-2 w-2 rounded-full",
                    level === "produzione" && "bg-accent-secondary",
                    level === "personale" && "border border-accent-secondary",
                    level === "base" && "bg-border-color ring-1 ring-muted/40",
                )}
            />
            {info.label}
        </span>
    );
}

function Area({ area }) {
    const headingId = `competenze-${area.id}`;
    return (
        <section
            id={area.id}
            aria-labelledby={headingId}
            className="grid gap-4 border-t border-border-color pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12"
        >
            <h2 id={headingId} className="font-serif text-2xl font-semibold leading-snug text-text">
                {area.title}
            </h2>
            <ul className="divide-y divide-border-color">
                {area.items.map((item) => (
                    <li
                        key={item.name}
                        data-skill
                        className="flex flex-col gap-2 py-4 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                    >
                        <div className="min-w-0 space-y-1">
                            <p className="text-sm font-semibold text-text">{item.name}</p>
                            {item.detail ? (
                                <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
                            ) : null}
                        </div>
                        <LevelBadge level={item.level} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Competenze() {
    return (
        <motion.main
            id="competenze"
            className="page-section mx-auto max-w-5xl pt-14 pb-20 outline-none sm:pt-20"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            tabIndex={-1}
        >
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {profile.firstName} {profile.lastName} · {profile.role}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-text sm:text-5xl">
                Le mie competenze
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">{skillsIntro}</p>

            <div
                aria-label="Legenda dei livelli"
                role="group"
                className="mt-10 grid gap-4 rounded border border-border-color bg-surface p-5 sm:grid-cols-3"
            >
                {Object.entries(skillLevels).map(([key, info]) => (
                    <div key={key} className="space-y-1">
                        <LevelBadge level={key} />
                        <p className="text-xs leading-relaxed text-muted">{info.hint}</p>
                    </div>
                ))}
            </div>

            <nav aria-label="Aree di competenza" className="mt-10">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {skillAreas.map((area) => (
                        <li key={area.id}>
                            <a
                                href={`#${area.id}`}
                                className="text-muted underline-offset-4 transition-colors hover:text-text hover:underline"
                            >
                                {area.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="mt-14 space-y-14">
                {skillAreas.map((area) => (
                    <Area key={area.id} area={area} />
                ))}

                <section
                    aria-labelledby="competenze-strumenti"
                    className="grid gap-4 border-t border-border-color pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12"
                >
                    <h2 id="competenze-strumenti" className="font-serif text-2xl font-semibold leading-snug text-text">
                        Strumenti
                    </h2>
                    <dl className="grid gap-6 sm:grid-cols-2">
                        {skillTools.map((tools) => (
                            <div key={tools.group} data-tool-group className="space-y-2">
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{tools.group}</dt>
                                <dd className="text-sm leading-relaxed text-text">{tools.items.join(" · ")}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section
                    aria-labelledby="competenze-lingue"
                    className="grid gap-4 border-t border-border-color pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12"
                >
                    <h2 id="competenze-lingue" className="font-serif text-2xl font-semibold leading-snug text-text">
                        Lingue
                    </h2>
                    <dl className="grid gap-6 sm:grid-cols-2">
                        {skillLanguages.map((l) => (
                            <div key={l.name} className="space-y-2">
                                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{l.name}</dt>
                                <dd className="text-sm text-text">{l.level}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section
                    aria-labelledby="competenze-come"
                    className="grid gap-4 border-t border-border-color pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-12"
                >
                    <h2 id="competenze-come" className="font-serif text-2xl font-semibold leading-snug text-text">
                        Come lavoro
                    </h2>
                    <ul className="grid gap-6 sm:grid-cols-2">
                        {workStyle.map((w) => (
                            <li key={w.title} className="space-y-1">
                                <p className="text-sm font-semibold text-text">{w.title}</p>
                                <p className="text-sm leading-relaxed text-muted">{w.text}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                    href="/#contacts"
                    className="rounded bg-text px-5 py-2 text-sm font-semibold text-primary transition hover:opacity-80"
                >
                    Contattami
                </a>
                <a href="/#skills" className="text-sm text-muted underline underline-offset-4 hover:text-text">
                    Guarda i progetti
                </a>
                <a href="/#experience" className="text-sm text-muted underline underline-offset-4 hover:text-text">
                    Il mio percorso
                </a>
                <a href={contact.cv} className="text-sm text-muted underline underline-offset-4 hover:text-text">
                    Scarica il CV (PDF)
                </a>
                <p className="text-xs text-muted sm:ml-auto">
                    Ultimo aggiornamento: <time dateTime={profile.skillsUpdatedIso}>{profile.skillsUpdatedAt}</time>
                </p>
            </div>
        </motion.main>
    );
}
