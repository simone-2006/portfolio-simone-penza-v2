import { pagesContext, profileContext } from "../../context/appContext";
import { useContext } from "react";
import { motion } from "motion/react";
import StatusRow from "../ui/StatusRow";

export default function AboutMe() {
    const navbarElements = useContext(pagesContext);
    const profile = useContext(profileContext);
    const section = navbarElements.find((item) => item.id === "about");

    if (!section || !profile) return null;

    return (
        <motion.section
            key={section.id}
            id={section.id}
            className="page-section outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            aria-labelledby="about-heading"
            tabIndex={-1}
        >
            <motion.div
                className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-12"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
                <h1
                    id="about-heading"
                    className="hero-name font-serif font-semibold text-text lg:col-start-1 lg:whitespace-nowrap"
                >
                    <span className="block lg:inline">{profile.firstName}</span>{" "}
                    {profile.lastName}
                    <span aria-hidden="true" className="hero-caret" />
                </h1>

                <img
                    data-portrait
                    src="/simone-penza.jpg"
                    alt="Simone Penza"
                    width="640"
                    height="640"
                    fetchPriority="high"
                    className="size-36 rounded border border-border-color bg-surface object-cover sm:size-48 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:size-44 lg:self-center xl:size-64 2xl:size-72"
                />

                <p className="max-w-[60ch] text-lg leading-relaxed text-text-secondary sm:text-xl lg:col-start-1">
                    {profile.answerFirst}
                </p>
            </motion.div>

            <motion.div
                className="mt-10 sm:mt-14"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            >
                <StatusRow />
            </motion.div>
        </motion.section>
    );
}
