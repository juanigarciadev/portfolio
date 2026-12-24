"use client"
import React, { useId } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/mocks";
import { FIGURES, LINES, MILKY_WAY, R, REAL_STARS, STAR_NAMES, at, starPath, type Constellation } from "@/lib/sky";
import { cn } from "@/lib/utils";

interface SkyProps {
    /** Proyecto resaltado: su constelación se ve más fuerte y la otra se atenúa. */
    active?: string;
    /** Sin esto la carta es decorativa: las estrellas no son links. */
    onSelect?: (slug: string) => void;
    onLeave?: () => void;
    /** Nombres de proyectos, estrellas y horas. */
    labels?: boolean;
    /** Constelación resaltada entera, sin destacar ningún proyecto. */
    group?: Constellation;
    /** Muestra solo el nombre del proyecto activo, derecho aunque el cielo esté girado. */
    nameActive?: boolean;
    /** Secuencia de entrada. */
    intro?: boolean;
    /** Giro del cielo en grados. */
    rotation?: number;
    viewBox?: string;
    className?: string;
}

// Separación entre los dos bordes de la carta; las horas van justo en el medio.
const BAND = 33;

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export const Sky = ({ active, group: highlighted, onSelect, onLeave, labels = true, nameActive = false, intro = false, rotation = 0, viewBox = "-500 -500 1000 1000", className }: SkyProps) => {
    const clip = useId();
    const activeProject = PROJECTS.find((project) => project.slug === active);
    const activeGroup = highlighted ?? activeProject?.category;

    return (
        <svg
            viewBox={viewBox}
            className={cn("sky", intro && "sky-intro", className)}
            aria-label={onSelect ? "Chart of the southern sky with projects marked as stars" : undefined}
            aria-hidden={onSelect ? undefined : true}
        >
            <clipPath id={clip}><circle r={R} /></clipPath>
            <g className="sky-turn" style={{ transform: `rotate(${rotation}deg)` }}>
                <g clipPath={`url(#${clip})`}>
                    {/* Franjas superpuestas en vez de un desenfoque, que es caro de redibujar al moverse. */}
                    {[[170, 0.035], [140, 0.045], [115, 0.055], [92, 0.06], [70, 0.065], [50, 0.07], [32, 0.075], [16, 0.08]].map(([width, opacity]) => (
                        <path key={width} className="milk" d={MILKY_WAY} strokeWidth={width} opacity={opacity} />
                    ))}
                </g>
                {[-60, -30].map((dec) => <circle key={dec} className="grid-line draw" pathLength={1} r={((90 + dec) / 90) * R} style={delay(200)} />)}
                {Array.from({ length: 12 }, (_, i) => {
                    const [x, y] = at(i * 2, 0);
                    const [tx, ty] = at(i * 2, (BAND / 2 / R) * 90);
                    return (
                        <g key={i}>
                            <line className="grid-line draw" pathLength={1} x1={x * 0.08} y1={y * 0.08} x2={x} y2={y} style={delay(300 + i * 40)} />
                            {labels && <text className="hour fade" x={tx} y={ty} dy="0.34em" textAnchor="middle" style={delay(2200)}>{i * 2}h</text>}
                        </g>
                    );
                })}
                <circle className="rim draw" pathLength={1} r={R} strokeWidth={1.5} style={delay(100)} />
                <circle className="rim draw" pathLength={1} r={R + BAND} strokeWidth={3} style={delay(150)} />

                {FIGURES.map(([[x1, y1], [x2, y2]]) => <line key={x1} className="figure fade" x1={x1} y1={y1} x2={x2} y2={y2} style={delay(2200)} />)}
                {REAL_STARS.map(({ id, x, y, r }, i) => (
                    // Dos capas: la entrada va en el grupo y el titileo en la estrella.
                    <g key={id} className="fade" style={delay(Math.round(1700 - r * 180))}>
                        <circle className="real" cx={x} cy={y} r={r} style={{ animationDuration: `${2600 + ((i * 737) % 3200)}ms`, animationDelay: `${(i * 411) % 4000}ms` }} />
                    </g>
                ))}
                {labels && STAR_NAMES.map(({ label, x, y }) => <text key={label} className="real-name fade" x={x} y={y} style={delay(2200)}>{label}</text>)}

                {LINES.map(({ group, ...line }, i) => (
                    <line
                        key={i}
                        {...line}
                        pathLength={1}
                        className={cn("route draw", activeGroup && (activeGroup === group ? "lit" : "dim"))}
                        style={delay(2400 + i * 110)}
                    />
                ))}

                {intro && <line className="shooting" pathLength={1} x1={-300} y1={-230} x2={-60} y2={-120} />}

                {PROJECTS.map(({ slug, name, star }, i) => {
                    const content = (
                        <>
                            <circle cx={star.x} cy={star.y} r={star.r + 14} fill="transparent" />
                            <g className="pop" style={delay(1600 + i * 90)}>
                                <path d={starPath(star.x, star.y, star.r)} />
                            </g>
                            {labels && <text className="fade" x={star.x} y={star.y + star.r + 24} textAnchor="middle" style={delay(2200)}>{name}</text>}
                        </>
                    );
                    const className = cn("project", active === slug && "on");
                    return onSelect ? (
                        <Link key={slug} href={`/projects/${slug}`} aria-label={name} className={className} onMouseEnter={() => onSelect(slug)} onFocus={() => onSelect(slug)} onMouseLeave={onLeave} onBlur={onLeave}>
                            {content}
                        </Link>
                    ) : (
                        <g key={slug} className={className}>{content}</g>
                    );
                })}

                {nameActive && activeProject && (
                    // Gira al revés que el cielo, con la misma transición, para quedar siempre horizontal.
                    <g className="sky-turn" style={{ transform: `translate(${activeProject.star.x}px, ${activeProject.star.y}px) rotate(${-rotation}deg)` }}>
                        <text key={activeProject.slug} className="active-name" y={activeProject.star.r + 52} textAnchor="middle">{activeProject.name}</text>
                    </g>
                )}
            </g>
        </svg>
    );
};
