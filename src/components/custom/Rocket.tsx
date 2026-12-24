"use client"
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Pausa entre el clic y el despegue, mientras tiembla la cámara. */
const IGNITION = 900;

// Boquilla del cohete dentro del dibujo (viewBox 48 x 112), en fracción de su caja.
const NOZZLE = { x: 0.5, y: 0.8 };

const Drawing = () => (
    <svg viewBox="0 0 48 112" className="rocket block h-[240px] w-[103px]" aria-hidden="true">
        <g className="flame">
            <path d="M17 88C16 100 24 112 24 112s8-12 7-24" />
            <path d="M20 88c0 7 4 12 4 12s4-5 4-12" />
        </g>
        <g className="hull">
            <path d="M24 2C36 14 36 34 35 82H13C12 34 12 14 24 2Z" />
            <path d="M13 56 3 80v10l11-8M35 56l10 24v10l-11-8M17 82l-1 6h16l-1-6M24 62v26" />
            <circle cx="24" cy="36" r="6.5" />
            <path d="M15 20h18" />
        </g>
        {/* Chispas en la boquilla. */}
        <g className="sparks">
            <path d="m17 90-7 6" />
            <path d="m20 92-3 11" />
            <path d="m26 92 1 8" />
            <path d="m31 90 8 5" />
            <path d="m29 93 5 12" />
            <path d="m16 89-10 1" />
        </g>
    </svg>
);

type Particle = { x: number; y: number; vx: number; vy: number; born: number; life: number; size: number; spark: boolean; floor?: number };

// El humo se dibuja una sola vez y después se estampa: mucho más barato que trazar cada círculo.
// Está grabado como la nieve de las montañas: borde irregular y un rayado fino del lado en sombra.
const puffSprite = () => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 128;
    const context = sprite.getContext("2d")!;
    context.arc(64, 64, 42, 0, Math.PI * 2);
    for (let i = 0; i < 13; i++) {
        const angle = (i / 13) * Math.PI * 2;
        const x = 64 + Math.cos(angle) * 42;
        const y = 64 + Math.sin(angle) * 42;
        context.moveTo(x, y);
        context.arc(x, y, 9 + ((i * 7) % 5) * 2.5, 0, Math.PI * 2);
    }
    context.fillStyle = "#d5d9e6";
    context.fill();
    // El rayado solo se dibuja sobre lo ya pintado.
    context.globalCompositeOperation = "source-atop";
    context.beginPath();
    for (let x = 52; x < 150; x += 9) {
        context.moveTo(x, 128 - (x - 52) * 0.25);
        context.lineTo(x + 20, 84 - (x - 52) * 0.75);
    }
    context.strokeStyle = "rgba(40,46,70,0.55)";
    context.lineWidth = 2;
    context.stroke();
    return sprite;
};

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

type Point = { x: number; y: number };

/** Suma humo y chispas desde la boquilla. `axis` apunta hacia donde sale el chorro. */
const emit = (particles: Particle[], from: Point, to: Point, now: number, axis: Point = { x: 0, y: 1 }, thrust = 1, floor?: number) => {
    // Se reparten entre el cuadro anterior y este para que la estela no quede cortada.
    const steps = Math.min(24, 2 + Math.floor(Math.hypot(to.x - from.x, to.y - from.y) / 12));
    for (let i = 0; i < steps; i++) {
        const spark = Math.random() < 0.3;
        const speed = spark ? 0.15 + Math.random() * 0.25 : 0.03 + Math.random() * 0.06;
        const spread = (Math.random() - 0.5) * (spark ? 0.22 : 0.035);
        particles.push({
            x: from.x + ((to.x - from.x) * i) / steps + (Math.random() - 0.5) * 8,
            y: from.y + ((to.y - from.y) * i) / steps + Math.random() * 8,
            // Las chispas ya salen rápido: el empuje extra es solo para el humo.
            vx: axis.x * speed * (spark ? 1 : thrust) + spread,
            vy: axis.y * speed * (spark ? 1 : thrust),
            floor,
            born: now,
            life: spark ? 300 + Math.random() * 500 : 500 + Math.random() * 500,
            size: spark ? 1 : 6 + Math.random() * 6,
            spark,
        });
    }
};

