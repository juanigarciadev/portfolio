import React from "react";

const ribs = [-44, -30, -14];

/** Observatorio con la cúpula abierta, como el de Córdoba. */
export const Observatory = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 220 190" className={`scene ${className}`} aria-hidden="true">
        {/* Escalones y cuerpo de ladrillo. */}
        <path className="solid" d="M26 188v-6h10v-6h148v6h10v6M46 176V104h128v72" />
        <path className="thin" d="M46 122h128M46 140h128M46 158h128M62 104v18M94 122v18M70 140v18M58 158v18M158 104v18M132 122v18M164 140v18M148 158v18" />
        <path className="solid" d="M96 176v-34a14 14 0 0 1 28 0v34M110 130v46M56 148v-18a8 8 0 0 1 16 0v18zM148 148v-18a8 8 0 0 1 16 0v18z" />
        <path className="thin" d="M168 108v66M162 108v66M157 108v12" />
        {/* Cornisa. */}
        <path className="solid" d="M38 104h144v-10H38z" />
        <path className="thin" d="M46 94v10M58 94v10M70 94v10M82 94v10M94 94v10M106 94v10M118 94v10M130 94v10M142 94v10M154 94v10M166 94v10" />
        {/* Cúpula con sus costillas. */}
        <path className="solid" d="M46 94a64 64 0 0 1 128 0Z" />
        {ribs.map((offset) => <path key={offset} className="thin" d={`M110 30C${110 + offset} 34 ${110 + offset * 1.5} 62 ${110 + offset * 1.45} 94`} />)}
        <path className="thin" d="M140 39c14 12 24 31 25 55M150 46c11 12 19 29 20 48M160 58c6 9 10 22 11 36" />
        {/* La abertura y el telescopio que asoma. */}
        <path className="solid" d="M104 31c18 2 36 24 39 63h-28c0-28-4-48-11-63z" />
        <path className="solid" d="m116 66 56-48 14 16-56 48zM168 14l8-7 18 20-8 7z" />
        <path className="thin" d="m130 54 14 16M152 35l14 16M122 77l56-48" />
        <path className="solid" d="M110 30V18M104 18h12" />
    </svg>
);

/** Cardón de la precordillera. */
export const Cactus = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 60 100" className={`scene ${className}`} aria-hidden="true">
        <path className="solid" d="M25 100V14a7 7 0 0 1 14 0v86M25 66h-7a9 9 0 0 1-9-9V38a5 5 0 0 1 10 0v17h6M39 54h5V30a5 5 0 0 1 10 0v26a9 9 0 0 1-9 9h-6" />
        <path className="thin" d="M30 10v90M34 10v90M14 36v22M49 28v30" />
    </svg>
);
