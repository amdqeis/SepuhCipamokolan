import type { MetadataRoute } from "next"
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Sepuh",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#eff6ff",
    theme_color: "#1d4ed8",
    lang: "id",
    icons: [
      {
        src: "/sepuh-icon.jpg",
        sizes: "832x832",
        type: "image/jpeg",
      },
    ],
  }
}
