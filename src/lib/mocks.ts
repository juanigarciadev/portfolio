import type { ComponentType } from "react";
import Bootstrap from "@/components/icons/Bootstrap";
import Css from "@/components/icons/Css";
import Firebase from "@/components/icons/Firebase";
import Github from "@/components/icons/Github";
import Linkedin from "@/components/icons/Linkedin";
import { Mail } from "lucide-react";
import NextJs from "@/components/icons/NextJs";
import ReactJS from "@/components/icons/ReactJS";
import Sass from "@/components/icons/Sass";
import Vercel from "@/components/icons/Vercel";
import Vite from "@/components/icons/Vite";
import Tailwind from "@/components/icons/Tailwind";
import Html from "@/components/icons/Html";
import TypeScript from "@/components/icons/TypeScript";
import NestJs from "@/components/icons/NestJs";
import Postgres from "@/components/icons/Postgres";
import MySql from "@/components/icons/MySql";
import Docker from "@/components/icons/Docker";
import Jenkins from "@/components/icons/Jenkins";
import Clerk from "@/components/icons/Clerk";
import Odoo from "@/components/icons/Odoo";
import Framer from "@/components/icons/Framer";
import Swiper from "@/components/icons/Swiper";
import Rust from "@/components/icons/Rust";
import Linux from "@/components/icons/Linux";
import Windows from "@/components/icons/Windows";

export type Technology = {
    name: string;
    icon?: ComponentType<{ className?: string }>;
};

export type ProjectBlock = {
    /** Subtítulo de la sección. */
    title?: string;
    /** Admite links con la sintaxis [texto](url). */
    text: string;
    /** Lista de puntos que se muestra debajo del texto. */
    bullets?: string[];
    image?: { src: string; alt: string };
    /** Sin imagen todavía: muestra una card vacía con esta descripción de qué va ahí. */
    placeholder?: string;
};

export type Project = {
    slug: string;
    name: string;
    category: "work" | "personal";
    context: string;
    description: string;
    technologies: Technology[];
    /** Una línea corta para el cielo y el catálogo. */
    summary: string;
    /** Posición y tamaño de la estrella en la carta (ver components/sky). */
    star: { x: number; y: number; r: number };
    /** Sistemas en los que corre; solo para programas de escritorio. */
    platforms?: Technology[];
    imageUrl?: string;
    websiteUrl?: string;
    repositoryUrl?: string;
    blocks: ProjectBlock[];
};

export const SOCIALS = [
        {
            title: 'GitHub',
            icon: Github,
            url: 'https://github.com/juanigarciadev',
        },
        {
            title: 'LinkedIn',
            icon: Linkedin,
            url: 'https://www.linkedin.com/in/juanigarciadev/',
        },
        {
            title: 'Contact me',
            icon: Mail,
            url: 'mailto:juanigarciadev@gmail.com',
        },
]

export const TECHNOLOGIES = {
    REACTJS: {
        name: "ReactJS",
        icon: ReactJS,
    },
    TAILWINDCSS: {
        name: "TailwindCSS",
        icon: Tailwind,
    },
    VERCEL: {
        name: "Vercel",
        icon: Vercel,
    },
    FIREBASE: {
        name: "Firebase",
        icon: Firebase,
    },
    SASS: {
        name: "Sass",
        icon: Sass,
    },
    HTML: {
        name: "HTML5",
        icon: Html,
    },
    CSS: {
        name: "CSS",
        icon: Css,
    },
    BOOTSTRAP: {
        name: "Bootstrap",
        icon: Bootstrap,
    },
    VITE: {
        name: "Vite",
        icon: Vite,
    },
    NEXTJS: {
        name: "NextJS",
        icon: NextJs,
    },
    TYPESCRIPT: { name: "TypeScript", icon: TypeScript },
    NESTJS: { name: "NestJS", icon: NestJs },
    POSTGRES: { name: "PostgreSQL", icon: Postgres },
    MYSQL: { name: "MySQL", icon: MySql },
    CLERK: { name: "Clerk", icon: Clerk },
    ODOO: { name: "Odoo", icon: Odoo },
    DOCKER: { name: "Docker", icon: Docker },
    JENKINS: { name: "Jenkins", icon: Jenkins },
    DNDKIT: { name: "dnd-kit" },
    FRAMER: { name: "Framer Motion", icon: Framer },
    SWIPER: { name: "Swiper", icon: Swiper },
    SQLITE: { name: "SQLite" },
    RUST: { name: "Rust", icon: Rust },
    GPUI: { name: "GPUI" },
    DIRECT3D: { name: "Direct3D 11" },
    WIN32: { name: "Win32 API" },
    FFMPEG: { name: "FFmpeg (WebAssembly)" },
} satisfies Record<string, Technology>;

