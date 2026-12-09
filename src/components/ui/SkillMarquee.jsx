import { motion } from "motion/react";
import { Database, Network, Server } from "lucide-react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaPhp, FaPython, FaDocker, FaGitAlt, FaJava, FaWindows, FaMicrosoft } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill, RiOpenaiFill } from "react-icons/ri";
import { DiMysql, DiVisualstudio } from "react-icons/di";
import { SiCplusplus } from "react-icons/si";
import { GoCopilot } from "react-icons/go";
import { BsClaude } from "react-icons/bs";

const viewportOnce = { once: true, amount: 0.25 };

function CursorIcon() {
    return (
            <img
                src="/cursor-icon.svg"
                alt=""
                width={20}
                height={20}
                className="size-5 shrink-0"
            />
    );
}

const allSkills = [
    { name: "HTML", icon: <FaHtml5 size={20} />, color: "orange" },
    { name: "CSS", icon: <FaCss3Alt size={20} />, color: "lightblue" },
    { name: "JavaScript", icon: <IoLogoJavascript size={20} />, color: "#F7DF1E" },
    { name: "React", icon: <FaReact size={20} />, color: "#61DAFB" },
    { name: "Tailwind CSS", icon: <RiTailwindCssFill size={20} />, color: "#06B6D4" },
    { name: "Node.js", icon: <FaNodeJs size={20} />, color: "#339933" },
    { name: "PHP", icon: <FaPhp size={20} />, color: "#777BB4" },
    { name: "Python", icon: <FaPython size={20} />, color: "#3776AB" },
    { name: "Java", icon: <FaJava size={20} />, color: "#007396" },
    { name: "C++", icon: <SiCplusplus size={20} />, color: "#00599C" },
    { name: "SQL", icon: <Database size={20} />, color: "" },
    { name: "MySQL", icon: <DiMysql size={20} />, color: "#2496ED" },
    { name: "SQL Server", icon: <Server size={20} />, color: "#CC2927" },
    { name: "Windows", icon: <FaWindows size={20} />, color: "#0078D6" },
    { name: "Reti", icon: <Network size={20} />, color: "#8c7851" },
    { name: "Docker", icon: <FaDocker size={20} />, color: "#2496ED" },
    { name: "Git", icon: <FaGitAlt size={20} />, color: "#F05033" },
    { name: "Microsoft 365", icon: <FaMicrosoft size={20} />, color: "#D83B01" },
    { name: "Visual Studio Code", icon: <DiVisualstudio size={20} />, color: "#007ACC" },
    { name: "Cursor", icon: <CursorIcon />, color: "#000000" },
    { name: "ChatGPT", icon: <RiOpenaiFill size={20} />, color: "#000000" },
    { name: "Claude", icon: <BsClaude size={20} />, color: "#FF6600" },
    { name: "GitHub Copilot", icon: <GoCopilot size={20} />, color: "#181717" },
];

function SkillChip({ skill }) {
    return (
        <span className="flex shrink-0 items-center gap-2 text-text-secondary hover:text-text transition-colors">
            <span aria-hidden="true" style={{ color: skill.color }}>{skill.icon}</span>
            <span>{skill.name}</span>
        </span>
    );
}

function SkillRow({ hidden }) {
    return (
        <div
            className="flex shrink-0 items-center gap-6 pr-6 text-sm sm:gap-10 sm:pr-10 sm:text-base"
            aria-hidden={hidden || undefined}
        >
            {allSkills.map((skill) => (
                <SkillChip key={skill.name} skill={skill} />
            ))}
        </div>
    );
}

export default function SkillMarquee() {
    return (
    <motion.div
        data-skill-marquee
        className="relative -mx-4 mb-12 overflow-hidden py-3 min-[480px]:-mx-5 sm:mb-16 sm:py-4 md:-mx-8 lg:-mx-12"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
    >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-primary to-transparent sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-primary to-transparent sm:w-16" />
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
            <SkillRow />
            <SkillRow hidden />
        </div>
    </motion.div>
    );
}
