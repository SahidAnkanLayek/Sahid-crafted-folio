import React from 'react'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const links = {
    social: [
      { label: 'GitHub', url: 'https://github.com/sahidankanlayek', icon: Github },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sahid-ankan-layek-12444b326/', icon: Linkedin },
      { label: 'Email', url: 'mailto:sahid.ankan.layek2020@gmail.com', icon: Mail }
    ]
  }

  return (
    <footer className="border-t border-border bg-background">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sahid Ankan Layek
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Full-stack engineer building scalable applications with modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {['Projects', 'Experience', 'Tech Stack', 'Education'].map(item => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Get in Touch</h3>
            <p className="text-muted-foreground text-sm">
              Interested in working together? Let's talk.
            </p>
            <a
              href="mailto:sahid.ankan.layek2020@gmail.com"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              sahid.ankan.layek2020@gmail.com
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Sahid Ankan Layek. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {links.social.map(link => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                  aria-label={link.label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer