"use client"

import { Button } from "@/components/ui/button"

interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  featured: boolean
  link?: string
  github_link?: string
}

interface ProjectsTableProps {
  projects: Project[]
  onDelete: (id: string) => void
  onToggleFeatured: (id: string) => void
}

export default function ProjectsTable({ projects, onDelete, onToggleFeatured }: ProjectsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-4 px-4 font-semibold">Title</th>
            <th className="text-left py-4 px-4 font-semibold">Technologies</th>
            <th className="text-left py-4 px-4 font-semibold">Featured</th>
            <th className="text-left py-4 px-4 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-b border-border hover:bg-card/50 transition">
              <td className="py-4 px-4">
                <div>
                  <p className="font-medium">{project.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{project.description}</p>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-4 px-4">
                <button
                  onClick={() => onToggleFeatured(project.id)}
                  className={`px-3 py-1 rounded text-sm font-medium transition ${
                    project.featured ? "bg-green-500/20 text-green-400" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project.featured ? "Featured" : "Not Featured"}
                </button>
              </td>
              <td className="py-4 px-4">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => {}}>
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDelete(project.id)}>
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
