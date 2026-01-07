import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-6 bg-gradient-to-b from-card/30 to-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-2xl opacity-30"></div>
              <Image
                src="/profile.jpg"
                alt="Azmal Khan"
                width={400}
                height={500}
                className="relative w-full h-auto rounded-2xl border-2 border-border shadow-2xl object-cover"
                priority
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Azmal Khan
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-lg">
              Welcome to ByteLab! I'm Azmal Khan, a passionate web developer with 5+ years of experience building
              scalable, user-friendly web applications. My journey started with curiosity about how things work, which
              evolved into crafting digital solutions that make a real impact.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
              I specialize in modern web technologies including Next.js, React, TypeScript, and cloud platforms. Whether
              building from scratch or optimizing existing systems, I bring technical expertise and creative
              problem-solving to every project at ByteLab.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
              Outside of coding, you'll find me exploring emerging technologies, contributing to open-source projects,
              and sharing knowledge with the developer community.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-background rounded-lg border border-border/50 hover:border-border transition">
                <h4 className="font-bold mb-2 text-blue-500">Frontend</h4>
                <p className="text-sm text-muted-foreground">React, Next.js, TypeScript, Tailwind CSS</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border/50 hover:border-border transition">
                <h4 className="font-bold mb-2 text-purple-500">Backend</h4>
                <p className="text-sm text-muted-foreground">Node.js, Express, PostgreSQL, Supabase</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border/50 hover:border-border transition">
                <h4 className="font-bold mb-2 text-pink-500">Tools</h4>
                <p className="text-sm text-muted-foreground">Git, Docker, Vercel, AWS, Figma</p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border/50 hover:border-border transition">
                <h4 className="font-bold mb-2 text-blue-400">Other</h4>
                <p className="text-sm text-muted-foreground">UI/UX, Performance, SEO, API Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
