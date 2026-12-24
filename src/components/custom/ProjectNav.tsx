"use client"
import React, { useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Star } from "./Ornaments";
import { cn } from "@/lib/utils";

type Sibling = { slug: string; name: string };

// La versión de TypeScript del proyecto todavía no trae este método.
type TransitionDocument = Document & {
    startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> };
};

// Avisa a la transición en curso que la página nueva ya está dibujada.
let arrived: (() => void) | undefined;

/** Anterior y siguiente dentro de la constelación, pasando de una página a otra como en un atlas. */
export const ProjectNav = ({ current, previous, next }: { current: string; previous: Sibling; next: Sibling }) => {
    const router = useRouter();

    useEffect(() => {
        arrived?.();
        arrived = undefined;
    }, [current]);

    const turn = (event: MouseEvent, slug: string, direction: "previous" | "next") => {
        // Abrir en otra pestaña y los navegadores sin transiciones siguen como un link común.
        if (event.metaKey || event.ctrlKey || event.shiftKey || !(document as TransitionDocument).startViewTransition) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        event.preventDefault();

        const root = document.documentElement;
        root.dataset.turn = direction;
        root.style.scrollBehavior = "auto";
        const transition = (document as TransitionDocument).startViewTransition!(() => new Promise<void>((resolve) => {
            arrived = resolve;
            setTimeout(resolve, 2500);
            router.push(`/projects/${slug}`);
        }));
        transition.finished.finally(() => {
            delete root.dataset.turn;
            root.style.scrollBehavior = "";
        });
    };

    const side = (project: Sibling, direction: "previous" | "next") => (
        <Link
            href={`/projects/${project.slug}`}
            rel={direction === "next" ? "next" : "prev"}
            onClick={(event) => turn(event, project.slug, direction)}
            className={cn("group flex flex-col gap-1", direction === "next" ? "items-end text-right md:col-start-2" : "items-start")}
        >
            <span className="flex items-center gap-2 italic text-soft">
                {direction === "next"
                    ? <ArrowRight aria-hidden="true" className="order-last size-4 flex-none transition-transform group-hover:translate-x-1" />
                    : <ArrowLeft aria-hidden="true" className="size-4 flex-none transition-transform group-hover:-translate-x-1" />}
                {direction === "next" ? "Next" : "Previous"}
            </span>
            <span className="font-display text-5xl group-hover:text-mark md:text-2xl">{project.name}</span>
        </Link>
    );

    return (
        <nav aria-label="Projects in this constellation" className="mt-16 grid grid-cols-[1fr_auto_1fr] items-end gap-8 md:grid-cols-2">
            {side(previous, "previous")}
            <Link href="/#work" className="link inline-flex items-center gap-2 justify-self-center md:order-last md:col-span-2"><Star />All projects</Link>
            {side(next, "next")}
        </nav>
    );
};
