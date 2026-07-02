import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MindRecover AI",
    short_name: "MindRecover",
    description: "AI-powered addiction recovery and mental wellness support platform",
    start_url: "/",
    display: "standalone",
    background_color: "#040816",
    theme_color: "#0bb4dc",
    icons: [
      {
        src: "/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml"
      },
      {
        src: "/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml"
      }
    ]
  };
}
