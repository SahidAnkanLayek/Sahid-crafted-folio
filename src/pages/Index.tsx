import React from 'react'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import Navigation from '@/components/portfolio/Navigation'
import Hero from '@/components/portfolio/Hero'
import ProjectsShowcase from '@/components/portfolio/ProjectsShowcase'
import Experience from '@/components/portfolio/Experience'
import TechStack from '@/components/portfolio/TechStack'
import Education from '@/components/portfolio/Education'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

const Index: React.FC = () => {
  const sectionIds = ['home', 'projects', 'experience', 'tech-stack', 'education', 'contact']
  const currentSection = useScrollSpy(sectionIds)

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentSection={currentSection} />
      <main className="pt-16">
        <Hero />
        <ProjectsShowcase />
        <Experience />
        <TechStack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Index