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
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-6 sm:gap-y-8 lg:gap-x-12"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
                <h1
                    id="about-heading"
                    className="hero-name col-start-1 row-start-1 self-center font-serif font-semibold text-text lg:whitespace-nowrap"
                >
                    <span className="block lg:inline">{profile.firstName}</span>{" "}
                    {profile.lastName}
                    <span aria-hidden="true" className="hero-caret" />
                </h1>

                <img
                    data-portrait
                    src="/simone-penza.webp"
                    alt="Simone Penza"
                    width="640"
                    height="640"
                    fetchPriority="high"
                    className="col-start-2 row-start-1 size-32 self-center object-contain sm:size-48 lg:row-span-2 lg:size-44 xl:size-64 2xl:size-72"
                />

                <p className="col-span-2 max-w-[60ch] text-lg leading-relaxed text-text-secondary sm:text-xl lg:col-span-1 lg:col-start-1">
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
