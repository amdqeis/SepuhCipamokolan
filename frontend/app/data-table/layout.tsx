import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tabel Data Lansia",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DataTableLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