/** El humo que al despegar pega contra la mesa y sale hacia los dos costados. */
const billow = (particles: Particle[], base: Point, now: number) => {
    for (const side of [-1, -1, 1, 1]) {
        particles.push({
            x: base.x + side * Math.random() * 30,
            y: base.y + Math.random() * 14,
            vx: side * (0.05 + Math.random() * 0.24),
            vy: -Math.random() * 0.035,
            born: now,
            life: 700 + Math.random() * 800,
            size: 8 + Math.random() * 9,
            spark: false,
        });
    }
};

/** Dibuja la estela y devuelve las partículas que siguen vivas. */
const paint = (context: CanvasRenderingContext2D, puff: HTMLCanvasElement, particles: Particle[], now: number, height: number) => {
    const scroll = window.scrollY;
    const alive = particles.filter((p) => now - p.born < p.life);
    const sparks = new Path2D();
    for (const p of alive) {
        const age = now - p.born;
        const k = age / p.life;
        let x = p.x + p.vx * age;
        let y = p.y + p.vy * age;
        // El chorro que pega contra la mesa no la atraviesa: se abre hacia los costados.
        if (p.floor !== undefined && y > p.floor) {
            x += Math.sign(p.vx || 1) * (y - p.floor) * 0.7;
            y = p.floor;
        }
        y -= scroll;
        // Lo que quedó fuera de la pantalla no se dibuja.
        if (y < -70 || y > height + 70) continue;
        if (p.spark) {
            sparks.moveTo(x, y);
            sparks.lineTo(x - p.vx * 40, y - p.vy * 40);
        } else {
            // Se infla al salir y al final se achica: siempre blanco, sin transparentarse.
            const swell = 1 - (1 - k) ** 3;
            const radius = (p.size + swell * 15) * Math.min(1, (1 - k) / 0.4);
            context.drawImage(puff, x - radius, y - radius, radius * 2, radius * 2);
        }
    }
    // Todas las chispas en un solo trazo.
    context.globalAlpha = 0.8;
    context.strokeStyle = "#8ea6ff";
    context.lineWidth = 1.3;
    context.stroke(sparks);
    context.globalAlpha = 1;
    return alive;
};

