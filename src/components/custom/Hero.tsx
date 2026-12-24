"use client"
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Sky } from "../sky/Sky";
import { SocialIcon, Star } from "./Ornaments";
import { PROJECTS, SOCIALS, getProject } from "@/lib/mocks";
import { cn } from "@/lib/utils";

const ACTION = "link inline-flex items-center gap-2 md:justify-center md:gap-1.5 md:rounded-full md:border md:border-line md:py-2.5 md:text-[15px] md:no-underline";

// Cuánto se queda en cada estrella y cuánto espera a que el cielo termine de dibujarse, en ms.
const STAY = 3500;
const INTRO = 3000;

const Hero = () => {
    const [shown, setShown] = useState("talis");
    const [hovered, setHovered] = useState<string>();
    const [changed, setChanged] = useState(false);
    const [started, setStarted] = useState(false);
    const [reading, setReading] = useState(false);
    const project = getProject(shown)!;

    useEffect(() => {
        const timeout = setTimeout(() => setStarted(true), INTRO);
        return () => clearTimeout(timeout);
    }, []);

    // Sin nadie encima, pasa sola de estrella en estrella, desde la que se está mostrando.
    useEffect(() => {
        if (!started || hovered || reading || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timeout = setTimeout(() => {
            const index = PROJECTS.findIndex(({ slug }) => slug === shown);
            setShown(PROJECTS[(index + 1) % PROJECTS.length].slug);
            setChanged(true);
        }, STAY);
        return () => clearTimeout(timeout);
    }, [started, hovered, reading, shown]);

    const select = (slug: string) => {
        setHovered(slug);
        setShown(slug);
        setChanged(true);
    };

    return (
        <section id="top" className="grid min-h-screen grid-cols-[minmax(300px,34%)_1fr] lg:grid-cols-1">
            <div className="flex flex-col pb-10 pl-14 pt-24 lg:px-6 lg:pb-0">
                <h1 className="rise text-[clamp(48px,6.4vw,100px)] leading-[0.94] tracking-tight">Juani<br />García</h1>
                <p className="rise mt-7 max-w-[34ch] text-[19px]" style={{ animationDelay: "340ms" }}>Developer in Argentina. I build web platforms that people enjoy using.</p>
                {/* En pantallas angostas pasan a ser botones: uno principal y tres iguales. */}
                <p className="rise mt-6 flex flex-wrap gap-x-4 gap-y-3 md:mb-5 md:grid md:grid-cols-3 md:gap-2" style={{ animationDelay: "480ms" }}>
                    <Link href="#work" className={cn(ACTION, "md:col-span-3 md:border-mark")}><Star />All projects</Link>
                    {SOCIALS.map(({ title, url }) => (
                        <a key={title} href={url} target="_blank" rel="noopener noreferrer" className={ACTION}>
                            <SocialIcon title={title} />
                            {title === "Contact me" ? "Email" : title}
                        </a>
                    ))}
                </p>
                <div className="appear mt-auto min-h-[310px] max-w-[360px] pt-8 lg:hidden" style={{ animationDelay: changed ? "0ms" : "3000ms" }}>
                    {/* La key reinicia la animación al cambiar de proyecto. */}
                    <Link key={shown} href={`/projects/${shown}`} className={changed ? "rise block" : "block"} onMouseEnter={() => setReading(true)} onMouseLeave={() => setReading(false)}>
                        <img src={project.imageUrl} alt={`${project.name} screenshot`} className="aspect-[16/10] w-full border border-ink object-cover object-top p-1" />
                        <span className="mt-3 block text-[26px]">{project.name}</span>
                        <span className="block text-[15px] text-soft">{project.summary}</span>
                    </Link>
                </div>
            </div>
            <div className="flex items-center justify-center px-6 pb-4 pt-20 lg:p-2">
                <Sky intro active={hovered ?? (started ? shown : undefined)} onSelect={select} onLeave={() => setHovered(undefined)} className="max-h-[calc(100vh-96px)] w-full" />
            </div>
        </section>
    );
};

export default Hero;
