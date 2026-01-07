"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import ProjectsTable from "./projects-table"
import AddProjectModal from "./add-project-modal"

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  featured: boolean
  link?: string
  github_link?: string
  image_url?: string
}

interface AdminDashboardProps {
  onLogout: () => void
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual API call to /api/projects
    setProjects([
      {
        id: "1",
        title: "E-Commerce Platform",
        description: "Full-stack Next.js e-commerce solution",
        technologies: ["Next.js", "React", "Stripe"],
        featured: true,
        link: "#",
        github_link: "#",
      },
      {
        id: "2",
        title: "AI Chat Application",
        description: "Real-time chat powered by AI",
        technologies: ["Next.js", "AI SDK", "WebSocket"],
        featured: true,
        link: "#",
      },
    ])
    setIsLoading(false)
  }, [])

  const handleAddProject = async (newProject: Omit<Project, "id">) => {
    // TODO: Replace with actual API call to /api/projects
    const project = {
      ...newProject,
      id: Date.now().toString(),
    }
    setProjects([...projects, project])
    setIsModalOpen(false)
  }

  const handleDeleteProject = async (id: string) => {
    // TODO: Replace with actual API call to /api/projects/{id}
    setProjects(projects.filter((p) => p.id !== id))
  }

  const handleToggleFeatured = async (id: string) => {
    // TODO: Replace with actual API call to /api/projects/{id}
    setProjects(projects.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p)))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
          <Button variant="outline" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold mb-2">Projects</h2>
            <p className="text-muted-foreground">Manage your portfolio projects</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>Add Project</Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading...</div>
        ) : projects.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">No projects yet</p>
            <Button onClick={() => setIsModalOpen(true)}>Create Your First Project</Button>
          </div>
        ) : (
          <ProjectsTable projects={projects} onDelete={handleDeleteProject} onToggleFeatured={handleToggleFeatured} />
        )}
      </main>

      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddProject} />
    </div>
  )
}
