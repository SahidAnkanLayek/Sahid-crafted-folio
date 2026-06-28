import React from 'react'
import { Code, Database, Server, Globe, Wrench, Cloud } from 'lucide-react'

interface TechCategory {
  name: string
  icon: React.ReactNode
  technologies: string[]
}

const TechStack: React.FC = () => {
  const categories: TechCategory[] = [
    {
      name: 'Languages',
      icon: <Code className="w-6 h-6" />,
      technologies: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++']
    },
    {
      name: 'Frontend',
      icon: <Globe className="w-6 h-6" />,
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript']
    },
    {
      name: 'Backend',
      icon: <Server className="w-6 h-6" />,
      technologies: ['Node.js', 'Express', 'FastAPI', 'RESTful APIs']
    },
    {
      name: 'Databases',
      icon: <Database className="w-6 h-6" />,
      technologies: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase']
    },
    {
      name: 'Tools & DevOps',
      icon: <Wrench className="w-6 h-6" />,
      technologies: ['Git', 'Docker', 'AWS', 'Vercel', 'GitHub']
    },
    {
      name: 'Other',
      icon: <Cloud className="w-6 h-6" />,
      technologies: ['Machine Learning', 'Zustand', 'TanStack Query', 'Microservices']
    }
  ]

  return (
    <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Tech <span className="text-gradient">Stack</span></h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Modern technologies and tools I use to build scalable, high-performance applications
          </p>
        </div>

        {/* Tech Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
          {categories.map(category => (
            <div key={category.name} className="card-hover space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.technologies.map(tech => (
                  <span
                    key={tech}
                    className="text-sm px-3 py-1.5 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack