import { useContext } from "react";
import { motion } from "motion/react";
import SkillMarquee from "../ui/SkillMarquee";
import ProjectIndex from "../ui/ProjectIndex";
import { pagesContext, projectsContext } from "../../context/appContext";

const viewportOnce = { once: true, amount: 0.25 };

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

            <motion.h1
                id="skills-heading"
                className="mb-8 font-serif text-3xl font-semibold text-text sm:mb-10 sm:text-4xl"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                Indice dei progetti
            </motion.h1>

            <ProjectIndex projects={projects} />

            <p className="mt-10">
                <a
                    href="/competenze"
                    data-competenze-link
                    className="text-sm font-medium text-text underline decoration-accent-secondary underline-offset-4 transition-colors hover:decoration-text"
                >
                    Tutte le competenze, e dove le ho usate →
                </a>
            </p>
        </motion.section>
    );
}
