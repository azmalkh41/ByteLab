import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Azmal Khan | ByteLab - Web Developer & Creator",
  description:
    "Professional web developer specializing in modern web applications. Next.js, React, Full-stack development with Azmal Khan at ByteLab.",
  keywords: "Azmal Khan, ByteLab, web developer, freelancer, Next.js, React, full-stack development",
  authors: [{ name: "Azmal Khan" }],
  creator: "Azmal Khan",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="installation-status" content="pending" />
      </head>
      <body className={`font-sans antialiased`}>
        <InstallationCheck>{children}</InstallationCheck>
        <Analytics />
      </body>
    </html>
  )
}

function InstallationCheck({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
