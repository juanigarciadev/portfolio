import React from "react";
import { ArrowUpRight, Mail, Sparkle } from "lucide-react";
import Github from "../icons/Github";
import Linkedin from "../icons/Linkedin";
import type { Technology } from "@/lib/mocks";
import { LINES, starPath, type Constellation } from "@/lib/sky";
import { PROJECTS } from "@/lib/mocks";
import { cn } from "@/lib/utils";

/** La estrella de links y listas. */
export const Star = ({ className }: { className?: string }) => (
    <Sparkle aria-hidden="true" strokeWidth={1.5} className={cn("inline-block size-4 shrink-0 fill-mark text-mark", className)} />
);

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = { GitHub: Github, LinkedIn: Linkedin };

export const SocialIcon = ({ title }: { title: string }) => {
    if (title === "Contact me") return <Mail aria-hidden="true" className="size-[18px] shrink-0" />;
    const Icon = SOCIAL_ICONS[title];
    return <Icon className="size-[18px] shrink-0 fill-current" />;
};

export const ExternalIcon = () => <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />;

/** Tecnologías con su icono; las que no tienen llevan una estrella. */
export const TechList = ({ technologies, className }: { technologies: Technology[]; className?: string }) => (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-3 text-[15px]", className)}>
        {technologies.map(({ name, icon: Icon }) => (
            <li key={name} className="group/tech flex items-center gap-2">
                {Icon ? <Icon className="size-[18px] shrink-0 transition-transform duration-300 group-hover/tech:-translate-y-0.5 group-hover/tech:rotate-6" /> : <Star className="size-[18px]" />}
                {name}
            </li>
        ))}
    </ul>
);

/** El dibujo en chico de una de las constelaciones. */
export const MiniConstellation = ({ group, className }: { group: Constellation; className?: string }) => {
    const stars = PROJECTS.filter((project) => project.category === group).map((project) => project.star);
    const xs = stars.map((star) => star.x);
    const ys = stars.map((star) => star.y);
    const box = [Math.min(...xs) - 30, Math.min(...ys) - 30, Math.max(...xs) - Math.min(...xs) + 60, Math.max(...ys) - Math.min(...ys) + 60];

    return (
        <svg viewBox={box.join(" ")} aria-hidden="true" className={cn("h-16 w-24 shrink-0", className)}>
            {LINES.filter((line) => line.group === group).map(({ group: _, ...line }, i) => <line key={i} {...line} className="stroke-mark/60" strokeWidth={3} />)}
            {stars.map(({ x, y, r }) => <path key={x} d={starPath(x, y, r * 1.4)} className="fill-mark" />)}
        </svg>
    );
};
