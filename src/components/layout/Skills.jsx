import { useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SkillMarquee from "../ui/SkillMarquee";
import { pagesContext, projectsContext } from "../../context/appContext";


const viewportOnce = { once: true, amount: 0.25 };

const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? 72 : -72, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -72 : 72, opacity: 0 }),
};

const fadeSlideVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 },
};

const AUTOPLAY_MS = 4500;

function ProjectCarousel({ projects }) {
    const reduceMotion = useReducedMotion();
    const [[index, direction], setPage] = useState([0, 0]);
    const [paused, setPaused] = useState(false);
    const project = projects[index];
    const variants = reduceMotion ? fadeSlideVariants : slideVariants;
    const totalLabel = String(projects.length).padStart(2, "0");

    const paginate = (delta) => {
        setPage(([current]) => [
            (current + delta + projects.length) % projects.length,
            delta,
        ]);
    };

    const goTo = (nextIndex) => {
        if (nextIndex === index) return;
        setPage([nextIndex, nextIndex > index ? 1 : -1]);
    };

    useEffect(() => {
        if (reduceMotion || paused || projects.length < 2) return;

        const timer = window.setInterval(() => {
            setPage(([current]) => [
                (current + 1) % projects.length,
                1,
            ]);
        }, AUTOPLAY_MS);

        return () => window.clearInterval(timer);
    }, [reduceMotion, paused, index, projects.length]);

    const onDragEnd = (_, info) => {
        const swipe = info.offset.x + info.velocity.x * 0.2;
        if (swipe < -80) paginate(1);
        else if (swipe > 80) paginate(-1);
    };

    const onKeyDown = (event) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            paginate(1);
        }
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            paginate(-1);
        }
    };

    if (!project) {
        return (
            <div className="w-full min-w-0 max-w-xl">
                <p className="font-semibold text-xs uppercase tracking-wide text-muted">
                    Progetti
                </p>
                <p className="mt-3 text-sm text-muted">Nessun progetto</p>
            </div>
        );
    }

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Progetti"
            tabIndex={0}
            onKeyDown={onKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setPaused(false);
                }
            }}
            className="w-full min-w-0 max-w-xl outline-none touch-pan-y"
        >
            <div className="mb-6 flex items-end justify-between gap-4">
                <p className="font-semibold text-xs uppercase tracking-wide text-muted">
                    Progetti
                </p>
                <p className="font-sans text-xs text-muted" aria-live="polite">
                    {project.index} / {totalLabel}
                </p>
            </div>

            <div className="relative overflow-hidden">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.article
                        key={project.id}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        drag={reduceMotion ? false : "x"}
                        dragDirectionLock
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        dragMomentum={false}
                        onDragEnd={onDragEnd}
                        transition={{ type: "spring", bounce: 0.12, visualDuration: 0.4 }}
                        className="cursor-grab bg-surface active:cursor-grabbing"
                    >
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            {project.image ? (
                                <motion.img
                                    src={project.image}
                                    alt={`Anteprima del progetto ${project.title}`}
                                    draggable={false}
                                    className="aspect-video w-full object-cover"
                                    whileHover={reduceMotion ? undefined : { scale: 1.02, boxShadow: "0px 10px 40px rgba(0,0,0,0.08)" }}
                                    transition={{ type: "spring", stiffness: 210, damping: 20 }}
                                />
                            ) : (
                                <div className="flex aspect-video w-full items-center justify-center bg-highlight font-serif text-2xl text-text-secondary">
                                    {project.title}
                                </div>
                            )}
                            <div className="flex items-start justify-between gap-3 border-b border-border-color px-1 py-5 sm:gap-5 sm:py-6">
                                <div className="min-w-0 space-y-2.5">
                                    <p className="font-serif text-xl leading-snug text-text sm:text-2xl">
                                        {project.title}
                                        <span className="sr-only"> (si apre in una nuova scheda)</span>
                                    </p>
                                    <p className="text-sm leading-relaxed text-muted">{project.blurb}</p>
                                </div>
                                <span className="shrink-0 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
                                    {project.status}
                                </span>
                            </div>
                        </a>
                    </motion.article>
                </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 sm:gap-4">
                <div className="-mx-1 flex min-w-0 flex-1 items-center overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Seleziona progetto">
                    {projects.map((item, itemIndex) => (
                        <button
                            key={item.id}
                            type="button"
                            aria-label={`Vai a ${item.title}`}
                            aria-current={itemIndex === index ? "true" : undefined}
                            onClick={() => goTo(itemIndex)}
                            className="inline-flex size-11 shrink-0 items-center justify-center"
                        >
                            <span
                                aria-hidden="true"
                                className={`block h-1.5 rounded-full transition-all ${itemIndex === index ? "w-6 bg-text" : "w-1.5 bg-secondary hover:bg-accent"}`}
                            />
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    <motion.button
                        type="button"
                        aria-label="Progetto precedente"
                        onClick={() => paginate(-1)}
                        whileTap={{ scale: 0.94 }}
                        className="flex size-11 items-center justify-center rounded border border-border-color bg-surface text-text-secondary hover:text-text"
                    >
                        <ChevronLeft size={18} aria-hidden="true" />
                    </motion.button>
                    <motion.button
                        type="button"
                        aria-label="Progetto successivo"
                        onClick={() => paginate(1)}
                        whileTap={{ scale: 0.94 }}
                        className="flex size-11 items-center justify-center rounded border border-border-color bg-surface text-text-secondary hover:text-text"
                    >
                        <ChevronRight size={18} aria-hidden="true" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

export default function Skills() {
    const navbarElements = useContext(pagesContext);
    const projects = useContext(projectsContext);
    const section = navbarElements.find((item) => item.id === "skills");

    return (
        <motion.section
            key={section.id}
            id={section.id}
            className="page-section overflow-x-clip outline-none"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, ease: "easeOut" }}
            aria-labelledby="skills-heading"
            tabIndex={-1}
        >
            <SkillMarquee />

            <motion.h2
                id="skills-heading"
                className="font-sans text-sm font-semibold uppercase tracking-wide text-text"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            >
                {section.title}
            </motion.h2>


            <motion.div
                className="flex flex-col gap-10 sm:gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-20"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            >
                <motion.div
                    className="flex min-w-0 flex-col justify-center gap-5"
                    initial={{ opacity: 0, x: -36 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
                >
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewportOnce}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-xs font-semibold uppercase tracking-wide text-muted"
                    >
                        Lavoro su
                    </motion.p>
                    <p className="flex min-w-0 flex-col items-start gap-y-1 border-b border-border-color pb-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-5 sm:gap-y-3">
                        {[
                            { word: "Sviluppo.", colClass: "text-text text-[clamp(2.25rem,9vw,3.75rem)]" },
                            { word: "Database.", colClass: "text-text-secondary text-[clamp(1.9rem,7.5vw,3.125rem)]" },
                            { word: "Supporto IT.", colClass: "text-muted text-[clamp(1.6rem,6.5vw,2.5rem)]" },
                        ].map(({ word, colClass }, idx) => (
                            <motion.span
                                key={word}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={viewportOnce}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.55 + idx * 0.5,
                                }}
                                className={`font-serif leading-[1.08] sm:whitespace-nowrap ${colClass}`}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </p>
                </motion.div>

                <motion.div
                    className="w-full min-w-0 lg:max-w-xl"
                    initial={{ opacity: 0, scale: 0.9, x: 36 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
                >
                    <ProjectCarousel projects={projects} />
                </motion.div>
            </motion.div>
        </motion.section>
    );
}
