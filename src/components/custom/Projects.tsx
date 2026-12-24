"use client"
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sky } from "../sky/Sky";
import { MiniConstellation, Star, TechList } from "./Ornaments";
import { PROJECTS, type Project } from "@/lib/mocks";
import { type Constellation } from "@/lib/sky";

const GROUPS: { category: Constellation; title: string; description: string }[] = [
    { category: "work", title: "Work", description: "Platforms and websites built for Grupo Broda and beyond." },
    { category: "personal", title: "Personal projects", description: "Things I build because I want them to exist." },
];

// Ángulo que hay que girar el cielo para que un punto quede arriba.
const angleToTop = ({ x, y }: { x: number; y: number }) => -(Math.atan2(x, -y) * 180) / Math.PI;

const centerOf = (group: Constellation) => {
    const stars = PROJECTS.filter((project) => project.category === group).map((project) => project.star);
    return { x: stars.reduce((sum, star) => sum + star.x, 0) / stars.length, y: stars.reduce((sum, star) => sum + star.y, 0) / stars.length };
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const Plate = ({ project }: { project: Project }) => (
    <article id={`p-${project.slug}`} data-slug={project.slug} className="flex min-h-screen max-w-[900px] flex-col justify-center pb-4 pt-16 lg:min-h-0 lg:py-10">
        {/* Quien se observa es el contenedor: un elemento recortado del todo no cuenta como visible. */}
        <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
            <motion.div
                variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)" } }}
                transition={{ duration: 0.9, ease: [0.6, 0, 0.2, 1] }}
            >
                <Link href={`/projects/${project.slug}`} className="group block overflow-hidden border border-line">
                    {/* Con tope de alto, la captura y su texto entran juntos en la pantalla. */}
                    <img src={project.imageUrl} alt={`${project.name} screenshot`} className="aspect-[16/10] max-h-[46vh] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </Link>
            </motion.div>
        </motion.div>
        <h3 className="mt-6 text-5xl md:text-4xl">
            <Link href={`/projects/${project.slug}`} className="hover:text-mark">{project.name}</Link>
        </h3>
        <p className="mt-3 max-w-[62ch] text-soft">{project.description}</p>
        <TechList technologies={project.technologies} className="mt-5 max-w-[70ch] text-soft" />
        <p className="mt-6"><Link href={`/projects/${project.slug}`} className="link inline-flex items-center gap-2"><Star />Read about {project.name}</Link></p>
    </article>
);

const Projects = () => {
    const ref = useRef<HTMLElement>(null);
    const disc = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(PROJECTS[0].slug);
    // El grupo que se está presentando, con el cielo en grande; si no hay, manda el proyecto activo.
    const [chapter, setChapter] = useState<Constellation | undefined>("work");
    const [rotation, setRotation] = useState(angleToTop(centerOf("work")));

    // El proyecto activo es el que cruza el centro de la pantalla.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => {
                if (entry.isIntersecting) setActive((entry.target as HTMLElement).dataset.slug!);
            }),
            { rootMargin: "-50% 0px -50% 0px" }
        );
        ref.current?.querySelectorAll("[data-slug]").forEach((node) => observer.observe(node));
        return () => observer.disconnect();
    }, []);

    // El tamaño y la posición del cielo siguen al scroll.
    useEffect(() => {
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const chapters = Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-chapter]"));
        let frame = 0;

        const update = () => {
            frame = 0;
            // En pleno vuelo el cielo está apagado: no hay nada que acomodar.
            if (document.documentElement.dataset.flying) return;
            const height = window.innerHeight;
            const width = document.documentElement.clientWidth;
            let open = 0;
            let current: Constellation | undefined;

            chapters.forEach((node) => {
                const { top, bottom } = node.getBoundingClientRect();
                // Se abre cuando lo anterior ya subió y se cierra antes de que asome lo que sigue.
                let amount = clamp((0.4 * height - top) / (0.5 * height)) * clamp((bottom - height) / (0.6 * height));
                amount = still ? Math.round(amount) : amount * amount * (3 - 2 * amount);
                const text = ref.current!.querySelector<HTMLElement>(`[data-title="${node.dataset.chapter}"]`)!;
                const visible = clamp((amount - 0.6) / 0.4);
                text.style.opacity = String(visible);
                text.style.transform = `translateY(${(1 - visible) * 24}px)`;
                if (amount > open) open = amount;
                if (amount > 0.3) current = node.dataset.chapter as Constellation;
            });

            // Chico: centrado en la columna izquierda. Grande: en el medio de la pantalla.
            const big = disc.current!.offsetWidth;
            const small = Math.min(width * 0.38 - 80, height * 0.82);
            const column = 56 + (width * 0.38 - 56) / 2;
            const scale = small / big + (1 - small / big) * open;
            disc.current!.style.transform = `translate(-50%, -50%) translateX(${(column - width / 2) * (1 - open)}px) scale(${scale})`;
            disc.current!.classList.remove("opacity-0");
            setChapter(current);
        };

        const schedule = () => { frame ||= requestAnimationFrame(update); };
        // Un respiro para que el navegador restaure el scroll al recargar.
        const first = setTimeout(schedule, 120);
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            clearTimeout(first);
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    // Al soltar el scroll, se acomoda en el proyecto (o la presentación) que sigue en esa dirección.
    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let timeout: ReturnType<typeof setTimeout>;
        let rest = window.scrollY;
        let pressed = false;

        // Los puntos donde el scroll se detiene: el inicio, cada presentación y cada proyecto centrado.
        const stops = () => [0, ...Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-snap], [data-slug]"), (node) => {
            const { top, height } = node.getBoundingClientRect();
            return Math.round(window.scrollY + top + (node.dataset.slug ? (height - window.innerHeight) / 2 : 0));
        }).sort((a, b) => a - b)];

        const goTo = (top: number) => {
            rest = top;
            window.scrollTo({ top, behavior: "smooth" });
        };

        const settle = () => {
            const y = window.scrollY;
            const height = window.innerHeight;
            const from = rest;
            rest = y;
            if (pressed || window.innerWidth < 1024 || y === from) return;

            const points = stops();
            // Fuera de los proyectos el scroll queda libre.
            if (y < points[1] - height * 0.6 || y > points[points.length - 1] + height * 0.25) return;

            // Siempre uno más allá de donde estaba, aunque el movimiento haya sido corto.
            const margin = height * 0.08;
            const next = y > from
                ? points.find((point) => point > from + 2 && point >= y - margin)
                : [...points].reverse().find((point) => point < from - 2 && point <= y + margin);
            if (next !== undefined) goTo(next);
        };

        // Rueda y teclado: se va directo al punto que sigue, sin scrollear primero.
        let stepped = 0;
        const step = (down: boolean) => {
            const points = stops();
            const y = window.scrollY;
            // Pasado el último proyecto el scroll es libre.
            if (y > points[points.length - 1] + window.innerHeight * 0.25) return false;
            // Si todavía está llegando a un punto, se cuenta desde ahí.
            const from = performance.now() - stepped < 900 ? rest : y;
            const next = down ? points.find((point) => point > from + 2) : [...points].reverse().find((point) => point < from - 2);
            if (next === undefined) return false;
            stepped = performance.now();
            goTo(next);
            return true;
        };

        const plain = (event: KeyboardEvent | WheelEvent) =>
            !event.ctrlKey && !event.metaKey && !event.altKey && window.innerWidth >= 1024 && !(event.target as HTMLElement).closest?.("[role=dialog]");

        let lastWheel = 0;
        let lastDelta = 0;
        const onWheel = (event: WheelEvent) => {
            if (!plain(event) || event.shiftKey || !event.deltaY) return;
            const now = performance.now();
            const delta = Math.abs(event.deltaY);
            // Un gesto es un paso: la inercia de un touchpad llega seguida y cada vez más débil.
            const fresh = now - lastWheel > 180 || (now - stepped > 600 && delta >= lastDelta);
            lastWheel = now;
            lastDelta = delta;
            if (!fresh) {
                if (now - stepped < 900) event.preventDefault();
                return;
            }
            if (step(event.deltaY > 0)) event.preventDefault();
        };

        const onKey = (event: KeyboardEvent) => {
            const down = event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey);
            const up = event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey);
            const typing = (event.target as HTMLElement).closest("button, input, textarea, select");
            if ((!down && !up) || typing || !plain(event)) return;
            if (step(down)) event.preventDefault();
        };

        const schedule = () => {
            clearTimeout(timeout);
            timeout = setTimeout(settle, 160);
        };
        // Mientras se arrastra la barra no se mueve nada.
        const press = () => { pressed = true; };
        const release = () => { pressed = false; schedule(); };
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("keydown", onKey);
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("pointerdown", press);
        window.addEventListener("pointerup", release);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("pointerdown", press);
            window.removeEventListener("pointerup", release);
        };
    }, []);

    useEffect(() => {
        const target = angleToTop(chapter ? centerOf(chapter) : PROJECTS.find(({ slug }) => slug === active)!.star);
        // Gira recién cuando el destino se asienta, así al pasar rápido no persigue a cada proyecto.
        const timeout = setTimeout(() => {
            // Se gira siempre por el camino más corto.
            setRotation((current) => current + ((((target - current) % 360) + 540) % 360) - 180);
        }, 120);
        return () => clearTimeout(timeout);
    }, [active, chapter]);

    return (
        <section ref={ref} className="relative">
            {/* Un solo cielo para toda la sección, por detrás del contenido. La capa exterior mide lo mismo
                que la sección, así el cielo nunca se sale de ella. */}
            <div className="sky-stage pointer-events-none absolute inset-0 lg:hidden">
            <div className="sticky top-0 h-screen overflow-hidden">
                <div ref={disc} className="absolute left-1/2 top-[53%] w-[min(86vh,70vw)] opacity-0 transition-opacity duration-500 will-change-transform">
                    <Sky active={chapter ? undefined : active} group={chapter} rotation={rotation} labels={false} nameActive={!chapter} className="w-full" />
                </div>
                {GROUPS.map(({ category, title, description }) => (
                    <div key={category} data-title={category} className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center opacity-0 [text-shadow:0_0_24px_#000,0_0_8px_#000]">
                        <p className="text-7xl font-display">{title}</p>
                        <p className="max-w-[34ch] text-lg">{description}</p>
                    </div>
                ))}
            </div>
            </div>

            {GROUPS.map(({ category, title, description }, i) => (
                <div key={category}>
                    <div data-chapter={category} className="relative h-[220vh] lg:h-auto">
                        {/* El enlace "Projects" cae donde el cielo ya está abierto. */}
                        {i === 0 && <span id="work" className="absolute top-[40vh] lg:top-0" />}
                        <span data-snap className="absolute top-[40vh]" />
                        <h2 className="sr-only lg:not-sr-only lg:hidden">{title}</h2>
                        <div className="hidden flex-col items-center gap-3 px-6 pt-20 text-center lg:flex" aria-hidden="true">
                            <MiniConstellation group={category} className="h-28 w-44" />
                            <p className="font-display text-4xl">{title}</p>
                            <p className="text-soft">{description}</p>
                        </div>
                    </div>
                    <div className="relative ml-[38%] pl-8 pr-14 lg:ml-0 lg:px-6">
                        {PROJECTS.filter((project) => project.category === category).map((project) => <Plate key={project.slug} project={project} />)}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Projects;
