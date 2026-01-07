"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          ByteLab
        </Link>

        <nav className="hidden md:flex gap-8 items-center">
          <Link
            href="#projects"
            className="text-sm text-muted-foreground hover:text-foreground transition duration-200"
          >
            Projects
          </Link>
          <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition duration-200">
            About
          </Link>
          <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition duration-200">
            Contact
          </Link>
          <Link href="/admin">
            <Button size="sm" variant="outline" className="bg-primary/10 hover:bg-primary/20">
              Admin
            </Button>
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-6 py-4 border-t border-border">
          <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground">
            Projects
          </Link>
          <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </Link>
          <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
            Contact
          </Link>
          <Link href="/admin">
            <Button size="sm" variant="outline" className="w-full bg-transparent">
              Admin
            </Button>
          </Link>
        </nav>
      )}
    </header>
  )
}
