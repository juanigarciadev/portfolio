// El paisaje del pie, generado con una semilla fija: siempre sale igual.
export const WIDTH = 1440;
export const HEIGHT = 420;

type Point = [number, number];

const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const n = (value: number) => Math.round(value * 10) / 10;
const toPath = (points: Point[]) => "M" + points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L");

/** Cresta rocosa: se parte cada tramo al medio y se lo desplaza, cada vez menos. */
const ridge = (peaks: Point[], roughness: number, seed: number) => {
    const random = seeded(seed);
    let points = peaks;
    for (let level = 0, amount = roughness; level < 5; level++, amount *= 0.52) {
        const next: Point[] = [points[0]];
        for (let i = 1; i < points.length; i++) {
            const [ax, ay] = points[i - 1];
            const [bx, by] = points[i];
            next.push([(ax + bx) / 2, (ay + by) / 2 + (random() - 0.5) * amount], points[i]);
        }
        points = next;
    }
    return points;
};

const heightAt = (points: Point[], x: number) => {
    const i = Math.max(1, points.findIndex(([px]) => px >= x));
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    return ay + ((by - ay) * (x - ax)) / (bx - ax || 1);
};

/** Punto de una línea en la fracción t de su recorrido horizontal o vertical. */
const along = (points: Point[], t: number): Point => {
    const i = Math.min(points.length - 2, Math.floor(t * (points.length - 1)));
    const f = t * (points.length - 1) - i;
    return [points[i][0] + (points[i + 1][0] - points[i][0]) * f, points[i][1] + (points[i + 1][1] - points[i][1]) * f];
};

/**
 * Relieve de grabado: de cada cumbre baja un espolón, y la cara entre el espolón
 * y la cresta derecha queda en sombra, trazo a trazo.
 */
const relief = (points: Point[], summits: Point[], floor: number, seed: number) => {
    const random = seeded(seed);
    let spurs = "";
    let shade = "";
    summits.forEach(([sx, sy], k) => {
        const depth = floor - sy;
        const spur = ridge([[sx, sy], [sx + depth * 0.12, sy + depth * 0.45], [sx - depth * 0.06 + random() * 30, floor]], 22, seed + k * 7);
        const left = ridge([[sx, sy + 4], [sx - depth * 0.34, sy + depth * 0.62], [sx - depth * 0.5, floor]], 18, seed + k * 13);
        spurs += toPath(spur) + toPath(left.slice(0, -6));
        // Trazos cortos y paralelos que salen del espolón, sin pasarse de la cresta.
        for (let t = 0.04; t < 0.96; t += 4.6 / depth) {
            const [ax, ay] = along(spur, t);
            const length = (10 + random() * 26) * (0.5 + t);
            const x = ax + 2 + random() * 3;
            const endX = x + length * 0.62;
            const endY = ay + length * 0.78;
            if (endY < floor && endY > heightAt(points, endX) + 3 && ay > heightAt(points, x) + 2) shade += `M${n(x)} ${n(ay)}L${n(endX)} ${n(endY)}`;
        }
        // La cara iluminada lleva apenas unos trazos.
        for (let t = 0.2; t < 0.9; t += 15 / depth) {
            const [ax, ay] = along(left, t);
            const length = 8 + random() * 18;
            shade += `M${n(ax + 5)} ${n(ay + 6)}l${n(length * 0.45)} ${n(length * 0.8)}`;
        }
    });
    return { spurs, shade };
};

/** Nieve: cubre la cumbre y baja en lenguas irregulares por las quebradas. */
const snow = (points: Point[], summits: Point[], seed: number) => {
    const random = seeded(seed);
    let fill = "";
    let shade = "";
    summits.forEach(([sx, sy], k) => {
        const depth = 46 + random() * 22;
        let first = points.findIndex(([x]) => x >= sx);
        let last = first;
        while (first > 0 && points[first - 1][1] < sy + depth) first--;
        while (last < points.length - 1 && points[last + 1][1] < sy + depth) last++;
        const cap = points.slice(first, last + 1);
        const [lx, ly] = cap[0];
        const [rx, ry] = cap[cap.length - 1];
        const under: Point[] = [[rx, ry]];
        let x = rx;
        for (let i = 0; (x -= 7 + random() * 22) > lx + 6; i++) {
            const top = heightAt(points, x);
            const reach = i % 2 ? 0.3 + random() * 0.3 : 0.6 + random() * 0.55;
            under.push([x, top + Math.max(2, sy + depth - top) * reach]);
        }
        under.push([lx, ly]);
        fill += toPath([...cap, ...ridge(under, 15, seed + k)]) + "Z";
        // Sombra sobre la nieve del lado derecho.
        for (let x = sx + 3; x < rx - 3; x += 4.5) {
            const top = heightAt(points, x) + 2;
            const length = Math.max(0, sy + depth * 0.7 - top) * (0.3 + random() * 0.6);
            if (length > 3) shade += `M${n(x)} ${n(top)}l${n(length * 0.4)} ${n(length * 0.75)}`;
        }
    });
    return { fill, shade };
};

const layer = (peaks: Point[], roughness: number, seed: number, floor: number, snowy = false) => {
    const points = ridge(peaks, roughness, seed);
    // Cumbres: los vértices más altos que sus dos vecinos.
    const summits = peaks
        .filter(([, y], i) => i > 0 && i < peaks.length - 1 && y < peaks[i - 1][1] - 18 && y < peaks[i + 1][1] - 18)
        .map(([x]): Point => {
            const near = points.filter(([px]) => Math.abs(px - x) < 24);
            return near.reduce((top, point) => (point[1] < top[1] ? point : top));
        });
    const caps = snowy ? snow(points, summits.filter(([, y]) => y < 230), seed + 2) : { fill: "", shade: "" };
    return {
        line: toPath(points),
        fill: toPath(points) + `L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`,
        ...relief(points, summits, floor, seed + 1),
        snow: caps.fill,
        snowShade: caps.shade,
    };
};

// De atrás hacia adelante.
export const FAR = layer([[0, 252], [130, 196], [250, 258], [420, 184], [560, 250], [700, 212], [860, 262], [1010, 186], [1150, 240], [1310, 172], [WIDTH, 236]], 40, 11, 340);
export const MAIN = layer([[0, 312], [110, 262], [245, 146], [330, 228], [400, 196], [530, 316], [690, 292], [810, 250], [955, 74], [1035, 160], [1090, 134], [1230, 290], [1340, 222], [WIDTH, 270]], 40, 29, 372, true);
export const HILLS = layer([[0, 348], [190, 322], [380, 360], [610, 342], [820, 366], [1050, 336], [1260, 360], [WIDTH, 334]], 22, 47, 394);

/** Altura del suelo sobre el borde de abajo, en px, para apoyar cosas en él. */
export const groundAt = (x: number) => 44 + 26 * Math.sin((Math.PI * x) / WIDTH);
export const GROUND = `M0 ${HEIGHT - 44}Q${WIDTH / 2} ${HEIGHT - 96} ${WIDTH} ${HEIGHT - 44}`;

export const GRASS = (() => {
    const random = seeded(83);
    let d = "";
    for (let x = 6; x < WIDTH; x += 7 + random() * 16) {
        const y = HEIGHT - groundAt(x);
        const h = 3 + random() * 6;
        d += `M${n(x)} ${n(y)}l${n(-2 - random() * 2)} ${n(-h)}M${n(x)} ${n(y)}l0 ${n(-h * 1.3)}M${n(x)} ${n(y)}l${n(2 + random() * 2)} ${n(-h)}`;
    }
    return d;
})();
