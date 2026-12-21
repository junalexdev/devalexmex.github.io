import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Permite "Agregar a la pantalla de inicio" con el ícono de SoftHard México. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: "Alexander Atarama",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f2ee",
    theme_color: "#000f26",
    lang: "es-MX",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
