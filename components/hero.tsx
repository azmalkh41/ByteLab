import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 md:pt-40 md:pb-32 relative overflow-hidden">
      {/* Gradient background effect */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute -bottom-8 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
            I'm{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Azmal Khan
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance font-light">
            Building beautiful, scalable web applications at{" "}
            <span className="font-semibold text-foreground">ByteLab</span>. Specializing in Next.js, React, and
            full-stack development.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="#projects">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              >
                View My Work
              </Button>
            </Link>
            <Link href="#contact">
              <Button size="lg" variant="outline">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          <div className="p-6 rounded-lg bg-card/50 border border-border/50 backdrop-blur-sm hover:border-blue-500/50 transition">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <p className="text-sm md:text-base text-muted-foreground font-medium">Projects Completed</p>
          </div>
          <div className="p-6 rounded-lg bg-card/50 border border-border/50 backdrop-blur-sm hover:border-purple-500/50 transition">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
              30+
            </div>
            <p className="text-sm md:text-base text-muted-foreground font-medium">Happy Clients</p>
          </div>
          <div className="p-6 rounded-lg bg-card/50 border border-border/50 backdrop-blur-sm hover:border-pink-500/50 transition">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent mb-2">
              5+
            </div>
            <p className="text-sm md:text-base text-muted-foreground font-medium">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
