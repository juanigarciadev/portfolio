import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/mocks";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE.url, priority: 1 },
        ...PROJECTS.map(({ slug }) => ({
            url: `${SITE.url}/projects/${slug}`,
            priority: 0.8,
        })),
    ];
}
