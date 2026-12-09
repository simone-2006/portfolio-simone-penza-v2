import { createContext } from "react";
import { pages, experiences, contact, profile, projects, now } from "../data/site";

export const pagesContext = createContext(pages);
export const experiencesContext = createContext(experiences);
export const contactsContext = createContext(contact);
export const profileContext = createContext(profile);
export const projectsContext = createContext(projects);
export const nowContext = createContext(now);

export const themeContext = createContext({
    theme: "light",
    toggleTheme: () => {},
});
