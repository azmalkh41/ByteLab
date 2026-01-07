import Header from "@/components/header"
import Hero from "@/components/hero"
import ProjectsShowcase from "@/components/projects-showcase"
import About from "@/components/about"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProjectsShowcase />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
