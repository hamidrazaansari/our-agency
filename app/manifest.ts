import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Lets phones "Add to Home Screen" and open the site full-screen, like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.brand,
    description: site.description,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#f4f7fc",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
