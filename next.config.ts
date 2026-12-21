import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // El artículo de precios cambió de dirección; la anterior sigue funcionando.
  async redirects() {
    return [
      { source: "/cuanto-cuesta-una-pagina-web-en-cancun", destination: "/cuanto-cuesta-una-pagina-web-en-mexico", permanent: true },
    ];
  },
};

export default nextConfig;
