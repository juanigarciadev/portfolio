import React from "react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { Star, TechList } from "./Ornaments";
import { TECHNOLOGIES } from "@/lib/mocks";

const STACK = [
    TECHNOLOGIES.REACTJS, TECHNOLOGIES.NEXTJS, TECHNOLOGIES.TYPESCRIPT, TECHNOLOGIES.TAILWINDCSS, TECHNOLOGIES.NESTJS,
    TECHNOLOGIES.POSTGRES, TECHNOLOGIES.MYSQL, TECHNOLOGIES.DOCKER, TECHNOLOGIES.JENKINS, TECHNOLOGIES.VERCEL,
];

const RELATED_PROJECTS = [
    { label: "Brodaverso", href: "/projects/brodaverso" },
    { label: "Grupo Broda website", href: "/projects/grupo-broda-website" },
    { label: "Alma Chacras", href: "/projects/alma-chacras" },
];

const About = () => (
    <>
        <section id="about" className="section">
            <h2 className="section-title"><Star className="size-6" />About me</h2>
            <Reveal className="flex max-w-[62ch] flex-col gap-6">
                <p className="text-3xl leading-snug md:text-2xl">I am a curious and creative developer, born and raised in Argentina, focused on useful, fun and friendly experiences.</p>
                <p className="text-soft">I turn complex company processes into fast, friendly products, from internal platforms used every day to open source UI. Right now I am building <Link href="/projects/talis" className="link text-ink">Talis</Link>, a suite of small, fast and open source desktop programs written in Rust.</p>
                <p className="text-soft">I mostly work with</p>
                <TechList technologies={STACK} />
            </Reveal>
        </section>
        <section id="experience" className="section">
            <h2 className="section-title"><Star className="size-6" />Experience</h2>
            <Reveal className="flex max-w-[62ch] flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <h3 className="text-3xl">
                        <a href="https://grupobroda.com/" target="_blank" rel="noopener noreferrer" className="icon-align flex items-center gap-4 hover:text-mark">
                            <img src="https://res.cloudinary.com/diruiumfk/image/upload/v1739851387/grupobroda-logo_pl5yx3.jpg" alt="" className="size-12 rounded-full" />
                            Grupo Broda
                        </a>
                    </h3>
                    <span className="font-display italic text-soft">February 2025 to present</span>
                </div>
                <p>IT Analyst, management control</p>
                <p className="text-soft">I work as an IT Analyst where I apply my knowledge in multiple technologies and train in others. I am part of the management control team. I am mainly responsible for the maintenance and design of systems and web pages related to the company.</p>
                <p className="flex flex-wrap gap-x-6 gap-y-2">
                    {RELATED_PROJECTS.map(({ label, href }) => <Link key={href} href={href} className="link">{label}</Link>)}
                </p>
            </Reveal>
        </section>
    </>
);

export default About;
