"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { createBrowserClient } from "@supabase/ssr"

interface Project {
  id: string
  title: string
  description: string
  image_url: string
  project_url: string
  github_url: string
  technologies: string[]
  featured: boolean
}

export default function ProjectsShowcase() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const supabaseUrl = localStorage.getItem("supabase_url")
        const supabaseKey = localStorage.getItem("supabase_key")

        if (!supabaseUrl || !supabaseKey) {
          console.log("[v0] Supabase credentials not found")
          setLoading(false)
          return
        }

        const supabase = createBrowserClient(supabaseUrl, supabaseKey)

        const { data, error: fetchError } = await supabase
          .from("projects")
          .select("*")
          .eq("featured", true)
          .order("created_at", { ascending: false })

        if (fetchError) {
          console.error("[v0] Error fetching projects:", fetchError)
          setError("Failed to load projects")
          setLoading(false)
          return
        }

        setProjects(data || [])
        setLoading(false)
      } catch (err) {
        console.error("[v0] Projects fetch error:", err)
        setError("Failed to load projects")
        setLoading(false)
      }
    }

    fetchProjects()

    const supabaseUrl = localStorage.getItem("supabase_url")
    const supabaseKey = localStorage.getItem("supabase_key")

    if (supabaseUrl && supabaseKey) {
      const supabase = createBrowserClient(supabaseUrl, supabaseKey)

      const subscription = supabase
        .channel("projects")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "projects",
          },
          () => {
            // Refresh projects when database changes
            fetchProjects()
          },
        )
        .subscribe()

      return () => {
        subscription.unsubscribe()
      }
    }
  }, [])

  if (loading) {
    return (
      <section id="projects" className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
          <p className="text-muted-foreground mt-4">Loading projects...</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="projects" className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-destructive">{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {projects.length === 0
              ? "No projects added yet. Check back soon!"
              : "A selection of my recent work showcasing expertise in full-stack development, design, and problem-solving."}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-6">Projects will appear here after admin adds them.</p>
          </div>
        ) : (
          <div className="grid gap-12">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
              >
                <div className="overflow-hidden rounded-lg bg-card">
                  <img
                    src={project.image_url || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-card border border-border rounded-full text-sm text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.project_url && (
                      <Link href={project.project_url} target="_blank" rel="noopener noreferrer">
                        <Button>View Project</Button>
                      </Link>
                    )}
                    {project.github_url && (
                      <Link href={project.github_url} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline">GitHub</Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
