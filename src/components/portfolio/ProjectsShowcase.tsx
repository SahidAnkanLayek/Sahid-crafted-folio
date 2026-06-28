import React, { useState } from 'react'
import { Github, ExternalLink, X } from 'lucide-react'

interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  problem: string
  solution: string
  techStack: string[]
  features: string[]
  image: string
  github: string
  live: string
  category: 'frontend' | 'backend' | 'fullstack'
}

const ProjectsShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all')

  const projects: Project[] = [
    {
      id: 'streamify-chat',
      title: 'Streamify - Real-Time Chat & Video Platform',
      description: 'Full-stack communication platform with real-time messaging, video calling, and screen sharing',
      longDescription: 'A comprehensive real-time communication platform built for seamless collaboration. Features include instant messaging with typing indicators, one-on-one and group video calls, screen sharing capabilities, and a rich UI with 32+ themes.',
      problem: 'Existing communication tools were fragmented and lacked real-time capabilities for team collaboration',
      solution: 'Built a unified platform using WebSocket for real-time updates, Stream SDK for video infrastructure, and a responsive React frontend with Zustand for state management',
      techStack: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'WebSocket', 'Stream SDK', 'Tailwind CSS', 'TanStack Query'],
      features: [
        'Real-time messaging with typing indicators and reactions',
        'One-on-one and group video calls',
        'Screen sharing and call recording',
        '32+ customizable UI themes',
        'JWT authentication with protected routes',
        'Global state management with Zustand',
        'Comprehensive error handling',
        'Mobile-responsive design'
      ],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      github: 'https://github.com/SahidAnkanLayek/STREAMIFY',
      live: 'https://streamify-chat.vercel.app',
      category: 'fullstack'
    },
    {
      id: 'chest-xray-diagnostic',
      title: 'AI-Powered Chest X-Ray Diagnostic System',
      description: 'Medical imaging AI system with DenseNet-121 model for pathology classification',
      longDescription: 'An advanced microservice-based medical imaging platform that leverages deep learning for automated chest X-ray analysis. The system provides explainable AI visualizations and generates clinical reports automatically.',
      problem: 'Manual chest X-ray analysis is time-consuming and prone to human error; lack of automated diagnostic assistance',
      solution: 'Developed a 3-tier microservice architecture with fine-tuned DenseNet-121 model, Grad-CAM for explainability, and automated PDF report generation',
      techStack: ['React', 'TypeScript', 'FastAPI', 'PyTorch', 'DenseNet-121', 'Microservices', 'Docker', 'PostgreSQL'],
      features: [
        'Multi-label pathology classification',
        'Grad-CAM visual heatmaps for explainability',
        'Automated PDF clinical report generation',
        'Secure patient data handling',
        'Cloud-hosted inference engine',
        'RESTful API design',
        'Real-time processing',
        'Comprehensive logging and monitoring'
      ],
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
      github: 'https://github.com/SahidAnkanLayek/Advanced-Chest-X-ray-Diagnostic-System2026',
      live: 'https://advanced-chest-x-ray-diagnostic-kbdp.onrender.com',
      category: 'fullstack'
    },
    {
      id: 'tic-tac-toe-game',
      title: 'Interactive Tic Tac Toe Game',
      description: 'React-based game with smooth animations and responsive design',
      longDescription: 'A polished, interactive Tic Tac Toe game demonstrating React fundamentals, state management, and smooth user interactions with elegant animations.',
      problem: 'Creating an engaging, responsive game interface with smooth interactions',
      solution: 'Built with React hooks, implemented efficient state management, and added CSS animations for delightful UX',
      techStack: ['React', 'JavaScript', 'CSS3', 'Vite'],
      features: [
        'Two-player gameplay',
        'Auto win detection',
        'Score tracking',
        'Reset functionality',
        'Smooth animations and transitions',
        'Fully responsive',
        'Keyboard support'
      ],
      image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=600&h=400&fit=crop',
      github: 'https://github.com/SahidAnkanLayek/Tic-Tac-Toe-Player-vs-Computer',
      live: 'https://tic-tac-toe-player-vs-computer.vercel.app',
      category: 'frontend'
    }
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Featured <span className="text-gradient">Projects</span></h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing real-world applications built with modern technologies and best practices
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {['all', 'frontend', 'backend', 'fullstack'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border hover:border-primary/50'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-6 animate-fade-in-up">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="group card-hover cursor-pointer overflow-hidden"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  {project.category}
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground line-clamp-2">{project.description}</p>

                {/* Tech Stack Preview */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                {/* CTA */}
                <div className="flex gap-2 pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-card rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card/95 backdrop-blur-sm">
              <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Main Image */}
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-80 object-cover rounded-lg"
              />

              {/* Problem & Solution */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg">Problem</h4>
                  <p className="text-muted-foreground leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg">Solution</h4>
                  <p className="text-muted-foreground leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <h4 className="font-semibold text-lg">Key Features</h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {selectedProject.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3">
                <h4 className="font-semibold text-lg">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-6 border-t border-border">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border rounded-lg hover:bg-secondary transition-colors font-medium"
                >
                  <Github className="w-5 h-5" />
                  View Code
                </a>
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ProjectsShowcase