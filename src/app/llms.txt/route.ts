import { PROJECTS, SOCIALS } from "@/lib/mocks";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** Resumen en texto plano para asistentes y buscadores con IA (llmstxt.org). */
export function GET() {
    const section = (title: string, category: "work" | "personal") => [
        `## ${title}`,
        "",
        ...PROJECTS.filter((project) => project.category === category).map(({ slug, name, description, technologies, websiteUrl, repositoryUrl }) => {
            const links = [websiteUrl && `Live: ${websiteUrl}`, repositoryUrl && `Code: ${repositoryUrl}`].filter(Boolean).join(". ");
            return `- [${name}](${SITE.url}/projects/${slug}): ${description} Built with ${technologies.map((tech) => tech.name).join(", ")}.${links ? ` ${links}` : ""}`;
        }),
        "",
    ];

    const text = [
        `# ${SITE.name}`,
        "",
        `> ${SITE.description}`,
        "",
        `${SITE.fullName}, known as Juani García or ${SITE.handle}, works as an IT Analyst in the management control team at Grupo Broda since February 2025.`,
        "",
        ...section("Work projects", "work"),
        ...section("Personal projects", "personal"),
        "## Profiles and contact",
        "",
        ...SOCIALS.filter(({ url }) => url.startsWith("https")).map(({ title, url }) => `- [${title}](${url})`),
        `- [Contact](${SITE.url}/#contact)`,
        "",
    ].join("\n");

    return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
