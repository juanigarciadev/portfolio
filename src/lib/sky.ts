// Carta del cielo austral: proyección polar con el polo sur en el centro y el ecuador en el borde.
import { PROJECTS } from "./mocks";

export const R = 465;

const round = (n: number) => Math.round(n * 100) / 100;

export const at = (ra: number, dec: number): [number, number] => {
    const r = ((90 + dec) / 90) * R;
    const a = (ra / 24) * 2 * Math.PI;
    return [round(r * Math.sin(a)), round(-r * Math.cos(a))];
};

// Estrellas brillantes reales: ascensión recta (h), declinación (°), magnitud.
const BRIGHT: Record<string, [number, number, number]> = {
    acrux: [12.44, -63.1, 0.8], mimosa: [12.8, -59.7, 1.25], gacrux: [12.52, -57.1, 1.6], imai: [12.25, -58.7, 2.8],
    rigil: [14.66, -60.8, -0.3], hadar: [14.06, -60.4, 0.6], canopus: [6.4, -52.7, -0.7], achernar: [1.63, -57.2, 0.5],
    sirius: [6.75, -16.7, -1.4], antares: [16.49, -26.4, 1], fomalhaut: [22.96, -29.6, 1.2], shaula: [17.56, -37.1, 1.6],
    sargas: [17.62, -43, 1.9], kaus: [18.4, -34.4, 1.8], peacock: [20.43, -56.7, 1.9], alnair: [22.14, -47, 1.7],
    miaplacidus: [9.22, -69.7, 1.7], avior: [8.38, -59.5, 1.9], atria: [16.81, -69, 1.9], spica: [13.42, -11.2, 1],
    rigel: [5.24, -8.2, 0.1], alphard: [9.46, -8.7, 2], regor: [8.16, -47.3, 1.8], diphda: [0.73, -18, 2],
    menkent: [14.11, -36.4, 2.1],
};

export const REAL_STARS = Object.entries(BRIGHT).map(([id, [ra, dec, magnitude]]) => {
    const [x, y] = at(ra, dec);
    return { id, x, y, r: round(Math.max(1.8, 6.2 - magnitude * 1.6)) };
});

// Los brazos de la Cruz del Sur y los dos punteros.
export const FIGURES = [["acrux", "gacrux"], ["mimosa", "imai"], ["rigil", "hadar"]].map(([a, b]) => [
    at(BRIGHT[a][0], BRIGHT[a][1]),
    at(BRIGHT[b][0], BRIGHT[b][1]),
]);

export const STAR_NAMES = ([
    ["acrux", "Crux", -44, 26], ["canopus", "Canopus", 12, 4], ["sirius", "Sirius", 14, 4],
    ["achernar", "Achernar", 10, -8], ["antares", "Antares", 10, -8], ["fomalhaut", "Fomalhaut", -76, 18],
] as const).map(([id, label, dx, dy]) => {
    const [x, y] = at(BRIGHT[id][0], BRIGHT[id][1]);
    return { label, x: round(x + dx), y: round(y + dy) };
});

// Vía Láctea: se recorre el plano galáctico y se pasa a coordenadas ecuatoriales.
const RAD = Math.PI / 180;
const galactic = (l: number) => {
    const poleRa = 192.86 * RAD;
    const poleDec = 27.13 * RAD;
    const L = 122.93 * RAD - l * RAD;
    const dec = Math.asin(Math.cos(poleDec) * Math.cos(L));
    const ra = poleRa + Math.atan2(Math.sin(L), -Math.sin(poleDec) * Math.cos(L));
    return at((((ra / RAD) + 360) % 360) / 15, dec / RAD);
};
export const MILKY_WAY = "M" + Array.from({ length: 91 }, (_, i) => galactic(i * 4).join(",")).join("L");

// Constelaciones propias: qué proyectos se unen con líneas.
export type Constellation = "work" | "personal";
const ROUTES: Record<Constellation, string[][]> = {
    work: [["meal-management", "brodaverso", "grupo-broda-website", "alma-chacras"]],
    personal: [["BlossomUI", "talis", "CodeSprout", "impuestAR"], ["BlossomUI", "miutn", "stickit", "talis"]],
};

const starOf = (slug: string) => PROJECTS.find((project) => project.slug === slug)!.star;

export const LINES = (Object.keys(ROUTES) as Constellation[]).flatMap((group) =>
    ROUTES[group].flatMap((route) =>
        route.slice(1).map((slug, i) => {
            const a = starOf(route[i]);
            const b = starOf(slug);
            const d = Math.hypot(b.x - a.x, b.y - a.y);
            const ux = (b.x - a.x) / d;
            const uy = (b.y - a.y) / d;
            // Las líneas se acortan para no tocar las estrellas.
            return {
                group,
                x1: round(a.x + ux * (a.r + 5)), y1: round(a.y + uy * (a.r + 5)),
                x2: round(b.x - ux * (b.r + 5)), y2: round(b.y - uy * (b.r + 5)),
            };
        })
    )
);

export const starPath = (x: number, y: number, r: number) =>
    "M" +
    Array.from({ length: 16 }, (_, i) => {
        const k = i % 2 ? r * 0.34 : r * (i % 4 ? 0.62 : 1.15);
        const a = (i * Math.PI) / 8;
        return `${round(x + k * Math.sin(a))},${round(y - k * Math.cos(a))}`;
    }).join("L") +
    "Z";
