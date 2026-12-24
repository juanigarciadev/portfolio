import type { Metadata } from "next";
import { JsonLd } from "@/components/custom/JsonLd";
import { SOCIALS } from "@/lib/mocks";
import { SITE } from "@/lib/site";
import React from 'react'
import Hero from '@/components/custom/Hero';
import Projects from '@/components/custom/Projects';
import About from '@/components/custom/About';
import Contact from '@/components/custom/Contact';

export const metadata: Metadata = { alternates: { canonical: "/" } };

const STRUCTURED = {
    "@graph": [
        { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, description: SITE.description, inLanguage: "en" },
        {
            "@type": "ProfilePage",
            url: SITE.url,
            isPartOf: { "@id": `${SITE.url}/#website` },
            mainEntity: {
                "@type": "Person",
                "@id": `${SITE.url}/#person`,
                name: SITE.fullName,
                alternateName: [SITE.name, SITE.handle],
                url: SITE.url,
                jobTitle: "Developer",
                description: SITE.description,
                nationality: { "@type": "Country", name: "Argentina" },
                worksFor: { "@type": "Organization", name: "Grupo Broda", url: "https://grupobroda.com/" },
                knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "NestJS", "PostgreSQL", "Docker", "Rust"],
                sameAs: SOCIALS.filter(({ url }) => url.startsWith("https")).map(({ url }) => url),
            },
        },
    ],
};

export default function Home() {
  return (
    <main>
            <JsonLd data={STRUCTURED} />
      <Hero/>
      <Projects/>
      <About/>
      <Contact/>
    </main>
  );
}
