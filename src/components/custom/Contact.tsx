"use client"
import React, { useEffect, useRef, useState } from "react";
import { SOCIALS } from "@/lib/mocks";
import { Check, Copy } from "lucide-react";
import { SocialIcon, Star } from "./Ornaments";

const EMAIL = "juanigarciadev@gmail.com";

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const timeout = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => () => clearTimeout(timeout.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
        } catch {
            return;
        }
        setCopied(true);
        clearTimeout(timeout.current);
        timeout.current = setTimeout(() => setCopied(false), 1500);
    };

    return (
        <section id="contact" className="section">
            <h2 className="section-title"><Star className="size-6" />Contact</h2>
            <div className="flex flex-col items-start gap-6">
                <p className="max-w-[48ch] text-soft">Have a project in mind, or just want to say hi? My inbox is open.</p>
                <a href={`mailto:${EMAIL}`} className="font-display break-all text-[clamp(24px,3.6vw,52px)] leading-tight hover:text-mark">{EMAIL}</a>
                <p className="flex flex-wrap gap-6">
                    <button type="button" onClick={copyEmail} className="link inline-flex items-center gap-2" aria-live="polite">{copied ? <Check aria-hidden="true" className="size-[18px]" /> : <Copy aria-hidden="true" className="size-[18px]" />}{copied ? "Email copied" : "Copy email"}</button>
                    {SOCIALS.filter(({ title }) => title !== "Contact me").map(({ title, url }) => (
                        <a key={title} href={url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><SocialIcon title={title} />{title}</a>
                    ))}
                </p>
            </div>
        </section>
    );
};

export default Contact;