export const PROJECTS: Project[] = [
    // --- Grupo Broda ---
    {
        slug: "brodaverso",
        summary: "Internal platform with single sign-on for every team",
        star: { x: 150, y: -215, r: 17 },
        name: "Brodaverso",
        category: "work",
        context: "Grupo Broda",
        description: "Internal platform of Grupo Broda: single sign-on that sends each team to its own tools for purchasing, finance, marketing, management control and HR, plus shared modules like tickets and announcements.",
        technologies: [TECHNOLOGIES.NEXTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.CLERK, TECHNOLOGIES.NESTJS, TECHNOLOGIES.POSTGRES, TECHNOLOGIES.ODOO, TECHNOLOGIES.DOCKER, TECHNOLOGIES.DNDKIT],
        imageUrl: "/images/brodaverso/home.jpeg",
        blocks: [
            {
                text: "Brodaverso is the internal web platform of Grupo Broda and the biggest project I have worked on. It started as a way to give each area of the company its own tool and it grew into a platform: one login, one design language and a set of modules that every team can rely on, instead of spreadsheets, chat messages and loose emails.",
            },
            {
                title: "One login for the whole company",
                text: "Employees sign in once with Clerk. Every team is a Clerk organization, and after signing in the home works as a hub: a tile for each module the person can access, such as purchasing, Progresivo Techbox, the gastronomy panel, announcements, tickets, news and management control. All the apps live under subdomains of the same domain and share the same Clerk instance, so the session carries over between them without asking the user to sign in again.",
                image: { src: "/images/brodaverso/sign-in.jpg", alt: "Brodaverso sign-in screen with Clerk authentication" },
            },
            {
                title: "Architecture: independent apps that feel like one",
                text: "Each area is its own Next.js frontend, deployed independently, with its own backend when it needs one. The platform is deliberately not a monolith:",
                bullets: [
                    "Frontends in Next.js, React and TypeScript, with Tailwind CSS and shadcn-style components.",
                    "Dedicated APIs in NestJS for the modules that need business logic, and direct Postgres access with plain SQL for the smaller ones.",
                    "Integrations with the company's Odoo ERP for the data that already lives there.",
                    "Every module is deployed through our own CI/CD pipeline, with Docker-based setups and deployment guides.",
                    "Every module validates the Clerk session by itself, so a proxy or redirect never replaces the authorization of the module behind it.",
                ],
                image: { src: "/images/brodaverso/team-module.jpg", alt: "Monitoring module showing the status of the virtual machines and their containers" },
            },
            {
                title: "A design system to keep everything consistent",
                text: "Every app follows the same design system, so they all look and behave alike. It documents color and typography, general layout, the filter and toolbar bar repeated in every module, buttons, menus, tables, modals, loading, error and empty states, feedback, and dark mode, plus a list of consistency rules. A new module starts from that system instead of from a blank page.",
            },
            {
                title: "Tickets: requests between teams",
                text: "The first shared module. Tickets replaces requests scattered across chat channels and emails: anyone in the company can ask something of another team, and the team handles it on a Kanban board.",
                bullets: [
                    "One board per team, with fully configurable columns (create, rename, color, reorder and delete) and drag & drop for both tickets and columns.",
                    "Multiple assignees, priority, due date, team-wide tags with custom colors, and a checklist with a progress bar visible from the card.",
                    "A single timeline for comments and activity, @mentions, a pinned comment per ticket, and attachments with an internal preview for images and PDFs.",
                    "Reassign, reject (with a mandatory reason), finish and reactivate, plus search and filters by text, priority, assignee, requester and month.",
                    "A personal view with everything you created, whatever the team, in a grid or a list. In-app notifications and a documents module with a Notion-style editor complete the module.",
                ],
                image: { src: "/images/brodaverso/kanban.jpg", alt: "Tickets Kanban board with configurable columns, filters and search" },
            },
            {
                title: "Permissions that live on the server",
                text: "The person who opens a ticket for another team is a requester: they can always follow it and comment, and can edit it only while it is still in the default column. Once the team takes it, it becomes read-only for them, and only the team can manage tags, checklists or close it. If the creator belongs to the destination team, none of those limits apply. All of this is revalidated on the server on every mutation, not just hidden in the interface, and attachments are never exposed through a public storage URL but through an authenticated route.",
                image: { src: "/images/brodaverso/detalle-ticket.jpg", alt: "Ticket detail panel with assignees, due dates and checklist" },
            },
            {
                title: "Announcements for the stores",
                text: "A bulletin board where marketing, administration and purchasing publish notices with a cover and a rich description, written in a Notion-style block editor, that every FRAT store can read. A new store gets access automatically just by following the naming convention of its organization, with no redeploy.",
                image: { src: "/images/brodaverso/avisos.jpg", alt: "Announcements board with cover, status and read tracking" },
            },
            {
                title: "Technical decisions",
                text: "How the platform should grow is guided by written decisions:",
                bullets: [
                    "No ORM in the smaller modules: idempotent SQL migrations that are safe to run on every deploy, and a repository pattern that keeps Postgres, Clerk and file storage behind interfaces.",
                    "Fractional indexing for the order of tickets and columns, so moving a card never forces the whole column to be reindexed.",
                    "A proposal to share modules between frontends: Web Components for small embedded modules, and rewrites (or a load balancer if it scales) for large modules reachable under the same domain.",
                    "A permissions model that goes from one organization per app to a set of modules per organization, starting with configuration in code and moving later to the session token.",
                ],
            },
        ],
    },
    {
        slug: "meal-management",
        summary: "Food supply and production platform for a public hospital",
        star: { x: 40, y: -330, r: 10 },
        name: "Meal Management Platform",
        category: "work",
        context: "Public tender",
        description: "Food supply, special diets and production management platform for a public hospital: an API and an admin panel with full traceability.",
        technologies: [TECHNOLOGIES.NESTJS, TECHNOLOGIES.NEXTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.MYSQL, TECHNOLOGIES.ODOO, TECHNOLOGIES.TAILWINDCSS],
        imageUrl: "/images/meal-management/home.jpg",
        blocks: [
            { text: "Built for a public tender to supply groceries, prepare meals and distribute them for a hospital. The tender requires an information system able to record daily production, control stock, distribute meals, handle special diets, receive goods and manage non-conformities, with full traceability. The system covers each of those points.", image: { src: "/images/meal-management/produccion.jpg", alt: "Daily production screen with the calendar and the production order generator" }, },
            { text: "The backend is a NestJS API with TypeORM on MySQL, JWT access and refresh tokens with global role guards, and Swagger documentation. Stock comes from Odoo, the source of truth, through XML-RPC, with a stub mode so development does not depend on a real instance.", image: { src: "/images/meal-management/api-docs.jpg", alt: "Swagger documentation of the platform API" }, },
            { text: "The frontend is a Next.js admin panel with a screen per module, a daily summary on the home page, forms validated with react-hook-form and zod, and authentication through httpOnly cookies handled server-side.", image: { src: "/images/meal-management/recetas.jpg", alt: "Recipes module of the admin panel" }, },
            {
                text: "Quality incidents are handled in their own module: non-conformities are reported with a category and a severity and tracked until they are resolved, filtering by open, in treatment or closed.",
                image: { src: "/images/meal-management/no-conformidades.jpg", alt: "Non-conformities module with status filters" },
            },
        ],
    },
    {
        slug: "grupo-broda-website",
        summary: "Company site with a hand-drawn globe",
        star: { x: 255, y: -105, r: 11 },
        name: "Grupo Broda website",
        category: "work",
        context: "Grupo Broda",
        description: "Redesign of the corporate website of Grupo Broda, with an interactive globe, animated page transitions and a focus on performance and scalability.",
        technologies: [TECHNOLOGIES.NEXTJS, TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.FRAMER, TECHNOLOGIES.VERCEL],
        imageUrl: "/projects/grupo-broda-website.jpg",
        websiteUrl: "https://grupobroda.com/",
        blocks: [
            { text: "A complete redesign of the corporate website of Grupo Broda, built with Next.js, React and Tailwind CSS. It opens with a full-screen photo of Mendoza, the city where the group was born, and a slider with the brands of the group right below it. Performance and scalability were the main goals.", image: { src: "/images/grupo-broda-website/partners.jpg", alt: "Hero of the Grupo Broda website with the logo slider of the brands of the group" } },
            {
                title: "Industries",
                text: "Each business unit of the group (hospitality, facility management, financial services, retail, real estate, company builder, food and media) has its own card on the home and its own page. Opening one does not reload anything: the card grows until it fills the screen and becomes the header of the industry page, with a skeleton shown while the content loads and a link to the next industry at the bottom.",
                image: { src: "/images/grupo-broda-website/industries.jpg", alt: "Industries section of the Grupo Broda website with a card for each business unit" },
            },
            {
                title: "An interactive globe",
                text: "As you scroll, a globe drawn on a canvas by hand, with no 3D library, starts right over Mendoza and moves away until the whole planet is visible. The land is made of dots that appear in levels as you get closer, so the ones already on screen never move, and the markers of the places of the group and of the Malvinas islands stay visible at every zoom level.",
                image: { src: "/images/grupo-broda-website/mundo.jpg", alt: "Globe centered on South America with Mendoza highlighted" },
            },
            {
                title: "About the group",
                text: "The home has a block about the company whose photo grows into the background of the About us page, which tells the story of the group with a timeline of its history, the triple impact approach (economic, social and environmental) and the team.",
                image: { src: "/images/grupo-broda-website/nosotros.jpg", alt: "About us block with the photo of the offices of Grupo Broda" },
            },
            {
                title: "Details",
                text: "Sections reveal as you scroll through animations and visibility detection, the pages adapt to phones, including their real screen height, and the transitions between pages were optimized so they stay smooth on lower-end devices.",
                image: { src: "/images/grupo-broda-website/industria.jpg", alt: "Retail industry page with the next industry card at the bottom" },
            },
        ],
    },
    {
        slug: "alma-chacras",
        summary: "Website of a residential complex",
        star: { x: 335, y: -215, r: 9 },
        name: "Alma Chacras",
        category: "work",
        context: "Grupo Broda",
        description: "Website of a residential complex with panoramic views over the Chacras de Coria valley, developed by Grupo Broda and studio A4.",
        technologies: [TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.VITE, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.FRAMER, TECHNOLOGIES.VERCEL],
        imageUrl: "/projects/alma-chacras.jpg",
        websiteUrl: "https://almachacras.com.ar",
        blocks: [
            { text: "Presentation site for Alma Chacras, a residential complex developed by Grupo Broda together with the studio A4, designed to show off its panoramic views and its modern architecture.", image: { src: "/images/alma-chacras/gallery.jpg", alt: "Image gallery of the Alma Chacras amenities" } },
            { text: "Built with React and TypeScript on Vite, styled with Tailwind CSS, animated with Framer Motion and Swiper galleries. It supports several languages and includes a contact form, and it is deployed on Vercel.", image: { src: "/images/alma-chacras/contact.jpg", alt: "Contact form of the Alma Chacras website" } },
        ],
    },
    // --- Personal ---
    {
        slug: "talis",
        summary: "Open source desktop programs written in Rust",
        star: { x: -175, y: 130, r: 19 },
        name: "Talis",
        category: "personal",
        context: "Personal project",
        description: "A suite of small, fast and open source desktop programs written in Rust, for Windows and Linux: a file explorer, a clip recorder, notes and screenshots you can draw on, all with the same calm look.",
        technologies: [TECHNOLOGIES.RUST, TECHNOLOGIES.GPUI, TECHNOLOGIES.DIRECT3D, TECHNOLOGIES.WIN32],
        platforms: [{ name: "Linux", icon: Linux }, { name: "Windows", icon: Windows }],
        imageUrl: "/images/talis/home.jpg",
        repositoryUrl: "https://github.com/juanigarciadev/talis",
        blocks: [
            {
                text: "Talis is a suite of programs that share one look: the same colors, type and motion. No accounts, no ads and nothing sent anywhere. They are MIT licensed, speak English or Spanish, and run on Windows 10 and later and on Linux, where they are tried on KDE Plasma with Wayland.",
                bullets: [
                    "Talis Files, a file explorer to replace Windows Explorer.",
                    "Talis Replay, to save what just happened on screen.",
                    "Talis Notes, for notes kept as ordinary files.",
                    "Talis Shot, for screenshots you can draw on.",
                ],
            },
            {
                title: "One program to get them all",
                text: "Talis is also a small portable program that installs and updates the others. Every release is signed, the programs only install an update whose signature checks out, and an update that fails rolls back. You can [download it from GitHub](https://github.com/juanigarciadev/talis/releases).",
            },
            {
                title: "Talis Files",
                text: "It opens faster than Windows Explorer, uses little memory and looks after the details: tabs, split view, a preview panel, and archives that open like folders.",
                bullets: [
                    "Copy and move in the background with progress and cancel; nothing is overwritten without asking.",
                    "Instant search across the whole computer, and search inside text and Office files.",
                    "A command palette, folder comparison, duplicate finder and encrypted folders.",
                    "Git status, color tags, image conversion and sending files to a phone with a QR code.",
                ],
                image: { src: "/images/talis/icons.jpg", alt: "Talis Files in icon view, with thumbnails of images and program icons" },
            },
            {
                title: "Where the space goes",
                text: "Right click a drive or a folder to see what takes up the room: a list by size next to rings, one per level. Click to go into a folder and on the center to go up.",
                image: { src: "/images/talis/space.jpg", alt: "Talis Files disk usage view: folders sorted by size next to concentric rings" },
            },
            {
                title: "Talis Launcher",
                text: "A floating bar, opened with a global shortcut, to find programs, files and system settings from anywhere. It can also lock, sleep, restart or shut down the computer.",
                image: { src: "/images/talis/launcher.jpg", alt: "Talis Launcher searching for fi: Firefox and other installed programs" },
            },
            {
                title: "Made to be adjusted",
                text: "The context menu, the toolbar, the layout, the shortcuts and the colors can all be changed, and custom commands run your own programs with the selected files.",
                image: { src: "/images/talis/settings.jpg", alt: "Settings screen of Talis Files with the context menu and toolbar editors" },
            },
            {
                title: "Installing",
                text: "Each program is its own installer, where you choose its options, such as whether Talis Files becomes the default file explorer. On Linux there are also .deb, .rpm and AppImage packages.",
                image: { src: "/images/talis/installer.jpg", alt: "Talis Files installer with its options" },
            },
            {
                title: "Performance",
                text: "Talis Files against Windows Explorer, on Windows 10 with a Ryzen 5 5600G:",
                bullets: [
                    "The window of a folder appears in 31 ms when kept running in the background, or 125 ms from scratch, against 279 ms.",
                    "Copying 10,000 small files takes 1.9 s, against 15.5 s with Explorer's engine.",
                    "Between 57 and 65 MB of memory, and an index of 1.3 million file names that answers in 5 to 45 ms.",
                ],
            },
            {
                title: "Talis Replay",
                text: "It keeps the last seconds in memory and saves them as a video with a shortcut, with the graphics card doing the encoding. PC sound, Discord and microphone stay on separate tracks, so you decide what is heard after saving the clip.",
                bullets: [
                    "A library to play, cut, rename and compress clips to fit in Discord.",
                    "Longer recordings with pause, from any of your monitors.",
                    "Measured on Linux: 0.3% of the processor and 120 MB of memory while it records.",
                ],
                image: { src: "/images/talis/replay.jpg", alt: "Talis Replay library with six clips, their length and size" },
            },
            {
                title: "Talis Notes",
                text: "Notes in markdown or plain text, kept as ordinary files in your documents, with no database and no format of its own. Search, tags, today's note, links between notes and a graph of them.",
                image: { src: "/images/talis/notes.jpg", alt: "Talis Notes first screen with search, tags and recent notes" },
            },
            {
                title: "Talis Shot",
                text: "Press Print Screen, choose an area and mark it up right there, without opening a window. On Windows it is drawn with Win32 and GDI+, so what you see is exactly what gets copied.",
                bullets: [
                    "Pencil, line, arrow, box, ellipse, numbered circles, text, marker, pixelate and blur.",
                    "Every button has a shortcut, and nothing is uploaded anywhere.",
                ],
                image: { src: "/images/talis/shot.jpg", alt: "Talis Shot: a selected area with handwriting, an arrow, a box, numbered circles, a pixelated key and the toolbar" },
            },
            {
                title: "Everything stays editable",
                text: "What you placed can be selected to move, rotate, resize, recolor or delete it, and every change can be undone. Text has its own selection and a choice of fonts.",
                image: { src: "/images/talis/shot-editing.jpg", alt: "Talis Shot editing a rotated text, with the row of fonts under the toolbar" },
            },
            {
                title: "Why Talis",
                text: "I really like stars. The first time I read \"Tauri\", while looking for projects made in Rust, I assumed it came from Alpha Centauri and loved the idea of keeping just a piece of a star's name. I have no idea whether Tauri knows that. Talis comes from Talitha, a star in Ursa Major.",
            },
        ],
    },
    {
        slug: "miutn",
        summary: "Tools for students of UTN Mendoza",
        star: { x: -330, y: 215, r: 10 },
        name: "MiUTN",
        category: "personal",
        context: "Personal project",
        description: "Tools for students of UTN Facultad Regional Mendoza: curriculum and prerequisites, class schedules, classrooms, academic calendar, a semester planner and anonymous reviews. Independent project, not an official university site.",
        technologies: [TECHNOLOGIES.NEXTJS, TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.SQLITE, TECHNOLOGIES.DOCKER],
        imageUrl: "/images/miutn/home.jpg",
        blocks: [
            {
                text: "MiUTN gathers in one place what a student needs to get through their degree, and works without an account. It covers five engineering programs (Information Systems, Electronics, Civil, Electromechanical and Chemical) with data taken from the public pages of the university: curricula, class schedules, classroom bookings and the academic calendar.",
            },
            {
                title: "Where you are in your degree",
                text: "You mark each subject as taking, pending final exam or passed, and the app works out your progress, your average, what you can enroll in next and an estimate of when you would graduate. The progress can be exported, imported or loaded from the university system. The screenshots use made-up data.",
                image: { src: "/images/miutn/cursada.jpg", alt: "MiUTN progress screen with the percentage of the degree passed, the average and a graduation estimate" },
            },
            {
                title: "A home for your week",
                text: "Your space shows today's classes with their classroom, your progress and the next dates that matter to you, such as the exam sessions for the finals you still owe.",
                image: { src: "/images/miutn/espacio.jpg", alt: "MiUTN home of the student space with progress and upcoming exam dates" },
            },
            {
                title: "Prerequisites as a map",
                text: "The curriculum can be read as a table or as a map: pick a subject to see what it needs and what it unlocks. It colors the subjects by your status and highlights the longest chain of prerequisites you have left, which is the minimum number of terms you still need.",
                image: { src: "/images/miutn/mapa.jpg", alt: "Prerequisite map of Information Systems Engineering with subjects colored by status" },
            },
            {
                title: "Academic calendar",
                text: "Enrollment periods, term dates and exam sessions, month by month, read from the public calendar and cached on the server.",
                image: { src: "/images/miutn/calendario.jpg", alt: "Academic calendar of MiUTN with enrollment dates and exam sessions" },
            },
            {
                title: "Privacy and moderation",
                text: "Progress stays in the browser unless you choose to save it to an account. Writing a review needs a verified institutional email, but reviews are always anonymous:",
                bullets: [
                    "Only a salted hash of the account is stored next to a review, never the email or the IP address.",
                    "Comments about teachers are published only after a person approves them, with automatic filters before that.",
                    "A review reported by three different people is hidden until it is checked.",
                    "Sign in with Google or with email and password, plus a job board where students apply to moderated offers.",
                ],
            },
        ],
    },
    {
        slug: "stickit",
        summary: "Sticker maker for WhatsApp",
        star: { x: -215, y: 290, r: 9 },
        name: "StickIt",
        category: "personal",
        context: "Personal project",
        description: "Free and open source sticker maker for WhatsApp: turn photos, GIFs and videos into stickers, with or without sound. Everything is processed in the browser, so no file is ever uploaded.",
        technologies: [TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.VITE, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.FFMPEG, TECHNOLOGIES.VERCEL],
        imageUrl: "/images/stickit/home.jpg",
        websiteUrl: "https://stickit-alpha.vercel.app/",
        repositoryUrl: "https://github.com/juanigarciadev/stickit",
        blocks: [
            {
                text: "StickIt started as a quick page to try WhatsApp sound stickers, which are still in beta, and grew into a sticker editor. It prepares the files and WhatsApp turns them into the sticker. The interface is in Spanish and English, and it is built with my own component library, [BlossomUI](https://blossomui.vercel.app/).",
            },
            {
                title: "The editor",
                text: "Move, zoom and rotate the image, add text and emojis and drag them around, and trim the clip over its waveform. Sound can come from the video itself, from a file or from the microphone.",
                image: { src: "/images/stickit/editor.jpg", alt: "StickIt editor with a drawn frog, text, emojis and the audio trim bar" },
            },
            {
                title: "Backgrounds and a precise eraser",
                text: "White, black or transparent backgrounds, color removal, a sticker outline and an eraser. The preview opens full screen, with its own tools and a view zoom for finer strokes.",
                image: { src: "/images/stickit/fullscreen.jpg", alt: "Full screen preview of StickIt with the eraser, move and view tools" },
            },
            {
                title: "Long clips become several stickers",
                text: "Videos and audio of up to 60 seconds are split into several stickers that appear as soon as each one is ready, with their own player and a download of everything as a ZIP.",
                image: { src: "/images/stickit/results.jpg", alt: "Three generated stickers with their players and download buttons" },
            },
            {
                title: "Made for phones too",
                text: "The layout, the menu and the full screen editor were adjusted to phones, including the safe areas around the browser bars.",
                image: { src: "/images/stickit/mobile.jpg", alt: "StickIt on a phone: the home page and the full screen editor" },
            },
            {
                title: "Video processing in the browser",
                text: "There is no backend, which shaped most of the technical decisions:",
                bullets: [
                    "MP4 files are encoded with ffmpeg compiled to WebAssembly, loaded only when it is first needed.",
                    "Transparent video uses the encoders of the browser, because the WebAssembly build of ffmpeg crashes when encoding an alpha channel.",
                    "It is published under the GPL, as required by ffmpeg, with the license notices generated at build time.",
                ],
            },
        ],
    },
    {
        slug: "BlossomUI",
        summary: "Open source library of React components",
        star: { x: -310, y: 35, r: 12 },
        name: "BlossomUI",
        category: "personal",
        context: "Personal project",
        description: "Free and open source library of React components written in TypeScript and styled with Tailwind CSS. Copy a single file into your project and make it yours, with dark mode and typed props.",
        technologies: [TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.VITE, TECHNOLOGIES.FRAMER, TECHNOLOGIES.VERCEL],
        imageUrl: "/images/blossomui/home.jpg",
        websiteUrl: "https://blossomui.vercel.app/",
        repositoryUrl: "https://github.com/juanigarciadev/BlossomUI",
        blocks: [
            {
                text: "BlossomUI is a free and open source library of React components written in TypeScript and styled with Tailwind CSS. It is not an npm package: every component is a single file with typed props that you copy into your project and own. There are more than 60 components, from buttons, forms and modals to date pickers, command palettes, sidebars, trees and charts. This project seeks to help anyone who wants to follow a design scheme without breaking their head too much (because someone has already broken it before). Its use is completely free and non-profit.",
                image: { src: "/images/blossomui/componentes.jpg", alt: "Components gallery of BlossomUI with previews of accordion, alert dialog, alerts, avatar, badges and banner" },
            },
            {
                title: "Version 2: rewritten in TypeScript",
                text: "The first version, from 2023, was a collection of snippets to copy. Version 2.0.0 turned it into a React library written in TypeScript, and 2.2.0 grew it from 21 to more than 60 components:",
                bullets: [
                    "Every component is a single file with typed props, and the ones that manage state use React hooks.",
                    "New components: Modal, Forms (Input, Textarea, Select, MultiSelect, Checkbox, Radio, RadioGroup and Switch), Footer, Pagination, Stepper and Timeline. Version 2.2.0 added twenty-one more, such as OTP input, Combobox, Calendar, Color picker, Sidebar, Menubar, Tree, Resizable panels and Context menu.",
                    "Interactive components: dismissible Alert, Banner and Badge, a clickable Rating, Toasts managed with a useToasts hook, a Pricing billing toggle and loading buttons.",
                    "Select, MultiSelect, Checkbox and Radio are custom, so no native form controls are used.",
                    "One component with props instead of one export per variant: a Button takes a color and a rounded prop instead of needing a separate RedButtonRounded.",
                ],
                image: { src: "/images/blossomui/codigo.jpg", alt: "Modal documentation page with a live dialog opened over the component docs" },
            },
            {
                title: "Documentation that teaches",
                text: "Every component page explains how to copy the file, how to import it and lists its props, generated from the TypeScript types. The usage code is generated from the live examples, so the code you copy is the code you see. The index of the documentation sits at the left and a fixed table of contents at the right highlights the section you are reading.",
                image: { src: "/images/blossomui/formularios.jpg", alt: "Forms documentation with the component code and a live input example" },
            },
            {
                title: "Easy to find, for people and for machines",
                text: "A search opens with Ctrl + K to jump to any page, and the theme you choose is remembered. For search engines and AI assistants the site publishes llms.txt, llms-full.txt, a sitemap and structured data.",
                image: { src: "/images/blossomui/buscador.jpg", alt: "Search dialog opened with Ctrl + K filtering the documentation pages" },
            },
            {
                title: "Charts without dependencies",
                text: "The charts are plain SVG and HTML, with no charting library: bar, line, area (also stacked), donut, pie, radar, gauge with color thresholds, heatmap and sparklines, with hover values and a text summary for screen readers.",
                image: { src: "/images/blossomui/charts.jpg", alt: "Charts documentation with a bar chart" },
            },
            {
                title: "Dark mode and your brand color",
                text: "Dark mode is included in every component and works with Tailwind's class strategy, without a white flash when a page loads. One CSS variable changes the accent color of every component at once, and every text has a labels prop so the library can be translated. Since components are plain Tailwind classes, sizes and spacing are edited directly in the file.",
                image: { src: "/images/blossomui/brand.jpg", alt: "Brand color page where the accent of the components changes live" },
            },
            {
                title: "Why I built it",
                text: "This project started as a personal challenge to improve my programming skills, always focused on helping others: a free, open library so other programmers don't have to build a design system from scratch and lose time on their own projects. Developing it on my own has taught me how to organize a project that will keep growing in content and users, how to add large amounts of content without hurting performance, and how to write clean, reusable code that you can still understand as time passes.",
            },
            {
                text: "Being open source, anyone can review it and submit their PRs to add, improve or correct any element, and a changelog tracks every notable change since the first release.",
                image: { src: "/images/blossomui/changelog.jpg", alt: "Changelog page listing the changes of version 2.2.0" },
            },
        ],
    },
    {
        slug: "impuestAR",
        summary: "Calculator of Argentine taxes on foreign purchases",
        star: { x: 55, y: 345, r: 9 },
        name: "impuestAR",
        category: "personal",
        context: "Personal project",
        description: "Free and open source calculator that shows the final price in pesos of your online purchases in dollars and other currencies, with the taxes that apply to how you pay and to your province, plus the final price of popular subscriptions.",
        technologies: [TECHNOLOGIES.NEXTJS, TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.VERCEL],
        imageUrl: "/images/impuestar/hero.jpg",
        websiteUrl: "https://impuestar.vercel.app/",
        repositoryUrl: "https://github.com/juanigarciadev/impuestAR",
        blocks: [
            {
                text: "impuestAR is a free, open source calculator to know the final price in Argentine pesos of your online purchases in dollars (and other currencies), with the taxes that actually apply depending on how you pay and which province you live in. Exchange rates are updated constantly with data from [DolarApi.com](https://dolarapi.com/), and the values are indicative since regulations and rates can change.",
            },
            {
                title: "Four calculation modes",
                text: "Each mode comes already configured with the taxes that correspond to it. The ones that don't apply can't be turned on, and the ones that do apply can be unchecked, for example the perception if you get it back.",
                bullets: [
                    "Dólar Tarjeta: official rate with 21% VAT, provincial IIBB and the 30% perception.",
                    "Videojuegos: official rate with VAT and IIBB, with no perception (0% since April 2025).",
                    "Dólar MEP: stock market rate with VAT and IIBB, with no perception because they are your own dollars.",
                    "Dólar Cripto: crypto rate with VAT and IIBB, also with no perception.",
                ],
                image: { src: "/images/impuestar/modos.jpg", alt: "Three screens of impuestAR showing the Dólar Tarjeta, Dólar Cripto and Videojuegos modes with their taxes" },
            },
            {
                title: "Other currencies and your province",
                text: "Besides the dollar it supports euros, reais, Chilean pesos and Uruguayan pesos (the last ones are calculated as a card purchase with the official rate). Choosing your province applies the Ingresos Brutos perception rate on digital services from abroad, and provinces without a confirmed regime stay at 0%.",
                image: { src: "/images/impuestar/monedas-provincias.jpg", alt: "Currency selector and province list of impuestAR" },
            },
            {
                title: "Subscriptions with taxes",
                text: "The final price of YouTube Premium, Spotify, Crunchyroll, Netflix, Disney+, Max, Amazon Prime Video, Apple TV, Hulu and Paramount uses the same configuration as the calculator (VAT, province and perception), and each service opens a breakdown of what you pay and why.",
                image: { src: "/images/impuestar/suscripciones.jpg", alt: "List of subscriptions with their final price and the Netflix price breakdown" },
            },
            {
                title: "Light, dark and made for phones",
                text: "Numbers are animated, the light and dark themes switch without flickering, and the layout was designed for phones first, since that is where most people calculate a purchase.",
                image: { src: "/images/impuestar/tema.jpg", alt: "impuestAR in dark and light mode" },
            },
            {
                title: "Keeping the numbers right",
                text: "Tax rules change, so the project has a weekly verification routine. A script checks that the DolarApi endpoints and fields the calculator relies on still respond and prints the prices and taxes that are loaded. A written guide covers what can't be automated: reviewing regulations, provincial rates and subscription prices against official sources, and cross-checking two independent sources before changing any rate.",
            },
            {
                title: "Under the hood",
                text: "Built with Next.js 15 (App Router), React 19 and TypeScript, styled with Tailwind CSS. It reuses components from my own library, [BlossomUI](https://blossomui.vercel.app/) (Select, Checkbox, Input, Button, Modal, Badge, Alert and Skeleton), adapted to the blue palette of the project. For SEO it ships metadata, Open Graph, JSON-LD, a sitemap, robots.txt and llms.txt.",
            },
            { text: "Since it's open-source, anyone can review the code and contribute by suggesting improvements or adding new features, making it a collaborative effort that can grow over time." },
        ],
    },
    {
        slug: "CodeSprout",
        summary: "Demo programming academy",
        star: { x: -60, y: 245, r: 10 },
        name: "CodeSprout",
        category: "personal",
        context: "Personal project",
        description: "Formerly DevBoost, my first React app. Redesigned and rebranded as a demo programming academy in Spanish and English, with course enrollment, a student campus, printable certificates and a registrar's dashboard.",
        technologies: [TECHNOLOGIES.NEXTJS, TECHNOLOGIES.REACTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.VERCEL],
        imageUrl: "/images/codesprout/home.jpg",
        websiteUrl: "https://codesprout-academy.vercel.app/en",
        repositoryUrl: "https://github.com/juanigarciadev/CodeSprout",
        blocks: [
            {
                text: "CodeSprout is a demo programming academy: you browse the schools and courses, enroll, take the lessons and get a certificate. The institution, teachers, fees and certificates are fictional and nothing is charged.",
                image: { src: "/images/codesprout/catalog.jpg", alt: "CodeSprout course catalog grouped by school, with search, filters, fees and available seats" },
            },
            {
                title: "From DevBoost to CodeSprout",
                text: "DevBoost was my first React project, a course store built to learn the framework with Firebase. I rebuilt it from scratch and rebranded it: the new name and identity (green, a sprout on a crest) go with a different idea, an academy with schools, a study plan and prerequisites instead of a shop.",
                bullets: [
                    "From Create React App and JavaScript to Next.js 15, React 19 and TypeScript.",
                    "From SASS and Material UI to Tailwind CSS and [BlossomUI](https://blossomui.vercel.app/), my own component library.",
                    "Spanish and English, and light, dark or system theme.",
                    "The old app wrote to its database from the browser without authentication. The demo now keeps each visitor's data in their own browser.",
                ],
                image: { src: "https://res.cloudinary.com/diruiumfk/image/upload/v1739849923/devboost-image_zqty5e.png?quality=lossless", alt: "The previous version of the site, when it was called DevBoost" },
            },
            {
                title: "A campus for students",
                text: "Progress, the next lesson, achievements, the weekly schedule, the transcript and payments. Sign in is simulated, so anyone can try the whole flow, and if a course runs out of seats it can be refilled right there.",
                image: { src: "/images/codesprout/campus.jpg", alt: "Student campus with enrolled courses, next lesson, overall progress and achievements" },
            },
            {
                title: "Certificates",
                text: "Completing every lesson of a course gives a landscape certificate, with its honor medal and signatures, ready to print on a single page.",
                image: { src: "/images/codesprout/certificate.jpg", alt: "Certificate of completion opened in the student campus" },
            },
            {
                title: "A registrar's office",
                text: "The administrator sees revenue per month, enrollments per school and occupancy per course, edits fees and seats, searches, cancels and exports enrollments, and publishes announcements to the whole site.",
                image: { src: "/images/codesprout/registrar.jpg", alt: "Registrar dashboard with revenue, enrollment and occupancy charts" },
            },
            { text: "Navigation is optimistic: the menu responds at once and the data screens show skeletons shaped like their content, with a simulated wait since there is no server. The project is open source." },
        ],
    },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);