/** La estela de la llegada: sigue a la boquilla mientras el cohete está en el aire. */
const land = (rocket: HTMLElement, canvas: HTMLCanvasElement, done: () => void) => {
    const context = canvas.getContext("2d")!;
    const puff = puffSprite();
    const width = (canvas.width = canvas.clientWidth);
    const height = (canvas.height = canvas.clientHeight);
    let particles: Particle[] = [];
    let last: Point | undefined;
    let frame = 0;
    // La altura de la mesa de lanzamiento, donde queda la boquilla al terminar.
    const floor = rocket.parentElement!.getBoundingClientRect().top + rocket.offsetTop + rocket.offsetHeight * NOZZLE.y + window.scrollY + 8;

    const tick = (now: number) => {
        if (rocket.getAnimations().length) {
            const box = rocket.getBoundingClientRect();
            // La inclinación sale de la propia animación: la boquilla gira con el cohete.
            const { a: cos, b: sin } = new DOMMatrix(getComputedStyle(rocket).transform);
            const reach = rocket.offsetHeight * (NOZZLE.y - 0.5);
            const axis = { x: -sin, y: cos };
            const nozzle = { x: box.left + box.width / 2 + axis.x * reach, y: box.top + box.height / 2 + axis.y * reach + window.scrollY };
            // Con más fuerza que al subir: el chorro va por delante, frenando la caída.
            emit(particles, last ?? nozzle, nozzle, now, axis, 4.5, floor);
            last = nozzle;
        }
        context.clearRect(0, 0, width, height);
        particles = paint(context, puff, particles, now, height);
        if (particles.length || rocket.getAnimations().length) frame = requestAnimationFrame(tick);
        else done();
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
};

/** Las lenguas de fuego que salen de la mesa hacia los costados; se redibujan para que titilen. */
const flames = (context: CanvasRenderingContext2D, x: number, y: number, reach: number) => {
    for (const [color, scale, width] of [["#8ea6ff", 1, 2], ["#eceef2", 0.5, 1.4]] as const) {
        context.beginPath();
        for (const side of [-1, 1]) {
            for (let i = 0; i < 5; i++) {
                const length = reach * scale * (0.35 + Math.random() * 0.65);
                const rise = (i - 0.5) * 5 + Math.random() * 6;
                context.moveTo(x + side * 8, y);
                context.quadraticCurveTo(x + side * length * 0.6, y + 8, x + side * length, y - rise * scale);
                context.quadraticCurveTo(x + side * length * 0.5, y + 1, x + side * 8, y + 5);
            }
        }
        context.strokeStyle = color;
        context.lineWidth = width;
        context.stroke();
    }
};

/** El encendido: mientras tiembla el suelo sale fuego y crece una nube alrededor de la mesa. */
const ignite = (rocket: HTMLElement, canvas: HTMLCanvasElement, done: () => void) => {
    const context = canvas.getContext("2d")!;
    const puff = puffSprite();
    const width = (canvas.width = canvas.clientWidth);
    const height = (canvas.height = canvas.clientHeight);
    const box = rocket.getBoundingClientRect();
    const base = { x: box.left + box.width * NOZZLE.x, y: box.top + box.height * NOZZLE.y + window.scrollY + 4 };
    // El fuego dura un poco más que el temblor y se apaga mientras el cohete se aleja.
    const tail = 500;
    let particles: Particle[] = [];
    let start = 0;
    let frame = 0;

    const tick = (now: number) => {
        start ||= now;
        const t = now - start;
        const power = Math.min(1, t / IGNITION) * Math.min(1, Math.max(0, (IGNITION + tail - t) / tail));

        context.clearRect(0, 0, width, height);
        if (t < IGNITION && Math.random() < 0.2 + power * 0.6) billow(particles, base, now);
        particles = paint(context, puff, particles, now, height);
        if (power) flames(context, base.x, base.y - window.scrollY, 20 + power * 70);
        if (particles.length || t < IGNITION + tail) frame = requestAnimationFrame(tick);
        else done();
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
};

/**
 * El vuelo: el cohete sube sin frenar, la página se desplaza con él y, antes de
 * llegar arriba, ya está acelerando para salir por el borde. La estela se dibuja
 * en coordenadas de la página, así queda donde pasó.
 */
const fly = (rocket: HTMLElement, canvas: HTMLCanvasElement, from: DOMRect, gone: () => void, done: () => void) => {
    const context = canvas.getContext("2d")!;
    const puff = puffSprite();
    // Un píxel de lienzo por píxel de pantalla alcanza para humo.
    let width = 0;
    let height = 0;
    const root = document.documentElement;
    const startScroll = window.scrollY;
    const climb = 1100;
    const scrolling = startScroll > 0 ? Math.min(2400, 900 + startScroll * 0.2) : 0;
    const cruise = Math.min(from.top, window.innerHeight * 0.45);
    const exit = 650;
    const scrollFrom = 450;
    // Se va mientras la página todavía está llegando, para que no quede esperando arriba.
    const exitFrom = Math.max(climb * 0.6, scrollFrom + scrolling * 0.74);
    let scrolled = !scrolling;
    let particles: Particle[] = [];
    let start = 0;
    let last: { x: number; y: number } | undefined;
    let frame = 0;

    root.style.scrollBehavior = "auto";
    // Estrellas que pasan mientras el contenido está oculto: posición y cercanía.
    const stars = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), depth: 0.15 + Math.random() ** 2 * 0.85 }));
    let shine = 0;
    let travelled = 0;
    let lastScroll = startScroll;
    let lastFrame = 0;
    let left = false;
    const ground = document.querySelector("footer");
    // Si la persona mueve la página, deja de desplazarse sola.
    const release = () => {
        scrolled = true;
        delete root.dataset.flying;
    };
    const inputs = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    inputs.forEach((input) => window.addEventListener(input, release, { passive: true }));

    const tick = (now: number) => {
        start ||= now;
        const t = now - start;

        if (!scrolled) {
            // Al empezar a subir se oculta la página: quedan el cielo, el cohete y el header.
            if (t > scrollFrom * 0.5) root.dataset.flying = "true";
            const progress = Math.min(1, Math.max(0, (t - scrollFrom) / scrolling));
            window.scrollTo(0, startScroll * (1 - ease(progress)));
            // Al llegar arriba se suelta la página, aunque la estela siga en pantalla.
            scrolled = progress === 1;
            if (scrolled) delete root.dataset.flying;
        }

        const out = Math.max(0, (t - exitFrom) / exit);
        // Después de la subida inicial sigue avanzando despacio: nunca se queda quieto.
        const drift = Math.max(0, t - climb) * 0.05;
        const top = from.top + (cruise - from.top) * ease(Math.min(1, t / climb)) - drift - (cruise + from.height + 80) * out * out;
        const shake = Math.sin(now / 23) * 1.2;
        rocket.style.transform = `translate(${shake}px, ${top - from.top}px)`;

        const nozzle = { x: from.left + from.width * NOZZLE.x + shake, y: top + from.height * NOZZLE.y + window.scrollY };
        if (out < 1) {
            emit(particles, last ?? nozzle, nozzle, now);
            // Solo en el arranque, a la altura de la mesa de lanzamiento.
            if (t < 700) billow(particles, { x: from.left + from.width * NOZZLE.x, y: from.top + from.height * NOZZLE.y + startScroll + 6 }, now);
        }
        last = nozzle;

        // El tamaño del lienzo en pantalla: innerWidth incluye la barra de scroll y correría la estela.
        if (!width) {
            width = canvas.width = canvas.clientWidth;
            height = canvas.height = canvas.clientHeight;
        }
        context.clearRect(0, 0, width, height);

        // Aparecen mientras se vuela y se apagan cuando vuelve la página.
        const elapsed = lastFrame ? now - lastFrame : 16;
        lastFrame = now;
        shine = Math.min(1, Math.max(0, shine + (root.dataset.flying ? elapsed : -elapsed) / 450));
        const moved = lastScroll - window.scrollY;
        lastScroll = window.scrollY;
        travelled += moved * 0.35 + elapsed * 0.05;
        if (shine) {
            context.fillStyle = "#eceef2";
            // La escena del suelo baja entera: las estrellas solo van en el cielo que deja libre.
            const horizon = ground ? ground.getBoundingClientRect().top + 130 : height;
            for (const star of stars) {
                const size = 0.8 + star.depth * 1.8;
                // Cuanto más rápido se sube, más se estiran.
                const stretch = Math.min(60, Math.abs(moved) * star.depth * 0.3);
                context.globalAlpha = shine * (0.25 + star.depth * 0.65);
                const y = (star.y * height + travelled * star.depth) % height;
                if (y < horizon) context.fillRect(star.x * width, y, size, size + stretch);
            }
            context.globalAlpha = 1;
        }

        particles = paint(context, puff, particles, now, height);

        // Apenas sale de la pantalla la torre puede recibirlo de nuevo, aunque quede estela.
        if (out >= 1 && !left) {
            left = true;
            gone();
        }
        if (out < 1 || particles.length || shine) frame = requestAnimationFrame(tick);
        else done();
    };
    frame = requestAnimationFrame(tick);

    return () => {
        cancelAnimationFrame(frame);
        inputs.forEach((input) => window.removeEventListener(input, release));
        root.style.scrollBehavior = "";
        delete root.dataset.flying;
    };
};

