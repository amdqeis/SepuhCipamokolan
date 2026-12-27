export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sepuh.cipamokolan.id"
).replace(/\/+$/, "")

export const SITE_NAME = "Sepuh Cipamokolan"
export const SITE_TITLE =
  "Sepuh Cipamokolan — Pendataan & Pemantauan Kesejahteraan Lansia"
export const SITE_DESCRIPTION =
  "Platform digital pengelolaan data, pemetaan sebaran, skor kemandirian ADL, dan pemantauan kesejahteraan lansia RW 01–12 Kelurahan Cipamokolan, Kota Bandung."
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "id-ID",
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebApplication",
        name: SITE_TITLE,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.png`,
        applicationCategory: "GovernmentApplication",
        operatingSystem: "Web",
        inLanguage: "id-ID",
        description: SITE_DESCRIPTION,
      },
    ],
  }
}
