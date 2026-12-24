"use client"
import React, { useEffect, useRef } from "react";

// Las articulaciones en cada pose: [x, y]. Se mueven de una a la otra.
const LOOKING = {
    head: [22, 34], neck: [22, 41], back: [13, 52], hip: [16, 68],
    kneeL: [14, 79], footL: [12, 89], kneeR: [28, 76], footR: [30, 89],
    shoulder: [20, 50], elbowR: [34, 52], handR: [42, 44], elbowL: [27, 51], handL: [34, 49],
};
const SALUTING: typeof LOOKING = {
    head: [8, 23], neck: [8, 30], back: [8, 46], hip: [8, 62],
    kneeL: [5.5, 75], footL: [3, 89], kneeR: [10.5, 75], footR: [13, 89],
    shoulder: [8, 38], elbowR: [27, 38], handR: [15, 20], elbowL: [4, 50], handL: [0, 61],
};

/** La figura a mitad de camino: 0 mira por el telescopio, 1 hace la venia. */
const pose = (amount: number) => {
    const p = (joint: keyof typeof LOOKING) =>
        LOOKING[joint].map((from, i) => +(from + (SALUTING[joint][i] - from) * amount).toFixed(2)).join(" ");

    return {
        head: p("head").split(" "),
        body: `M${p("neck")}Q${p("back")} ${p("hip")}L${p("kneeL")} ${p("footL")}M${p("hip")}L${p("kneeR")} ${p("footR")}`
            + `M${p("shoulder")}L${p("elbowR")} ${p("handR")}M${p("shoulder")}L${p("elbowL")} ${p("handL")}`,
    };
};

const DURATION = 450;

/** Alguien mirando el cielo con su propio telescopio. Cuando el cohete despega, saluda: o7. */
export const Stargazer = ({ className }: { className?: string }) => {
    const head = useRef<SVGCircleElement>(null);
    const body = useRef<SVGPathElement>(null);

    useEffect(() => {
        const scene = head.current!.closest(".scene-camera");
        if (!scene) return;
        let amount = 0;
        let target = 0;
        let frame = 0;
        let last = 0;

        const step = (now: number) => {
            const delta = (now - last) / DURATION;
            last = now;
            amount = target > amount ? Math.min(target, amount + delta) : Math.max(target, amount - delta);
            const figure = pose(amount * amount * (3 - 2 * amount));
            head.current!.setAttribute("cx", figure.head[0]);
            head.current!.setAttribute("cy", figure.head[1]);
            body.current!.setAttribute("d", figure.body);
            if (amount !== target) frame = requestAnimationFrame(step);
        };

        // El cohete avisa su fase con una clase en el botón.
        const observer = new MutationObserver(() => {
            const next = scene.querySelector(".rocket-pad.ignition, .rocket-pad.flight") ? 1 : 0;
            if (next === target) return;
            target = next;
            cancelAnimationFrame(frame);
            last = performance.now();
            frame = requestAnimationFrame(step);
        });
        observer.observe(scene, { subtree: true, attributes: true, attributeFilter: ["class"] });

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    const start = pose(0);

    return (
        <svg viewBox="0 0 110 90" className={`scene ${className}`} aria-hidden="true">
            {/* El telescopio y su trípode. */}
            <path className="solid" d="m42 34 46-26 8 14-46 26zM88 8l8-5 9 16-9 4zM42 34l-7 5 5 9 8-4" />
            <path className="solid" d="M62 40 48 89M62 40l18 49M62 40l2 49" />
            <circle ref={head} className="solid" cx={start.head[0]} cy={start.head[1]} r="7" />
            <path ref={body} d={start.body} />
        </svg>
    );
};
