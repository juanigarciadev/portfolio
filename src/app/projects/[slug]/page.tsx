import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/custom/Reveal";
import { JsonLd } from "@/components/custom/JsonLd";
import { SITE } from "@/lib/site";
import { ProjectNav } from "@/components/custom/ProjectNav";
import { ZoomableImage } from "@/components/custom/ZoomableImage";
import { Sky } from "@/components/sky/Sky";
import { ExternalIcon, SocialIcon, Star, TechList } from "@/components/custom/Ornaments";
import { PROJECTS, getProject } from "@/lib/mocks";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
    return PROJECTS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
    const project = getProject(params.slug);
    if (!project) return {};
    const { slug, name, description, imageUrl } = project;
    const url = `/projects/${slug}`;
    const images = [imageUrl ?? "/opengraph-image.png"];
    return {
        title: name,
        description,
        alternates: { canonical: url },
        openGraph: { title: name, description, url, images, type: "article", siteName: SITE.name, locale: "en_US" },
        twitter: { card: "summary_large_image", title: name, description, images },
    };
}

// Convierte [texto](url) en links.
const renderText = (text: string) =>
    text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return <Fragment key={i}>{part}</Fragment>;
        return <a key={i} href={match[2]} target="_blank" rel="noopener noreferrer" className="link">{match[1]}</a>;
    });

const Figure = ({ src, alt, className = "w-full" }: { src: string; alt: string; className?: string }) => (
    <div className="border border-line">
        <ZoomableImage src={src} alt={alt} className={className} />
    </div>
);

export default function ProjectPage({ params }: { params: Params }) {
    const project = getProject(params.slug);
    if (!project) notFound();

    const { slug, name, context, description, technologies, platforms, imageUrl, websiteUrl, repositoryUrl, blocks, star, category } = project;
    const siblings = PROJECTS.filter((other) => other.category === category);
    const sibling = (step: number) => {
        const { slug, name } = siblings[(siblings.indexOf(project) + step + siblings.length) % siblings.length];
        return { slug, name };
    };
    const previous = sibling(-1);
    const next = sibling(1);

    const url = `${SITE.url}/projects/${slug}`;
    const structured = {
        "@graph": [
            {
                "@type": repositoryUrl ? "SoftwareSourceCode" : "CreativeWork",
                name,
                description,
                url,
                inLanguage: "en",
                image: imageUrl && `${SITE.url}${imageUrl}`,
                keywords: technologies.map((tech) => tech.name).join(", "),
                codeRepository: repositoryUrl,
                sameAs: websiteUrl,
                author: { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.fullName, url: SITE.url },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
                    { "@type": "ListItem", position: 2, name, item: url },
                ],
            },
        ],
    };

    return (
        <main className="px-14 pb-24 pt-28 lg:px-6">
            <JsonLd data={structured} />
            {/* Como el hero en la home: es lo único que se ve al llegar con el cohete. */}
            <div id="top">
                {/* Vuelve a este mismo proyecto en el catálogo. */}
                <Link href={`/#p-${slug}`} className="group mb-6 inline-flex items-center gap-2 border border-line px-4 py-2 hover:border-mark hover:text-mark">
                    <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-1" />
                    Back
                </Link>

                <div className="grid grid-cols-[1.2fr_1fr] items-center gap-10 lg:grid-cols-1">
                    <div className="rise flex flex-col items-start gap-6">
                        <h1 className="text-[clamp(44px,6vw,92px)] leading-[0.98] tracking-tight">{name}</h1>
                        <p className="max-w-[56ch] text-[21px] md:text-lg">{description}</p>
                        <dl className="flex max-w-[60ch] flex-col gap-2 text-soft">
                            <div><dt className="inline italic">Made for: </dt><dd className="inline">{context}</dd></div>
                            <div className="flex flex-col gap-3"><dt className="italic">Built with</dt><dd><TechList technologies={technologies} className="text-ink" /></dd></div>
                            {platforms && <div className="mt-2 flex flex-col gap-3"><dt className="italic">Support</dt><dd><TechList technologies={platforms} className="text-ink" /></dd></div>}
                        </dl>
                        <p className="flex flex-wrap gap-6">
                            {websiteUrl && <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><ExternalIcon />Open the live site</a>}
                            {repositoryUrl && <a href={repositoryUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2"><SocialIcon title="GitHub" />See the code</a>}
                        </p>
                    </div>
                    {/* La zona del cielo donde está la estrella de este proyecto. */}
                    <Sky active={slug} viewBox={`${star.x - 190} ${star.y - 190} 380 380`} className="sky-window aspect-square w-full max-w-[460px] justify-self-end lg:justify-self-center" />
                </div>
            </div>

            {imageUrl && (
                <Reveal className="mx-auto mt-16 max-w-[860px]">
                    <Figure src={imageUrl} alt={`${name} preview`} className="max-h-[56vh] w-full object-cover object-top" />
                </Reveal>
            )}

            <div className="mt-8">
                {blocks.map(({ title, text, bullets, image, placeholder }, i) => (
                    <Reveal key={i} className="border-b border-line py-16 md:py-10">
                        <div className="grid grid-cols-[1fr_2fr] gap-10 lg:grid-cols-1 lg:gap-4">
                            {title ? <h2 className="text-3xl leading-tight">{title}</h2> : <span className="lg:hidden" />}
                            <div className="flex max-w-[66ch] flex-col gap-4">
                                <p>{renderText(text)}</p>
                                {bullets && (
                                    <ul className="flex flex-col gap-2 text-soft">
                                        {bullets.map((bullet, j) => <li key={j} className="flex gap-3"><Star className="mt-[6px] size-3" /><span>{renderText(bullet)}</span></li>)}
                                    </ul>
                                )}
                            </div>
                        </div>
                        {image && (
                            <div className="mt-10 grid grid-cols-[1fr_2fr] gap-10 lg:grid-cols-1">
                                <span className="lg:hidden" />
                                <div className="max-w-[720px]"><Figure src={image.src} alt={image.alt} /></div>
                            </div>
                        )}
                        {!image && placeholder && <p className="mt-10 border border-dashed border-line p-16 text-center italic text-soft">{placeholder}</p>}
                    </Reveal>
                ))}
            </div>

            <ProjectNav current={slug} previous={previous} next={next} />
        </main>
    );
}