// La torre mide 210 x 320 y su borde de abajo es el suelo.
const LEVELS = [50, 80, 110, 140, 170, 200, 230, 260, 290];

const Tower = () => (
    <svg viewBox="0 0 210 320" className="scene absolute inset-0 h-full w-full" aria-hidden="true">
        {/* Base, columnas y remate con pararrayos. */}
        <path className="solid" d="M2 320v-10h62v10M10 310V36h46v274M4 36h58V24H4zM33 24V2M27 12h12M16 24v-8h10v8" />
        <path className="thin" d={`M22 36v274M44 36v274${LEVELS.map((y) => `M10 ${y}h46M10 ${y - 30}l46 30M56 ${y - 30}l-46 30`).join("")}M10 290l46 20M56 290l-46 20`} />
        <path className="thin" d="M62 30h12v8H62M4 30H0" />
        {/* La mesa de lanzamiento, debajo del cohete. */}
        <path className="solid" d="M93 296h16v6h32v-6h16v10H93zM99 306l-8 14M151 306l8 14M113 306v14M137 306v14" />
        <path className="thin" d="M97 314h56M99 306l14 14M151 306l-14 14" />
        {/* El carro del que salen los brazos. */}
        <path className="solid" d="M48 134h16v54H48z" />
        <path className="thin" d="m48 134 16 18-16 18 16 18M48 152h16M48 170h16" />
    </svg>
);

/** Un brazo de la torre. El de atrás pasa por detrás del cohete y el de adelante, por delante. */
const Arm = ({ back, over }: { back?: boolean; over?: boolean }) => {
    const y = back ? 148 : 162;

    return (
        <svg viewBox="0 0 210 320" className={`scene arm ${back ? "arm-back" : "arm-front"} absolute inset-0 h-full w-full ${over ? "z-[46]" : ""}`} style={{ transformOrigin: `${(62 / 210) * 100}% ${(y / 320) * 100}%` }} aria-hidden="true">
            <path className="solid" d={`M62 ${y - 5}H154l5 3v4l-5 3H62z`} />
            <path className="thin" d={`M62 ${y - 5}l11 10 11-10 11 10 11-10 11 10 11-10 11 10 11-10`} />
            {/* La almohadilla que apoya en el cohete y la riostra que sostiene el brazo. */}
            <path className="solid" d={`M108 ${y - 7}h32v4h-32z`} />
            <path className="thin" d={`M62 ${y + 24}L98 ${y + 5}M62 ${y + 24}l18-19`} />
            <circle className="solid" cx="62" cy={y} r="4" />
        </svg>
    );
};

// La llegada, en segundos: se acomoda, baja lento y frena. Los brazos empiezan a cerrarse
// GRIP segundos antes de que se detenga (lo mismo que tardan, ver .arm en globals.css),
// así terminan de agarrarlo justo cuando queda quieto. SINK es la bajada lenta, en px/s.
const APPROACH = 4;
const SLOW = 0.9;
const BRAKE = 1;
const SINK = 36;
const ARRIVAL = APPROACH + SLOW + BRAKE;
const GRIP = 0.8;

/** Dónde está el cohete, respecto de su lugar final, a los `t` segundos de entrar. */
const approach = (t: number, rise: number) => {
    // Altura a la que ya está vertical y centrado.
    const ready = SINK * (SLOW + BRAKE / 2);
    if (t >= APPROACH + SLOW) return { x: 0, y: -SINK * (ARRIVAL - t) ** 2 / (2 * BRAKE), tilt: 0 };
    if (t >= APPROACH) return { x: 0, y: -(ready - SINK * (t - APPROACH)), tilt: 0 };

    const left = APPROACH - t;
    const slowing = (2 * (rise - ready - SINK * APPROACH)) / APPROACH ** 2;
    const q = left / APPROACH;
    return {
        x: rise * 0.55 * q ** 2.2,
        y: -(ready + SINK * left + (slowing * left ** 2) / 2),
        tilt: 10 * Math.min(1, q / 0.5) ** 2,
    };
};

type Phase = "away" | "arriving" | "docked" | "ignition" | "flight";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * El botón de volver arriba: el cohete despega y la página sube con él. Cuando se
 * vuelve a bajar, llega en diagonal y los brazos de la torre lo atrapan.
 */
