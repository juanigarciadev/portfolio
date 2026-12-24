"use client"
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Star } from "./Ornaments";
import { cn } from "@/lib/utils";

const LINKS = [
    { label: "Projects", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
];

const Header = () => {
    const home = usePathname() === "/";
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    // Al principio del home el nombre ya está en grande.
    const showName = !home || scrolled;

    return (
        <header className="font-display fixed right-6 top-4 z-[60] flex items-center rounded-full border border-line bg-night/70 px-6 pb-[7px] pt-[9px] backdrop-blur-md md:left-3 md:right-3 md:justify-between md:px-4">
            <Link
                href="/"
                tabIndex={showName ? undefined : -1}
                aria-hidden={!showName}
                className={cn("group flex items-center gap-2 overflow-hidden whitespace-nowrap text-xl transition-all duration-500 hover:text-mark md:text-lg", showName ? "mr-10 max-w-52 opacity-100 md:mr-2" : "max-w-0 opacity-0")}
            >
                <Star className="size-4 -translate-y-[1.5px] transition-transform duration-500 group-hover:rotate-90" />Juani García
            </Link>
            <nav className="flex gap-6 md:gap-3 md:text-[15px]">
                {LINKS.map(({ label, href }) => <Link key={href} href={href} className="hover:text-mark">{label}</Link>)}
            </nav>
        </header>
    );
};

export default Header;
