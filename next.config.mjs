/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emits .next/standalone with a self-contained server.js and only the
  // node_modules it actually traced, so the runtime image needs no install.
  output: "standalone",
};

export default nextConfig;