export const Rocket = () => {
    const site = useRef<HTMLSpanElement>(null);
    const pad = useRef<HTMLSpanElement>(null);
    const rocket = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [phase, setPhase] = useState<Phase>("away");
    const [visible, setVisible] = useState(false);
    const [closed, setClosed] = useState(false);
    const [from, setFrom] = useState<DOMRect>();
    const [smoking, setSmoking] = useState(false);
    const wake = useRef<HTMLCanvasElement>(null);
    const [burning, setBurning] = useState(false);
    const blaze = useRef<HTMLCanvasElement>(null);

    const takeOff = () => {
        if (phase === "docked" && !reduced()) {
            setClosed(false);
            setBurning(true);
            setPhase("ignition");
        } else window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
    };

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.6 });
        observer.observe(site.current!);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (phase !== "away" || !visible) return;
        if (reduced()) {
            setClosed(true);
            setPhase("docked");
        } else {
            setSmoking(true);
            setPhase("arriving");
        }
    }, [phase, visible]);

    // La llegada: entra por la derecha, inclinado y frenando, se endereza y baja entre los brazos.
    useEffect(() => {
        if (phase !== "arriving") return;
        // Arranca arriba a la derecha, entero fuera de la pantalla (llama incluida).
        const rise = pad.current!.getBoundingClientRect().top + 320;
        const path = Array.from({ length: 121 }, (_, i) => {
            const { x, y, tilt } = approach((i / 120) * ARRIVAL, rise);
            return { transform: `translate(${x}px, ${y}px) rotate(${tilt}deg)` };
        });
        const flight = pad.current!.animate(path, { duration: ARRIVAL * 1000, easing: "linear", fill: "backwards" });
        const grab = setTimeout(() => setClosed(true), (ARRIVAL - GRIP) * 1000);
        flight.onfinish = () => setPhase("docked");
        return () => {
            clearTimeout(grab);
            flight.cancel();
        };
    }, [phase]);

    // La estela sigue un momento después de que el cohete quede quieto.
    useEffect(() => {
        if (smoking) return land(pad.current!, wake.current!, () => setSmoking(false));
    }, [smoking]);

    // Aparte de la fase: el humo del suelo sigue cuando el cohete ya se fue.
    useEffect(() => {
        if (burning) return ignite(pad.current!, blaze.current!, () => setBurning(false));
    }, [burning]);

    // La cámara tiembla desde el clic hasta un rato después de despegar.
    useEffect(() => {
        const camera = pad.current?.closest<HTMLElement>(".scene-camera");
        if (phase !== "ignition" || !camera) return;
        camera.classList.add("shaking");
        const timeout = setTimeout(() => {
            camera.classList.remove("shaking");
            // Se mide con la escena ya quieta: la copia que vuela sale exactamente de ahí.
            setFrom(pad.current!.getBoundingClientRect());
            setPhase("flight");
        }, IGNITION);
        return () => {
            clearTimeout(timeout);
            camera.classList.remove("shaking");
        };
    }, [phase]);

    // Depende solo de `from`: la estela sigue aunque la torre ya esté esperando el próximo.
    useEffect(() => {
        if (!from) return;
        return fly(rocket.current!, canvas.current!, from, () => setPhase("away"), () => setFrom(undefined));
    }, [from]);

    const hidden = phase === "away" || phase === "flight";

    return (
        <>
            <button type="button" onClick={takeOff} className={`rocket-pad group flex flex-col items-center gap-1 ${phase} ${closed ? "closed" : ""}`}>
                <span ref={site} className="relative block h-[320px] w-[210px]">
                    <Tower />
                    <Arm back />
                    <span ref={pad} className={`absolute left-[73px] top-[104px] block h-[240px] w-[103px] ${hidden ? "invisible" : ""} ${phase === "arriving" || phase === "ignition" ? "z-[45]" : ""}`}><Drawing /></span>
                    <Arm over={phase === "arriving" || phase === "ignition"} />
                </span>
                <span className="text-[15px] italic text-soft group-hover:text-mark">Back to the top</span>
            </button>
            {smoking && createPortal(
                // Por debajo del cohete y de los brazos que lo atrapan.
                <canvas ref={wake} className="pointer-events-none fixed inset-0 z-[44] h-full w-full" aria-hidden="true" />,
                document.body
            )}
            {burning && createPortal(
                <canvas ref={blaze} className="pointer-events-none fixed inset-0 z-[44] h-full w-full" aria-hidden="true" />,
                document.body
            )}
            {from && createPortal(
                <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
                    <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
                    <div ref={rocket} className="launching absolute" style={{ left: from.left, top: from.top }}><Drawing /></div>
                </div>,
                document.body
            )}
        </>
    );
};
