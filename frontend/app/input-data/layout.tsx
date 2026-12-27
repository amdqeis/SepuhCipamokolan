import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Input Data Lansia",
  robots: {
    index: false,
    follow: false,
  },
}

export default function InputDataLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
