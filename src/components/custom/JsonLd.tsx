import React from "react";

/** Datos estructurados (schema.org) para buscadores. */
export const JsonLd = ({ data }: { data: object }) => (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);
