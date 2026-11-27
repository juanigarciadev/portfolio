/** @type {import('next').NextConfig} */
const nextConfig = {
    // DevBoost pasó a llamarse CodeSprout: los enlaces viejos siguen funcionando.
    async redirects() {
        return [{ source: "/projects/DevBoost", destination: "/projects/CodeSprout", permanent: true }];
    },
};

export default nextConfig;
