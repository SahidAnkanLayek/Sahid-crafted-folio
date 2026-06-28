import React from 'react'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

interface ExperienceItem {
  id: string
  title: string
  company: string
  duration: string
  location: string
  type: 'full-time' | 'internship' | 'freelance'
  highlights: string[]
  skills: string[]
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 'reconit-internship',
      title: 'AI & Web Development Intern',
      company: 'Reconit.ai',
      duration: 'June - August 2025',
      location: 'Remote',
      type: 'internship',
      highlights: [
        'Developed machine learning pipelines for AI model training',
        'Built responsive web interfaces using React and TypeScript',
        'Implemented REST APIs for backend services',
        'Collaborated with cross-functional teams on product development'
      ],
      skills: ['React', 'Python', 'Machine Learning', 'REST APIs', 'Tailwind CSS']
    }
  ]

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'full-time':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'internship':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'freelance':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold">Professional <span className="text-gradient">Experience</span></h2>
          <p className="text-lg text-muted-foreground">
            Building expertise through hands-on projects and meaningful contributions
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6 animate-fade-in-up">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="relative">
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1.5" />

              {/* Timeline line */}
              {idx < experiences.length - 1 && (
                <div className="absolute left-0 top-8 bottom-0 w-0.5 bg-border -translate-x-1.5" />
              )}

              {/* Content */}
              <div className="ml-8 card-hover">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getTypeBadgeColor(exp.type)}`}>
                    {exp.type.charAt(0).toUpperCase() + exp.type.slice(1)}
                  </div>
                </div>

                {/* Meta info */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {exp.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map(skill => (
                    <span key={skill} className="text-xs px-2 py-1 bg-secondary text-foreground rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience