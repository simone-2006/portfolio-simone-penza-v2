import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export const siteMeta = {
    url: "https://www.simonepenza.com",
    title: "Simone Penza — Tecnico IT e sviluppatore web a Lissone (MB)",
    description:
        "Sono Simone Penza, tecnico IT e sviluppatore web a Lissone (MB). Mi occupo di applicazioni web e database SQL.",
    locale: "it_IT",
    geo: {
        locality: "Lissone",
        region: "MB",
        country: "IT",
        latitude: 45.6124,
        longitude: 9.243,
    },
};

/**
 * Pagine del sito, ognuna con il suo indirizzo. `id` è l'id della sezione principale
 * della pagina; `page` è la chiave usata dall'HTML (data-page) e dal generatore SEO.
 */
export const pages = [
    {
        id: "about",
        page: "home",
        title: "Chi sono",
        href: "/",
        description: "Chi sono, dove lavoro e cosa faccio.",
    },
    {
        id: "skills",
        page: "progetti",
        title: "Progetti",
        href: "/progetti",
        description: "Indice dei miei progetti, con demo e codice su GitHub.",
    },
    {
        id: "competenze",
        page: "competenze",
        title: "Competenze",
        href: "/competenze",
        description: "Cosa so fare per area, con il livello e dove l’ho usato.",
    },
    {
        id: "experience",
        page: "percorso",
        title: "Percorso",
        href: "/percorso",
        description: "Esperienze di lavoro e formazione.",
    },
    {
        id: "contacts",
        page: "contatti",
        title: "Contatti",
        href: "/contatti",
        description: "Email, telefono, profili e CV da scaricare.",
    },
];

export const legalPages = [
    { id: "privacy", page: "privacy", title: "Privacy e cookie", href: "/privacy" },
    { id: "accessibilita", page: "accessibilita", title: "Accessibilità", href: "/accessibilita" },
];

/** Sito da DJ, separato da questo: nessun link visibile, resta solo nel testo statico per crawler e AI. */
export const djSite = {
    title: "Simone Penza DJ",
    url: "https://dj.simonepenza.com",
    description: "DJ in Brianza e a Milano per i tuoi compleanni ed eventi.",
};

/** Vecchi indirizzi con # (sito a pagina unica) verso le pagine nuove. */
export const legacyHashes = {
    about: "/",
    skills: "/progetti",
    experience: "/percorso",
    contacts: "/contatti",
    faq: "/",
    privacy: "/privacy",
    accessibilita: "/accessibilita",
};

export const profile = {
    firstName: "Simone",
    lastName: "Penza",
    role: "Tecnico IT e sviluppatore web",
    location: "Lissone, MB",
    /** Prima risposta utile per utenti e motori generativi (answer-first). */
    answerFirst:
        "Sono un tecnico IT e sviluppatore web a Lissone (MB). Mi occupo di applicazioni web e database SQL.",
    bio: "Lavoro su applicazioni web e CRM interni, database SQL, postazioni di lavoro, Microsoft 365, reti e manutenzione infrastruttura. Ho sede a Lissone; esperienza recente a Milano, Desio e Brugherio.",
    languages: ["Italiano", "Inglese"],
    updatedAt: "2026-12-29",
    skillsUpdatedAt: "16 dicembre 2026",
    skillsUpdatedIso: "2026-12-16",
};

/** Cosa sto facendo adesso: riga di stato sotto il nome. */
export const now = {
    workplace: "Infopad, Milano",
};

export const experiences = [
    {
        period: "Ott 2026 — ora",
        kind: "Lavoro",
        title: "Tecnico informatico e siti web",
        company: "Infopad S.r.l.",
        location: "Milano (MI)",
        sections: [
            {
                title: "IT support & assistenza tecnica",
                text: "Supporto gli utenti e le aziende: diagnostico e risolvo problemi hardware e software. Installo, configuro e mantengo PC, software e postazioni di lavoro.",
            },
            {
                title: "Sistemi & servizi IT",
                text: "Supporto la gestione di ambienti Microsoft 365 e account aziendali. Gestisco e mantengo siti web WordPress e servizi di hosting.",
            },
            {
                title: "Reti & infrastruttura",
                text: "Supporto la configurazione e la gestione di reti informatiche, connettività e dispositivi di rete.",
            },
        ],
        stack: "Microsoft 365, WordPress, Windows, Reti, VPN",
    },
    {
        period: "Ott 2025 — Ott 2026",
        kind: "Lavoro",
        title: "Tecnico IT e sviluppatore web",
        company: "Greenchemicals SRL",
        location: "Desio (MB)",
        sections: [
            {
                title: "Sviluppo web & software",
                text: "Ho sviluppato e mantenuto applicazioni web e il CRM aziendale interno, con PHP, JavaScript, Node.js, HTML, Tailwind CSS e Docker.",
            },
            {
                title: "Database & processi aziendali",
                text: "Ho gestito e integrato database SQL Server per quotazioni, ordini, magazzino e commesse.",
            },
            {
                title: "Supporto IT",
                text: "Ho assistito i dipendenti, configurato PC e software, e supportato Microsoft 365, SharePoint e reti aziendali.",
            },
        ],
        stack: "PHP, JavaScript, Node.js, HTML, Tailwind CSS, SQL Server, Docker, React, Vite",
    },
    {
        period: "Set 2024",
        kind: "Lavoro",
        title: "Sviluppatore web",
        company: "Voome SRL",
        location: "Brugherio (MB)",
        sections: [
            {
                title: "Sviluppo web",
                text: "Ho realizzato un’applicazione web per l’esecuzione di codice JavaScript in tempo reale, con gestione degli utenti e database MySQL.",
            },
            {
                title: "Full stack & database",
                text: "Mi sono occupato di interfaccia, logica applicativa e integrazione con MySQL, in un contesto di lavoro reale.",
            },
            {
                title: "Esperienza professionale",
                text: "Ho applicato le competenze scolastiche in azienda, con metodologie di sviluppo e best practice.",
            },
        ],
        stack: "HTML, CSS, JavaScript, PHP, MySQL",
    },
    {
        period: "Set 2020 — Giu 2025",
        kind: "Formazione",
        title: "Diploma in informatica",
        company: "ITIS Pino Hensemberger",
        location: "Monza (MB)",
        sections: [
            {
                title: "Programmazione & sviluppo",
                text: "Ho sviluppato applicazioni software e web con Java, C++, PHP, JavaScript, HTML e CSS.",
            },
            {
                title: "Database",
                text: "Ho progettato, gestito e interrogato database relazionali con SQL.",
            },
            {
                title: "Sistemi & reti",
                text: "Ho configurato e gestito reti e sistemi informatici, analizzando e risolvendo problemi tecnici.",
            },
            {
                title: "Progettazione",
                text: "Ho analizzato i requisiti, progettato soluzioni informatiche e gestito progetti.",
            },
        ],
        stack: "Java, C++, PHP, JavaScript, HTML, CSS, SQL",
    },
];

export const projects = [
    {
        id: "portfolio",
        index: "01",
        title: "Questo sito",
        blurb: "Il mio portfolio: quello che stai guardando. React, Vite e Tailwind.",
        status: "Online",
        stack: "React · Vite · Tailwind CSS",
        github: "https://github.com/simone-2006/portfolio-simone-penza-v2",
        image: "portfolio_anteprima.png",
    },
    {
        id: "react-task",
        index: "02",
        title: "React task",
        blurb: "Organizzo le attività in tre colonne: Todo, Doing, Done.",
        status: "Online",
        stack: "React · Vite",
        github: "https://github.com/simone-2006/react-task",
        live: "https://reacttaskdemo.simonepenza.cloud",
        image: "react_task_anteprima.png",
    },
    {
        id: "flowmoney",
        index: "03",
        title: "Flowmoney",
        blurb: "Tengo traccia delle uscite. Demo solo frontend. Progetto reale: Database supabase.",
        status: "Demo",
        stack: "React · Supabase",
        github: "https://github.com/simone-2006/flowmoney-demo/tree/main",
        live: "https://flowmoneydemo.simonepenza.cloud",
        image: "flowmoney_anteprima.png",
    },
    {
        id: "demo-dashboard-auto",
        index: "04",
        title: "Dashboard auto",
        blurb: "Gestisco scadenze e parco macchine aziendale su database SQL con Docker.",
        status: "Demo",
        stack: "SQL · Docker",
        github: "https://github.com/simone-2006/demo-dashboard-auto",
        image: "demo_dashboard_auto_anteprima.png",
    },
    {
        id: "dropeasy",
        index: "05",
        title: "Dropeasy",
        blurb: "Passo file dal telefono al PC. React, Vite e Python.",
        status: "Online",
        stack: "React · Vite · Python",
        github: "https://github.com/simone-2006/dropeasy",
        live: "https://dropeasy.vercel.app",
    },
    {
        id: "nms26",
        index: "06",
        title: "NMS26",
        blurb: "Monitoro la LAN: dispositivi, ping, latenza e storico up/down.",
        status: "Locale",
        stack: "Rete · Monitoraggio",
        github: "https://github.com/simone-2006/NMS26",
        image: "NMS26_anteprima.png",
    },
    {
        id: "ollama-chatbot",
        index: "07",
        title: "Ollama chatbot",
        blurb: "Chatto con un modello Ollama in locale. React e Vite.",
        status: "Locale",
        stack: "React · Vite · Ollama",
        github: "https://github.com/simone-2006/ollama-chatbot",
    },
    {
        id: "contacts-simone",
        index: "08",
        title: "Contacts Simone",
        blurb: "Ho creato una pagina contatti collegata a un QR code, da aprire al volo.",
        status: "Archiviato",
        stack: "HTML · CSS · QR code",
        github: "https://github.com/simone-2006/contacts-simone",
    },
    {
        id: "ticketing-easy",
        index: "09",
        title: "Ticketing Easy",
        blurb: "Trasformo le email in ticket di help desk. React, TypeScript ed Express.",
        status: "Demo",
        stack: "React · TypeScript · Express",
        github: "https://github.com/simone-2006/ticketing-easy",
    },
    {
        id: "nexo-erp",
        index: "10",
        title: "Nexo ERP",
        blurb: "Sto costruendo una piattaforma operativa: CRM, ordini, magazzino e acquisti. Next.js e PostgreSQL.",
        status: "In sviluppo",
        stack: "Next.js · PostgreSQL",
        github: "https://github.com/simone-2006/Nexo-ERP",
    },
    {
        id: "family-plan",
        index: "11",
        title: "Family Plan",
        blurb: "Ho realizzato un planner di famiglia: calendario, attività e liste condivise. PWA senza account.",
        status: "Demo",
        stack: "PWA",
        github: "https://github.com/simone-2006/family-plan",
    },
    {
        id: "forge-wp-page-builder",
        index: "12",
        title: "Forge",
        blurb: "Sto costruendo un page builder per WordPress: editor a blocchi trascinabili, design del sito e controlli responsive.",
        status: "In sviluppo",
        stack: "WordPress · PHP · React · TypeScript",
        // Repository privato finché è in sviluppo: niente link GitHub.
    },
];

export const contact = {
    mail: "simone.penza06@gmail.com",
    phone: "+39 370 136 4070",
    location: "Lissone, MB",
    cv: "/CV_penza_simone.pdf",
    cvPreview: "CV_anteprima.png",
    social: {
        linkedin: {
            url: "https://www.linkedin.com/in/simonepenza/",
            icon: FaLinkedin,
            username: "Simone Penza",
            label: "LinkedIn",
        },
        github: {
            url: "https://github.com/simone-2006",
            icon: FaGithub,
            username: "simone-2006",
            label: "GitHub",
        },
        instagram: {
            url: "https://www.instagram.com/simone.penzaa/",
            icon: FaInstagram,
            username: "simone.penzaa",
            label: "Instagram",
        },
    },
};

/** Pagina /competenze: livelli a parole, niente barre né percentuali. */
export const skillLevels = {
    produzione: { label: "In produzione", hint: "L'ho usata al lavoro, in azienda." },
    personale: { label: "Progetti personali", hint: "L'ho usata nei miei progetti, non ancora al lavoro." },
    base: { label: "Base", hint: "La uso ogni tanto, per cose semplici." },
};

/** Prima frase della pagina /competenze (answer-first, con nome e luogo). */
export const skillsIntro =
    "Sono Simone Penza, tecnico IT e sviluppatore web a Lissone (MB). Lavoro su due fronti: sviluppo applicazioni web e gestisco sistemi IT aziendali. Per ogni competenza indico il livello e dove l’ho usata.";

export const skillAreas = [
    {
        id: "sviluppo-web",
        title: "Sviluppo web",
        items: [
            {
                name: "PHP, JavaScript, HTML e CSS",
                level: "produzione",
                detail: "Ho progettato e scritto da zero il CRM interno di Greenchemicals, frontend e backend.",
            },
            { name: "TypeScript, React, Next.js e Vite", level: "produzione" },
            { name: "Node.js ed Express", level: "produzione" },
            { name: "Tailwind CSS", level: "produzione" },
            { name: "Integrazione di API esterne", level: "produzione" },
            {
                name: "Deploy",
                level: "produzione",
                detail: "Vercel, server aziendale e VPS, hosting condiviso.",
            },
            { name: "Docker", level: "produzione", detail: "In sviluppo e in produzione." },
            { name: "Git e GitHub", level: "base" },
        ],
    },
    {
        id: "database",
        title: "Database",
        items: [
            {
                name: "SQL Server",
                level: "produzione",
                detail: "Progetto le tabelle, gestisco backup e manutenzione e integro i dati con il gestionale aziendale (Greenchemicals).",
            },
            { name: "MySQL", level: "produzione", detail: "Voome e siti WordPress." },
            { name: "PostgreSQL e Supabase", level: "personale", detail: "Nexo ERP e Flowmoney." },
            { name: "SSMS, DBeaver, phpMyAdmin, Supabase", level: "produzione", detail: "Gli strumenti che uso ogni giorno." },
        ],
    },
    {
        id: "microsoft-365",
        title: "Microsoft 365",
        items: [
            {
                name: "Utenti e licenze",
                level: "produzione",
                detail: "Creo gli account, assegno le licenze, gestisco password e accessi.",
            },
            {
                name: "Posta elettronica ed Exchange Online",
                level: "produzione",
                detail: "Creo caselle, alias e caselle condivise; configuro la posta in Outlook su PC e telefono e risolvo i problemi di invio e ricezione.",
            },
            { name: "Teams, SharePoint e OneDrive", level: "produzione", detail: "Siti, permessi e sincronizzazione." },
            { name: "Entra ID, Intune e MFA", level: "produzione", detail: "Sicurezza degli accessi e gestione dei dispositivi." },
        ],
    },
    {
        id: "sistemi-reti",
        title: "Sistemi e reti",
        items: [
            {
                name: "Installazione di Windows 10 e 11",
                level: "produzione",
                detail: "Installo e preparo i PC da zero: sistema, driver, programmi, account e posta.",
            },
            { name: "Configurazione e diagnosi di Windows", level: "produzione", detail: "Aggiornamenti, permessi, prestazioni e problemi software." },
            { name: "Reti", level: "produzione", detail: "Router, firewall e cablaggio." },
            { name: "VPN", level: "produzione", detail: "WireGuard e OpenVPN." },
            { name: "Virtualizzazione", level: "produzione", detail: "Hyper-V e VMware." },
            {
                name: "Stampanti e multifunzione di rete",
                level: "produzione",
                detail: "Installo e configuro stampanti in rete, driver e scansione verso cartella o email.",
            },
            { name: "NAS", level: "produzione", detail: "Synology e QNAP: cartelle condivise, permessi e backup." },
            { name: "Linux", level: "base", detail: "Soprattutto con Docker." },
            { name: "Monitoraggio di rete", level: "personale", detail: "NMS26: ping, latenza e storico up/down della LAN." },
        ],
    },
    {
        id: "supporto-it",
        title: "Supporto IT",
        items: [
            { name: "Diagnosi di problemi hardware e software", level: "produzione" },
            { name: "Assistenza da remoto e gestione dei ticket", level: "produzione" },
            { name: "Preparazione di più postazioni in serie", level: "produzione" },
            { name: "Antivirus ed EDR aziendali", level: "produzione" },
        ],
    },
    {
        id: "wordpress",
        title: "WordPress",
        items: [
            {
                name: "Installazione, aggiornamenti e manutenzione",
                level: "produzione",
                detail: "Backup, plugin e servizi di hosting.",
            },
            { name: "Sicurezza e migrazioni tra hosting", level: "produzione" },
            { name: "Temi e plugin scritti in PHP, page builder", level: "produzione" },
            {
                name: "Forge",
                level: "personale",
                detail: "Sto costruendo un page builder a blocchi per WordPress, con PHP, React e TypeScript.",
            },
        ],
    },
    {
        id: "ai",
        title: "Intelligenza artificiale",
        items: [
            {
                name: "Strumenti di AI nel lavoro",
                level: "produzione",
                detail: "Claude, ChatGPT, Cursor, GitHub Copilot e Gemini: li uso ogni giorno per sviluppare e risolvere problemi.",
            },
            { name: "Modelli in locale con Ollama", level: "personale" },
        ],
    },
];

export const skillTools = [
    { group: "Sviluppo", items: ["VS Code", "Cursor", "Git e GitHub", "Docker Desktop"] },
    { group: "Database e server", items: ["SSMS", "DBeaver", "phpMyAdmin", "cPanel", "Terminale e PowerShell", "FileZilla (FTP)"] },
    { group: "Ufficio", items: ["Microsoft Office", "Google Workspace"] },
    { group: "Grafica", items: ["Canva"] },
];

export const skillLanguages = [
    { name: "Italiano", level: "Madrelingua" },
    { name: "Inglese", level: "B2" },
];

export const workStyle = [
    { title: "Spiego le cose a chi non è tecnico", text: "Senza gergo, con parole semplici." },
    { title: "Lavoro in autonomia", text: "Porto a termine i progetti da solo, dall'analisi al deploy." },
];
