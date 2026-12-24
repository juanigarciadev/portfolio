import React from "react";
import { Rocket } from "./Rocket";
import { Cactus, Observatory } from "./Scenery";
import { Stargazer } from "./Stargazer";
import { FAR, GRASS, GROUND, HEIGHT, HILLS, MAIN, WIDTH, groundAt } from "@/lib/landscape";

// Estrellas sueltas sobre la cordillera: posición en % y diámetro en px.
const DOTS = [[4, 14, 3], [11, 5, 2], [19, 24, 2], [27, 9, 4], [36, 3, 2], [44, 27, 2], [57, 6, 3], [61, 22, 2], [68, 11, 4], [76, 4, 2], [86, 17, 3], [95, 8, 2], [52, 33, 2], [90, 30, 2], [33, 30, 3]];

// Coloca un dibujo apoyado en el suelo, a una distancia del borde izquierdo en %.
const at = (percent: number) => ({ left: `${percent}%`, bottom: groundAt((percent / 100) * WIDTH) - 3 });

const Satellite = () => (
    <svg viewBox="0 0 90 40" className="scene satellite absolute left-[68%] top-20 h-8 w-[72px] md:top-4" aria-hidden="true">
        <path className="thin" d="M38 12h14v16H38zM38 20H30M52 20h8M2 12h28v16H2zM60 12h28v16H60zM11 12v16M21 12v16M69 12v16M79 12v16M45 12V4M41 3h8" />
    </svg>
);

const Landscape = () => (
    // En pantallas angostas no se aplasta: se recorta por los costados.
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="scene landscape absolute bottom-0 left-1/2 h-[420px] w-full min-w-[1000px] -translate-x-1/2" aria-hidden="true">
        {[["far", FAR], ["main", MAIN], ["hills", HILLS]].map(([name, layer]) => {
            const { fill, line, spurs, shade, snow, snowShade } = layer as typeof FAR;
            return (
                <g key={name as string} className={name as string}>
                    <path className="mass" d={fill} />
                    <path className="hatch" d={shade} />
                    <path className="spur" d={spurs} />
                    {snow && <path className="snow" d={snow} />}
                    {snowShade && <path className="snow-shade" d={snowShade} />}
                    <path className="crest" d={line} />
                </g>
            );
        })}
        <path className="mass" d={`${GROUND}V${HEIGHT}H0Z`} />
        <path className="crest" d={GROUND} />
        <path className="hatch" d={GRASS} />
    </svg>
);

const Footer = () => (
    <footer className="font-display relative mt-16 overflow-x-clip">
        <div className="scene-camera relative h-[520px]">
            {DOTS.map(([left, top, size], i) => (
                <span key={i} className="twinkle absolute rounded-full bg-ink" style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${i * 370}ms` }} />
            ))}
            <Satellite />
            <p className="absolute inset-x-0 top-16 px-6 text-center text-4xl md:text-2xl">Thanks for looking up.</p>

            <Landscape />
            <div className="absolute md:!left-0" style={at(9)}><Observatory className="h-[190px] w-[220px] md:h-[104px] md:w-[120px]" /></div>
            <div className="absolute" style={at(30)}><Cactus className="h-16 w-10 md:hidden" /></div>
            <div className="absolute" style={at(34)}><Cactus className="h-10 w-6 md:hidden" /></div>
            <div className="absolute" style={at(54)}><Stargazer className="h-[72px] w-[88px] md:hidden" /></div>
            <div className="absolute" style={at(93)}><Cactus className="h-12 w-8 md:hidden" /></div>
            <div className="absolute right-[9%] md:right-0" style={{ bottom: groundAt(WIDTH * 0.83) - 27 }}><Rocket /></div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line px-14 py-8 text-[15px] italic text-soft lg:px-6">
            <p className="max-w-[62ch]">The background stars and the Milky Way follow the southern sky, catalogued in Córdoba in the Uranometría Argentina of 1879. The blue stars are mine.</p>
            <p>© {new Date().getFullYear()} Juan Ignacio García</p>
        </div>
    </footer>
);

export default Footer;
