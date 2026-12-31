import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Writing Lab", short_name: "Writing Lab", description: "English editing & academic writing by PhD-qualified specialists",
    start_url: "/", display: "standalone", background_color: "#0B1B3A", theme_color: "#0B1B3A",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }],
  };
}
